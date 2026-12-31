"""Portão único do episódio (Bruno, 20/12: "acabe com os erros repetidos"). Roda TODAS as conferências automáticas e reprova
(código 1) se houver ERRO. O build.py chama na etapa `revisar`: antes da prévia (rascunho) e antes do render final. Sem passar, não renderiza.
Uso, na pasta projeto/:  python ../ferramentas/revisar.py NN
  PZ_REVISAR_AVISO=1  lista os erros mas não reprova (só para destravar uma prévia de teste; nunca no final)

  PZ_REVISAR_TUDO=1   roda os portões de quadro/voz mesmo com o roteiro reprovado (normal: o roteiro barra antes, em < 2 s)
  PZ_REVISAR_SEM_CACHE=1  roda tudo de novo, mesmo o que já passou com os mesmos arquivos
  PZ_ETAPA=previa         (o build.py põe na prévia) depois de 2 revisões medidas, erro só de cena não barra a PRÉVIA: ela sai com a
                          lista do que sobrou (revisao_limite.py; sobrou.txt). Roteiro e voz sempre barram; o final nunca passa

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
  5. vídeo    ferramentas/medir_video.py --ep NN: mede o VÍDEO renderizado, não a página (NOITE CLARA NO VÍDEO, LUZ PULOU NO VÍDEO, PISCA NO VÍDEO,
              BRILHO FORA DO PADRÃO, KICKER SUMIU NO VÍDEO); usa o luz_video.json e o kicker.json que o luz e o tela gravam no passo acima
Saída: out/Video NN - Nome/revisao.txt (só os ERROS e a contagem de aceitos e avisos) e revisao_completa.txt (tudo, com os motivos).
Exceção só pelo "aceitos" do epNN.ep.json, com o motivo.
Sem placa de vídeo, com 4 núcleos ou mais (nuvem), os portões rodam juntos (27/12: ~28 min em fila). PZ_JOBS=1 força a fila.
"""
import sys, os, re, json, subprocess, time, glob, hashlib
from concurrent.futures import ThreadPoolExecutor
nn = sys.argv[1]
AQUI = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.join(os.path.dirname(AQUI), 'projeto'); os.chdir(PROJ)
man = json.load(open(f'ep{nn}.ep.json', encoding='utf-8')); OUT = f'out/Video {nn} - {man["nome"]}'; os.makedirs(OUT, exist_ok=True)
if '--video' in sys.argv:   # 5. portão do vídeo renderizado (depois do encode): seção "video" no revisao.txt, ERRO reprova
    vi = sys.argv[sys.argv.index('--video') + 1:]; vid = os.path.abspath(vi[0]) if vi and not vi[0].startswith('--') else os.path.abspath(f'{OUT}/previa.mp4')
    r = subprocess.run([sys.executable, os.path.join(AQUI, 'medir_video.py'), '--ep', nn, vid], capture_output=True, text=True, encoding='utf-8', errors='replace', env=dict(os.environ, PYTHONUTF8='1'))
    txt = (r.stdout + r.stderr).strip(); import severidade as SV
    ne, txt = SV.aplica('video', len(re.findall(r'^ERRO', txt, re.M)), txt); ne = ne or (1 if r.returncode not in (0, 1) else 0)
    cab = f'VÍDEO {os.path.basename(vid)} — {time.strftime("%d/%m %H:%M")}: ' + ('APROVADO' if ne == 0 else f'{ne} ERRO(S): REPROVADO (corrigir e renderizar de novo, ou declarar em aceitos do ep.json, com motivo)')
    for arq in ('revisao.txt', 'revisao_completa.txt'):
        try: rv = open(f'{OUT}/{arq}', encoding='utf-8').read().split('\n===== video =====')[0].rstrip('\n') + '\n'
        except OSError: rv = ''
        open(f'{OUT}/{arq}', 'w', encoding='utf-8').write(rv + f'\n===== video =====\n{cab}\n{txt}\n')
    print(txt); print(cab)
    sys.exit(0 if ne == 0 or os.environ.get('PZ_REVISAR_AVISO') else 1)
