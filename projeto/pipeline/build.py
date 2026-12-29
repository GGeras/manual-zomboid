#!/usr/bin/env python3
"""Manual Zomboid — pipeline de episódio (um comando faz tudo).

Uso:  python3 pipeline/build.py NN [etapas...]
Fluxo recomendado:  1) build.py NN rascunho   (fatos + áudio + inspeção + prévia ~5 min)  ->  Jose aprova  ->  2) build.py NN
Etapas (padrão = todas, nesta ordem):
  fatos   confere os fatos do jogo usados (pipeline/fatos.json)
  audio   susto + narração + transições + música ambiente + sons do jogo  -> audio/finalNN.wav
  render  renderiza a animação (epNN.html)                                 -> rawNN.mp4   (~25 min)
  final   logo (abertura, canto, cartão final) + áudio                     -> out/Video NN - Nome/video.mp4
  check   confere duração, áudio e quadros                                 (look.py)
  capa    quadro limpo da cena + título + gancho + logo                    -> capa.jpg
  post    título, descrição e tags do YouTube, legendas do Reels e TikTok  -> instrucoes.txt, legendas.pt_BR.srt

Entrada: epNN.ep.json (manifesto), epNN.cfg.js, epNN.js, narração em audio/.
"""
import sys, os, re, json, glob, subprocess, shutil
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
SKILL = os.environ.get('SKILL', os.path.expanduser('~/.cache/motionmaxxing'))
SR, FPS, OFF, TAIL = 48000, 30, 1.3, 2.2
# PADRÃO DE VOLUME (Jose, 04/12) — tabela em canal/padrao-audio.md. LUFS; pico em dBTP.
VOL = dict(final=-16.0, final_min=-17.0, final_max=-15.0, pico_max=-1.5, curto_max=-12.0, voz=-20.0, abertura=-24.0, musica=-33.0, musica_min=-36.0, musica_max=-33.0)
ep = sys.argv[1]; stages = sys.argv[2:] or ['fatos', 'audio', 'revisar', 'render', 'final', 'video', 'check', 'capa', 'catalogo', 'post']
MAN = json.load(open(f'ep{ep}.ep.json', encoding='utf-8'))
cfg = open(f'ep{ep}.cfg.js', encoding='utf-8').read()
_off = re.search(r'\bOFF:\s*([\d.]+)', cfg); OFF = float(_off.group(1)) if _off else OFF   # a página usa EP.OFF: a voz tem de entrar no mesmo instante
# sem abertura (Bruno 25/12): do EP67 em diante, igual ao ep-core.js (EP.semAbertura); sem som, sem susto e sem logo de entrada
_sa = re.search(r'\bsemAbertura:\s*(true|false)', cfg); SEM_ABERTURA = _sa.group(1) == 'true' if _sa else ep.isdigit() and 67 <= int(ep) < 90
T = json.loads(re.search(r'T: (\[[^\]]*\])', cfg).group(1)); END = float(re.search(r'END: ([\d.]+)', cfg).group(1))
SC = re.findall(r'\{ at: (\d+)(, red: true)?', cfg)
if f'ep{ep}.voz.js' in open(f'ep{ep}.html', encoding='utf-8').read():   # sincronia palavra x voz (modais e cortes)
    subprocess.run([sys.executable, 'pipeline/ancoras.py', ep], check=True)
F = [round((t + OFF) * FPS) for t in T]; C = lambda i: F[i] - 3
_cd = re.search(r'cauda: (\d+)', cfg); CAUDA = int(_cd.group(1)) if _cd else 24   # quadros depois da última fala (EP.cauda no cfg)
DUR = (round((END + OFF) * FPS) + CAUDA) / FPS; TOTAL = DUR + TAIL
OUT = f'out/Video {ep} - {MAN["nome"]}'; os.makedirs(OUT, exist_ok=True)
run = lambda *a, **k: subprocess.run(list(a), check=True, **k)
db = lambda g: 10 ** (g / 20)

def load(f):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()
def find(folder, name):
    hits = [p for p in glob.glob(f'assets/{folder}/**/*', recursive=True) if os.path.splitext(os.path.basename(p))[0].lower() == name.lower()]
    if not hits:
        # rascunho num PC sem os sons novos do personagem (PZ_FALTA_SOM_OK=1, ligado pelo .bat): segue sem o som e avisa. No final nunca.
        if folder == 'sfx' and os.environ.get('PZ_FALTA_SOM_OK') == '1': print(f'AVISO: som "{name}" não está em assets/sfx — rascunho segue SEM ele'); return None
        sys.exit(f'ERRO: "{name}" não existe em assets/{folder} (veja o índice na pasta de referências)')
    return sorted(hits, key=lambda p: p.endswith('.ogg'))[0]
