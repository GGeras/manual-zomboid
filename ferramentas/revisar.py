"""Portão único do episódio (Bruno, 20/12: "acabe com os erros repetidos"). Roda TODAS as conferências automáticas e reprova
(código 1) se houver ERRO. O build.py chama na etapa `revisar`: antes da prévia (rascunho) e antes do render final. Sem passar, não renderiza.
Uso, na pasta projeto/:  python ../ferramentas/revisar.py NN
  PZ_REVISAR_AVISO=1  lista os erros mas não reprova (só para destravar uma prévia de teste; nunca no final)

  PZ_REVISAR_TUDO=1   roda os portões de quadro/voz mesmo com o roteiro reprovado (normal: o roteiro barra antes, em < 2 s)
  PZ_REVISAR_SEM_CACHE=1  roda tudo de novo, mesmo o que já passou com os mesmos arquivos

Cache (20/12): out/Video NN*/revisao_cache.json guarda, por portão, o sha1 dos arquivos que ele lê e o resultado. Portão com o mesmo
sha1 que já passou (0 erro) não roda de novo e aparece "OK (cache)" (ex.: final logo depois da prévia aprovada; ajuste só no js não
re-transcreve a voz). Reprovado sempre roda de novo.

Conferências (cada uma é um portão de canal/portoes.md), nesta ordem:
  1. roteiro  ferramentas/conferir_roteiro.py (modal com número não falado, palavra da modal fora da fala, modal com número no início
              da tomada, termo proibido, voz antes do fim da abertura, número sem fato, decupagem incompleta no epNN.tomadas.json, som
              sem causa) + ferramentas/validar.py --ep NN (fatos, catálogo; AVISO de decupagem do roteiro do episódio conta como ERRO aqui).
              Instantâneo: reprovado, para aqui (barra cedo).
  2. voz      ferramentas/conferir_voz.py: nenhuma pausa longa no MEIO de uma fala (R33). Whisper na CPU: roda EM PARALELO com 3 e 4.
  3. quadro   pipeline/inspect.mjs: personagem cortado/fora/escondido/atrás do título/escuro, modal cobrindo, objeto flutuando/afundando,
              atravessando móvel, texto vazando, luz fora do ambiente, vazio preto, chão liso, nada novo há 3 s, erro da página, LUZ/CERCA do console
  4. saltos   pipeline/saltos.mjs: troca de pose seca (R30)
  + tela, carga, cena, luz (pipeline/*.mjs, quando existem)
  + teste08  pipeline/saltos.mjs NN --08: TESTE 0,8 (P12, 22/12) — os mesmos portões com as tomadas × 0,8 (T, END, PAL e pausas do cfg);
             0 saltos e 0 erro (cada linha sai "ERRO … TESTE 0,8: …")
Depois do encode (21/12):  python ../ferramentas/revisar.py NN --video [arquivo.mp4]   (o build.py chama na etapa `video`, depois da prévia e do final)
  5. vídeo    ferramentas/medir_video.py --ep NN: mede o VÍDEO renderizado, não a página (NOITE CLARA NO VÍDEO, LUZ PULOU NO VÍDEO,
              BRILHO FORA DO PADRÃO, KICKER SUMIU NO VÍDEO); usa o luz_video.json e o kicker.json que o luz e o tela gravam no passo acima
Saída: out/Video NN - Nome/revisao.txt (o que o Claude lê e o Bruno vê). Exceção só pelo "aceitos" do epNN.ep.json, com o motivo.
"""
import sys, os, re, json, subprocess, time, glob, hashlib
from concurrent.futures import ThreadPoolExecutor
nn = sys.argv[1]
AQUI = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.join(os.path.dirname(AQUI), 'projeto'); os.chdir(PROJ)
man = json.load(open(f'ep{nn}.ep.json', encoding='utf-8')); OUT = f'out/Video {nn} - {man["nome"]}'; os.makedirs(OUT, exist_ok=True)
if '--video' in sys.argv:   # 5. portão do vídeo renderizado (depois do encode): seção "video" no revisao.txt, ERRO reprova
    vi = sys.argv[sys.argv.index('--video') + 1:]; vid = os.path.abspath(vi[0]) if vi and not vi[0].startswith('--') else os.path.abspath(f'{OUT}/previa.mp4')
    r = subprocess.run([sys.executable, os.path.join(AQUI, 'medir_video.py'), '--ep', nn, vid], capture_output=True, text=True, encoding='utf-8', errors='replace', env=dict(os.environ, PYTHONUTF8='1'))
    txt = (r.stdout + r.stderr).strip(); ne = len(re.findall(r'^ERRO', txt, re.M)) or (1 if r.returncode not in (0, 1) else 0)
    try: rv = open(f'{OUT}/revisao.txt', encoding='utf-8').read().split('\n===== video =====')[0].rstrip('\n') + '\n'
    except OSError: rv = ''
    cab = f'VÍDEO {os.path.basename(vid)} — {time.strftime("%d/%m %H:%M")}: ' + ('APROVADO' if ne == 0 else f'{ne} ERRO(S): REPROVADO (corrigir e renderizar de novo, ou declarar em aceitos do ep.json, com motivo)')
    open(f'{OUT}/revisao.txt', 'w', encoding='utf-8').write(rv + f'\n===== video =====\n{cab}\n{txt}\n'); print(txt); print(cab)
    sys.exit(0 if ne == 0 or os.environ.get('PZ_REVISAR_AVISO') else 1)
