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

# v3 (Bruno 13/12: "estilo EDIT, grande e pequenas, rápidas e lentas, sincronizada com a fala, de acordo com a importância e o impacto").
#   Tipografia cinética: cada palavra é um evento próprio, medido com a fonte real (PIL) e posicionado em blocos empilhados.
#   O TAMANHO diz a importância (p pequeno · n normal · g grande · G enorme) e a VELOCIDADE diz o peso:
#     ELE (Segoe UI Semibold / Segoe UI Black nas palavras de impacto) — palavra de impacto bate seca (escala 165→100 em 0,1 s);
#        fala cansada ("lento") entra devagar, desfocada. Bloco embaixo, no centro. Sai rápido.
#     A OUTRA (Constantia itálico, minúscula) — sempre lenta, rasteja: desfocada, espaçada, fecha devagar; as palavras grandes
#        têm um fantasma vermelho que se descola. Bloco mais acima e à direita (o ouvido direito da mixagem). Sai se desfazendo.
#   Uma frase por vez na tela (a próxima voz corta a anterior), como num edit. O grito é a única tremida.
from PIL import ImageFont
FONTES = {'seguisb.ttf': 'Segoe UI Semibold', 'seguibl.ttf': 'Segoe UI Black', 'constani.ttf': 'Constantia'}
WIN = os.path.join(os.environ.get('WINDIR', 'C:/Windows'), 'Fonts')

# layout de cada fala: linhas separadas por " / ", palavra:classe (sem classe = p); "<" e ">" deslocam a linha; "~" = fala lenta
LAYOUT = {
    'Quantos dias...?':        'Quantos:n / DIAS...?:g',
    'Você sabe quantos.':      'você sabe / quantos.:g',
    'Já nem sei.':             '~ Já nem / sei.:n',
    'Era só seguir a estrada.':'Era só seguir a / ESTRADA.:g',
    'E você saiu dela.':       'e você saiu / dela.:g',
    'Esquerda... direita...':  '< esquerda...:n / > direita...:n',
    'Eu canso.':               '~ Eu / canso.:n',
    'Então fica... descansa.': 'então fica... / descansa.:g',
    'Levanta.':                'LEVANTA.:G',
    'Último.':                 '~ ÚLTIMO.:g',
    'Faz durar.':              'faz / durar.:g',
    'Um passo.':               'Um / PASSO.:g',
    'Mais um.':                'mais / um.:G',
    'Se eu parar...':          '~ Se eu / parar...:n',
    '...eles te alcançam.':    '...eles te / alcançam.:g',
    'Cala a boca.':            'Cala a / BOCA.:g',
    'Você ouviu eles.':        'você ouviu / eles.:g',
    'Cala a boca!':            'CALA:G / A:n / BOCA!:G',
    'Eu sou você.':            'eu sou:n / você.:H',
    'Eu tô ficando louco.':    'Eu tô ficando / LOUCO.:G',
    'Ficando?':                'ficando?:G',
    'Eu tô aqui.':             '~ eu tô / aqui.:G',
}
TAM = {'a': {'p': 52, 'n': 72, 'g': 124, 'G': 172},
       'b': {'p': 54, 'n': 74, 'g': 118, 'G': 160, 'H': 196}}

def fonte(voz, cl):
    if voz == 'b': return 'Constantia', 'constani.ttf'
    return ('Segoe UI Black', 'seguibl.ttf') if cl in 'gG' else ('Segoe UI Semibold', 'seguisb.ttf')

_cache = {}
def largura(arq, tam, txt, fsp=0):
    """largura em px no ASS: o tamanho do ASS é a altura da célula (ascent+descent), não o em; corrige a escala."""
    k = (arq, tam)
    if k not in _cache:
        f = ImageFont.truetype(os.path.join(WIN, arq), 200); a, d = f.getmetrics(); _cache[k] = (f, tam / (a + d))
    f, esc = _cache[k]
    return f.getlength(txt) * esc + fsp * len(txt)

