"""Portão da voz (20/12, R33): nenhuma pausa longa no meio de uma fala. Uso, na pasta projeto/, com o python do .venv-qwen
(tem o faster-whisper):  python ../ferramentas/conferir_voz.py NN [audio/nNN.mp3]
Transcreve a faixa montada (Whisper small, CPU), casa as palavras com as falas do audio/nsNN.json e, para cada pausa >= 0,6 s,
olha a fala da última palavra antes e da primeira depois: se for a mesma fala, a pausa de cena (ou um corte errado) caiu no
meio da frase -> ERRO e sai com código 1. Também avisa troca de fala sem pausa. Sem faster-whisper: AVISO e sai 0.
Por que: EP59 ("crescer | oito vezes", "dos | leitões") e EP60 ("pesa | um quilo e quatrocentos") saíram com a pausa
no meio da frase e ninguém viu antes do Bruno."""
import sys, os, re, json, subprocess, difflib, unicodedata
GRAVA = '--pal' in sys.argv; sys.argv = [v for v in sys.argv if v != '--pal']   # --pal: mede o PAL do cfg pela voz (o aplicar_tempos chama)
nn = sys.argv[1]; mp3 = sys.argv[2] if len(sys.argv) > 2 else f'audio/n{nn}.mp3'
try:
    import numpy as np
    from faster_whisper import WhisperModel
except ImportError:
    print('AVISO conferir_voz: sem faster-whisper neste python (use o do .venv-qwen); voz não conferida'); sys.exit(0)
falas = json.load(open(f'audio/ns{nn}.json', encoding='utf-8'))
norm = lambda t: re.sub(r'[^a-z0-9 ]+', ' ', ''.join(c for c in unicodedata.normalize('NFKD', t.lower()) if not unicodedata.combining(c))).split()
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
segs, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(x, language='pt', word_timestamps=True, beam_size=5)
hyp = [(t, w.start, w.end, w.word.strip()) for s in segs for w in s.words for t in norm(w.word)]
ref = [(t, i) for i, f in enumerate(falas) for t in norm(f)]
fala_de = {}
for b in difflib.SequenceMatcher(None, [r[0] for r in ref], [h[0] for h in hyp], autojunk=False).get_matching_blocks():
    for k in range(b.size): fala_de[b.b + k] = ref[b.a + k][1]
log = subprocess.run(['ffmpeg', '-i', mp3, '-af', 'silencedetect=n=-38dB:d=0.6', '-f', 'null', '-'], capture_output=True, text=True).stderr
P = list(zip([float(v) for v in re.findall(r'silence_start: (-?[\d.]+)', log)], [float(v) for v in re.findall(r'silence_end: ([\d.]+)', log)]))
# respiro natural na pontuação: a gravação do ElevenLabs não tem nenhum >= 0,6 s dentro da fala (medido no EP56/58/59 originais);
# a voz provisória (Qwen) respira mais, até ~0,8 s. Sem pontuação antes, qualquer pausa >= 0,6 s dentro da fala é erro.
LIM_PONT = 0.6 if os.path.exists(f'audio/n{nn}_elevenlabs_original.mp3') else 0.9
erros = 0
for a, b in P:
    antes = [k for k in fala_de if hyp[k][2] <= a + .1]; depois = [k for k in fala_de if hyp[k][1] >= b - .1]
    if not antes or not depois: continue
    i, j = fala_de[max(antes)], fala_de[min(depois)]
    ka = max(k for k in range(len(hyp)) if hyp[k][2] <= a + .1)
    pont = hyp[ka][3][-1:] in '.,;:?!…'   # pausa depois de pontuação: pode ser respiro natural da voz
    if i == j and (not pont or b - a >= LIM_PONT):
        ctx = lambda k0, k1: ' '.join(h[3] for h in hyp[max(0, k0):k1])
        erros += 1
        print(f'ERRO voz EP{nn}: pausa de {b - a:.2f} s em {a:.2f} s no MEIO da fala {i + 1}: "...{ctx(ka - 3, ka + 1)} | {ctx(ka + 1, ka + 4)}..."')
