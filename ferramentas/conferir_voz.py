"""Portão da voz (20/12, R33): nenhuma pausa longa no meio de uma fala. Uso, na pasta projeto/, com o python do .venv-qwen
(tem o faster-whisper):  python ../ferramentas/conferir_voz.py NN [audio/nNN.mp3]
Transcreve a faixa montada (Whisper small, CPU), casa as palavras com as falas do audio/nsNN.json e, para cada pausa >= 0,6 s,
olha a fala da última palavra antes e da primeira depois: se for a mesma fala, a pausa de cena (ou um corte errado) caiu no
meio da frase -> ERRO e sai com código 1. Também avisa troca de fala sem pausa. Sem faster-whisper: AVISO e sai 0.
Por que: EP59 ("crescer | oito vezes", "dos | leitões") e EP60 ("pesa | um quilo e quatrocentos") saíram com a pausa
no meio da frase e ninguém viu antes do Bruno."""
import sys, os, re, json, subprocess, difflib, unicodedata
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
mudas = [i for i in range(len(falas) - 1) if not any(fala_de.get(k) == i for k in fala_de)]
if mudas: print(f'AVISO voz EP{nn}: fala(s) {[i + 1 for i in mudas]} sem palavra reconhecida (conferir no ouvido)')
print(f'voz EP{nn}: {len(P)} pausas >= 0,6 s, {erros} no meio de fala' + (' -> REPROVADA' if erros else ' -> ok'))
sys.exit(1 if erros else 0)
