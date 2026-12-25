"""arvores3d.py — árvore em "molde de caixas" (Bruno, 15/12): tronco + copa em caixas, pintadas com o desenho do jogo.
Bordo e azevinho (15/12); as outras 9 espécies do jogo em 18/12 (frente 9). Muda e normal seguem nas placas cruzadas (vegetacao.js cruzadas()).
O jogo não tem malha de árvore (é sprite): o mesmo desenho nos 4 lados mede e pinta as caixas (moveis3d.py: ajustar/montar).
  bordo    -> molde_arvore_caixas  (tronco fino, copa larga + topo 70%)
  azevinho -> molde_pinheiro_caixas (tronco curto, cone em 3 degraus)
Silhueta fechada (alfa >= 40, MaxFilter(21) + MinFilter(21)) e pintada sobre a cor média x 0,6: copa sem buracos.
Variantes: e_redmapleJUMBOXX?L_1_N (só copa: sem os galhos sem folha _0/_6, a neve nos galhos _1/_7 e os tocos _12.._16) e
e_americanhollyJUMBOXX?L_1_N (0/6 copa, 1/7 neve). Face de baixo da copa: cor média escurecida (sem traço).
Tronco (16/12, Jose): um só, no centro, só com a casca do desenho; a copa é pintada só com folhas (a madeira sai do desenho).
Saída (como o moveis3d da Sandbox): assets/tiles/arvores3d.json = { itens: {sprite: {m, base, p}} } + assets/tiles/arvores3d/<espécie>.json =
{ modelos: {sprite: {caixas, tex, n}} }; atlas a 1/2 em PNG de paleta (reduzir). --reempacotar <json antigo> refaz só isso.
Uso (pasta projeto): python pipeline/pz/arvores3d.py [--so esp1,esp2]   (sem --so: só as espécies sem pacote)
"""
import json, os, re, sys

import numpy as np
from PIL import Image, ImageFilter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import moveis3d as M  # noqa: E402

T = .25   # tronco: largura fixa (ladrilhos)

def molde_arvore_caixas(p):
    x0, x1, z0, z1 = M._base(p); k = p['k']; cx, cz = p['cx'], p['cz']; w, d = x1 - x0, z1 - z0
    return [[cx - T/2, cx + T/2, 0, .45 * k, cz - T/2, cz + T/2], [x0, x1, .3 * k, .86 * k, z0, z1],
            [cx - .35 * w, cx + .35 * w, .86 * k, k, cz - .35 * d, cz + .35 * d]]

def molde_pinheiro_caixas(p):
    x0, x1, z0, z1 = M._base(p); k = p['k']; cx, cz = p['cx'], p['cz']; w, d = x1 - x0, z1 - z0
    c = lambda f, y0, y1: [cx - f * w / 2, cx + f * w / 2, y0 * k, y1 * k, cz - f * d / 2, cz + f * d / 2]
    return [[cx - T/2, cx + T/2, 0, .2 * k, cz - T/2, cz + T/2], c(1, .12, .45), c(.68, .45, .74), c(.36, .74, 1)]

MED_ARV = {'w': (3, 1, 5.2), 'd': (3, 1, 5.2), 'cx': (0, -.3, .3), 'cz': (0, -.3, .3), 'k': (8, 3, 10)}
M.TIPOS['molde_arvore_caixas'] = (molde_arvore_caixas, MED_ARV)
M.TIPOS['molde_pinheiro_caixas'] = (molde_pinheiro_caixas, MED_ARV)
# 18/12 (frente 9): todas as espécies do jogo. Sempre-verde (azevinho, cicuta, pinheiro) = molde de pinheiro, copa 0/6 e neve 1/7;
# as que perdem folha = molde de árvore, só as copas das estações (2..5 e 8..11): fora galho sem folha (0/6), neve nos galhos (1/7) e tocos (12+)
SEMPRE_VERDE = {'americanholly', 'canadianhemlock', 'virginiapine'}
ESPECIES = {e: 'molde_pinheiro_caixas' if e in SEMPRE_VERDE else 'molde_arvore_caixas' for e in (
    'redmaple', 'americanholly', 'canadianhemlock', 'virginiapine', 'riverbirch', 'cockspurhawthorn', 'dogwood',
    'carolinasilverbell', 'yellowwood', 'easternredbud', 'americanlinden')}