HEAD = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: A,Segoe UI Semibold,72,&H00F4F6F8,&H00F4F6F8,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,2,0,0,0,1
Style: B,Constantia,72,&H00C4D3E0,&H00C4D3E0,&H00000000,&H00000000,0,-1,0,0,100,100,0,0,1,0,0,2,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""

def linha(layer, a0, a1, estilo, corpo):
    return f'Dialogue: {layer},{ts(a0)},{ts(a1)},{estilo},,0,0,0,,{corpo}'

def montar(voz, txt):
    """[(palavra, classe, x, y_base)] + se é lenta. Mede cada palavra e empilha as linhas."""
    spec = LAYOUT[txt]; lento = spec.startswith('~'); spec = spec.lstrip('~ ')
    rows = []
    for r in spec.split(' / '):
        dx = -150 if r.startswith('<') else 150 if r.startswith('>') else 0
        toks = [(w.rsplit(':', 1) if ':' in w else (w, 'p')) for w in r.lstrip('<> ').split()]
        rows.append((dx, toks))
    assert sum(len(t) for _, t in rows) == len(txt.split()), txt
    fsp = 2 if voz == 'b' else 1
    out = []; alturas = [max(TAM[voz][c] for _, c in t) for _, t in rows]
    total = sum(alturas) * .92
    if txt == 'Eu sou você.': cx, ybase = 540, 960 + total / 2               # toma o meio da tela
    elif voz == 'a':          cx, ybase = 540, 1470                          # embaixo, acima da faixa de botões
    else:                     cx, ybase = 590, 1170                          # mais acima e à direita
    y = ybase - total
    for (dx, toks), h in zip(rows, alturas):
        y += h * .92
        esp = [largura(fonte(voz, c)[1], TAM[voz][c], ' ') for _, c in toks]
        ws = [largura(fonte(voz, c)[1], TAM[voz][c], w, fsp) for w, c in toks]
        W = sum(ws) + sum(esp[1:]); x = cx + dx - W / 2
        for i, ((w, c), lw) in enumerate(zip(toks, ws)):
            if i: x += esp[i]
            out.append((w, c, x + lw / 2, y)); x += lw
    return out, lento

