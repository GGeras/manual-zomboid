#!/usr/bin/env python3
"""tiles_bases.py — busca as texturas BASE de chão e parede do jogo (uma por tipo, não por versão).

Uso (pasta projeto):
  python pipeline/pz/tiles_bases.py            folhas numeradas em out/bases/ (pisos.png, paredes.png) para escolher
  python pipeline/pz/tiles_bases.py --aplicar  lê pipeline/pz/tiles_bases.json (as escolhidas), extrai os sprites para
                                               assets/tiles/ e grava as paletas usadas pela Sandbox e pelo cena.js
  python pipeline/pz/tiles_bases.py --cercas   só as cercas, sem mexer no resto da paleta
Chão = solidfloor com o losango inteiro; parede = par WallW/WallN da mesma folha (com a janela e o vão de porta, se houver).
Versões parecidas (mesmo desenho e cor próxima) viram uma só: junta por semelhança, sem gastar olho nem token.
O número em cada amostra é em quantas células do mapa do jogo a base aparece: escolher as genéricas e comuns.
"""
import glob, io, json, os, re, sys, unicodedata
import numpy as np
from PIL import Image, ImageDraw, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(os.path.dirname(AQUI))
SAIDA = os.path.join(PROJ, 'out', 'bases')
MEDIA = r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media'
PACKS = ('Tiles2x.floor.pack', 'Tiles2x.pack')
sys.path.insert(0, AQUI)
from unpack import run  # noqa: E402


def definicoes():
    d = {}
    for f in glob.glob(MEDIA + '/tile_definitions/*.tiles.txt'):
        for m in re.finditer(r'// (\S+)\s*\n\s*tile\s*\{(.*?)\n\s*\}', open(f, encoding='utf-8', errors='replace').read(), re.S):
            d.setdefault(m.group(1), dict(re.findall(r'^[ \t]*(\w+)[ \t]*=[ \t]*(.*?)[ \t]*,?[ \t]*$', m.group(2), re.M)))
    return d


def folha_de(n):
    s, i = n.rsplit('_', 1)
    return s, int(i)


def candidatos(D):
    """[(tipo, chave, nomes)]: piso = [sprite]; parede = [W, N, janela W, janela N, porta W, porta N] (None = não tem)."""
    pisos, paredes = [], []
    for n, v in sorted(D.items(), key=lambda x: folha_de(x[0]) if x[0].rsplit('_', 1)[-1].isdigit() else (x[0], 0)):
        if not n.rsplit('_', 1)[-1].isdigit():
            continue
        s, i = folha_de(n)
        if 'solidfloor' in v and not re.search(r'burnt|rugs|overlay|roof|blood', s):
            pisos.append([n])
        if 'WallW' in v and not re.search(r'roof|burnt|fencing|detailing|decoration|carpentry|crafted|constructed|tent', s):
            irmao = lambda k, chave: f'{s}_{i + k}' if chave in D.get(f'{s}_{i + k}', {}) else None
            norte = irmao(1, 'WallN')
            if norte:
                paredes.append([n, norte, irmao(8, 'WindowW'), irmao(9, 'WindowN'), irmao(10, 'DoorWallW'), irmao(11, 'DoorWallN')])
    return pisos, paredes


def mapa():
    """sprite → células do mapa do jogo onde aparece (a lista de nomes de cada .lotheader): o que é comum × raro."""
    onde = {}
    for k, f in enumerate(glob.glob(MEDIA + '/maps/Muldraugh, KY/*.lotheader')):
        d = open(f, 'rb').read()
        n = int.from_bytes(d[8:12], 'little')
        for nome in d[12:].split(b'\n', n)[:n]:
            onde.setdefault(nome.decode('latin1'), set()).add(k)
    return onde


def sprites(nomes):
    """nome → imagem 128×256, lida dos pacotes do jogo."""
    tmp, quer, out = os.path.join(SAIDA, 'sprites'), set(nomes), {}
    falta = {n for n in quer if not os.path.exists(os.path.join(tmp, n + '.png'))}
    for p in PACKS:
        if falta:
            falta -= set(run(f'{MEDIA}/texturepacks/{p}', tmp, lambda n: n in falta))
    for n in quer:
        c = os.path.join(tmp, n + '.png')
        if os.path.exists(c):
            out[n] = Image.open(c).convert('RGBA')
    return out


def recorte(im, tipo):
    """O pedaço que importa, desentortado: losango do chão ou face da parede W."""
    if tipo == 'piso':   # 64×64: u = leste, v = sul
        return im.transform((64, 64), Image.AFFINE, (1, -1, 63, .5, .5, 192), Image.BILINEAR)
    return im.transform((64, 192), Image.AFFINE, (-1, 0, 66, .5, 1, 2), Image.BILINEAR)