FICA = {e: {0, 1, 6, 7} if e in SEMPRE_VERDE else {2, 3, 4, 5, 8, 9, 10, 11} for e in ESPECIES}


def cheio(im, r=21):
    """Silhueta fechada: copa sem buracos para medir e para pintar a caixa."""
    a = im.getchannel('A').point(lambda v: 255 if v >= 40 else 0)
    return a.filter(ImageFilter.MaxFilter(r)).filter(ImageFilter.MinFilter(r))


def pe_da_copa(px):
    """Linha do desenho onde a folhagem termina por baixo (dali até o chão é só tronco)."""
    larg = (px[..., 3] >= 40).sum(1)
    larg[px.shape[0] - 32 - 48:] = 0   # o monte de neve no pé não é copa
    return int(np.nonzero(larg > .4 * larg.max())[0].max())


def so_folhas(spr, im, yf):
    """Desenho sem o tronco: fora a madeira (igual à da árvore sem folha, mesmo k, quando existe) e tudo abaixo da copa,
    preenchido com a própria folhagem espelhada (a face de baixo da caixa não fica oca)."""
    px = np.array(im)
    esp, n = spr.rsplit('_', 1)
    nua = os.path.join(M.TILES, f'{esp}_{int(n) // 6 * 6}.png')
    if not any(f'e_{e}JUMBO' in spr for e in SEMPRE_VERDE) and os.path.exists(nua):   # sempre-verde: o 0 é a árvore com folha
        m = np.array(Image.open(nua).convert('RGBA'))
        px[(m[..., 3] >= 40) & (np.abs(px[..., :3].astype(int) - m[..., :3]).sum(-1) < 24)] = 0
    for y in range(yf + 1, px.shape[0]):
        px[y] = px[max(0, 2 * yf - y)]
    return Image.fromarray(px, 'RGBA')


def casca(im, yf):
    """Retângulo de casca tirado do meio do tronco do desenho (esticado em cada lado do tronco 3D)."""
    a = np.array(im)
    meio, y0, y1 = im.width // 2, yf + (im.height - 32 - yf) // 4, yf + (im.height - 32 - yf) * 3 // 4
    cols = (a[y0:y1, meio - 48:meio + 48, 3] >= 200).mean(0)
    cols = np.nonzero(cols >= max(.1, cols.max() * .7))[0] + meio - 48
    faixa = a[y0:y1, cols.min():cols.max() + 1].copy()
    faixa[faixa[..., 3] < 200] = tuple(int(v) for v in faixa[faixa[..., 3] >= 200][:, :3].mean(0)) + (255,)
    faixa[..., 3] = 255
    return Image.fromarray(faixa, 'RGBA')


def modelo(spr, tipo):
    im = Image.open(os.path.join(M.TILES, spr + '.png')).convert('RGBA')
    # quadro do desenho, âncora no pé (largura/2, altura - 32): XL = 320, 736, (640, 768)
    M.OX, M.OY, M.TAM, M.PE = im.width // 2, im.height - 32, im.size, (1, 1)
    sil = cheio(im)
    medir = im.copy(); medir.putalpha(sil)
    caixas, nota = M.ajustar(tipo, {i: medir for i in range(4)})
    # 16/12 (Jose: "tronco deve ser apenas um e centralizado"): a copa é pintada só com folhas; o tronco, só com a casca
    yf = pe_da_copa(np.array(im))
    folhas = so_folhas(spr, im, yf)
    px = np.array(folhas); op = px[px[..., 3] >= 200][:, :3].astype(float)
    fundo = Image.new('RGBA', im.size, tuple(int(v) for v in op.mean(0) * .6) + (255,)); fundo.putalpha(cheio(folhas))
    pintado = Image.alpha_composite(fundo, folhas)
    vistas = {i: pintado for i in range(4)}
    M.TRACO = M.media(vistas)   # face que nenhum desenho mostra (baixo da copa): só a cor média escurecida, sem o traço dos móveis
    pe = max(.3, (M.OY - yf) / M.PY)   # altura em que a copa começa
    caixas[0][3] = pe + .1
    caixas[1][2] = pe
    faces = [[M.juntas(M.pintar(caixas, k, i, vistas), caixas[k], i, M.PE) for i in range(6)] for k in range(len(caixas))]
    tronco = Image.open(os.path.join(M.TILES, spr.rsplit('_', 1)[0] + '_0.png')).convert('RGBA')   # há copas sem tronco no desenho
    b = casca(tronco, pe_da_copa(np.array(tronco)))
    for i, f in enumerate(faces[0]):
        faces[0][i] = Image.new('RGBA', f.size, b.resize((1, 1), Image.BOX).getpixel((0, 0))) if i in (2, 3) else b.resize(f.size, Image.NEAREST)
    c, tex = M.empacotar(caixas, faces)
    return {'caixas': c, 'tex': tex, 'n': round(nota, 3)}