def main():
    entrada, saida = sys.argv[1], sys.argv[2]
    ev = []
    vozes = [(a, t0, txt) + fala_em(a, t0) for a, t0, txt in FALAS if not txt.startswith('(')]
    for k, (a, t0, txt, s, e) in enumerate(vozes):
        voz = a[0]; ele = voz == 'a'; grito = txt.endswith('!')
        prox = vozes[k + 1][3] if k + 1 < len(vozes) else 1e9
        fim = min(e + (.5 if ele else .8), prox - .04)          # uma frase por vez: a próxima voz corta
        palavras, lento = montar(voz, txt)
        tws = [tw for _, tw in tempos_palavras(txt, s, e)]
        a0 = min(tws) - .06; D = int((fim - a0) * 1000)
        est = 'A' if ele else 'B'
        for (w, c, x, y), tw in zip(palavras, tws):
            fn, _ = fonte(voz, c); fs = TAM[voz][c]; x, y = round(x), round(y)
            d0 = max(0, int((tw - .04 - a0) * 1000))            # a palavra entra 40 ms antes de ser dita
            base = f'\\an2\\fn{fn}\\fs{fs}\\pos({x},{y})'
            if ele:
                fsp = 1
                if lento:   ent = f'\\alpha&HFF&\\blur6\\fscx92\\fscy92\\t({d0},{d0 + 380},0.6,\\alpha&H00&\\blur0.5\\fscx100\\fscy100)'
                elif c in 'gG': ent = f'\\alpha&HFF&\\fscx165\\fscy165\\blur5\\t({d0},{d0 + 1},\\alpha&H00&)\\t({d0},{d0 + 100},0.5,\\fscx100\\fscy100\\blur0.4)'
                elif c == 'n':  ent = f'\\alpha&HFF&\\fscx120\\fscy120\\t({d0},{d0 + 70},\\alpha&H00&)\\t({d0},{d0 + 120},0.6,\\fscx100\\fscy100)'
                else:           ent = f'\\alpha&HFF&\\t({d0},{d0 + 140},\\alpha&H00&)'
                # depois de entrar, o bloco "empurra" devagar; sai rápido
                sai = f'\\t({d0 + 150},{D - 120},\\fscx103\\fscy103)\\t({D - 120},{D},\\alpha&HFF&\\fscx108\\fscy108)'
            else:
                fsp = 2; dur = 650 if c in 'gGH' else 420
                if txt == 'Eu sou você.' and c == 'H': dur = 1100
                ent = f'\\alpha&HFF&\\blur9\\fsp14\\fscx112\\fscy112\\t({d0},{d0 + dur},0.5,\\alpha&H00&\\blur0.5\\fsp{fsp}\\fscx100\\fscy100)'
                sai = f'\\t({D - 420},{D},\\alpha&HFF&\\blur9\\fsp6)'
            corpo = f'{{{base}\\fsp{fsp}{ent}{sai}}}{w}'
            # sombra suave por baixo
            ev.append(linha(1, a0, fim, est, corpo.replace(f'\\pos({x},{y})', f'\\pos({x},{y + 5})').replace('\\alpha&H00&', '\\alpha&H5A&')
                            .replace('\\blur0.5', '\\blur12').replace('\\blur0.4', '\\blur12').replace('{\\an2', '{\\1c&H000000&\\blur12\\an2', 1)))
            ev.append(linha(3, a0, fim, est, corpo))
            if not ele and c in 'gGH':
                # fantasma vermelho: nasce colado, se descola devagar; um salto de 1 quadro a 60% da frase
                g = 14 if c == 'H' else 9; tj = a0 + (fim - a0) * .6
                gb = f'\\an2\\fn{fn}\\fs{fs}\\1c&H2E2EB8&\\fsp{fsp}'
                ev.append(linha(2, a0 + d0 / 1000, tj, est, f'{{{gb}\\move({x},{y},{x + g},{y + g // 2})\\blur2.4\\alpha&HFF&\\t(0,500,\\alpha&H8C&)}}{w}'))
                ev.append(linha(2, tj, tj + 1 / 24, est, f'{{{gb}\\pos({x - 2 * g},{y - g // 2})\\blur1\\alpha&H48&}}{w}'))
                r = int((fim - tj) * 1000)
                ev.append(linha(2, tj + 1 / 24, fim, est, f'{{{gb}\\move({x + g},{y + g // 2},{x + 2 * g},{y + g})\\blur2.8\\alpha&H8C&\\t({max(1, r - 420)},{r},\\alpha&HFF&\\blur9)}}{w}'))
            if grito:
                # o grito: cada palavra bate e o bloco treme 4 quadros, com a cor separada (vermelho/ciano)
                t1 = a0 + d0 / 1000
                for i in range(4):
                    jx, jy = [(-14, 6), (11, -8), (-7, 4), (4, -2)][i]
                    for cor, ox in (('&H3030E8&', -9 + i * 2), ('&HE8D040&', 9 - i * 2)):
                        ev.append(linha(2, t1 + i / 24, t1 + (i + 1) / 24, est, f'{{\\an2\\fn{fn}\\fs{fs}\\pos({x + jx + ox},{y + jy})\\1c{cor}\\alpha&H58&\\blur1\\fscx{120 - 5 * i}\\fscy{120 - 5 * i}}}{w}'))
    fd = 'out/fontes-legenda'; os.makedirs(fd, exist_ok=True)
    for f in FONTES:
        src = os.path.join(WIN, f)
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
