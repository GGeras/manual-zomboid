#!/usr/bin/env python3
"""Render em pedaços (paralelo + à prova de travamento) — Manual Zomboid.

Por quê: o Chrome trava depois de ~900 quadros seguidos (visto no ep13, sempre no mesmo ponto).
Cada pedaço abre um Chrome novo; pedaços rodam em paralelo; pedaço travado é morto e refeito.

Só desenha o que mudou desde o último render (pedaços de até 2 s, cortados também em cada tomada, guardados em out/.pedacos pela impressão
digital dos quadros: impressao.js).

Uso:  python3 pipeline/render_par.py ep13.html saida.mp4 [--audio a.wav] [--jobs N] [--chunk 12] [opções do render.mjs...]
Variáveis: RENDER_JOBS (padrão = metade dos núcleos, mín 1), SKILL (pasta do motionmaxxing).
"""
import sys, os, re, json, math, time, shutil, subprocess, threading, tempfile, hashlib
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from progresso import Progresso

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKILL = os.environ.get('SKILL', os.path.expanduser('~/.cache/motionmaxxing'))
STALL = 420          # segundos sem progresso = travou
TRIES = 3

def main():
    a = sys.argv[1:]; html, out = a[0], a[1]; rest = a[2:]
    def pop(k, d=None):
        if k in rest: i = rest.index(k); v = rest[i + 1]; del rest[i:i + 2]; return v
        return d
    audio = pop('--audio'); chunk = float(pop('--chunk', '12')); tudo = '--tudo' in rest or os.environ.get('PZ_RENDER_TUDO') == '1'
    rest = [x for x in rest if x != '--tudo']
    jobs = int(pop('--jobs', os.environ.get('RENDER_JOBS', max(1, (os.cpu_count() or 2) // 2))))
    fps = float(rest[rest.index('--fps') + 1]) if '--fps' in rest else 30.0
    dur = duration(html); nf = meio(dur * fps); t0 = time.time()
    saida = os.path.abspath(out); pasta = os.path.dirname(saida) or '.'
    tmp = tempfile.mkdtemp(prefix='rpar_', dir=pasta)
    log = open(os.path.splitext(out)[0] + '.render.log', 'w', encoding='utf-8'); lk = threading.Lock(); pr = None
    def say(m):
        with lk: log.write(m + chr(10)); log.flush()
        pr.log(m) if pr else print(m, flush=True)
    pag = html
    # ---- PEDAÇOS REAPROVEITADOS (Bruno, 22/12: ajustar uma parte não refaz o vídeo inteiro) ----
    # O vídeo é uma fila de pedaços de até 2 s que começam em cada TOMADA (26/12: na grade fixa, uma fala mais longa deslocava todos os pedaços
    # seguintes); a chave de cada um = impressão digital dos seus quadros + opções do render. Chave já renderizada = usa o arquivo guardado; só os
    # outros são desenhados. --tudo (ou PZ_RENDER_TUDO=1) ignora o que está guardado.
    P = max(1, round(2 * fps)); guarda = os.path.join(ROOT, 'out', '.pedacos'); os.makedirs(guarda, exist_ok=True)
    imp = impressao(html, fps, nf, tmp, say)
    pd = pedacos(nf, P, imp['cortes'] if imp else [], fps); np_ = len(pd); ks = [None] * np_
    if imp:
        base = hashlib.sha1(json.dumps([sorted_opts(rest), fps, imp['imagens'], arq_sha(f'{SKILL}/scripts/render.mjs'), arq_sha('ep3d.js'), bool(os.environ.get('PZ_NVENC'))]).encode()).hexdigest()
        ks = [hashlib.sha1((base + '|'.join(imp['quadros'][a:b])).encode()).hexdigest() for a, b in pd]
    arq = [os.path.join(guarda, k + '.mp4') if k else None for k in ks]
    usa = [bool(f and not tudo and os.path.exists(f)) for f in arq]
    if any(usa) and not prova(pag, arq, usa, pd, fps, rest, tmp, say): usa = [False] * np_
    falta = [i for i in range(np_) if not usa[i]]
    # corridas: pedaços vizinhos que faltam vão no mesmo Chrome (abrir a página custa ~20 s), até `chunk` segundos quando a lista é longa
    corr = corridas(pd, falta, fps, chunk, jobs)
    say(f'render: {np_} pedaços; {np_ - len(falta)} reaproveitados, {len(falta)} a desenhar em {len(corr)} corrida(s), {jobs} em paralelo, {dur:.1f}s total')
    pr = Progresso(max(1, len(corr)), 'render'); segs = [f if u else None for f, u in zip(arq, usa)]
    def one(c):
        r = corr[c]; ini = pd[r[0]][0]; f0, f1 = ini / fps, pd[r[-1]][1] / fps; seg = os.path.join(tmp, f'c{c:03d}.mp4'); nome = f'corrida {c + 1}'; pr.inicia(nome)
        for k in range(TRIES):
            cmd = ['node', f'{SKILL}/scripts/render.mjs', pag, seg, '--from', f'{f0:.6f}', '--to', f'{f1:.6f}', '--duration', f'{nf / fps:.6f}', '--gop', str(P), '--keys', ','.join(str(pd[i][0] - ini) for i in r)] + rest   # --duration (24/12): sem ele o render.mjs corta o --to em __DUR e perde o último quadro quando a conta cai em x,5
            lf = os.path.join(tmp, f'c{c:03d}.log'); fh = open(lf, 'w')
            p = subprocess.Popen(cmd, stdout=fh, stderr=subprocess.STDOUT, cwd=ROOT, **({'creationflags': 0x200} if os.name == 'nt' else {'start_new_session': True}))
            last = time.time(); size = 0
            while p.poll() is None:
                time.sleep(1); s = os.path.getsize(lf)
                if s != size: size, last = s, time.time()
                elif time.time() - last > STALL:
                    say(f'  {nome} travou (tentativa {k + 1}) — reiniciando'); kill(p); break
            fh.close()
            if p.returncode == 0 and os.path.exists(seg) and fatia(seg, r, c): say(f'  {nome}/{len(corr)} ok ({f0:.0f}-{f1:.0f}s)  {time.time() - t0:.0f}s'); pr.ok(nome); return
        try: say(f'--- fim do log da {nome} ({lf}) ---\n' + ''.join(open(lf, encoding='utf-8', errors='replace').readlines()[-40:]))   # o log fica em pasta temporária; copia o final para o .render.log
        except Exception as e: say(f'(não consegui ler {lf}: {e})')
        pr.erro(nome)
        raise SystemExit(f'ERRO: {nome} falhou {TRIES}x — veja {lf}')
    def fatia(seg, r, c):   # corta a corrida nos pedaços de 2 s sem recodificar (quadro-chave a cada P quadros: --gop) e confere a conta de quadros
        for n, i in enumerate(r):
            d = os.path.join(tmp, f's{i:04d}.mp4'); o = pd[i][0] - pd[r[0]][0]; q = pd[i][1] - pd[i][0]
            if len(r) == 1: shutil.copy(seg, d)
            else: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{(o + (.5 if n else 0)) / fps:.6f}', '-i', seg, '-frames:v', str(q), '-c', 'copy', '-avoid_negative_ts', 'make_zero', d], check=False)
            if quadros(d) != q: say(f'  pedaço {i}: {quadros(d)} quadros, esperado {q}'); return False
            segs[i] = d
            if arq[i]: shutil.copy(d, arq[i] + '.tmp'); os.replace(arq[i] + '.tmp', arq[i])
        return True
    with ThreadPoolExecutor(jobs) as ex: list(ex.map(one, range(len(corr))))
    pr.fim()
    for f, u in zip(arq, usa):
        if u: os.utime(f)
    lst = os.path.join(tmp, 'lista.txt')
    open(lst, 'w').write(''.join(f"file '{os.path.abspath(s).replace(os.sep, '/')}'\n" for s in segs))
    cmd = ['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst]
    if audio: cmd += ['-i', audio, '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '192k', '-af', 'apad', '-t', f'{dur:.3f}']   # nunca -shortest: áudio velho cortaria o vídeo
    subprocess.run(cmd + ['-c:v', 'copy', '-movflags', '+faststart', out], check=True)
    ev = next((f for f in (os.path.join(tmp, f'c{c:03d}.mp4.events.json') for c in range(len(corr))) if os.path.exists(f)), None)
    if ev: shutil.copy(ev, out + '.events.json')
    shutil.rmtree(tmp, ignore_errors=True); limpa(guarda)
    say(f'pronto: {out}  ({time.time() - t0:.0f}s)')

def sorted_opts(r): return [r[i:i + 2] for i in range(0, len(r), 2)]
def arq_sha(f):
    try: return hashlib.sha1(open(f, 'rb').read()).hexdigest()
    except OSError: return ''
def quadros(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip().strip(',')
    return int(r) if r.isdigit() else -1
def impressao(html, fps, nf, tmp, say):
    if not re.fullmatch(r'[\w-]+\.html', html): return None
    f = os.path.join(tmp, 'impressao.json'); r = subprocess.run(['node', 'pipeline/impressao.mjs', html, f, '--fps', f'{fps:g}'], cwd=ROOT, capture_output=True, text=True, encoding='utf-8', errors='replace')
    say((r.stdout.strip().splitlines() or ['impressão: sem resposta'])[-1])
    try: d = json.load(open(f, encoding='utf-8'))
    except (OSError, ValueError): return None
    return d if len(d['quadros']) == nf else say(f'impressão com {len(d["quadros"])} quadros, vídeo com {nf}: render completo')
def pedacos(nf, P, cortes, fps):   # [(1º quadro, fim)] de até P quadros, recomeçando em cada tomada (cortes em quadros de 30 da página)
    ini = sorted({0} | {i for i in (math.ceil(c * fps / 30 - 1e-9) for c in cortes) if 0 < i < nf})
    return [(i, min(i + P, b)) for a, b in zip(ini, ini[1:] + [nf]) for i in range(a, b, P)]
def corridas(pd, falta, fps, chunk, jobs):   # índices vizinhos num Chrome só; o Chrome trava depois de ~900 quadros
    total = sum(pd[i][1] - pd[i][0] for i in falta); L = chunk * fps
    if total <= 800 * jobs: L = max(L, math.ceil(total / (jobs * 2)))   # poucas corridas longas
    L = min(L, 800); corr = []
    for i in falta:
        if corr and corr[-1][-1] == i - 1 and pd[i][1] - pd[corr[-1][0]][0] <= L: corr[-1].append(i)
        else: corr.append([i])
    return corr
def prova(pag, arq, usa, pd, fps, rest, tmp, say):   # desenha de novo até 6 quadros do que vai ser reaproveitado e compara: a impressão esqueceu algo = render completo
    from PIL import Image, ImageChops, ImageStat
    L = [i for i, u in enumerate(usa) if u]; L = L[::max(1, len(L) // 6)][:6]; d = os.path.join(tmp, 'prova'); op = [x for k in ('--scale',) if k in rest for x in (k, rest[rest.index(k) + 1])]
    meios = {i: (pd[i][1] - pd[i][0]) // 2 for i in L}; ts = [(pd[i][0] + meios[i]) / fps for i in L]
    r = subprocess.run(['node', f'{SKILL}/scripts/render.mjs', pag, '--still', ','.join(f'{t:.6f}' for t in ts), d] + op, cwd=ROOT, capture_output=True, text=True, encoding='utf-8', errors='replace')
    novos = sorted((f for f in (os.listdir(d) if os.path.isdir(d) else []) if f.endswith('.png')), key=lambda n: float(re.search(r'([\d.]+)s\.png', n).group(1)))
    if len(novos) != len(L): say('prova dos pedaços guardados não rodou: render completo'); return False
    for i, t, n in zip(L, ts, novos):
        v = os.path.join(tmp, f'v{i}.png'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{meios[i] / fps:.6f}', '-i', arq[i], '-frames:v', '1', v], check=False)
        if not os.path.exists(v): return False
        A, B = (Image.open(x).convert('RGB').resize((135, 240), Image.BOX) for x in (v, os.path.join(d, n))); m = max(ImageStat.Stat(ImageChops.difference(A, B)).mean)
        if m > 5: say(f'prova: o pedaço guardado de {t:.1f} s não bate com a página (diferença {m:.1f}): render completo'); return False
    say(f'prova: {len(L)} quadros guardados conferidos com a página'); return True
def limpa(guarda, teto=6e9):   # fora do git; apaga os mais antigos acima de 6 GB
    L = sorted(((os.path.getmtime(f), os.path.getsize(f), f) for f in (os.path.join(guarda, n) for n in os.listdir(guarda)) if os.path.isfile(f)), reverse=True); s = 0
    for _, t, f in L:
        s += t
        if s > teto:
            try: os.remove(f)
            except OSError: pass

def meio(x):   # Math.round do navegador (24/12, EP64): o round do Python leva 1110,5 a 1110 e a impressão contava 1111 = nada reaproveitado
    return math.floor(x + .5)
def duration(html):   # igual ao ep-core.js: DUR = (round((END+OFF)*30)+24)/30
    nome = os.path.splitext(os.path.basename(html))[0]; m = None if nome.startswith('longo-') else re.search(r'ep(\w+)\.html', html)
    base = f'ep{m.group(1)}' if m else nome   # longo-*.html (16:9): cfg de mesmo nome, mesmo com "ep" no id (ex.: longo-repolho)
    cfg = open(os.path.join(ROOT, f'{base}.cfg.js'), encoding='utf-8').read()
    m = re.search(r"carregarPlano\('([^']+)'\)", cfg)   # vídeo de cinema (skill cinema-3d): END vem do plano
    END = json.load(open(os.path.join(ROOT, m.group(1)), encoding='utf-8'))['fim'] if m else float(re.search(r'END: ([\d.]+)', cfg).group(1))
    m = re.search(r'OFF: ?([\d.]+)', cfg)
    OFF = float(m.group(1)) if m else 0.3
    c = re.search(r'cauda: (\d+)', cfg)   # mesma cauda do ep-core.js e do build.py
    return (meio((END + OFF) * 30) + (int(c.group(1)) if c else 24)) / 30

def kill(p):   # mata o node e o Chrome filho dele
    try:
        if os.name == 'nt': subprocess.run(['taskkill', '/F', '/T', '/PID', str(p.pid)], capture_output=True)
        else: import signal; os.killpg(os.getpgid(p.pid), signal.SIGKILL)
    except Exception: pass
    try: p.wait(10)
    except Exception: pass

if __name__ == '__main__': main()
