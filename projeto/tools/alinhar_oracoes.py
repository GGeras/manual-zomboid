# Alinha a voz por oração (pontuação) às pausas do áudio, sem modelo de IA, e mede cada palavra dentro do trecho (palavras_tempo).
# Uso: python tools/alinhar_oracoes.py audio/nNN.mp3 audio/nsNN.json  -> mostra as orações e grava audio/nNN.tempos.txt
import json, math, os, re, subprocess, sys, tempfile
if __package__: from .palavras_tempo import palavras, silabas
else: from palavras_tempo import palavras, silabas

def pausas(mp3):
    r = subprocess.run(['ffmpeg', '-i', mp3, '-af', 'silencedetect=n=-38dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    ev = [(k, float(v)) for k, v in re.findall(r'silence_(start|end): ([\d.]+)', r)]
    dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]))
    seg, t0 = [], 0.0
    for k, v in ev:
        if k == 'start':
            if v - t0 > .06: seg.append((t0, v))
        else: t0 = v
    if dur - t0 > .2: seg.append((t0, dur))
    return seg, dur

def alinhar(mp3, frases):
    """-> (frases [(ini, fim)], palavras por frase [[segundo absoluto]], orações [(ini, fim, frase, texto)])"""
    seg, dur = pausas(mp3)
    U = [(i, c) for i, f in enumerate(frases) for c in re.findall(r'[^.,:?!]+[.,:?!]*', f) if c.strip()]
    peso = [sum(silabas(w) for w in c.split()) for _, c in U]
    n, m = len(U), len(seg)
    vao = [seg[j + 1][0] - seg[j][1] for j in range(m - 1)] + [1.0]
    taxa = sum(b - a for a, b in seg) / sum(peso)                    # segundos por sílaba
    DS = 4 if m <= 4 * n else min(m, 8)   # oração longa sem vírgula (só ';') com a voz real picada em 5+ trechos: sem isso o alinhamento não fecha
    INF = 1e18; D = [[INF] * (m + 1) for _ in range(n + 1)]; B = {}; D[0][0] = 0
    for i in range(n + 1):
        for j in range(m + 1):
            if D[i][j] >= INF: continue
            for du in range(1, (3 if m * 3 >= n else n) + 1):   # fala medida sozinha e sem pausas: um trecho leva todas as orações
                for ds in range(1, DS + 1):
                    a, b = i + du, j + ds
                    if a > n or b > m: continue
                    d = seg[b - 1][1] - seg[j][0]
                    c = 3 * math.log(d / (sum(peso[i:a]) * taxa)) ** 2 * math.sqrt(sum(peso[i:a]) / 6)
                    c += .25 * (du - 1) + sum(vao[j:b - 1]) * 1.5                      # pausa longa no meio de um grupo custa
                    c += sum(.6 for k in range(i, a - 1) if U[k][0] != U[k + 1][0])    # duas falas sem pausa entre elas
                    if a < n: c -= vao[b - 1] * (2.0 if U[a - 1][0] != U[a][0] else .8)  # limite de fala cai na pausa longa
                    if D[i][j] + c < D[a][b]: D[a][b] = D[i][j] + c; B[a, b] = (i, j)
    grupos, p = [], (n, m)
    while p != (0, 0): q = B[p]; grupos.append((q, p)); p = q
    PAL = [[] for _ in frases]; F = [[None, None] for _ in frases]; O = []
    with tempfile.TemporaryDirectory() as tmp:
        for k, ((i, j), (a, b)) in enumerate(grupos[::-1]):
            t0, t1 = seg[j][0], seg[b - 1][1]; w = os.path.join(tmp, f'{k}.wav')
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(max(0, t0 - .04)), '-t', str(t1 - t0 + .08), '-i', mp3, w], check=True)
            med = palavras(w, ' '.join(c.strip() for _, c in U[i:a])); x = 0
            for fi, c in U[i:a]:
                nw = len(c.split()); ini, fim = max(0, t0 - .04) + med[x][1], max(0, t0 - .04) + med[x + nw - 1][2]; x += nw
                PAL[fi] += [round(float(max(0, t0 - .04) + med[x - nw + y][1]), 2) for y in range(nw)]
                if F[fi][0] is None: F[fi][0] = round(float(ini), 2)
                F[fi][1] = round(float(fim), 2); O.append((float(ini), float(fim), fi, c.strip()))
    return F, PAL, O

