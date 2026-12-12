# Legendas do curta "Perdido na mata" (Bruno 13/12: "bem trabalhadas, dinâmicas, não genéricas") + logo do canal depois do preto final.
# Uso (na pasta projeto/):  python epperdido.legendas.py <video_entrada.mp4> <saida.mp4>
#   gera out/perdido-legendas.ass (ASS/libass) a partir de FALAS (epperdido.sfx.py) e do alinhamento das falas (tools/align.py),
#   queima por cima do vídeo (depois da cor de cinema: letra limpa) e emenda o encerramento do canal (assets/logo/outro) no preto.
#
# Duas vozes, dois jeitos de escrever (o mesmo lado do som):
#   ELE  — embaixo, no centro, branco quente; cada palavra acende no tempo em que é dita; o grito ("Cala a boca!") treme e cresce.
#   A OUTRA — mais acima e à direita (o ouvido direito da mixagem), minúscula, inclinada, espaçada, cor de osso, com um eco vermelho
#            dela mesma tremendo por trás; entra desfocada e sai subindo e se desfazendo. "Eu sou você." toma o meio da tela.
import os, re, json, shutil, subprocess, sys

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

# v2 (Bruno 13/12: "algo bem profissional, não apenas um texto ao vento"): tipografia de cinema, contida.
#   Posição FIXA (nada de lugar aleatório nem tremida contínua), sombra suave em vez de contorno, par de fontes com função:
#   ELE = Segoe UI Semibold (a voz real, limpa); A OUTRA = Constantia Itálico (a voz de dentro, literária, fria).
#   Movimento só com intenção: a palavra dele acende quando é dita; a frase dela "respira" (o espaçamento fecha) e tem um
#   fantasma vermelho fraco que se descola devagar (visão dupla), com UM salto de 1 quadro no meio. O grito é a única quebra.
FONTES = {'seguisb.ttf': 'Segoe UI Semibold', 'constani.ttf': 'Constantia', 'Inter-Bold-Latin.ttf': None}
HEAD = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Ele,Segoe UI Semibold,62,&H00F2F5F7,&H00F2F5F7,&H00000000,&H00000000,0,0,0,0,100,100,1.5,0,1,0,0,2,60,60,0,1
Style: Grito,Inter Variable,80,&H00F2F5F7,&H00F2F5F7,&H00000000,&H00000000,-1,0,0,0,100,100,4,0,1,0,0,2,60,60,0,1
Style: Outra,Constantia,70,&H00C4D3E0,&H00C4D3E0,&H00000000,&H00000000,0,-1,0,0,100,100,3,0,1,0,0,2,60,60,0,1
Style: Fantasma,Constantia,70,&H002E2EB8,&H002E2EB8,&H00000000,&H00000000,0,-1,0,0,100,100,3,0,1,0,0,2,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""

def linha(layer, a0, a1, estilo, corpo):
    return f'Dialogue: {layer},{ts(a0)},{ts(a1)},{estilo},,0,0,0,,{corpo}'