def assinatura(img):
    a = np.asarray(img.convert('RGB').resize((16, 32 if img.height > img.width else 16), Image.BILINEAR), dtype=np.float32)
    cor = a.reshape(-1, 3).mean(0)
    g = a.mean(2)
    g = g - g.mean()
    forca = float(np.sqrt((g * g).mean()))
    return cor, g / (forca + 1e-6), forca


def parecidas(a, b):
    """mesmo tipo: cor quase igual, ou mesmo desenho com cor próxima (versão pintada / desgastada)."""
    d = float(np.linalg.norm(a[0] - b[0]))
    desenho = float((a[1] * b[1]).mean())
    lisas = a[2] < 7 and b[2] < 7
    return d < (16 if lisas else 11) or (d < 40 and desenho > .72) or (d < 24 and lisas)


def bases(lista, tipo, imgs):
    grupos = []
    for item in lista:
        im = imgs.get(item[0])
        if im is None or (tipo == 'parede' and item[1] not in imgs):
            continue
        r = recorte(im, tipo)
        al = np.asarray(r)[..., 3]
        if (al > 200).mean() < (.93 if tipo == 'piso' else .9):   # borda, remendo ou parede vazada
            continue
        s = assinatura(r)
        g = next((g for g in grupos if parecidas(g['s'], s)), None)
        if g:
            g['n'] += 1
            g['nomes'].append(item[0])
        else:
            grupos.append({'s': s, 'itens': item, 'n': 1, 'nomes': [item[0]]})
    return grupos