QWEN = os.environ.get('PZ_QWEN_PY', '')   # python com o faster-whisper (.venv-qwen do instalar.bat): procura subindo as pastas (worktree incluso)
d = PROJ
while not os.path.exists(QWEN) and os.path.dirname(d) != d: d = os.path.dirname(d); QWEN = os.path.join(d, '.venv-qwen', 'Scripts', 'python.exe')
if not os.path.exists(QWEN): QWEN = sys.executable   # sem faster-whisper o conferir_voz só avisa
env = dict(os.environ, PYTHONUTF8='1')
# placa de vídeo ligada sozinha, como no env.sh e no previa.bat (22/12, EP61: chamado direto, o Chrome desenhava no processador e a revisão levava
# uns 19 min; só o quadro caiu de 311 s para 75 s). PZ_GPU=0 = só processador
def placa():
    if 'PZ_GPU' in env: return env['PZ_GPU'] != '0'
    cmd = ['powershell', '-NoProfile', '-Command', "(Get-CimInstance Win32_VideoController).Name -join ' + '"] if os.name == 'nt' else ['nvidia-smi', '--query-gpu=name', '--format=csv,noheader']
    try: return bool(re.search(r'NVIDIA|AMD|Radeon|Arc|Intel|Iris|UHD', subprocess.run(cmd, capture_output=True, text=True, errors='replace', timeout=20).stdout, re.I))
    except (OSError, subprocess.TimeoutExpired): return False
if placa(): env['PZ_GPU'] = '1'
else: env.pop('PZ_GPU', None)   # os portões só olham se a variável existe
print('desenho dos portões: ' + ('placa de vídeo' if 'PZ_GPU' in env else 'processador'), flush=True)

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
MOTOR = ['tomada.js', 'engine.js', 'ep3d.js', 'ep-core.js', 'cenarios.js', 'animacoes.js', 'cena.js', 'pz.js', 'luzmapa.js', 'luz.js', 'empunhar.js', 'mundo.js', 'fluido.js', 'elenco.js', 'combate.js', 'expressoes.js', 'extra/clima2.js']
CHAVE = {
    'roteiro': sha(sorted(glob.glob(f'../roteiros/ep{nn}-*.md')) + [f'ep{nn}.cfg.js', f'ep{nn}.ep.json', f'ep{nn}.tomadas.json', f'ep{nn}.js', NS,
                   'pipeline/fatos.json', 'catalogo/catalogo.json', '../ferramentas/conferir_roteiro.py', '../ferramentas/validar.py',
                   '../ferramentas/decupagem.py', '../ferramentas/armadilhas.py', '../ferramentas/armadilhas.json', '../info-validada/nomes-ptbr.md', f'out/tts{nn}.txt'] + sorted(glob.glob(f'{OUT}/sons.json')) + sorted(glob.glob('../roteiros/ep*.md'))),
    'voz': sha([man['vo'], NS, '../ferramentas/conferir_voz.py', f'ep{nn}.cfg.js']) + ('' if QWEN != sys.executable else ':sem-whisper'),   # sem faster-whisper o OK não vale
    'quadro': sha(EPF + MOTOR + ['pipeline/inspect.mjs']),
    'saltos': sha(EPF + MOTOR + ['pipeline/saltos.mjs']),
}
# portões extras de quadro (21/12): cada um é um .mjs que imprime linhas 'ERRO …' e sai 1; entra sozinho quando o arquivo existe
# teste08 (P12, 22/12): o saltos.mjs de novo com as tomadas × 0,8 (--08), cache próprio
EXTRA = [(p, f, a) for p, f, a in (('tela', 'pipeline/tela.mjs', []), ('carga', 'pipeline/carga.mjs', []), ('cena', 'pipeline/cena_portoes.mjs', []),
                                   ('luz', 'pipeline/luz_portoes.mjs', []), ('vivo', 'pipeline/vivo.mjs', []), ('casa', 'pipeline/casa.mjs', []), ('teste08', 'pipeline/saltos.mjs', ['--08'])) if os.path.exists(f)]
for p, f, a in EXTRA: CHAVE[p] = sha(EPF + MOTOR + [f]) + ''.join(a)
# a voz só depende dos tempos do cfg (título, cor e modal mudam sem mexer nela)
_tm = ''.join(m.group(0) for m in re.finditer(r'\b(OFF|T|END|PAL|pausas):\s*(\[.*\]|[\d.]+)', open(f'ep{nn}.cfg.js', encoding='utf-8').read()))
CHAVE['voz'] = sha([man['vo'], NS, '../ferramentas/conferir_voz.py']) + hashlib.sha1(_tm.encode()).hexdigest()[:8] + ('' if QWEN != sys.executable else ':sem-whisper')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import revisao_parcial as RP, revisao_saida as RS, severidade as SV
COMPLETA = os.environ.get('PZ_REVISAR_COMPLETA') == '1' or os.environ.get('PZ_REVISAR_SEM_CACHE') == '1'
SCRIPT = {'quadro': 'pipeline/inspect.mjs', 'saltos': 'pipeline/saltos.mjs', **{p: f for p, f, _ in EXTRA}}
IMP = None; QUEBROU = set()
def conta(c, t): n = len(re.findall(r'^\s+[\d.]+ s · pose', t, re.M)) + len(re.findall(r'^ERRO', t, re.M)); return n or (0 if c == 0 else 1)
def le_texto(p, t):   # o inspect escreve o relatório em arquivo
    try: return open(f'{OUT}/inspecao/relatorio.txt', encoding='utf-8').read() if p == 'quadro' else t
    except OSError: return t
