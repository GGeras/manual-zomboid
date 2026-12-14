# Legendas de cinema (skill cinema-3d; nasceu no curta "Perdido na mata", Bruno 13/12) + logo do canal depois do preto final.
# Uso (na pasta projeto/):  python cinema/legendas.py <epNN.plano.json> <video_entrada.mp4> <saida.mp4> [--clarear] [--sem-logo]
#   lê as falas do plano (texto, início, voz e layout), mede o tempo de cada palavra no áudio da fala (tools/palavras_tempo.py),
#   gera out/<saida do plano>-legendas.ass (ASS/libass) e queima por cima do vídeo (depois da cor de cinema: letra limpa).
#   --clarear: curva de celular (só para vídeo de cinema feito antes de a curva entrar no pipeline/cinema.py).
#
# Layout de cada fala ("layout" no plano): linhas separadas por " / ", palavra:classe (p pequeno · n normal · g grande · G enorme · H gigante);
#   "<" e ">" deslocam a linha; "~" no começo = fala lenta. "centro": true = a fala toma o meio da tela.
# Estilos de voz ("vozes" no plano):
#   firme    — embaixo, no centro, Segoe UI Semibold (Black nas palavras de impacto): impacto bate seco no pico da sílaba forte.
#   sussurro — mais acima e à direita, Constantia itálico: sempre rasteja, fantasma vermelho nas palavras grandes.
#   pensamento — o sussurro em Constantia NEGRITO itálico, maior e com contorno escuro (Bruno 13/12, Helicóptero v6: "maior e mais grossa").
# Legenda por take (Helicóptero v6, Bruno: "posição/formato/tamanho/cor pensado para cada take"): na fala, opcionais
#   "pos": [x, y_base] (1080×1920) · "escala": k no tamanho · "cor": "RRGGBB" da letra · "contorno": px de borda escura.
import os, json, shutil, subprocess, sys

def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h}:{m:02d}:{s:05.2f}'

# v3 (Bruno 13/12: "estilo EDIT, grande e pequenas, rápidas e lentas, sincronizada com a fala, de acordo com a importância e o impacto").
#   Tipografia cinética: cada palavra é um evento próprio, medido com a fonte real (PIL) e posicionado em blocos empilhados.
#   O TAMANHO diz a importância (p pequeno · n normal · g grande · G enorme) e a VELOCIDADE diz o peso:
#     ELE (Segoe UI Semibold / Segoe UI Black nas palavras de impacto) — palavra de impacto bate seca (escala 165→100 em 0,1 s);
#        fala cansada ("lento") entra devagar, desfocada. Bloco embaixo, no centro. Sai rápido.
#     A OUTRA (Constantia itálico, minúscula) — sempre lenta, rasteja: desfocada, espaçada, fecha devagar; as palavras grandes
#        têm um fantasma vermelho que se descola. Bloco mais acima e à direita (o ouvido direito da mixagem). Sai se desfazendo.
#   Uma frase por vez na tela (a próxima voz corta a anterior), como num edit. O grito é a única tremida.
from PIL import ImageFont
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'tools')); from palavras_tempo import palavras as palavras_tempo   # tempo de cada palavra medido no áudio
FONTES = {'seguisb.ttf': 'Segoe UI Semibold', 'segoeuib.ttf': 'Segoe UI', 'seguibl.ttf': 'Segoe UI Black', 'constani.ttf': 'Constantia', 'constanz.ttf': 'Constantia'}   # estáticas (as variáveis não carregam no libass)
WIN = os.path.join(os.environ.get('WINDIR', 'C:/Windows'), 'Fonts')

TAM = {'firme': {'p': 52, 'n': 72, 'g': 124, 'G': 172, 'H': 196},
       'sussurro': {'p': 54, 'n': 74, 'g': 118, 'G': 160, 'H': 196},
       'pensamento': {'p': 74, 'n': 92, 'g': 136, 'G': 176, 'H': 204}}
POS = {'firme': (540, 1470), 'sussurro': (590, 1170), 'pensamento': (560, 1170)}   # centro x e base y do bloco (1080×1920)