def main():
    entrada, saida = sys.argv[1], sys.argv[2]
    ev = []
    vozes = [(a, t0, txt) + fala_em(a, t0) for a, t0, txt in FALAS]
    for k, (a, t0, txt, s, e) in enumerate(vozes):
        if txt.startswith('('): continue                       # riso: só som
        prox = next((v[3] for v in vozes[k + 1:] if v[0][0] == a[0]), 1e9)
        ele = a[0] == 'a'
        fim = min(e + (.6 if ele else .85), prox - .08)
        grito = txt.endswith('!'); centro = txt == 'Eu sou você.'
        X, Y = 540, 1400                                        # linha dele: fixa, acima da faixa de botões do Reels/Shorts
        if ele and grito:
            # o grito: CAIXA ALTA, entra com um soco de escala (2 quadros) e 3 quadros de cor separada; depois fica parado e limpo
            T = txt.upper(); a0 = s - .03; d = int((fim - a0) * 1000)
            corpo = f'{{\\an2\\pos({X},{Y})\\fscx122\\fscy122\\t(0,125,0.6,\\fscx100\\fscy100)\\fad(0,240)}}{T}'
            ev.append(linha(1, a0, fim, 'Grito', f'{{\\1c&H000000&\\blur12\\alpha&H50&\\an2\\pos({X},{Y + 6})\\fscx122\\fscy122\\t(0,125,0.6,\\fscx100\\fscy100)\\fad(0,240)}}{T}'))
            for i, (dx, cor) in enumerate([(-10, '&H3030E0&'), (8, '&HE0D040&'), (-5, '&H3030E0&')]):
                ev.append(linha(2, a0 + i / 24, a0 + (i + 1) / 24, 'Grito', f'{{\\an2\\pos({X + dx},{Y})\\fscx{118 - 6 * i}\\fscy{118 - 6 * i}\\1c{cor}\\alpha&H60&\\blur1}}{T}'))
            ev.append(linha(3, a0, fim, 'Grito', corpo))
        elif ele:
            # cada palavra acende no tempo em que é dita (só opacidade e foco: 90 ms), a frase some em 240 ms
            a0 = s - .05; partes = []
            for w, tw in tempos_palavras(txt, s, e):
                d = int((tw - a0) * 1000)
                partes.append(f'{{\\alpha&HFF&\\t({d},{d + 90},\\alpha&H00&)}}{w}')
            corpo = f'{{\\an2\\pos({X},{Y})\\fad(0,240)}}' + ' '.join(partes)
            ev.append(linha(1, a0, fim, 'Ele', corpo.replace('\\alpha&H00&', '\\alpha&H58&').replace('\\fad', f'\\1c&H000000&\\blur10\\pos({X},{Y + 4})\\fad', 1).replace(f'\\pos({X},{Y})', '', 1)))
            ev.append(linha(3, a0, fim, 'Ele', corpo))
        else:
            # a OUTRA: Constantia itálico, minúscula, mais acima e um pouco à direita (o ouvido direito da mixagem), sempre no mesmo lugar
            low = txt.lower(); a0 = s - .12; D = int((fim - a0) * 1000)
            if centro: x0, y0, fs, an, sp0, sp1 = 540, 960, 96, 5, 26, 7     # "Eu sou você." toma a tela, o espaçamento fecha devagar
            else:      x0, y0, fs, an, sp0, sp1 = 590, 1268, 70, 2, 12, 3
            resp = D if centro else min(D, 900)
            fixo = f'\\an{an}\\fs{fs}'
            base = fixo + f'\\fsp{sp0}\\t(0,{resp},0.5,\\fsp{sp1})'
            ent = f'\\alpha&HFF&\\blur5\\t(0,{360 if centro else 280},\\alpha&H00&\\blur0.4)\\t({D - 380},{D},\\alpha&HFF&\\blur6)'
            # sombra
            ev.append(linha(1, a0, fim, 'Outra', f'{{\\pos({x0},{y0 + 4}){base}\\1c&H000000&\\alpha&HFF&\\blur12\\t(0,280,\\alpha&H60&)\\t({D - 380},{D},\\alpha&HFF&)}}{low}'))
            # fantasma vermelho: começa colado e se descola devagar (visão dupla); um salto de 1 quadro a 60% da frase
            gx, gy = (16, 7) if centro else (9, 4)
            gs = 106 if centro else 100
            tj = a0 + (fim - a0) * .6
            cur = sp0 + (sp1 - sp0) * min(1, (tj - a0) * 1000 / resp) ** .5     # espaçamento da frase no quadro do salto
            ev.append(linha(2, a0, tj, 'Fantasma', f'{{\\move({x0},{y0},{x0 + gx},{y0 + gy}){base}\\fscx{gs}\\fscy{gs}\\blur2.2\\alpha&HFF&\\t(0,400,\\alpha&H90&)}}{low}'))
            ev.append(linha(2, tj, tj + 1 / 24, 'Fantasma', f'{{\\pos({x0 - 2 * gx},{y0 - gy}){fixo}\\fsp{cur + 2:.1f}\\blur1\\alpha&H50&}}{low}'))
            ev.append(linha(2, tj + 1 / 24, fim, 'Fantasma', f'{{\\move({x0 + gx},{y0 + gy},{x0 + 2 * gx},{y0 + 2 * gy}){fixo}\\fsp{cur:.1f}\\t(0,{max(1, D - int((tj - a0) * 1000))},\\fsp{sp1})\\fscx{gs}\\fscy{gs}\\blur2.6\\alpha&H90&\\t(0,{max(1, int((fim - tj) * 1000) - 300)},\\alpha&H90&)\\t({max(1, int((fim - tj) * 1000) - 380)},{int((fim - tj) * 1000)},\\alpha&HFF&)}}{low}'))
            # texto principal
            ev.append(linha(3, a0, fim, 'Outra', f'{{\\pos({x0},{y0}){base}{ent}}}{low}'))
    fd = 'out/fontes-legenda'; os.makedirs(fd, exist_ok=True)
    for f in FONTES:
        src = os.path.join('runtime/hero3d/fonts', f) if os.path.exists(os.path.join('runtime/hero3d/fonts', f)) else os.path.join(os.environ.get('WINDIR', 'C:/Windows'), 'Fonts', f)
        assert os.path.exists(src), f'fonte faltando: {src}'
        shutil.copy(src, fd)
    ass = 'out/perdido-legendas.ass'
    open(ass, 'w', encoding='utf-8').write(HEAD + '\n'.join(ev) + '\n')
    D = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', entrada]))
    fps = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', entrada]).decode().strip()
    CAUDA = 3.0   # encerramento do canal (2,2 s) + respiro, depois do preto do vídeo
    fc = (f"[0:v]tpad=stop_mode=add:stop_duration={CAUDA}:color=black,subtitles={ass}:fontsdir={fd}[v0];"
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