def quebrou(p, c, saida):   # estouro de tempo não é resultado: não vai para o cache nem lê relatório velho
    if c and re.search(r'TimeoutError|Timeout \d+ ?ms exceeded', saida): QUEBROU.add(p); return True
    return False
def medir(p, cmd):   # mede tudo, só as tomadas que mudaram ou nada (revisao_parcial.py)
    g = CACHE.get(p) or {}; oque, x = ('tudo', 'revisão completa') if COMPLETA else RP.decide(p, g, assinatura(p), IMP)
    if oque == 'igual': DO_CACHE.add(p); print(f'  [{p}] guardado: nenhuma tomada mudou desde {g.get("quando")}', flush=True); return (p, g['erros'], g.get('texto', ''))
    if oque == 'tudo':
        print(f'  [{p}] mede tudo ({x})', flush=True); c, t = roda(p, cmd)
        if quebrou(p, c, t): return (p, 1, t)
        t = le_texto(p, t); return (p, conta(c, t), t)
    fx, mud, velho = x; print(f'  [{p}] mede só T{", T".join(map(str, mud))}', flush=True)
    c, t = roda(p, cmd + ([f'{min(a for a, _ in fx):.2f}', f'{max(b for _, b in fx):.2f}'] if p == 'saltos' else []), {'PZ_FAIXAS': ','.join(f'{a:.2f}-{b:.2f}' for a, b in fx)})
    if quebrou(p, c, t): return (p, 1, t)
    if c not in (0, 1): return (p, 1, le_texto(p, t))
    t = RP.junta(IMP, le_texto(p, t), mud, velho, g.get('quando')); return (p, conta(0, t), t)
CACHE_F = f'{OUT}/revisao_cache.json'
try: CACHE = {} if os.environ.get('PZ_REVISAR_SEM_CACHE') == '1' else json.load(open(CACHE_F, encoding='utf-8'))
except (OSError, ValueError): CACHE = {}
DO_CACHE = set()
# portão demorado: "aceitos" novo não refaz a medida (revisao_saida.reaplica); os rápidos (saltos, carga, cena, casa) medem de novo
LENTOS = ('quadro', 'tela', 'luz', 'vivo'); ACE = man.get('aceitos') or []
for p in LENTOS:
    g = CACHE.get(p)
    if not g or 'aceitos' not in g or g['aceitos'] == ACE: continue
    usa = p in SCRIPT and 'aceitos' in open(SCRIPT[p], encoding='utf-8').read()   # portão que não lê aceitos fica como está
    r = RS.reaplica(g.get('texto', ''), g['erros'], g['aceitos'], ACE) if usa else (g.get('texto', ''), g['erros'])
    if r is None: del CACHE[p]
    else: g.update(texto=r[0], erros=r[1], aceitos=ACE)
def assinatura(p):
    """o que, mudando, faz o portão medir tudo (a imagem fica por conta da impressão digital)"""
    fixo = [SCRIPT[p], f'ep{nn}.tomadas.json']
    if p not in LENTOS: return sha(fixo + [f'ep{nn}.ep.json'])
    cab = ''
    if p == 'luz':   # o luz lê o cabeçalho do roteiro; o resto do roteiro chega a ele pelo tomadas.json
        for a in sorted(glob.glob(f'../roteiros/ep{nn}-*.md')):
            m = re.match(r'---\r?\n(.*?)\r?\n---', open(a, encoding='utf-8').read(), re.S); cab += m.group(1) if m else ''
    ficha = json.dumps({k: v for k, v in man.items() if k != 'aceitos'}, sort_keys=True, ensure_ascii=False)
    return sha(fixo) + hashlib.sha1((ficha + cab).encode('utf-8')).hexdigest()[:12]
