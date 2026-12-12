# Legendas do curta "Perdido na mata" (Bruno 13/12: "bem trabalhadas, dinâmicas, não genéricas") + logo do canal depois do preto final.
# Uso (na pasta projeto/):  python epperdido.legendas.py <video_entrada.mp4> <saida.mp4>
#   gera out/perdido-legendas.ass (ASS/libass) a partir de FALAS (epperdido.sfx.py) e do alinhamento das falas (tools/align.py),
#   queima por cima do vídeo (depois da cor de cinema: letra limpa) e emenda o encerramento do canal (assets/logo/outro) no preto.
#
# Duas vozes, dois jeitos de escrever (o mesmo lado do som):
#   ELE  — embaixo, no centro, branco quente; cada palavra acende no tempo em que é dita; o grito ("Cala a boca!") treme e cresce.
#   A OUTRA — mais acima e à direita (o ouvido direito da mixagem), minúscula, inclinada, espaçada, cor de osso, com um eco vermelho
#            dela mesma tremendo por trás; entra desfocada e sai subindo e se desfazendo. "Eu sou você." toma o meio da tela.
import os, re, json, random, subprocess, sys

F = 30
SRC = open('epperdido.sfx.py', encoding='utf-8').read()
FALAS = [(a, float(t), txt) for a, t, txt in re.findall(r"\('([ab]\d+)', ([\d.]+), '([^']*)'\)", SRC[SRC.index('FALAS = ['):SRC.index(']\n', SRC.index('FALAS = ['))])]
SEG = {x: json.load(open(f'out/perdido-voz2/{x}.seg.json')) for x in 'AB'}

def fala_em(a, t0):
    """início e fim da voz no vídeo: o corte do arquivo começa um pouco antes da fala (mesma conta do corte em out/perdido-voz2)."""
    seg = SEG[a[0].upper()]; i = int(a[1:]); s, e = seg[i]
    a0 = max(0, s - .06) if i == 0 else max((seg[i - 1][1] + s) / 2, s - .1)
    return t0 + (s - a0), t0 + (s - a0) + (e - s)

def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h}:{m:02d}:{s:05.2f}'

def silabas(w):
    return max(1, len(re.findall(r'[aeiouáéíóúâêôãõà]+', w.lower())))

def tempos_palavras(txt, s, e):
    ws = txt.split(); n = [silabas(w) for w in ws]; tot = sum(n); out = []; acc = 0
    for w, k in zip(ws, n):
        out.append((w, s + (e - s) * acc / tot)); acc += k
    return out

COR = {'ele': '&H00E8EEF2&', 'osso': '&H00B8CCDC&', 'sangue': '&H002A2AC8&'}
HEAD = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Ele,Inter Variable,64,&H00E8EEF2,&H00E8EEF2,&H70000000,&H00000000,-1,0,0,0,100,100,1,0,1,3,0,2,60,60,0,1
Style: Outra,Inter Variable,54,&H00B8CCDC,&H00B8CCDC,&H80000000,&H00000000,0,0,0,0,100,100,7,0,1,2,0,2,60,60,0,1
Style: Eco,Inter Variable,54,&H003C3CF0,&H003C3CF0,&H00101060,&H00000000,0,0,0,0,100,100,7,0,1,1.5,0,2,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""