def folha(grupos, tipo, arquivo, colunas):
    w, h = (96, 112) if tipo == 'piso' else (72, 212)
    linhas = (len(grupos) + colunas - 1) // colunas
    tela = Image.new('RGB', (colunas * w, linhas * h), (40, 40, 40))
    d = ImageDraw.Draw(tela)
    for k, g in enumerate(grupos):
        x, y = (k % colunas) * w, (k // colunas) * h
        im = sprites(g['itens'][:1])[g['itens'][0]]
        r = recorte(im, tipo)
        if tipo == 'piso':   # 2×2 mostra se emenda
            for dx in (0, 1):
                for dy in (0, 1):
                    tela.paste(r.resize((44, 44)), (x + 4 + dx * 44, y + 20 + dy * 44), r.resize((44, 44)))
        else:
            tela.paste(r, (x + 4, y + 18), r)
        d.text((x + 4, y + 4), f"{k}  ({g['uso']})", fill=(255, 255, 0))
    tela.save(arquivo)


def aplicar():
    """tiles_bases.json (as escolhidas) → sprites em assets/tiles + paletas.js (vídeo) e paletas.json (Sandbox)."""
    E = json.load(open(os.path.join(AQUI, 'tiles_bases.json'), encoding='utf-8'))
    D = definicoes()
    paredes = {p[0]: p for p in candidatos(D)[1]}
    out = {'pisos': E['pisos'], 'paredes': {}}
    for k, v in E['paredes'].items():
        p = paredes[v['w']]
        out['paredes'][k] = {'nome': v['nome'], 'grupo': v['grupo'], **dict(zip(('w', 'n', 'jw', 'jn', 'pw', 'pn'), p))}
    cercas(E, out)
    extra = texturas_aprovadas(D, out)
    for tipo in ('pisos', 'paredes'):
        out[tipo].update(extra[tipo])
    # 18/12: o que já está na paleta nunca sai (cena gravada na Sandbox usa a chave); regra nova só barra o que entraria agora
    f = os.path.join(PROJ, 'assets', 'tiles', 'paletas.js')
    if os.path.exists(f):
        velha = open(f, encoding='utf-8').read(); velha = json.loads(velha[velha.index('{'):velha.rindex('}') + 1])
        for tipo in ('pisos', 'paredes'):
            v0 = velha.get(tipo, {})   # mesma ordem de antes (lista da Sandbox), os novos no fim
            out[tipo] = {**{k: out[tipo].get(k, v) for k, v in v0.items()}, **{k: v for k, v in out[tipo].items() if k not in v0}}
    print(len(extra['pisos']), 'chãos e', len(extra['paredes']), 'paredes vindos das texturas aprovadas do catálogo')
    quer = [n for v in out['pisos'].values() for n in v['sprites']]
    quer += [v[c] for v in out['paredes'].values() for c in ('w', 'n', 'jw', 'jn', 'pw', 'pn', 'poste') if v.get(c)]
    imgs = sprites(quer)
    tiles = os.path.join(PROJ, 'assets', 'tiles')
    novos = 0
    for n, im in imgs.items():
        if not os.path.exists(os.path.join(tiles, n + '.png')):
            im.save(os.path.join(tiles, n + '.png'))
            novos += 1
    for v in out['paredes'].values():   # janela/porta que o pacote não tem
        v.update({c: None for c in ('jw', 'jn', 'pw', 'pn') if v[c] not in imgs})
    gravar(out, imgs)
    print(len(out['pisos']), 'chãos,', len(out['paredes']), 'paredes;', novos, 'sprites novos (rodar: python pipeline/pz/tiles_meta.py assets/tiles)')


def cercas(E, out):
    """Cercas do jogo (fencing_01, WallWTrans/WallNTrans): paredes vazadas, com o mourão que fecha ponta e quina. 'cerca': 1 = cena.js e montador.ts."""
    for k, v in E['cercas'].items():
        out['paredes'][k] = {'nome': v['nome'], 'grupo': 'Cercas', 'w': v['w'], 'n': v['n'], 'jw': None, 'jn': None, 'pw': None, 'pn': None, 'poste': v['poste'], 'cerca': 1}


def so_cercas():
    """--cercas: refaz só as cercas na paleta gravada (o --aplicar relê os aprovados da Central e pode mudar o resto)."""
    E = json.load(open(os.path.join(AQUI, 'tiles_bases.json'), encoding='utf-8'))
    tiles = os.path.join(PROJ, 'assets', 'tiles')
    pal = open(os.path.join(tiles, 'paletas.js'), encoding='utf-8').read()
    out = json.loads(pal[pal.index('{'):pal.rindex('}') + 1])
    cercas(E, out)
    imgs = sprites([n for v in E['cercas'].values() for n in (v['w'], v['n'], v['poste'])])
    for n, im in imgs.items():
        if not os.path.exists(os.path.join(tiles, n + '.png')):
            im.save(os.path.join(tiles, n + '.png'))
    gravar(out, imgs)
    print(len(E['cercas']), 'cercas (rodar: python pipeline/pz/tiles_meta.py assets/tiles)')


def gravar(out, imgs):
    tiles = os.path.join(PROJ, 'assets', 'tiles')
    for tipo, d in out.items():   # cor média: aparece enquanto a textura não chega
        for v in d.values():
            if (v['sprites'][0] if tipo == 'pisos' else v['w']) not in imgs:
                continue
            a = np.asarray(imgs[v['sprites'][0] if tipo == 'pisos' else v['w']], dtype=np.float32)
            v['cor'] = '#%02x%02x%02x' % tuple(int(c) for c in a[a[..., 3] > 200][:, :3].mean(0))
    txt = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
    open(os.path.join(tiles, 'paletas.js'), 'w', encoding='utf-8', newline='\n').write(
        '// gerado por pipeline/pz/tiles_bases.py --aplicar (não editar)\nexport default ' + txt + ';\n')
    open(os.path.join(PROJ, '..', 'plataforma', 'app', 'src', 'sandbox', 'paletas.json'), 'w', encoding='utf-8', newline='\n').write(txt + '\n')


GRUPO_TX = {'piso interior': 'Pisos do jogo', 'piso exterior': 'Chão de fora do jogo', 'estrada': 'Rua do jogo',
            'grama/terra/areia/argila': 'Natureza do jogo', 'água': 'Natureza do jogo', 'neve': 'Natureza do jogo',
            'parede interior': 'Internas do jogo', 'parede exterior': 'Externas do jogo', 'construção': 'Construção do jogo'}


def texturas_aprovadas(D, ja):
    """Texturas APROVADAS no catálogo (texturas.js) → mais chãos e paredes da Sandbox (12/12, Onda 0 do plano).
    Só entra peça que fecha o ladrilho inteiro (o mesmo filtro das bases: losango ≥ 93 % opaco, face da parede ≥ 90 %),
    senão a emenda com o vizinho mostra fresta. Peças parecidas da mesma textura viram um chão só (variações sorteadas)."""
    sys.path.insert(0, os.path.join(PROJ, '..', 'ferramentas'))
    from catalogo_aviso import status_central
    st, origem = status_central()
    if not st:
        print('AVISO: status do catálogo indisponível (%s): sem texturas aprovadas' % origem)
        return {'pisos': {}, 'paredes': {}}
    tx = open(os.path.join(PROJ, 'texturas.js'), encoding='utf-8').read()
    usados = {n for v in ja['pisos'].values() for n in v['sprites']} | {v['w'] for v in ja['paredes'].values()}
    pares = candidatos(D)[1]
    out = {'pisos': {}, 'paredes': {}}
    for k, nome, grupo, tipo, pre, ids in re.findall(r"^\s{2}(\w+): \{ nome: '([^']+)', grupo: '([^']+)', tipo: '(\w+)', p: '(\w+)', ids: \[([^\]]*)\]", tx, re.M):
        if (st.get('textura.' + k) or {}).get('etapa') != 'aprovado' or grupo not in GRUPO_TX:
            continue
        g = GRUPO_TX[grupo]
        if tipo == 'chao':
            if 'rugs' in pre:   # 18/12: tapete do jogo tem borda em cada peça: repetido vira grade (linha na emenda, regra 16); o tx_tapetes_0 antigo fica
                continue
            nomes = [pre + i.strip() for i in ids.split(',') if pre + i.strip() not in usados]
            imgs = sprites(nomes)
            for j, b in enumerate(bases([[n] for n in nomes], 'piso', imgs)):
                out['pisos'][f'tx_{k}_{j}'] = {'nome': nome + (f' {j + 1}' if j else ''), 'grupo': g, 'sprites': b['nomes']}
        elif tipo == 'parede':
            folha = pre.rstrip('_')
            lst = [p for p in pares if folha_de(p[0])[0] == folha and p[0] not in usados]
            imgs = sprites([n for p in lst for n in p[:2]])
            for j, b in enumerate(bases(lst, 'parede', imgs)):
                out['paredes'][f'tx_{k}_{j}'] = {'nome': nome + (f' {j + 1}' if j else ''), 'grupo': g, **dict(zip(('w', 'n', 'jw', 'jn', 'pw', 'pn'), b['itens']))}
    return out


def slug(grupo):
    return unicodedata.normalize('NFD', grupo.split()[0].lower()).encode('ascii', 'ignore').decode()


def previa(chave, destino):
    """Folha de amostra de um grupo (pisos_casa, paredes_hospital…) para o catálogo."""
    pal = open(os.path.join(PROJ, 'assets', 'tiles', 'paletas.js'), encoding='utf-8').read()
    pal = json.loads(pal[pal.index('{'):pal.rindex('}') + 1])
    tipo, g = chave.split('_', 1)
    sel = [v for v in pal[tipo].values() if slug(v['grupo']) == g]
    col = 3
    w, h = (240, 240) if tipo == 'pisos' else (240, 320)
    tela = Image.new('RGB', (col * w, 70 + -(-len(sel) // col) * h), (32, 30, 28))
    d = ImageDraw.Draw(tela)
    def letra(s):   # a fonte padrão do PIL não tem acento (saía um quadrado no nome)
        for f in ('arial.ttf', 'DejaVuSans.ttf'):
            try:
                return ImageFont.truetype(f, s)
            except OSError:
                pass
        return ImageFont.load_default(size=s)
    grande, fonte = letra(30), letra(18)
    d.text((16, 18), f"{'Chãos' if tipo == 'pisos' else 'Paredes'}: {sel[0]['grupo']}", fill=(240, 232, 210), font=grande)
    tiles = os.path.join(PROJ, 'assets', 'tiles')
    for k, v in enumerate(sel):
        x, y = (k % col) * w, 70 + (k // col) * h
        im = Image.open(os.path.join(tiles, (v['sprites'][0] if tipo == 'pisos' else v['w']) + '.png')).convert('RGBA')
        r = recorte(im, 'piso' if tipo == 'pisos' else 'parede')
        if tipo == 'pisos':
            r = r.resize((104, 104), Image.LANCZOS)
            for dx in (0, 1):
                for dy in (0, 1):
                    tela.paste(r, (x + 16 + dx * 104, y + dy * 104), r)
        else:
            r = r.resize((96, 288), Image.LANCZOS)
            for dx in (0, 1):
                tela.paste(r, (x + 24 + dx * 96, y), r)
        d.text((x + 16, y + h - 28), v['nome'], fill=(220, 214, 196), font=fonte)
    tela.save(destino, quality=90)


def main():
    if '--previa' in sys.argv:
        return previa(*sys.argv[sys.argv.index('--previa') + 1:][:2])
    if '--cercas' in sys.argv:
        return so_cercas()
    if '--aplicar' in sys.argv:
        return aplicar()
    os.makedirs(SAIDA, exist_ok=True)
    D = definicoes()
    pisos, paredes = candidatos(D)
    imgs = sprites([p[0] for p in pisos] + [n for p in paredes for n in p[:2]])
    res, onde = {}, mapa()
    for tipo, lista, col in (('piso', pisos, 12), ('parede', paredes, 16)):
        g = bases(lista, tipo, imgs)
        for x in g:   # em quantas células do mapa a base (qualquer versão) aparece
            x['uso'] = len(set().union(*(onde.get(n, set()) for n in x['nomes'])))
        g.sort(key=lambda x: -x['uso'])
        folha(g, tipo, os.path.join(SAIDA, tipo + '.png'), col)
        res[tipo] = [{'i': k, 'sprites': x['itens'], 'versoes': x['n'], 'uso': x['uso']} for k, x in enumerate(g)]
        print(f'{tipo}: {len(lista)} no jogo → {len(g)} base(s)')
    json.dump(res, open(os.path.join(SAIDA, 'bases.json'), 'w'), indent=0)


if __name__ == '__main__':
    main()