# PAL FORA DA VOZ (21/12, 4ª revisão do EP60 F-1: o PAL da fala 4 no cfg estava 0,3–0,7 s adiantado — "metade" 26,93 × 27,64 na voz — e a
# modal entrou antes da palavra; o portão MODAL ANTES DA PALAVRA confia no PAL). Cada palavra do PAL do epNN.cfg.js (início da palavra, s
# depois do T da fala) × o início da mesma palavra no Whisper desta faixa: PAL adiantado > 0,25 s (a tela entra antes da voz) ou atrasado
# > 0,40 s = ERRO. Margem: o Whisper erra o início em ~0,1–0,2 s; o revisor mediu 0,3–0,7 s. Refazer o PAL pela voz (aplicar_tempos/alinhar).
pal_erros = 0
try:
    cfg = open(os.environ.get('PZ_VOZ_CFG') or f'ep{nn}.cfg.js', encoding='utf-8').read()   # PZ_VOZ_CFG: teste do portão com outro cfg
    T_ = json.loads(re.search(r'\bT:\s*(\[[^\]]*\])', cfg).group(1)); PAL = json.loads(re.search(r'\bPAL:\s*(\[\[.*?\]\])\s*,', cfg).group(1))
except Exception as x: T_, PAL = None, None; print(f'INFO voz EP{nn}: sem T/PAL legível no ep{nn}.cfg.js ({x}): PAL FORA DA VOZ pulado')
if T_ and PAL:
    # token do ref -> (fala, palavra do texto separada por espaço), como o PAL conta
    tok_w = []
    for i, f in enumerate(falas):
        for w, pal in enumerate(f.split()): tok_w += [(i, w)] * len(norm(pal))
    ini = {}
    for b in difflib.SequenceMatcher(None, [r[0] for r in ref], [h[0] for h in hyp], autojunk=False).get_matching_blocks():
        for k in range(b.size):
            iw = tok_w[b.a + k] if b.a + k < len(tok_w) else None
            if iw and iw not in ini and (b.a + k == 0 or tok_w[b.a + k - 1] != iw):
                _, tv, te, _ = hyp[b.b + k]   # silêncio medido inteiro dentro da palavra, logo no começo: ela começa no fim dele (24/12, EP65: Whisper "Cada" em 54,72 e a faixa muda de 54,78 a 55,47)
                ini[iw] = next((fim for ini_s, fim in P if ini_s - .1 < tv < fim < te), tv)
    piores = []
    for (i, w), tv in ini.items():
        if i >= len(PAL) or i >= len(T_) or w >= len(PAL[i]) or PAL[i][w] is None: continue
        tp = T_[i] + PAL[i][w]; d = tp - tv
        if d < -.25 or d > .40: piores.append((abs(d), i, w, tp, tv, d))
    if GRAVA:   # palavra reconhecida fica no tempo do Whisper; as outras ficam como estavam, sem passar da vizinha
        for (i, w), tv in ini.items():
            if i < len(PAL) and i < len(T_) and w < len(PAL[i]): PAL[i][w] = round(max(0, tv - T_[i]), 2)
        for i, L in enumerate(PAL):
            for w in range(len(L) - 2, -1, -1):   # a estimada cede à medida: não passa da seguinte
                if (i, w) not in ini and L[w] > L[w + 1]: L[w] = L[w + 1]
            for w in range(1, len(L)):
                if L[w] < L[w - 1]: L[w] = L[w - 1]
        cfg = re.sub(r'\bPAL: \[\[.*?\]\]\s*,', lambda _: f'PAL: {json.dumps(PAL)},', cfg, count=1)
        open(f'ep{nn}.cfg.js', 'w', encoding='utf-8').write(cfg); print(f'voz EP{nn}: PAL medido pela voz em {len(ini)} palavras'); sys.exit(0)
    for _, i, w, tp, tv, d in sorted(piores, key=lambda x: (x[1], x[2])):
        pal_erros += 1
        print(f'ERRO voz EP{nn}: PAL FORA DA VOZ: fala {i} palavra "{falas[i].split()[w]}" no PAL em {tp:.2f} s e na voz em {tv:.2f} s ({"adiantado" if d < 0 else "atrasado"} {abs(d):.2f} s; máx 0,25 adiantado e 0,40 atrasado): refazer o PAL pela voz')
    print(f'voz EP{nn}: PAL conferido em {len(ini)} palavras pela voz, {pal_erros} fora')
erros += pal_erros
mudas = [i for i in range(len(falas) - 1) if not any(fala_de.get(k) == i for k in fala_de)]
if mudas: print(f'AVISO voz EP{nn}: fala(s) {[i + 1 for i in mudas]} sem palavra reconhecida (conferir no ouvido)')
print(f'voz EP{nn}: {len(P)} pausas >= 0,6 s, {erros - pal_erros} no meio de fala, {pal_erros} PAL fora da voz' + (' -> REPROVADA' if erros else ' -> ok'))
sys.exit(1 if erros else 0)