def main():
    entrada, saida = sys.argv[1], sys.argv[2]
    random.seed(13); ev = []
    vozes = [(a, t0, txt) + fala_em(a, t0) for a, t0, txt in FALAS]
    for k, (a, t0, txt, s, e) in enumerate(vozes):
        if txt.startswith('('): continue                       # riso: só som
        prox = next((v[3] for v in vozes[k + 1:] if v[0][0] == a[0]), 1e9)
        ele = a[0] == 'a'
        fim = min(e + (.55 if ele else .8), prox - .08)
        grito = txt.endswith('!'); centro = txt == 'Eu sou você.'
        if ele:
            x, y, fs = 540, 1390, 84 if grito else 64
            if grito:   # o grito: aparece inteiro, cresce e treme nos primeiros 0,4 s
                for i in range(10):
                    a1 = s - .04 + i / 24; dx, dy = random.uniform(-9, 9), random.uniform(-7, 7)
                    ev.append(f'Dialogue: 2,{ts(a1)},{ts(a1 + 1 / 24)},Ele,,0,0,0,,{{\\an2\\pos({x + dx:.0f},{y + dy:.0f})\\fs{fs}\\fscx{112 - i}\\fscy{112 - i}\\blur1.2\\3c&H000000&}}{txt}')
                ev.append(f'Dialogue: 2,{ts(s - .04 + 10 / 24)},{ts(fim)},Ele,,0,0,0,,{{\\an2\\pos({x},{y})\\fs{fs}\\fscx102\\fscy102\\blur.8\\fad(0,260)}}{txt}')
            else:       # cada palavra acende no tempo em que é dita (desfoca → nítida)
                partes = []
                for w, tw in tempos_palavras(txt, s, e):
                    d = int((tw - (s - .05)) * 1000)
                    partes.append(f'{{\\alpha&HFF&\\blur6\\t({d},{d + 140},\\alpha&H00&\\blur.8)}}{w}')
                ev.append(f'Dialogue: 2,{ts(s - .05)},{ts(fim)},Ele,,0,0,0,,{{\\an2\\pos({x},{y})\\fs{fs}\\fad(0,280)}}' + ' '.join(partes))
        else:
            low = txt.lower(); dur = fim - (s - .1)
            x0, y0, fs = (540, 980, 78) if centro else (600 + random.randint(-30, 40), 1225 + random.randint(-25, 15), 54)
            an = 5 if centro else 2
            # texto principal: entra desfocado e grande, assenta; sai subindo e se desfazendo
            ev.append(f'Dialogue: 3,{ts(s - .1)},{ts(fim)},Outra,,0,0,0,,{{\\an{an}\\move({x0},{y0},{x0},{y0 - 26},{int(dur * 1000) - 420},{int(dur * 1000)})\\fs{fs}\\fax-0.16\\fsp7'
                      f'\\alpha&HFF&\\blur9\\fscx118\\fscy118\\t(0,320,\\alpha&H00&\\blur.6\\fscx100\\fscy100)\\t({int(dur * 1000) - 420},{int(dur * 1000)},\\alpha&HFF&\\blur10)}}{low}')
            # eco vermelho por trás, tremendo (a voz que não para quieta)
            t = s - .02
            while t < fim - .05:
                p = (t - s) / max(.01, fim - s); al = int(0x38 + 0xC7 * max(0, p - .55) / .45) if p > .55 else 0x38
                if t - s < .25: al = int(0xFF - (0xFF - 0x38) * (t - s + .02) / .27)
                dx, dy = random.uniform(-10, 10), random.uniform(-6, 6)
                ev.append(f'Dialogue: 1,{ts(t)},{ts(t + 1 / 12)},Eco,,0,0,0,,{{\\an{an}\\pos({x0 + 11 + dx:.0f},{y0 + 5 + dy:.0f})\\fs{fs}\\fax-0.16\\fsp7\\blur3.5\\alpha&H{min(255, al):02X}&}}{low}')
                t += 1 / 12
    ass = 'out/perdido-legendas.ass'
    open(ass, 'w', encoding='utf-8').write(HEAD + '\n'.join(ev) + '\n')
    D = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', entrada]))
    fps = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', entrada]).decode().strip()
    CAUDA = 3.0   # encerramento do canal (2,2 s) + respiro, depois do preto do vídeo
    fc = (f"[0:v]tpad=stop_mode=add:stop_duration={CAUDA}:color=black,subtitles={ass}:fontsdir=runtime/hero3d/fonts[v0];"
          f"[1:v]fps={fps},format=rgba[lo];[v0][lo]overlay=eof_action=pass:enable='gte(t,{D + .25})',format=yuv420p[v];"
          f"[0:a]apad=whole_dur={D + CAUDA}[a0];"
          f"[2:a]atrim=2.5:{2.5 + CAUDA + .5},asetpts=PTS-STARTPTS,volume=-15dB,afade=t=in:d=0.8,afade=t=out:st={CAUDA - 1.3:.2f}:d=1.2,adelay={int((D + .1) * 1000)}|{int((D + .1) * 1000)}[tr];"
          f"[a0][tr]amix=inputs=2:normalize=0:duration=first[a]")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', entrada, '-framerate', '30', '-itsoffset', f'{D + .25:.3f}', '-i', 'assets/logo/outro/%03d.png',
                    '-i', 'assets/sfx/Jogo B42/world_ext_os_thunder_distant_01.ogg',
                    '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'slow', '-b:v', '16M', '-maxrate', '20M', '-bufsize', '32M',
                    '-tune', 'grain', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', saida], check=True)
    print(f'ok: {saida} ({len(ev)} eventos de legenda; {D:.1f} s + {CAUDA} s de encerramento)')

if __name__ == '__main__':
    main()