QWEN = os.environ.get('PZ_QWEN_PY', '')   # python com o faster-whisper (.venv-qwen do instalar.bat): procura subindo as pastas (worktree incluso)
d = PROJ
while not os.path.exists(QWEN) and os.path.dirname(d) != d: d = os.path.dirname(d); QWEN = os.path.join(d, '.venv-qwen', 'Scripts', 'python.exe')
if not os.path.exists(QWEN): QWEN = sys.executable   # sem faster-whisper o conferir_voz só avisa
env = dict(os.environ, PYTHONUTF8='1')

def roda(nome, cmd, mais=None):
    t = time.time(); r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='replace', env=dict(env, **(mais or {})))
    txt = '\n'.join(l for l in (r.stdout + '\n' + r.stderr).splitlines() if l.strip() and 'Warning' not in l and 'it/s]' not in l)
    print(f'  [{nome}] {time.time() - t:.0f} s, código {r.returncode}', flush=True); return r.returncode, txt

# cache por sha1 dos insumos de cada portão (arquivo que falta também entra na conta: quando aparecer, o portão roda de novo)
def sha(arqs):
    h = hashlib.sha1()
    for a in arqs:
        h.update(a.encode('utf-8') + b'\0')
        try: h.update(open(a, 'rb').read())
        except OSError: h.update(b'<falta>')
    return h.hexdigest()
NS = man['vo'].replace('audio/n', 'audio/ns').rsplit('.', 1)[0] + '.json'
EPF = [f'ep{nn}.js', f'ep{nn}.cfg.js', f'ep{nn}.ep.json', f'ep{nn}.tomadas.json', f'ep{nn}.html', f'ep{nn}.voz.js']
MOTOR = ['tomada.js', 'engine.js', 'ep3d.js', 'ep-core.js', 'cenarios.js', 'animacoes.js', 'cena.js', 'pz.js', 'luzmapa.js', 'luz.js', 'empunhar.js']
CHAVE = {
    'roteiro': sha(sorted(glob.glob(f'../roteiros/ep{nn}-*.md')) + [f'ep{nn}.cfg.js', f'ep{nn}.ep.json', f'ep{nn}.tomadas.json', f'ep{nn}.js', NS,
                   'pipeline/fatos.json', 'catalogo/catalogo.json', '../ferramentas/conferir_roteiro.py', '../ferramentas/validar.py',
                   '../ferramentas/decupagem.py', '../info-validada/nomes-ptbr.md', f'out/tts{nn}.txt'] + sorted(glob.glob(f'{OUT}/sons.json')) + sorted(glob.glob('../roteiros/ep*.md'))),
    'voz': sha([man['vo'], NS, '../ferramentas/conferir_voz.py', f'ep{nn}.cfg.js']) + ('' if QWEN != sys.executable else ':sem-whisper'),   # sem faster-whisper o OK não vale
    'quadro': sha(EPF + MOTOR + ['pipeline/inspect.mjs']),
    'saltos': sha(EPF + MOTOR + ['pipeline/saltos.mjs']),
}
# portões extras de quadro (21/12): cada um é um .mjs que imprime linhas 'ERRO …' e sai 1; entra sozinho quando o arquivo existe
# teste08 (P12, 22/12): o saltos.mjs de novo com as tomadas × 0,8 (--08), cache próprio
EXTRA = [(p, f, a) for p, f, a in (('tela', 'pipeline/tela.mjs', []), ('carga', 'pipeline/carga.mjs', []), ('cena', 'pipeline/cena_portoes.mjs', []),
                                   ('luz', 'pipeline/luz_portoes.mjs', []), ('teste08', 'pipeline/saltos.mjs', ['--08'])) if os.path.exists(f)]