def fonte(voz, cl):
    if voz == 'sussurro': return 'Constantia', 'constani.ttf'
    if voz == 'pensamento': return 'Constantia', 'constanz.ttf'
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

def montar(voz, fala):
    """[(palavra, classe, x, y_base)] + se é lenta. Mede cada palavra e empilha as linhas."""
    txt = fala['texto']; spec = fala.get('layout') or txt; lento = spec.startswith('~'); spec = spec.lstrip('~ ')
    rows = []
    for r in spec.split(' / '):
        dx = -150 if r.startswith('<') else 150 if r.startswith('>') else 0
        toks = [(w.rsplit(':', 1) if ':' in w else (w, 'p')) for w in r.lstrip('<> ').split()]
        rows.append((dx, toks))
    assert sum(len(t) for _, t in rows) == len(txt.split()), txt
    fsp = 1 if voz == 'firme' else 2
    k = fala.get('escala', 1); out = []; alturas = [max(TAM[voz][c] for _, c in t) * k for _, t in rows]
    total = sum(alturas) * .92
    if fala.get('centro'): cx, ybase = 540, 960 + total / 2                # toma o meio da tela
    elif fala.get('pos'):  cx, ybase = fala['pos']                         # posição pensada para o take
    else:                  cx, ybase = POS[voz]                             # firme: embaixo, acima da faixa de botões; sussurro: acima e à direita
    y = ybase - total
    for (dx, toks), h in zip(rows, alturas):
        y += h * .92
        esp = [largura(fonte(voz, c)[1], TAM[voz][c] * k, ' ') for _, c in toks]
        ws = [largura(fonte(voz, c)[1], TAM[voz][c] * k, w, fsp) for w, c in toks]
        W = sum(ws) + sum(esp[1:]); x = cx + dx - W / 2
        for i, ((w, c), lw) in enumerate(zip(toks, ws)):
            if i: x += esp[i]
            out.append((w, c, x + lw / 2, y)); x += lw
    return out, lento

# ---------------------------------------------------------------------------------------------------------------------------------
# Desenho "cinema" (Helicóptero v11, Bruno 13/12: "retrabalhe TODA a forma que é feito o pensamento/design da legenda; foque em ser
# totalmente assíncrona"). Plano com "legenda": "cinema". A legenda deixa de ser tipografia de edit (cada palavra pulando na sílaba,
# tamanhos e lugares diferentes por take) e vira legenda de cinema:
#   · UM lugar e UMA tipografia no vídeo inteiro (o olho sabe onde ler): bloco centrado no terço de baixo, acima da faixa de botões do
#     Reels/Shorts; no máximo 2 linhas equilibradas (~24 letras), mesmo tamanho para todas as palavras;
#   · duas vozes, dois desenhos: a FALA dele em sans (Segoe UI Semibold, branco quente); o PENSAMENTO em serifa itálica (Constantia),
#     um tom mais frio e um pouco mais transparente — a voz de dentro;
#   · v12 (Bruno 13/12: "apenas 1 linha por vez, sincronize bem a voz"): UMA linha por vez, quebrada onde a voz respira; cada palavra
#     acende quando é dita (tempos medidos no áudio; "tempos" na fala quando a medição erra). O texto abaixo é da v11.
#   · ASSÍNCRONA: o texto não é mais escravo da sílaba. A frase aparece inteira um instante antes da voz, as palavras entram em cascata,
#     cada uma no seu tempo (desfoque → nítido, sobe 10 px), e saem também uma a uma, ao contrário; o pensamento entra mais devagar e
#     "respira" (o espaçamento fecha). O tempo na tela é o de LEITURA (15 letras/s + 0,4 s, mínimo 1,1 s), não o da fala;
#   · respeita o corte: se a legenda terminaria até 0,5 s antes de um corte, ou logo depois dele, termina 2 quadros antes do corte;
#     nunca encosta na próxima;
#   · legibilidade sem caixa: sombra difusa larga atrás de cada palavra e um contorno fino quase transparente (lê no fogo e no escuro).
# v14 (Bruno 14/12: "legenda muito básica/fraca, ruim de ler"): letra NEGRITO e maior (fala: Segoe UI Bold 78; pensamento: Constantia
# negrito itálico 84), contorno escuro de verdade (2,6 px), sombra deslocada e uma FAIXA de sombra difusa atrás da linha (some nas bordas:
# não é caixa) que entra e sai com ela — lê em cima do fogo, do céu e do colete laranja. Cada palavra entra no tempo da voz com um leve
# "pouso" (108% → 100%, sobe 8 px).
CINE = {'firme': {'fn': 'Segoe UI', 'arq': 'segoeuib.ttf', 'fs': 78, 'fsp': 1, 'cor': 'F7F2E9', 'alfa': '00', 'tags': '\\b1\\i0', 'kl': 1.0, 'ke': .95},
        'pensamento': {'fn': 'Constantia', 'arq': 'constanz.ttf', 'fs': 84, 'fsp': 1.5, 'cor': 'EDE4D3', 'alfa': '00', 'tags': '\\b1\\i1', 'kl': .95, 'ke': .42}}   # kl/ke: largura medida × quadro