ESCALA = .5   # atlas da copa a 1/2 (48 texels/unidade): sem perda visível na escala da cena


def reduzir(tex):
    """Atlas a ESCALA (UV normalizado: não muda); PNG com paleta de 256 cores e alfa."""
    import base64, io
    im = Image.open(io.BytesIO(base64.b64decode(tex.split(',', 1)[1]))).convert('RGBA')
    im = im.resize((max(1, round(im.width * ESCALA)), max(1, round(im.height * ESCALA))), Image.LANCZOS)
    buf = io.BytesIO(); im.quantize(256, method=Image.FASTOCTREE).save(buf, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()


def gravar(itens, modelos, especies=ESPECIES):
    """Índice leve (assets/tiles/arvores3d.json: sprite -> {m, base, p}) + um pacote por espécie (assets/tiles/arvores3d/<p>.json).
    Só as espécies feitas agora: o pacote das outras e a parte delas no índice ficam como estavam."""
    os.makedirs(os.path.join(M.TILES, 'arvores3d'), exist_ok=True)
    for esp in especies:
        pac = {m: {**v, 'tex': reduzir(v['tex'])} for m, v in modelos.items() if m.startswith(f'e_{esp}JUMBO')}
        f = os.path.join(M.TILES, 'arvores3d', esp + '.json')
        with open(f, 'w', encoding='utf-8', newline='\n') as fh:
            json.dump({'modelos': pac}, fh, separators=(',', ':'))
        print(esp, len(pac), 'modelos', os.path.getsize(f) // 1024, 'KB')
    f = os.path.join(M.TILES, 'arvores3d.json')
    ind = {s: v for s, v in (json.load(open(f, encoding='utf-8'))['itens'] if os.path.exists(f) else {}).items() if v['p'] not in especies}
    ind.update({s: {**v, 'p': next(e for e in especies if s.startswith(f'e_{e}JUMBO'))} for s, v in itens.items()})
    with open(os.path.join(M.TILES, 'arvores3d.json'), 'w', encoding='utf-8', newline='\n') as fh:
        json.dump({'itens': ind}, fh, separators=(',', ':'))


def main():
    if '--reempacotar' in sys.argv:   # refaz índice, pacotes e atlas a partir de um arvores3d.json antigo (tudo num arquivo)
        d = json.load(open(sys.argv[sys.argv.index('--reempacotar') + 1], encoding='utf-8'))
        return gravar({s: {'m': v['m'], 'base': v['base']} for s, v in d['itens'].items()}, d['modelos'], sorted({v['p'] for v in d['itens'].values()}))
    # --so a,b: só essas espécies; sem ele, só as que ainda não têm pacote (as feitas não mudam: o hash do catálogo usa o pacote)
    so = sys.argv[sys.argv.index('--so') + 1].split(',') if '--so' in sys.argv else \
        [e for e in ESPECIES if not os.path.exists(os.path.join(M.TILES, 'arvores3d', e + '.json'))]
    itens, modelos = {}, {}
    for esp in so:
        tipo = ESPECIES[esp]
        for f in sorted(os.listdir(M.TILES)):
            m = re.fullmatch(rf'(e_{esp}JUMBOXX?L_1_(\d+))\.png', f)
            if not m or int(m.group(2)) not in FICA[esp]:
                continue
            spr = m.group(1)
            modelos[spr] = modelo(spr, tipo)
            itens[spr] = {'m': spr, 'base': 0}
            print(spr, tipo, 'contorno', modelos[spr]['n'], flush=True)
    gravar(itens, modelos, so)


if __name__ == '__main__':
    main()