for p, f, a in EXTRA: CHAVE[p] = sha(EPF + MOTOR + [f]) + ''.join(a)
CACHE_F = f'{OUT}/revisao_cache.json'
try: CACHE = {} if os.environ.get('PZ_REVISAR_SEM_CACHE') == '1' else json.load(open(CACHE_F, encoding='utf-8'))
except (OSError, ValueError): CACHE = {}
DO_CACHE = set()
def cache(p):   # resultado guardado, só se o portão passou com os mesmos insumos
    c = CACHE.get(p)
    if not (c and c.get('hash') == CHAVE[p] and c.get('erros') == 0): return None
    DO_CACHE.add(p); print(f'  [{p}] OK (cache de {c.get("quando", "?")})', flush=True)
    return (p, 0, f'(cache: mesmos arquivos da revisão de {c.get("quando", "?")}; PZ_REVISAR_SEM_CACHE=1 roda de novo)\n' + c.get('texto', ''))

res = []   # (portão, erros, texto)
T0 = time.time(); print(f'revisar EP{nn}:', flush=True)
# 1. roteiro: texto e tempos (< 1 s); o validar.py (6 s) roda junto. Roteiro reprovado: para aqui, nem abre o Chrome
DECUP = ('cabeçalho sem', 'sem decupagem', 'sem decisão ou motivo', 'tomada(s) para', 'ID fora do catálogo', 'perguntar:', 'sem as tomadas aprovadas')
# tempos do cfg × voz (21/12, EP60: a cena foi afinada com T 0,25 s depois do que o previa.bat grava; o build reprovou 6 portões).
# Com out/ttsNN.txt (saída do tts_rascunho), o cfg tem de estar com os T que o aplicar_tempos grava: 1ª fala igual, as outras − 0,25 s
def tempos_voz():
    try: tt = open(f'out/tts{nn}.txt', encoding='utf-8').read()
    except OSError: return ''
    m = re.search(r'T:\s*(\[[^\]]*\])\s*END:\s*([0-9.]+)', tt); c = re.search(r'\bT:\s*(\[[^\]]*\]),\s*END', open(f'ep{nn}.cfg.js', encoding='utf-8').read())
    if not (m and c): return ''
    v, t = json.loads(m.group(1)), json.loads(c.group(1)); esp = [v[0]] + [round(x - .25, 2) for x in v[1:]]
    if len(esp) != len(t) or any(abs(a - b) > .02 for a, b in zip(esp, t)):
        return f'ERRO roteiro: TEMPOS DO CFG ≠ VOZ: cfg T {t} × voz {esp} (rode python ../ferramentas/aplicar_tempos.py {nn} out/tts{nn}.txt e afine a cena com esses T)\n'
    return ''
def roteiro(fval):
    c2, txt2 = fval.result()
    dec = [l for l in txt2.splitlines() if l.startswith('AVISO:') and f'roteiros/ep{nn}-' in l and any(k in l for k in DECUP)]
    txt2 = '\n'.join(('ERRO decupagem (validar): ' + l[7:]) if l in dec else l for l in txt2.splitlines() if not re.search(r'roteiros/ep(?!' + nn + r'-)\d+', l))   # avisos de outros roteiros fora
    tv = tempos_voz()
    return ('roteiro', er + (c2 != 0) + len(dec) + bool(tv), tv + txt + '\n--- validar.py --ep ---\n' + txt2)
# sons da cena (kit, sfxDaCena): gera o sons.json ANTES do roteiro, senão o roteiro confere sons velhos (21/12: SOM CRUZA O CORTE
# e SOM SEM VARIANTE passaram no revisar e só apareceram no build)
if man.get('sfxDaCena') or re.search(r'sfxDaCena\s*:\s*true', open(f'ep{nn}.cfg.js', encoding='utf-8').read()):
    roda('sons', ['node', 'pipeline/sons_cena.mjs', nn])
    CHAVE['roteiro'] = sha(sorted(glob.glob(f'../roteiros/ep{nn}-*.md')) + [f'ep{nn}.cfg.js', f'ep{nn}.ep.json', f'ep{nn}.tomadas.json', f'ep{nn}.js', NS,
                       'pipeline/fatos.json', 'catalogo/catalogo.json', '../ferramentas/conferir_roteiro.py', '../ferramentas/validar.py',
                       '../ferramentas/decupagem.py', '../info-validada/nomes-ptbr.md', f'out/tts{nn}.txt'] + sorted(glob.glob(f'{OUT}/sons.json')) + sorted(glob.glob('../roteiros/ep*.md')))