def cache(p):   # resultado guardado, só se o portão passou com os mesmos insumos
    c = CACHE.get(p)
    if not (c and c.get('hash') == CHAVE[p]) or COMPLETA and p != 'voz': return None   # reprovação também fica guardada: mesmos arquivos = mesmo resultado
    DO_CACHE.add(p); print(f'  [{p}] {str(c["erros"]) + " ERRO(S)" if c["erros"] else "OK"} (cache de {c.get("quando", "?")})', flush=True)
    return (p, c['erros'], f'(cache: mesmos arquivos da revisão de {c.get("quando", "?")}; PZ_REVISAR_SEM_CACHE=1 roda de novo)\n' + c.get('texto', ''))

res = []   # (portão, erros, texto)
T0 = time.time(); print(f'revisar EP{nn}:', flush=True)
# 1. roteiro: texto e tempos (< 1 s); o validar.py (6 s) roda junto. Roteiro reprovado: para aqui, nem abre o Chrome
DECUP = ('cabeçalho sem', 'sem decupagem', 'sem decisão ou motivo', 'tomada(s) para', 'ID fora do catálogo', 'perguntar:', 'sem as tomadas aprovadas')
# tempos do cfg × voz (21/12, EP60: a cena foi afinada com T 0,25 s depois do que o previa.bat grava; o build reprovou 6 portões).
# Com out/ttsNN.txt (saída do tts_rascunho), o cfg tem de estar com os T que o aplicar_tempos grava: 1ª fala igual, as outras − 0,25 s
def tempos_voz():
    real = f'audio/n{nn}.tempos.txt'   # voz real do ElevenLabs: os tempos dela valem, não os da provisória
    try: tt = open(real if os.path.exists(f'audio/n{nn}_elevenlabs.mp3') and os.path.exists(real) else f'out/tts{nn}.txt', encoding='utf-8').read()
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
def barrados(t): return len([l for l in t.splitlines() if l.startswith('ERRO') and SV.barra(l)])
# sons da cena (kit, sfxDaCena): gera o sons.json ANTES do roteiro, senão o roteiro confere sons velhos (21/12: SOM CRUZA O CORTE
# e SOM SEM VARIANTE passaram no revisar e só apareceram no build)
if man.get('sfxDaCena') or re.search(r'sfxDaCena\s*:\s*true', open(f'ep{nn}.cfg.js', encoding='utf-8').read()):
    roda('sons', ['node', 'pipeline/sons_cena.mjs', nn]); IMP = RP.le(f'{OUT}/impressao.json')
    CHAVE['roteiro'] = sha(sorted(glob.glob(f'../roteiros/ep{nn}-*.md')) + [f'ep{nn}.cfg.js', f'ep{nn}.ep.json', f'ep{nn}.tomadas.json', f'ep{nn}.js', NS,
                       'pipeline/fatos.json', 'catalogo/catalogo.json', '../ferramentas/conferir_roteiro.py', '../ferramentas/validar.py',
                       '../ferramentas/decupagem.py', '../ferramentas/armadilhas.py', '../ferramentas/armadilhas.json', '../info-validada/nomes-ptbr.md', f'out/tts{nn}.txt'] + sorted(glob.glob(f'{OUT}/sons.json')) + sorted(glob.glob('../roteiros/ep*.md')))