CINE['sussurro'] = CINE['pensamento']
BASE_Y, ENTRELINHA = 1470, 1.16


def quebra(txt, arq, fs, fsp, maxw=900):
    """1 linha se couber (e tiver até 24 letras); senão 2 linhas equilibradas (a de baixo nunca muito mais curta)."""
    ws = txt.split()
    if len(txt) <= 24 and largura(arq, fs, txt, fsp) <= maxw or len(ws) < 2: return [ws]
    melhor = None
    for i in range(1, len(ws)):
        a, b = ' '.join(ws[:i]), ' '.join(ws[i:]); la, lb = largura(arq, fs, a, fsp), largura(arq, fs, b, fsp)
        custo = abs(la - lb) + (400 if max(la, lb) > maxw else 0) + (60 if lb < la * .55 else 0)
        if melhor is None or custo < melhor[0]: melhor = (custo, i)
    return [ws[:melhor[1]], ws[melhor[1]:]]


def aparar(arq, pw, lim=-38):
    """v12: a medição por sílaba deixa a pausa grudada na palavra seguinte ("eles" marcado 0,8 s antes de ser dito). Aqui cada palavra
    começa na 1ª janela de 25 ms com voz (acima de lim dB) dentro dela e termina na última: a pausa fica entre as palavras, onde está."""
    import numpy as np
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', arq, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16) / 32768
    n = 400; e = [20 * np.log10(np.sqrt((x[i:i + n] ** 2).mean()) + 1e-9) > lim for i in range(0, len(x) - n, n)]; out = []
    for w, a, b, p in pw:
        js = [j for j in range(int(a * 40), min(len(e), int(np.ceil(b * 40)))) if e[j]]
        if not js: out.append((w, a, b, p)); continue
        seg = [[js[0], js[0]]]                                         # trechos de voz (buraco < 0,25 s não separa)
        for j in js[1:]:
            if j - seg[-1][1] > 10: seg.append([j, j])
            else: seg[-1][1] = j
        g = max(seg, key=lambda q: q[1] - q[0])                       # a palavra é o trecho maior; a ponta de outro lado da pausa é da vizinha
        out.append((w, g[0] / 40, (g[1] + 1) / 40, p))
    return out


def blocos(pw, C, maxw=860):
    """v12 (Bruno 13/12: "apenas 1 linha por vez, sincronize bem a voz"): a fala vira blocos de UMA linha, quebrados onde a VOZ respira
    (pausa > 0,4 s depois da palavra, medida no áudio) ou quando a linha não cabe (aí volta à última pontuação da linha)."""
    out, cur = [], []; curta = len(' '.join(w[0] for w in pw)) <= 24
    larg = lambda ws: C['kl'] * largura(C['arq'], C['fs'], ' '.join(w[0] for w in ws), C['fsp'])
    for k, w in enumerate(pw):
        if cur and larg(cur + [w]) > maxw:
            p = max((i for i, x in enumerate(cur) if x[0][-1] in '.,?!…'), default=len(cur) - 1)
            out.append(cur[:p + 1]); cur = cur[p + 1:]
        cur.append(w)
        if curta: continue                                              # frase curta fica inteira; as palavras acendem no tempo da voz
        if k + 1 < len(pw) and pw[k + 1][1] - w[2] > .4: out.append(cur); cur = []
    if cur: out.append(cur)
    return out