with ThreadPoolExecutor(3) as ex:
    rc = cache('roteiro')
    if rc: er = 0
    else:
        fval = ex.submit(roda, 'validar', [sys.executable, '../ferramentas/validar.py', '--ep', nn])
        c, txt = roda('roteiro', [sys.executable, '../ferramentas/conferir_roteiro.py', nn]); er = len(re.findall(r'^ERRO', txt, re.M)) + (c not in (0, 1))
    if er and not (os.environ.get('PZ_REVISAR_AVISO') or os.environ.get('PZ_REVISAR_TUDO')):
        res.append(roteiro(fval))
        for p in ['voz', 'quadro', 'saltos'] + [p for p, _, _ in EXTRA]: res.append((p, -1, 'não rodou: o roteiro reprovou antes (PZ_REVISAR_TUDO=1 roda mesmo assim)'))
    else:
        # 2. voz (Whisper, CPU, 4 threads) EM PARALELO com 3. quadro e depois 4. saltos (Chrome, um de cada vez: os dois juntos
        # disputam a GPU e ficam mais lentos que em fila; medido no EP60, 20/12: fila 84 s × juntos 92 s × tudo em série 99 s)
        vc = cache('voz')
        fv = None if vc else ex.submit(roda, 'voz', [QWEN, '../ferramentas/conferir_voz.py', nn], {'OMP_NUM_THREADS': os.environ.get('PZ_VOZ_THREADS', '4')})
        q = cache('quadro')
        if not q:
            c, txt_q = roda('quadro', ['node', 'pipeline/inspect.mjs', nn])
            rel = open(f'{OUT}/inspecao/relatorio.txt', encoding='utf-8').read() if os.path.exists(f'{OUT}/inspecao/relatorio.txt') else txt_q
            m = re.search(r'(\d+) erro\(s\)', rel); q = ('quadro', int(m.group(1)) if m and c == 0 else max(1, int(m.group(1)) if m else 1), rel)
        sl = cache('saltos')
        if not sl:
            cs, ts = roda('saltos', ['node', 'pipeline/saltos.mjs', nn]); sl = ('saltos', 0 if cs == 0 else max(1, len(re.findall(r'^\s+[\d.]+ s · pose', ts, re.M)) + len(re.findall(r'^ERRO', ts, re.M))), ts)
        for p, f, a in EXTRA:
            x = cache(p)
            if not x: cx, tx = roda(p, ['node', f, nn] + a); x = (p, 0 if cx == 0 else max(1, len(re.findall(r'^ERRO', tx, re.M))), tx)
            res.append(x)
        if not vc: cv, tv = fv.result(); vc = ('voz', len(re.findall(r'^ERRO', tv, re.M)) + (cv not in (0, 1)), tv)
        res[len(res) - len(EXTRA):len(res) - len(EXTRA)] = [rc or roteiro(fval), vc, q, sl]
print(f'  total {time.time() - T0:.0f} s', flush=True)
# grava o cache: só o que rodou agora (o que veio do cache fica como estava)
for p, e, t in res:
    if e >= 0 and p not in DO_CACHE: CACHE[p] = dict(hash=CHAVE[p], erros=e, texto=t, quando=time.strftime('%d/%m %H:%M'))
try: json.dump(CACHE, open(CACHE_F, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
except OSError as x: print(f'AVISO: cache não gravado ({x})')

tot = sum(max(0, e) for _, e, _ in res)
cab = f'REVISÃO AUTOMÁTICA — EP{nn} ({man["nome"]}) — {time.strftime("%d/%m %H:%M")}\n' + \
      '\n'.join(f'  {p:8} {("OK (cache)" if p in DO_CACHE else "OK") if e == 0 else "NÃO RODOU" if e < 0 else f"{e} ERRO(S)"}' for p, e, _ in res) + \
      f'\n{"APROVADA" if tot == 0 else "REPROVADA: corrigir os ERROS (ou declarar em aceitos do ep.json, com motivo) e rodar de novo"}\n'
open(f'{OUT}/revisao.txt', 'w', encoding='utf-8').write(cab + ''.join(f'\n===== {p} =====\n{t}\n' for p, _, t in res))
print(cab)
for p, e, t in res:
    if e > 0: print(f'--- {p} ---\n' + '\n'.join(l for l in t.splitlines() if l.startswith(('ERRO', '  ')) or 'ERRO' in l[:12])[:4000])
sys.exit(0 if tot == 0 or os.environ.get('PZ_REVISAR_AVISO') else 1)