def when(t):  # número = segundos no vídeo final | {"c": i, "dt": s} = corte da frase i | {"f": i, "dt": s} = início da frase i | + "k": fração da cena
    if isinstance(t, (int, float)): return float(t)
    i = t['c'] if 'c' in t else t['f']; base = C(i) if 'c' in t else F[i]
    # "k" (25/11): fração da cena, igual ao len * k do epNN.js — o som acompanha a ação quando a voz muda de tamanho
    L = ((C(i + 1) if i + 1 < len(F) else round(DUR * FPS)) - C(i)) if 'k' in t else 0
    return (base + t.get('k', 0) * L) / FPS + t.get('dt', 0)

def medir(f=None, x=None):
    """volume de um arquivo ou de um buffer: I (integrado), S (maior janela de 3 s) e pico verdadeiro"""
    ent = ['-i', f] if f else ['-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-']
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-v', 'verbose', *ent, '-vn', '-af', 'ebur128=peak=true:framelog=verbose', '-f', 'null', '-'],
                       input=None if f else x.astype(np.float32).tobytes(), capture_output=True).stderr.decode('utf-8', 'replace')
    corte = r.rfind('Summary:'); num = lambda p: float(re.search(p, r[corte:]).group(1))
    S = [float(v) for v in re.findall(r' S:\s*(-?[\d.]+)', r[:corte])]
    return dict(I=num(r'I:\s+(-?[\d.]+) LUFS'), S=max(S, default=-70.0), pico=num(r'Peak:\s+(-?[\d.]+) dBFS'))

def da_cena():   # 20/12 (linha K): com EP.sfxDaCena (cfg/js) ou "sfxDaCena": true no ep.json, os sons de ação saem da cena (som() do kit)
    js = ''.join(open(f, encoding='utf-8').read() for f in (f'ep{ep}.cfg.js', f'ep{ep}.js') if os.path.exists(f))
    return MAN.get('sfxDaCena') is True or bool(re.search(r'sfxDaCena\s*[:=]\s*true', js))
def ambiente(e):   # o que fica no ep.json com o som pela cena: cama de ambiente (loop "ate", nome ambient*, ou {"ambiente": true})
    o = e[3] if len(e) > 3 else {}
    return 'ate' in o or bool(o.get('ambiente')) or e[0].lower().startswith('ambient')
def lista_sfx():   # mesmo formato do ep.json: ["nome", tempo, dB, {opções}]; tempo em número = segundos no vídeo
    base = MAN.get('sfx', [])
    if not da_cena(): return base, False
    print('sons pela cena: node pipeline/sons_cena.mjs', ep, flush=True)
    r = subprocess.run(['node', 'pipeline/sons_cena.mjs', ep]); f = f'{OUT}/sons.json'
    sons = json.load(open(f, encoding='utf-8')) if r.returncode == 0 and os.path.exists(f) else []
    if not sons:
        print(f'AVISO: sfxDaCena ligado mas a cena não deu sons ({"sons_cena.mjs falhou" if r.returncode else "sons.json vazio"}): usando os sfx do ep.json (tempo fixo, podem escorregar com a voz)')
        return base, False
    amb = [e for e in base if ambiente(e)]
    acao = [[s['id'], float(s['t']), s.get('db', -18), dict(s.get('o') or {}, causa=s.get('causa'), T=s.get('T'))] for s in sons]
    print(f'sons pela cena: {len(acao)} da cena (sons.json) + {len(amb)} de ambiente do ep.json; {len(base) - len(amb)} sfx de ação do ep.json ignorados')
    return amb + acao, True