def eventos_cinema(P, vozes):
    """Uma linha por vez, no mesmo lugar e na mesma tipografia; cada palavra acende QUANDO É DITA (2 quadros antes do som, o olho lê antes
    do ouvido), sai do desfoque e sobe 6 px; o bloco seguinte entra quando a voz chega nele; o último segura o tempo de leitura e não
    atravessa corte por pouco."""
    ev = []; cortes = [p['t'] + .2 for p in P['planos'][1:]]; Y = BASE_Y
    for k, (fala, voz, pw) in enumerate(vozes):
        C = CINE[voz]; est = 'A' if voz == 'firme' else 'B'; bl = blocos(pw, C)
        prox = vozes[k + 1][2][0][1] - .25 if k + 1 < len(vozes) else 1e9
        cor = f"&H{C['cor'][4:6]}{C['cor'][2:4]}{C['cor'][0:2]}&"; ent = 150 if voz == 'firme' else 280
        for b, ws in enumerate(bl):
            ini = ws[0][1] - 2 / 24
            if b + 1 < len(bl):
                fim = min(bl[b + 1][0][1] - 2 / 24 - .04, ws[-1][2] + .7)            # passa a vez ao bloco seguinte (ou some na pausa longa)
            else:
                txt = ' '.join(w[0] for w in ws); fim = max(ws[-1][2] + (.5 if voz == 'firme' else .75), ini + max(.9, len(txt) / 15 + .35))
                for c in cortes:
                    if 0 < c - fim < .45 or (0 <= fim - c < .35 and c - ini > .8): fim = c - 2 / 24; break
                fim = min(fim, prox)
            D = ms(fim - ini); sai = min(160 if voz == 'firme' else 260, D // 4); F = C['fs']
            esp = C['ke'] * largura(C['arq'], F, ' '); larg = [C['kl'] * largura(C['arq'], F, w[0], C['fsp']) for w in ws]
            tot = sum(larg) + esp * (len(ws) - 1); x = 540 - tot / 2
            fw, fh = round(tot + 260), round(F * 1.9)                      # faixa de sombra: maior que a linha, bordas desfocadas
            ev.append(linha(0, ini, fim, est, f"{{\\an5\\pos(540,{round(Y - F * .42)})\\p1\\bord0\\shad0\\1c&H050403&\\alpha&HFF&\\blur38"
                                             f"\\t(0,{min(220, D // 3)},\\alpha&H5A&)\\t({D - sai},{D},\\alpha&HFF&)}}m 0 0 l {fw} 0 {fw} {fh} 0 {fh}{{\\p0}}"))
            for (w, wi, wf, wp), lg in zip(ws, larg):
                cx = round(x + lg / 2); x += lg + esp
                d0 = max(0, ms(wi - 2 / 24 - ini)); d1 = d0 + ent; s0 = D - sai
                base = f"\\an2\\fn{C['fn']}{C['tags']}\\fs{F}\\fsp{C['fsp']}"
                corpo = (f"{{{base}\\1c{cor}\\bord2.6\\3c&H0B0907&\\shad0\\move({cx},{Y + 8},{cx},{Y},{d0},{d1})\\fscx108\\fscy108"
                         f"\\alpha&HFF&\\blur3\\t({d0},{d1},0.6,\\1a&H{C['alfa']}&\\3a&H30&\\blur0.6\\fscx100\\fscy100)\\t({s0},{D},\\alpha&HFF&\\blur2)}}{w}")
                sombra = (f"{{{base}\\1c&H000000&\\bord5\\3c&H000000&\\shad0\\move({cx + 3},{Y + 12},{cx + 3},{Y + 4},{d0},{d1})\\fscx108\\fscy108"
                          f"\\alpha&HFF&\\blur7\\t({d0},{d1},0.6,\\1a&H50&\\3a&H78&\\fscx100\\fscy100)\\t({s0},{D},\\alpha&HFF&)}}{w}")
                ev.append(linha(1, ini, fim, est, sombra)); ev.append(linha(3, ini, fim, est, corpo))
    return ev


def R(s):
    import math; x = math.sin(s * 91.7 + 17.3) * 43758.5453; return x - math.floor(x)


CLAREAR = "curves=master='0/0 0.07/0.15 0.22/0.40 0.5/0.69 0.75/0.87 1/0.98',eq=saturation=1.08,"

def ms(t):
    return max(0, int(round(t * 1000)))

def main():
    P = json.load(open(sys.argv[1], encoding='utf-8')); entrada, saida = sys.argv[2], sys.argv[3]
    ev = []
    # v4 (Bruno 13/12: "cadê refinamento e sincronia"): o tempo de cada palavra é MEDIDO no áudio da fala (tools/palavras_tempo.py:
    # sílabas pelos picos de vogal, fronteira no vale de energia, pausa no silêncio), não mais estimado por sílaba.
    #   · a palavra aparece 2 quadros antes de começar (o olho lê antes do ouvido) e a animação dura o tempo que ela é dita;
    #   · palavra de impacto (dele) bate no PICO da sílaba forte — o soco cai no mesmo quadro do som;
    #   · palavra falada devagar ("descansa.", "esquerda...") se revela devagar; a curta ("a", "te") é seca;
    #   · a palavra que já passou baixa um pouco (foco na que está sendo dita); a frase segura 0,45–0,7 s depois da última e sai.
    vozes = []
    for fala in P['falas']:
        txt, t0, V = fala['texto'], fala['t'], P['vozes'][fala['voz']]
        if txt.startswith('('): continue
        if fala.get('tempos'):   # v12: tempos medidos à mão (voz × ar no áudio) quando a medição automática junta pausa ou respiração à palavra
            pw = [(w, t0 + a, t0 + b, t0 + (a + b) / 2) for w, (a, b) in zip(txt.split(), fala['tempos'])]
        else: pw = [(w, t0 + i, t0 + f, t0 + p) for w, i, f, p in aparar(V['arquivo'].format(id=fala['id']), palavras_tempo(V['arquivo'].format(id=fala['id']), txt))]
        vozes.append((fala, V['estilo'], pw))
    if P.get('legenda') == 'cinema': ev = eventos_cinema(P, vozes)
    for k, (fala, voz, pw) in enumerate([] if P.get('legenda') == 'cinema' else vozes):
        txt = fala['texto']; ele = voz == 'firme'; grito = txt.endswith('!')
        prox = vozes[k + 1][2][0][1] if k + 1 < len(vozes) else 1e9
        fala_fim = pw[-1][2]
        fim = min(fala_fim + (.45 if ele else .7), prox - 2 / 24)  # uma frase por vez: a próxima voz corta 2 quadros antes
        lay, lento = montar(voz, fala)
        a0 = pw[0][1] - 2 / 24; D = ms(fim - a0)
        est = 'A' if ele else 'B'
        sai_ms = 110 if ele else 380
        for j, ((w, c, x, y), (_, wi, wf, wp)) in enumerate(zip(lay, pw)):
            fn, _ = fonte(voz, c); fs = round(TAM[voz][c] * fala.get('escala', 1)); x, y = round(x), round(y)
            d0 = ms(wi - 2 / 24 - a0)                               # entra 2 quadros antes do som
            dw = max(ms(wf - wi), 90)                               # quanto a palavra dura na fala
            dp = max(ms(wp - a0), d0 + 60)                          # sílaba forte
            nxt = ms(pw[j + 1][1] - 2 / 24 - a0) if j + 1 < len(pw) else None
            cor = fala.get('cor'); bord = fala.get('contorno', 3 if voz == 'pensamento' else 0)
            estilo_k = ('\\b1\\i1' if voz == 'pensamento' else '') + (f'\\1c&H{cor[4:6]}{cor[2:4]}{cor[0:2]}&' if cor else '') + (f'\\bord{bord}\\3c&H0A0806&' if bord else '')
            base = f'\\an2\\fn{fn}\\fs{fs}{estilo_k}\\pos({x},{y})'
            foco = f'\\t({nxt},{nxt + 160},\\1a&H38&)' if nxt is not None and c in 'pn' else ''   # a que já passou baixa
            if ele:
                fsp = 1
                if lento:
                    ent = f'\\alpha&HFF&\\blur6\\fscx92\\fscy92\\t({d0},{d0 + dw},0.6,\\alpha&H00&\\blur0.5\\fscx100\\fscy100)'
                elif c in 'gG':                                     # soco: aparece grande e assenta NO pico da sílaba forte
                    ent = f'\\alpha&HFF&\\fscx168\\fscy168\\blur5\\t({d0},{d0 + 1},\\alpha&H00&)\\t({d0},{dp},0.45,\\fscx100\\fscy100\\blur0.4)' \
                          f'\\t({dp},{dp + 90},\\fscx104\\fscy104)\\t({dp + 90},{dp + 260},\\fscx100\\fscy100)'
                elif c == 'n':
                    ent = f'\\alpha&HFF&\\fscx118\\fscy118\\t({d0},{d0 + 60},\\alpha&H00&)\\t({d0},{d0 + min(dw, 160)},0.6,\\fscx100\\fscy100)'
                else:
                    ent = f'\\alpha&HFF&\\t({d0},{d0 + min(dw, 120)},\\alpha&H00&)'
                sai = f'\\t({D - sai_ms},{D},\\alpha&HFF&\\fscx106\\fscy106)'
            else:
                fsp = 2
                dur = max(dw, 420 if c in 'pn' else 650)            # a outra nunca é seca: no mínimo rasteja, e acompanha o arrasto da fala
                if c == 'H': dur = max(dw, 1000)
                ent = f'\\alpha&HFF&\\blur9\\fsp14\\fscx112\\fscy112\\t({d0},{d0 + dur},0.5,\\alpha&H00&\\blur0.5\\fsp{fsp}\\fscx100\\fscy100)'
                sai = f'\\t({D - sai_ms},{D},\\alpha&HFF&\\blur9\\fsp6)'
            corpo = f'{{{base}\\fsp{fsp}{ent}{foco}{sai}}}{w}'
            sombra = (corpo.replace(f'\\1c&H{cor[4:6]}{cor[2:4]}{cor[0:2]}&' if cor else '\x00', '').replace(f'\\pos({x},{y})', f'\\pos({x},{y + 5})').replace('\\alpha&H00&', '\\alpha&H5A&').replace('\\1a&H38&', '\\1a&H90&')
                      .replace('\\blur0.5', '\\blur12').replace('\\blur0.4', '\\blur12').replace('{\\an2', '{\\1c&H000000&\\blur12\\an2', 1))
            ev.append(linha(1, a0, fim, est, sombra))
            ev.append(linha(3, a0, fim, est, corpo))
            if ele and c in 'gG' and not lento:
                # brilho de 2 quadros no pico (o "flash" do impacto, só na palavra)
                tp = a0 + dp / 1000
                ev.append(linha(4, tp, tp + 2 / 24, est, f'{{{base}\\fsp{fsp}\\1c&HFFFFFF&\\blur7\\alpha&H70&\\fscx104\\fscy104}}{w}'))
            if not ele and c in 'gGH':
                # fantasma vermelho: nasce colado na palavra, se descola devagar; um salto de 1 quadro a 60% da frase
                g = 14 if c == 'H' else 9; ta = a0 + d0 / 1000; tj = ta + (fim - ta) * .6
                gb = f'\\an2\\fn{fn}\\fs{fs}\\1c&H2E2EB8&\\fsp{fsp}'
                ev.append(linha(2, ta, tj, est, f'{{{gb}\\move({x},{y},{x + g},{y + g // 2})\\blur2.4\\alpha&HFF&\\t(0,{max(dur, 500)},\\alpha&H8C&)}}{w}'))
                ev.append(linha(2, tj, tj + 1 / 24, est, f'{{{gb}\\pos({x - 2 * g},{y - g // 2})\\blur1\\alpha&H48&}}{w}'))
                r = ms(fim - tj)
                ev.append(linha(2, tj + 1 / 24, fim, est, f'{{{gb}\\move({x + g},{y + g // 2},{x + 2 * g},{y + g})\\blur2.8\\alpha&H8C&\\t({max(1, r - sai_ms)},{r},\\alpha&HFF&\\blur9)}}{w}'))
            if grito:
                # o grito: a palavra treme 4 quadros a partir do pico dela, com a cor separada (vermelho/ciano)
                t1 = a0 + dp / 1000 - 1 / 24
                for i in range(4):
                    jx, jy = [(-14, 6), (11, -8), (-7, 4), (4, -2)][i]
                    for cor, ox in (('&H3030E8&', -9 + i * 2), ('&HE8D040&', 9 - i * 2)):
                        ev.append(linha(2, t1 + i / 24, t1 + (i + 1) / 24, est, f'{{\\an2\\fn{fn}\\fs{fs}\\pos({x + jx + ox},{y + jy})\\1c{cor}\\alpha&H58&\\blur1\\fscx{116 - 4 * i}\\fscy{116 - 4 * i}}}{w}'))
    fd = 'out/fontes-legenda'; os.makedirs(fd, exist_ok=True)
    for f in FONTES:
        src = os.path.join(WIN, f)
        assert os.path.exists(src), f'fonte faltando: {src}'
        shutil.copy(src, fd)
    ass = f"out/{P.get('saida', P['id'])}-legendas.ass"
    open(ass, 'w', encoding='utf-8').write(HEAD + '\n'.join(ev) + '\n')
    D = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', entrada]))
    W, H, fps = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', entrada]).decode().strip().split(',')   # o logo segue o tamanho do vídeo (rascunho 480p)
    logo = P.get('logo_fim', True) and '--sem-logo' not in sys.argv
    CAUDA = 3.0 if logo else 0.0   # encerramento do canal (2,2 s) + respiro, depois do preto do vídeo
    fc = (f"[0:v]{CLAREAR if '--clarear' in sys.argv else ''}tpad=stop_mode=add:stop_duration={CAUDA}:color=black,subtitles={ass}:fontsdir={fd}[v0];"
          f"[1:v]fps={fps},scale={W}:{H},format=rgba[lo];[v0][lo]overlay=eof_action=pass:enable='gte(t,{D + .25})',format=yuv420p[v];"
          f"[0:a]apad=whole_dur={D + CAUDA}[a0];"
          f"[2:a]atrim=2.5:{2.5 + CAUDA + .5},asetpts=PTS-STARTPTS,volume=-15dB,afade=t=in:d=0.8,afade=t=out:st={CAUDA - 1.3:.2f}:d=1.2,adelay={int((D + .1) * 1000)}|{int((D + .1) * 1000)}[tr];"
          f"[a0][tr]amix=inputs=2:normalize=0:duration=first[a]")
    enc = ['-c:v', 'libx264', '-preset', 'slow', '-b:v', '16M', '-maxrate', '20M', '-bufsize', '32M', '-tune', 'grain', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', saida]
    if not logo:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', entrada, '-vf', f"{CLAREAR if '--clarear' in sys.argv else ''}subtitles={ass}:fontsdir={fd},format=yuv420p"] + enc, check=True)
    else:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', entrada, '-framerate', '30', '-itsoffset', f'{D + .25:.3f}', '-i', 'assets/logo/outro/%03d.png',
                        '-i', 'assets/sfx/Jogo B42/world_ext_os_thunder_distant_01.ogg',
                        '-filter_complex', fc, '-map', '[v]', '-map', '[a]'] + enc, check=True)
    print(f'ok: {saida} ({len(ev)} eventos de legenda; {D:.1f} s + {CAUDA} s de encerramento)')

if __name__ == '__main__':
    main()
