"""Voz real (ElevenLabs) -> faixa do vídeo com as pausas de cena. Uso, na pasta projeto/:  python ../ferramentas/voz_pausas.py NN
Lê audio/nNN_elevenlabs_original.mp3 e audio/nsNN.json (as falas) e as pausas do epNN.ep.json. Corta cada fala SÓ num silêncio real
da gravação (silencedetect -38 dB, 0,18 s): entre os silêncios, escolhe os que deixam cada fala com a duração esperada pelas sílabas
e somam mais silêncio (programação dinâmica). Grava audio/nNN_elevenlabs.mp3 (= nNN.mp3), audio/nNN.cortes.json e audio/nNN.tempos.txt.
Por que (EP59, 20/12): o align.py contava sílabas e cortou "crescer | oito vezes" e "dos | leitões" sem silêncio nenhum ali;
a pausa de cena entrou no meio da frase."""
import sys, os, re, json, math, subprocess, shutil
sys.path.insert(0, 'tools')
from align import syl

def silencios(mp3):
    log = subprocess.run(['ffmpeg', '-i', mp3, '-af', 'silencedetect=n=-38dB:d=0.18', '-f', 'null', '-'], capture_output=True, text=True).stderr
    a = [float(v) for v in re.findall(r'silence_start: (-?[\d.]+)', log)]; b = [float(v) for v in re.findall(r'silence_end: ([\d.]+)', log)]
    dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]))
    ini = b[0] if a and a[0] <= .05 else 0.0; fim = a[-1] if len(a) > len(b) else dur
    return [(x, y) for x, y in zip(a, b) if x > .05 and y < dur - .05], max(0.0, ini), fim, dur

def cortes(mp3, frases, W=1.0):
    S, ini, fim, dur = silencios(mp3); m, n = len(frases), len(S); e = [syl(f) for f in frases]; tot = sum(e); INF = 1e18
    if n < m - 1: sys.exit(f'ERRO: {mp3} tem {n} silêncios para {m} falas (áudio incompleto ou de outro roteiro)')
    c = lambda t0, t1, i: W * math.log(max(t1 - t0, .05) / ((fim - ini) * e[i] / tot)) ** 2
    dp = [[INF] * n for _ in range(m)]; bk = [[-1] * n for _ in range(m)]
    for k in range(n): dp[0][k] = c(ini, S[k][0], 0) - (S[k][1] - S[k][0])
    for i in range(1, m - 1):
        for k in range(n):
            for j in range(k):
                if dp[i - 1][j] < INF and (v := dp[i - 1][j] + c(S[j][1], S[k][0], i) - (S[k][1] - S[k][0])) < dp[i][k]: dp[i][k], bk[i][k] = v, j
    ks = [min(range(n), key=lambda k: dp[m - 2][k] + c(S[k][1], fim, m - 1) if dp[m - 2][k] < INF else INF)]
    for i in range(m - 2, 0, -1): ks.append(bk[i][ks[-1]])
    seg, t = [], ini
    for k in ks[::-1]: seg.append((round(t, 2), round(S[k][0], 2))); t = S[k][1]
    return seg + [(round(t, 2), round(fim, 2))], dur

def pela_palavra(mp3, frases, seg):
    """Confere cada corte pela palavra ouvida (Whisper do .venv-qwen) e o leva para o silêncio entre a última palavra de uma fala e a 1ª da
    seguinte. Por que (EP63, 24/12): só pelas sílabas, "...está no zero. | E agora?" ganhou a pausa de cena no meio da fala."""
    try:
        import numpy as np, difflib, unicodedata
        from faster_whisper import WhisperModel
    except ImportError: print('AVISO voz_pausas: sem faster-whisper neste python (use o do .venv-qwen); cortes só pelas sílabas'); return seg
    norm = lambda t: re.sub(r'[^a-z0-9 ]+', ' ', ''.join(c for c in unicodedata.normalize('NFKD', t.lower()) if not unicodedata.combining(c))).split()
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
    hyp = [(t, w.start, w.end) for g in WhisperModel('small', device='cpu', compute_type='int8').transcribe(x, language='pt', word_timestamps=True, beam_size=5)[0] for w in g.words for t in norm(w.word)]
    ref = [(t, i) for i, f in enumerate(frases) for t in norm(f)]; W = [[] for _ in frases]
    for b in difflib.SequenceMatcher(None, [r[0] for r in ref], [h[0] for h in hyp], autojunk=False).get_matching_blocks():
        for k in range(b.size): W[ref[b.a + k][1]].append(hyp[b.b + k])
    S, seg = silencios(mp3)[0], [list(p) for p in seg]
    for i in range(len(seg) - 1):
        if not W[i] or not W[i + 1]: continue
        m = (W[i][-1][2] + W[i + 1][0][1]) / 2; s0, s1 = min(S, key=lambda q: max(q[0] - m, m - q[1], 0))   # silêncio que contém (ou fica mais perto de) a troca de fala
        if max(s0 - m, m - s1, 0) < .5 and abs(s0 - seg[i][1]) > .02: print(f'corte {i + 1}|{i + 2} pela palavra: {seg[i][1]} -> {s0:.2f}'); seg[i][1], seg[i + 1][0] = round(s0, 2), round(s1, 2)
    return [tuple(p) for p in seg]

if __name__ == '__main__':
    nn = sys.argv[1]; src = f'audio/n{nn}_elevenlabs_original.mp3'
    frases = json.load(open(f'audio/ns{nn}.json', encoding='utf-8')); P = json.load(open(f'ep{nn}.ep.json', encoding='utf-8'))['pausas']
    seg, dur = cortes(src, frases)
    seg = pela_palavra(src, frases, seg)
    if len(P) != len(seg): sys.exit(f'ERRO: {len(P)} pausas no ep{nn}.ep.json para {len(seg)} falas')
    fc, lab, T, t = [], [], [], 0.0
    for i, (a, b) in enumerate(seg):
        a2, b2 = max(0, a - .06), min(dur, b + .08); T.append(round(max(0.0, t - .1), 2) if i else 0.0); t += (b2 - a2) + P[i]
        fc.append(f'[0:a]atrim={a2}:{b2},asetpts=PTS-STARTPTS,apad=pad_dur={P[i]}[s{i}]'); lab.append(f'[s{i}]')
    out = f'audio/n{nn}_elevenlabs.mp3'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-filter_complex', ';'.join(fc) + ';' + ''.join(lab) + f'concat=n={len(seg)}:v=0:a=1[o]',
                    '-map', '[o]', '-ar', '44100', '-b:a', '192k', out], check=True); shutil.copy(out, f'audio/n{nn}.mp3')
    END = round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out])), 2)
    json.dump(seg, open(f'audio/n{nn}.cortes.json', 'w')); open(f'audio/n{nn}.tempos.txt', 'w').write(f'T: {json.dumps(T)} END: {END}\n')
    for (a, b), f in zip(seg, frases): print(f'{a:6.2f}-{b:6.2f}  {f}')
    print('T:', T, 'END:', END)