with ThreadPoolExecutor(3) as ex:
    rc = cache('roteiro')
    if rc: er = barrados(rc[2])
    else:
        fval = ex.submit(roda, 'validar', [sys.executable, '../ferramentas/validar.py', '--ep', nn])
        c, txt = roda('roteiro', [sys.executable, '../ferramentas/conferir_roteiro.py', nn]); er = barrados(txt) + (c not in (0, 1))
    if er and not (os.environ.get('PZ_REVISAR_AVISO') or os.environ.get('PZ_REVISAR_TUDO')):
        res.append(roteiro(fval))
        for p in ['voz', 'quadro', 'saltos'] + [p for p, _, _ in EXTRA]: res.append((p, -1, 'não rodou: o roteiro reprovou antes (PZ_REVISAR_TUDO=1 roda mesmo assim)'))
    else:
        # 2. voz (Whisper, CPU, 4 threads) EM PARALELO com 3. quadro e depois 4. saltos (Chrome, um de cada vez: os dois juntos
        # disputam a GPU e ficam mais lentos que em fila; medido no EP60, 20/12: fila 84 s × juntos 92 s × tudo em série 99 s)
        vc = cache('voz')
        fv = None if vc else ex.submit(roda, 'voz', [QWEN, '../ferramentas/conferir_voz.py', nn], {'OMP_NUM_THREADS': os.environ.get('PZ_VOZ_THREADS', '4')})
        fila = [('quadro', ['node', 'pipeline/inspect.mjs', nn]), ('saltos', ['node', 'pipeline/saltos.mjs', nn])]
        for p, f, a in EXTRA:
            if p == 'teste08' and not COMPLETA and IMP: continue
            fila.append((p, ['node', f, nn] + a))
        # sem placa e com núcleos sobrando, os portões rodam juntos, os demorados primeiro; com placa, em fila (disputam a GPU)
        jobs = int(os.environ.get('PZ_JOBS') or (1 if 'PZ_GPU' in env else min(3, max(1, (os.cpu_count() or 2) - 1))))
        print(f'  portões: {jobs} de cada vez', flush=True)
        feito = {}
        with ThreadPoolExecutor(jobs) as juntos:
            ordem = sorted(fila, key=lambda x: (('luz', 'tela', 'quadro', 'vivo').index(x[0]) if x[0] in LENTOS else 9)) if jobs > 1 else fila
            futuros = {p: juntos.submit(medir, p, cmd) for p, cmd in ordem}
            for p, cmd in fila: feito[p] = futuros[p].result()
        for p, cmd in fila:   # estourou o tempo por dividir a máquina: roda de novo sozinho
            if p in QUEBROU and jobs > 1: print(f'  [{p}] estourou o tempo: de novo, sozinho', flush=True); QUEBROU.discard(p); feito[p] = medir(p, cmd)
        q, sl = feito['quadro'], feito['saltos']
        for p, f, a in EXTRA: res.append(feito[p] if p in feito else (p, 0, 'INFO: teste 0,8 fica para a revisão completa (final.bat ou PZ_REVISAR_COMPLETA=1)'))
        if not vc: cv, tv = fv.result(); vc = ('voz', len(re.findall(r'^ERRO', tv, re.M)) + (cv not in (0, 1)), tv)
        res[len(res) - len(EXTRA):len(res) - len(EXTRA)] = [rc or roteiro(fval), vc, q, sl]
print(f'  total {time.time() - T0:.0f} s', flush=True)
# grava o cache: só o que rodou agora (o que veio do cache fica como estava)
for p, e, t in res:
    if e >= 0 and p not in DO_CACHE and p not in QUEBROU and not t.startswith('INFO: teste 0,8 fica'):
        CACHE[p] = dict(hash=CHAVE[p], erros=e, texto=t, quando=time.strftime('%d/%m %H:%M'), **({'script': assinatura(p), 'imp': IMP, 'aceitos': ACE} if p in SCRIPT and IMP else {}))
try: json.dump(CACHE, open(CACHE_F, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
except OSError as x: print(f'AVISO: cache não gravado ({x})')

def classifica(p, e, t):   # só dado, voz, corte, atravessar e som barram (severidade.py); validar.py reprovado continua barrando
    extras = [l for l in t.split('--- validar.py --ep ---')[-1].splitlines() if l.startswith('ERRO')] if p == 'roteiro' else []
    n, t = SV.aplica(p, e, t, extras); return (p, n, t)
res = [classifica(*r) for r in res]
tot = sum(max(0, e) for _, e, _ in res)
cab = f'REVISÃO AUTOMÁTICA — EP{nn} ({man["nome"]}) — {time.strftime("%d/%m %H:%M")}\n' + \
      '\n'.join(f'  {p:8} {"fica para a revisão completa (final)" if t.startswith("INFO: teste 0,8 fica") else ("OK (cache)" if p in DO_CACHE else "OK") if e == 0 else "NÃO RODOU" if e < 0 else f"{e} ERRO(S)"}' for p, e, t in res) + \
      f'\n{"APROVADA" if tot == 0 else "REPROVADA: corrigir os ERROS (ou declarar em aceitos do ep.json, com motivo) e rodar de novo"}\n'
open(f'{OUT}/revisao_completa.txt', 'w', encoding='utf-8').write(cab + ''.join(f'\n===== {p} =====\n{t}\n' for p, _, t in res))
curto = RS.resumo(cab, res)
import revisao_limite as RL
libera, nota = RL.decide(OUT, res, DO_CACHE, QUEBROU, os.environ.get('PZ_ETAPA'))
curto += nota
open(f'{OUT}/revisao.txt', 'w', encoding='utf-8').write(curto)
print(curto[:12000])
if libera: print(nota)
sys.exit(0 if tot == 0 or libera or os.environ.get('PZ_REVISAR_AVISO') else 1)