# 21/12 (4ª revisão do EP60, F-1): o PAL medido só pela energia saía 0,3-0,7 s adiantado (metade 26,93 × voz 27,64) e o portão confiava
# nele. Agora a palavra vem do Whisper (faster-whisper do .venv-qwen, o mesmo que o conferir_voz e os revisores usam), casada com o texto
# das falas; número dito ("sessenta" × "60") e palavra que o Whisper troca ficam no trecho dele, repartidos por sílaba; e o começo que
# cai em silêncio (o Whisper cola a palavra no fim da anterior depois de uma pausa) anda até a voz voltar. Cache em out/ (sha1 do mp3).
_WH = r"""
import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
segs, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(x, language='pt', word_timestamps=True, beam_size=5)
json.dump([(w.word.strip(), w.start, w.end) for s in segs for w in s.words], open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
"""

def _python_whisper():
    try:
        import faster_whisper  # noqa: F401
        return sys.executable
    except ImportError:
        pass
    q = os.environ.get('PZ_QWEN_PY', ''); d = os.path.dirname(os.path.abspath(__file__))
    while not os.path.exists(q) and os.path.dirname(d) != d: d = os.path.dirname(d); q = os.path.join(d, '.venv-qwen', 'Scripts', 'python.exe')
    return q if os.path.exists(q) else None

def _norm(t):
    import unicodedata
    t = ''.join(c for c in unicodedata.normalize('NFKD', t.lower()) if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9 ]+', ' ', t).split()

_U = 'zero um dois tres quatro cinco seis sete oito nove dez onze doze treze quatorze quinze dezesseis dezessete dezoito dezenove'.split()
_D = 'x x vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split()
_C = 'x cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos'.split()

