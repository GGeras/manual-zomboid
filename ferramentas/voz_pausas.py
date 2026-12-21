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

if __name__ == '__main__':
    nn = sys.argv[1]; src = f'audio/n{nn}_elevenlabs_original.mp3'
    frases = json.load(open(f'audio/ns{nn}.json', encoding='utf-8')); P = json.load(open(f'ep{nn}.ep.json', encoding='utf-8'))['pausas']
    seg, dur = cortes(src, frases)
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