def st_audio():
    N = int(TOTAL * SR); z = lambda: np.zeros((N, 2), np.float32)
    def put(buf, x, t, g=1.0):
        s = int(t * SR); e = min(N, s + len(x))
        if s < N and e > s: buf[s:e] += x[:e - s] * g
    base, vo, sfx, mus = z(), z(), z(), z()
    # 14/12: abertura sem susto (animacoes.js aberturaFogueira): fogueira, grilos e página do livro, sons do jogo (pipeline/abertura_som.py)
    nova = os.path.exists(f'ep{ep}.js') and 'aberturaFogueira' in open(f'ep{ep}.js', encoding='utf-8').read()
    if SEM_ABERTURA: pass
    elif nova:                                                # 14/12 (Bruno: "som da abertura muito alto, o início fica fraco"): a abertura fica 4 LU abaixo da voz
        ab = load('assets/base/abertura-fogueira.wav'); put(base, ab, 0, db(VOL['abertura'] - medir(x=ab)['I']))
    else: put(base, load('assets/base/scare.wav'), 0)
    fala = load(MAN['vo']); put(vo, fala, OFF, db(VOL['voz'] - medir(x=fala)['I']))   # toda voz entra no mesmo nível ("vo_db" antigo não vale mais)
    W, B = load('assets/base/whoosh.wav'), load('assets/base/boom.wav')
    for k, (at, red) in enumerate(SC):
        if k == 0: continue
        t = C(int(at)) / FPS; put(base, W, t - .12, .22)
        if red: put(base, B, t, .35)
    put(base, B, DUR, .32)                                    # batida do cartão final
    CUTS_S = [C(int(at)) / FPS for k, (at, red) in enumerate(SC) if k]
    REL = []; ns = MAN['vo'].replace('audio/n', 'audio/ns').rsplit('.', 1)[0] + '.json'; FRASES = json.load(open(ns, encoding='utf-8')) if os.path.exists(ns) else []
    SFX, CENA_SONS = lista_sfx()
    for e in SFX:                                              # ["nome", tempo, dB, {opções}]
        fp = find('sfx', e[0])
        if fp is None: continue
        x = load(fp); x /= (np.abs(x).max() + 1e-9); t = when(e[1]); o = e[3] if len(e) > 3 else {}
        if 'trim' in o: x = x[int(o['trim'][0] * SR):int(o['trim'][1] * SR)]
        if 'ate' in o:                                         # repete em loop até o tempo "ate"
            L = max(1, int((when(o['ate']) - t) * SR)); x = np.tile(x, (L // len(x) + 2, 1))[:L]
        elif not o.get('livre'):                               # trava de segurança: som não atravessa a troca de cena (use "livre": true para permitir)
            nxt = min([c for c in CUTS_S if c > t + .05] + [TOTAL]); L = int((nxt - t + .12) * SR)
            if len(x) > L: x = x[:L]; o = dict(o, fout=max(o.get('fout', .05), .25))
        x = x.copy(); fi, fo = int(o.get('fin', .01) * SR), int(o.get('fout', .05) * SR)
        if fi: x[:fi] *= np.linspace(0, 1, fi)[:, None]
        if fo and fo < len(x): x[-fo:] *= np.linspace(1, 0, fo)[:, None]
        put(sfx, x, t, db(e[2]))
        k = max([i for i, (at, red) in enumerate(SC) if C(int(at)) / FPS <= t] or [0]); fr = max([i for i in range(len(T)) if F[i] / FPS <= t + .05] or [0])
        REL.append(f'{t:6.2f}s  cena {k:<2} frase {fr:<2}  {e[0]:<26} {e[2]:>4} dB  {len(x) / SR:4.1f}s   "{FRASES[fr][:44] if fr < len(FRASES) else ""}"' + (f'  causa: {o["causa"]}' if o.get('causa') else ''))
    open(f'{OUT}/sons.txt', 'w', encoding='utf-8').write('SONS DO JOGO — quando toca, em qual cena e frase\n\n' + '\n'.join(REL) + '\n')
    apr = json.load(open('assets/music/aprovadas.json', encoding='utf-8')) if os.path.exists('assets/music/aprovadas.json') else {}
    if MAN.get('musica') and apr.get(MAN['musica'], {}).get('status') != 'aprovada': print(f'AVISO: música "{MAN["musica"]}" ainda não foi ouvida/aprovada pelo Jose (assets/music/aprovadas.json)')
    if MAN.get('musica'):                                      # cama de música ambiente do jogo, nivelada e abaixo da voz
        name = MAN['musica']
        x = load(find('music', name)); x = x[int(MAN.get('musica_inicio', 0) * SR):]
        L = N - int(OFF * SR); x = np.tile(x, (L // len(x) + 2, 1))[:L].copy()
        nivel = float(np.clip(MAN.get('musica_lufs', VOL['musica']), VOL['musica_min'], VOL['musica_max']))
        g = db(nivel - medir(x=x)['I'])                          # mede o trecho usado, não a faixa inteira
        fi, fo = int(1.5 * SR), int(1.8 * SR); x[:fi] *= np.linspace(0, 1, fi)[:, None]; x[-fo:] *= np.linspace(1, 0, fo)[:, None]
        put(mus, x, OFF, g)
    else:
        d = load('assets/base/drone.wav'); d = np.tile(d, (N // len(d) + 2, 1))[:N]
        tt = np.arange(N) / SR; mus = d * (np.clip(np.minimum((tt - OFF) / 1.5, (TOTAL - tt) / 1.0), 0, 1)[:, None] * .10)
    env = np.abs(vo).max(1); k = int(.12 * SR); env = np.convolve(env, np.ones(k) / k, 'same'); talk = np.clip((env - .02) / .12, 0, 1)
    mix = base + vo + sfx * (1 - talk * .55)[:, None] + mus * (1 - talk * .40)[:, None]
    m = float(np.abs(mix).max())
    if m > .95: mix *= .95 / m
    tmp = f'audio/_pre{ep}.wav'
    run('ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', tmp, input=mix.astype(np.float32).tobytes())
    def nivelar(g):                                           # ganho no vídeo inteiro + limitador (teto de pico)
        run('ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', f'volume={g:.2f}dB,alimiter=limit=0.80:level=false', '-ar', str(SR), f'audio/final{ep}.wav')
        return medir(f'audio/final{ep}.wav')
    g = VOL['final'] - medir(tmp)['I']; m = nivelar(g)
    if abs(m['I'] - VOL['final']) > .3: g += VOL['final'] - m['I']; m = nivelar(g)    # o limitador come um pouco: corrige uma vez
    os.remove(tmp)
    print(f'audio: {TOTAL:.2f}s  volume final {m["I"]:.1f} LUFS (ganho {g:+.1f} dB)  trecho mais alto {m["S"]:.1f}  pico {m["pico"]:.1f} dBTP  música={MAN.get("musica") or "drone"}  sons={len(SFX)}{" (da cena)" if CENA_SONS else ""}')
    if not VOL['final_min'] <= m['I'] <= VOL['final_max']: print(f'AVISO: volume final fora do padrão ({VOL["final_min"]} a {VOL["final_max"]} LUFS)')
    if m['S'] > VOL['curto_max']: print(f'AVISO: trecho de 3 s acima do padrão (máximo {VOL["curto_max"]} LUFS)')
    if m['pico'] > VOL['pico_max']: print(f'AVISO: pico acima do padrão (máximo {VOL["pico_max"]} dBTP)')

def _fps_final():   # 60 fps: padrão do EP 62 em diante (Bruno 22/12) ou 'fps: 60' no epNN.cfg.js; episódio antigo fica em 30
    import re
    f = f'ep{ep}.cfg.js'; m = re.search(r'^\s*fps:\s*(\d+)', open(f, encoding='utf-8').read(), re.M) if os.path.exists(f) else None
    return int(m.group(1)) if m else 60 if ep.isdigit() and 62 <= int(ep) < 90 else 30
FPS_FINAL = _fps_final()

def st_render():
    run(sys.executable, 'pipeline/render_par.py', f'ep{ep}.html', f'raw{ep}.mp4', '--preset', 'medium', '--crf', '17', '--grain', '0.025', *(['--fps', str(FPS_FINAL)] if FPS_FINAL != 30 else []),
        stdout=open(f'log{ep}.txt', 'w'), stderr=subprocess.STDOUT)
    print('render: ok')

def st_previa():   # rascunho rápido (360p = 1/3 da resolução, 15 fps) para aprovar antes do render final
    run(sys.executable, 'pipeline/render_par.py', f'ep{ep}.html', f'{OUT}/previa.mp4', '--scale', os.environ.get('PZ_PREVIA_ESCALA', '0.3334'), '--fps', '15', '--preset', 'veryfast', '--crf', '28',
        '--audio', f'audio/final{ep}.wav', stdout=open(f'log{ep}_previa.txt', 'w'), stderr=subprocess.STDOUT)
    print('prévia:', f'{OUT}/previa.mp4')

def st_inspecao():
    run('node', 'pipeline/inspect.mjs', ep)

def st_revisar():   # portões (Bruno, 20/12): voz, quadro, saltos e roteiro; ERRO reprova e o build para aqui (canal/portoes.md)
    run(sys.executable, '../ferramentas/revisar.py', ep)

def st_video():   # 21/12: portão do VÍDEO renderizado (luz, pulo, brilho, kicker medidos no mp4, não na página); ERRO para o build aqui
    v = f'{OUT}/video.mp4' if 'final' in stages else f'{OUT}/previa.mp4'
    if os.environ.get('PZ_ETAPA') == 'previa' and os.path.exists(f'{OUT}/sobrou.txt'): os.environ['PZ_REVISAR_AVISO'] = '1'   # prévia liberada com pendências
    run(sys.executable, '../ferramentas/revisar.py', ep, '--video', v)

def st_fatos():   # todo episódio novo precisa dizer quais fatos do jogo usa (pipeline/fatos.json) e de onde vieram
    base = json.load(open('pipeline/fatos.json', encoding='utf-8')); ids = MAN.get('fatos', [])
    falta = [i for i in ids if i not in base['fatos']]
    if not ids: print('AVISO: manifesto sem "fatos" (ids de pipeline/fatos.json) — confira as regras do roteiro antes de gerar a voz')
    if falta: sys.exit(f'ERRO: fatos sem cadastro/fonte em pipeline/fatos.json: {falta}')
    for i in ids: f = base['fatos'][i]; print(f'  fato {i}: {f["texto"]}  [{f["build"]}]  fonte: {f["fonte"]}')
    # fidelidade visual: episódio novo usa os modelos do jogo (EP.pz) e todo item citado usa o ícone original
    import re
    cfg = open(f'ep{ep}.cfg.js', encoding='utf-8').read() if os.path.exists(f'ep{ep}.cfg.js') else ''; js = open(f'ep{ep}.js', encoding='utf-8').read() if os.path.exists(f'ep{ep}.js') else ''
    if int(ep) >= 11 and not re.search(r'\bpz:\s*true', cfg): print('AVISO: cfg sem "pz: true" — personagens, zumbis e veículos devem ser os modelos do jogo (pz.js)')
    idx = set(json.load(open('assets/items/index.json'))) if os.path.exists('assets/items/index.json') else set()
    usados = sorted(set(re.findall(r"Item_\w+", cfg + js))); ruins = [n for n in usados if idx and n not in idx]
    if ruins: sys.exit(f'ERRO: ícone de item não existe em assets/items: {ruins} (procure o nome certo em assets/items/index.json)')
    if os.path.exists('assets/items/itens.js'):   # H.item com o id do jogo ('Base.Hammer'): tem que estar no mapa (pipeline/pz/itens_icones.py)
        mapa = open('assets/items/itens.js', encoding='utf-8').read(); ruins = [n for n in sorted(set(re.findall(r"\.items?\(\s*\w+\s*,\s*'(\w+\.\w+)'", cfg + js))) if '"%s"' % n not in mapa]
        if ruins: sys.exit(f'ERRO: item do jogo sem ícone em assets/items/itens.js: {ruins} (python ferramentas/dados_jogo/buscar.py <nome>)')
    decl = re.search(r'itens:\s*\[([^\]]*)\]', cfg); decl = set(re.findall(r"Item_\w+", decl.group(1))) if decl else set()
    falta3d = [n for n in set(re.findall(r"icon3d\(\s*['\"](Item_\w+)", js)) if n not in decl]
    if falta3d: sys.exit(f'ERRO: ícones usados na cena 3D precisam estar em EP.itens no cfg: {falta3d}')
    if usados: print('  itens do jogo:', ', '.join(usados))

def st_final():
    if not os.path.isdir('assets/logo/intro'): run(sys.executable, 'pipeline/logo_frames.py')
    if os.path.exists(f'{OUT}/video.mp4'):                    # guarda a versão anterior (nunca sobrescreve)
        os.makedirs(f'{OUT}/versoes', exist_ok=True); n = len(os.listdir(f'{OUT}/versoes')) + 1; shutil.move(f'{OUT}/video.mp4', f'{OUT}/versoes/video_v{n}.mp4')
    D = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'raw{ep}.mp4']))
    fc = (f"[0:v]tpad=stop_mode=clone:stop_duration={TAIL}[v0];[v0][1:v]overlay=36:36:enable='between(t,{OFF},{D})'[v1];"
          "[v1][3:v]overlay=eof_action=pass[v2];[v2][2:v]overlay=eof_action=pass,format=yuv420p[v]")
    if SEM_ABERTURA or os.path.exists(f'ep{ep}.js') and 'aberturaFogueira' in open(f'ep{ep}.js', encoding='utf-8').read():   # 14/12: na abertura nova o emblema já vem na capa do manual (sem o logo solto por cima)
        fc = fc.replace("[v1][3:v]overlay=eof_action=pass[v2]", "[v1]null[v2]")
    run('ffmpeg', '-loglevel', 'error', '-y', '-i', f'raw{ep}.mp4', '-i', 'assets/logo/icone-132.png',
        '-framerate', '30', '-itsoffset', str(D), '-i', 'assets/logo/outro/%03d.png',
        '-framerate', '30', '-itsoffset', '0.78', '-i', 'assets/logo/intro/%03d.png', '-i', f'audio/final{ep}.wav',
        '-filter_complex', fc, '-map', '[v]', '-map', '4:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-maxrate', '12M' if FPS_FINAL == 60 else '8M', '-bufsize', '24M' if FPS_FINAL == 60 else '16M', '-profile:v', 'high', '-r', str(FPS_FINAL),   # entrega: limite útil de Shorts/Reels/TikTok (1080x1920, 30 fps, ~8 Mbps); acima disso as redes recomprimem
        '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', f'{OUT}/video.mp4')
    print('final:', f'{OUT}/video.mp4')

def st_check():
    # G3 (20/12): o look.py genérico reprova "end hold" > 1,4 s, mas o cartão final do canal (logo_frames.py: outro de 66 quadros,
    # animação nos 12 primeiros) fica parado de propósito TAIL − 12/30 = 1,8 s. Limite = esse parado + 0,2 s: o G3 só reprova se o
    # fim ficar parado mais que o cartão (ex.: cena congelada antes do logo ou cartão maior que o TAIL).
    hold = TAIL - 12 / FPS + 0.2
    r = subprocess.run([sys.executable, f'{SKILL}/scripts/look.py', f'{OUT}/video.mp4', '--expect', f'{TOTAL:.2f}', '--expect-audio', '--hold-warn', f'{hold:.2f}'], capture_output=True, text=True)
    print('\n'.join((r.stdout + r.stderr).strip().splitlines()[-9:]))

def st_capa():
    # padrão antigo (3 quadros do vídeo) desligado: a capa oficial é a v5 (canal/padrao-capas.md), feita pelo gerador de capas.
    # Para o padrão antigo, só se o manifesto pedir: "capa_antiga": true.
    if MAN.get('capa_antiga'): run(sys.executable, 'pipeline/cover.py', ep, OUT)
    else: print('capa: v5 (canal/padrao-capas.md) — o build não gera mais as 3 opções com quadros do vídeo')

def st_catalogo():
    # regra do Jose (04/12): no render FINAL, junto da capa, o que é novo/mudado vai para a Central "para revisão" (antes | depois).
    # Falha (sem chave, sem internet) não derruba o vídeo: avisa e segue.
    r = subprocess.run([sys.executable, '../plataforma/scripts/catalogo_mudancas.py', ep])
    if r.returncode: print(f'AVISO: catálogo não subiu por inteiro. Rodar de novo: python plataforma/scripts/catalogo_mudancas.py {ep}')

def st_post():
    run(sys.executable, 'pipeline/post.py', ep, OUT)

ST = {'catalogo': st_catalogo, 'fatos': st_fatos, 'audio': st_audio, 'previa': st_previa, 'inspecao': st_inspecao, 'revisar': st_revisar, 'video': st_video, 'render': st_render, 'final': st_final, 'check': st_check, 'capa': st_capa, 'post': st_post}
if stages == ['rascunho']: stages = ['fatos', 'audio', 'revisar', 'previa', 'video']   # 20/12: o portão (revisar) inclui a inspeção   # passo 1: conferir antes de gastar 25 min de render
# só a prévia pode sair com pendências de cena (revisao_limite.py); com render ou final no pedido, o portão segue fechado
if 'previa' in stages and not {'render', 'final'} & set(stages): os.environ['PZ_ETAPA'] = 'previa'
else: os.environ.pop('PZ_ETAPA', None)
if 'post' in stages: run(sys.executable, 'pipeline/post.py', ep, '--conferir')   # 24/12: texto de publicação errado barra antes do render, não depois
for s in stages: ST[s]()