def _extenso(n):
    if n < 20: return [_U[n]]
    if n < 100: return [_D[n // 10]] + (['e', _U[n % 10]] if n % 10 else [])
    if n == 100: return ['cem']
    if n < 1000: return [_C[n // 100]] + (['e'] + _extenso(n % 100) if n % 100 else [])
    return [str(n)]

def _tokens_voz(w, a, b):
    """palavra do Whisper -> [(token, ini, fim)]; número vira extenso ("60" -> sessenta, "25" -> vinte e cinco), repartido por sílaba"""
    ts = []
    for t in _norm(w):
        for p in re.findall(r'\d+|[a-z]+', t): ts += _extenso(int(p)) if p.isdigit() else [p]
    if not ts: return [('_', a, b)]
    sil = [silabas(t) for t in ts]; tot = sum(sil); acc = 0; out = []
    for t, k in zip(ts, sil): out.append((t, a + (b - a) * acc / tot, a + (b - a) * (acc + k) / tot)); acc += k
    return out

def palavras_voz(mp3, frases):
    """-> [[segundo absoluto em que cada palavra começa] por fala], ou None sem faster-whisper"""
    import hashlib, difflib
    py = _python_whisper()
    if not py: return None
    proj = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    sha = hashlib.sha1(open(mp3, 'rb').read()).hexdigest()[:16]; cache = os.path.join(proj, 'out', f'whisper_{sha}.json')
    if not os.path.exists(cache):
        os.makedirs(os.path.dirname(cache), exist_ok=True)
        with tempfile.TemporaryDirectory() as tmp:
            sc = os.path.join(tmp, 'wh.py'); open(sc, 'w', encoding='utf-8').write(_WH)
            subprocess.run([py, sc, os.path.abspath(mp3), cache], check=True, env=dict(os.environ, PYTHONUTF8='1', OMP_NUM_THREADS=os.environ.get('PZ_VOZ_THREADS', '4')))
    hyp = [x for w, a, b in json.load(open(cache, encoding='utf-8')) for x in _tokens_voz(w, a, b)]
    ref = [(t, i, k) for i, f in enumerate(frases) for k, w in enumerate(f.split()) for t in (_norm(w)[:1] or ['_'])]
    st = [None] * len(ref)
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, [r[0] for r in ref], [h[0] for h in hyp], autojunk=False).get_opcodes():
        if op == 'equal':
            for k in range(i2 - i1): st[i1 + k] = hyp[j1 + k][1]
        elif op == 'replace':                                 # "sessenta" × "60", "um quilo e quatrocentos" × "1 ,4kg": reparte o trecho por sílaba
            a, b = hyp[j1][1], hyp[j2 - 1][2]; sil = [silabas(ref[k][0]) for k in range(i1, i2)]; acc = 0
            for k in range(i1, i2): st[k] = a + (b - a) * acc / sum(sil); acc += sil[k - i1]
    # palavra a mais no texto (o Whisper não ouviu): entre as vizinhas, por sílaba
    for k in range(len(st)):
        if st[k] is None:
            a = next((st[j] for j in range(k - 1, -1, -1) if st[j] is not None), 0.0)
            b = next((st[j] for j in range(k + 1, len(st)) if st[j] is not None), a + .3)
            st[k] = a + (b - a) * .5
    # começo em silêncio: anda até a voz voltar (no máx. 1,2 s, sem passar da palavra seguinte)
    if __package__: from .palavras_tempo import _env
    else: from palavras_tempo import _env
    _, e, dt = _env(mp3)
    for k in range(len(st)):
        f = int(st[k] / dt); lim = min(len(e) - 1, int((st[k + 1] if k + 1 < len(st) else st[k] + 1.2) / dt), f + int(1.2 / dt))
        while f < lim and e[f] < .045: f += 1
        st[k] = f * dt
    # o portão PAL FORA DA VOZ (conferir_voz.py) casa o texto com o Whisper cru (sem o extenso) e aceita 0,25 s adiantado / 0,40 atrasado: com
    # a mesma conta (mesmos fios do revisar: PZ_VOZ_THREADS, 4), a palavra fica dentro de −0,20…+0,32 s do início que ele mede (o Whisper cola
    # a palavra depois da pausa no fim da anterior: o começo pela energia passava de 0,4 s; "e" × "é" caem no mesmo token)
    cru = [(t, a) for w, a, b in json.load(open(cache, encoding='utf-8')) for t in _norm(w)]
    rg = [(t, i, k) for i, f in enumerate(frases) for k, w in enumerate(f.split()) for t in _norm(w)]
    gate = {}
    for bl in difflib.SequenceMatcher(None, [r[0] for r in rg], [h[0] for h in cru], autojunk=False).get_matching_blocks():
        for k in range(bl.size):
            ik = rg[bl.a + k][1:]
            if ik not in gate and (bl.a + k == 0 or rg[bl.a + k - 1][1:] != ik): gate[ik] = cru[bl.b + k][1]
    for n, (t, i, k) in enumerate(ref):
        g = gate.get((i, k))
        if g is not None: st[n] = min(max(st[n], g - .2), g + .32)
    out = [[] for _ in frases]
    for (t, i, k), s in zip(ref, st): out[i].append(round(float(s), 2))
    return out

if __name__ == '__main__':
    mp3, ns = sys.argv[1], sys.argv[2]
    F, PAL, O = alinhar(mp3, json.load(open(ns, encoding='utf-8')))
    for a, b, i, c in O: print(f'{a:6.2f}-{b:6.2f}  {i:2d}  {c}')
    dur = pausas(mp3)[1]; out = re.sub(r'(_elevenlabs)?\.mp3$', '.tempos.txt', mp3)
    open(out, 'w').write(f'T: {json.dumps([0.0] + [f[0] for f in F[1:]])} END: {round(dur, 2)}\n'); print(open(out).read())
