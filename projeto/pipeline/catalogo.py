#!/usr/bin/env python3
"""Catálogo de elementos e animações do canal (briefing canal/processo/15-catalogo-de-elementos.md).

Lê o código (pz.js, engine.js, sets.js, cenarios.js, ...) e os assets, e monta
projeto/catalogo/catalogo.json: um registro por item, com versão (hash do código
do item), episódios que usam e status de revisão.

Status: 'a revisar' -> 'aprovado' | 'corrigir'. Se o código de um item muda,
a versão sobe e o status volta para 'a revisar' (aprovado não fica valendo
para código novo). Status e notas existentes são preservados.

Uso (na raiz do repo ou em projeto/):
  python projeto/pipeline/catalogo.py --gerar     # (re)gera o catalogo.json
  python projeto/pipeline/catalogo.py --resumo    # contagem por categoria/status
  python projeto/pipeline/catalogo.py --checar    # sai com 1 se o catálogo está desatualizado
Só biblioteca padrão.
"""
import collections, os, hashlib, re, sys, json, glob, hashlib

PROJ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAIZ = os.path.dirname(PROJ)
SAIDA = os.path.join(PROJ, 'catalogo', 'catalogo.json')
CLIPS_LOTE = {}   # clipe -> lote (assets/pz/clips), preenchido no gerar
CATEGORIAS = ('personagem', 'zumbi', 'animal', 'animacao', 'acao', 'efeito', 'cenario', 'textura',
              'clima', 'objeto', 'veiculo', 'modelo', 'movel', 'vegetacao', 'tela', 'som', 'camera', 'voz', 'ceu', 'filtro',
              'mv_personagem', 'mv_efeito', 'mv_animacao', 'mv_som', 'mv_meme', 'mv_fala')   # mv_* = Multiverso (fora do jogo): pipeline/multiverso.py
STATUS = ('a revisar', 'aprovado', 'corrigir')


def ler(rel):
    with open(os.path.join(PROJ, rel), encoding='utf-8') as f:
        return f.read()


def lfs(caminho):
    """(oid sha256, tamanho) do arquivo do LFS — o MESMO baixado ou só com o ponteiro (sem `git lfs pull`).
    Assim o hash dos sons e dos prints não muda conforme o PC tem o LFS baixado ou não (passagem do EP33)."""
    with open(caminho, 'rb') as fh:
        dados = fh.read()
    if dados.startswith(b'version https://git-lfs'):
        txt = dados.decode('utf-8', 'replace')
        return re.search(r'oid sha256:(\w+)', txt).group(1), int(re.search(r'size (\d+)', txt).group(1))
    return hashlib.sha256(dados).hexdigest(), len(dados)


def ler_lfs(rel):
    """texto de um arquivo do LFS; para com erro se só tem o ponteiro (sem isso os itens dele sumiam do catálogo)"""
    txt = ler(rel)
    if txt.startswith('version https://git-lfs'):
        sys.exit('ERRO: %s está só com o ponteiro do LFS. Rode: git lfs pull --include="projeto/%s"' % (rel, rel))
    return txt


def js_json(txt):
    """Objeto literal simples de JS (chaves sem aspas, aspas simples, .5, vírgula sobrando, comentário //) -> texto JSON."""
    t = re.sub(r'//[^\n]*', '', txt)
    t = re.sub(r"'((?:[^'\\]|\\.)*)'", lambda m: json.dumps(m.group(1)), t)
    t = re.sub(r'(?<=[{,\s])([A-Za-z_]\w*)\s*:', r'"\1":', t)
    t = re.sub(r'(?<=[:\[,\s-])\.(\d)', r'0.\1', t)
    t = re.sub(r',(\s*[}\]])', r'\1', t)
    return t


def ficha_js(txt):
    """Linha da ficha do humanPZ (pz.js) -> dicionário (só as peças: sexo, pele, cabelo, roupas…); falhou = {}."""
    if not txt:
        return {}
    a = txt.index('{')
    corpo = txt[a:txt.rindex('}') + 1]
    try:
        d = json.loads(js_json(corpo))
    except ValueError:
        return {}
    return {k: d[k] for k in ('sex', 'skin', 'hair', 'hairColor', 'beard', 'beardColor', 'layers', 'wear', 'hat', 'pack', 'masks', 'bat', 'blood') if k in d}


def h(txt):
    return hashlib.sha1(txt.encode('utf-8')).hexdigest()[:10]


TOPO = re.compile(r'^(export |const |let |function |class |//|/\*)', re.M)


def bloco(src, nome):
    """Texto da declaração de topo `nome` (até a próxima declaração de topo)."""
    m = re.search(r'^(?:export )?(?:async )?(?:function|const|let|class)\s+' + re.escape(nome) + r'\b', src, re.M)
    if not m:
        return None
    n = TOPO.search(src, m.end())
    return src[m.start():n.start() if n else len(src)]


def chave_obj(src, objeto, chave):
    """Texto de `chave: ...` dentro de `const objeto = {` (até a próxima chave do mesmo nível)."""
    b = bloco(src, objeto) or ''
    m = re.search(r'^\s{2}' + re.escape(chave) + r'\s*:', b, re.M)
    if not m:
        return None
    n = re.search(r'^\s{2}[A-Za-z_]\w*\s*:|^\}', b[m.end():], re.M)
    return b[m.start():m.end() + (n.start() if n else len(b))]


def clip_json(src, nome):
    i = src.find('"%s":{"n":' % nome)
    if i < 0:
        return None
    j = src.find('":{"n":', i + len(nome) + 8)
    return src[i:j if j > 0 else i + 20000]


# ---------- uso nos episódios ----------
EPS = {}
for f in sorted(glob.glob(os.path.join(PROJ, 'ep[0-9][0-9]*.js')) + glob.glob(os.path.join(PROJ, 'ep[0-9][0-9]*.ep.json'))):
    ep = re.match(r'ep(\d+)', os.path.basename(f)).group(1)
    if int(ep) >= 900:   # laboratório de movimento (ep900), não é episódio
        continue
    with open(f, encoding='utf-8', errors='replace') as fh:
        EPS[ep] = EPS.get(ep, '') + fh.read()

# o episódio que chama uma função de animacoes.js também usa o que ela usa (clipes, sprites)
_ANIM = ler('animacoes.js')
for ep, t in list(EPS.items()):
    EPS[ep] = t + ''.join(bloco(_ANIM, f) or '' for f in re.findall(r'^export function (\w+)', _ANIM, re.M) if re.search(r'(?<![\w.])' + f + r'\s*\(', t))


def usos(padrao):
    rx = re.compile(padrao)
    return sorted((ep for ep, t in EPS.items() if rx.search(t)), key=int)


def palavra(nome):
    return r'\b' + re.escape(nome) + r'\b'


def metodo(src, nome):
    """Texto de um método de objeto literal (ex.: obj() dentro de cena() em tiles.js), com o comentário de cima, até o próximo método."""
    lin = src.splitlines(); ini = next((k for k, l in enumerate(lin) if re.match(r'^\s{4}' + re.escape(nome) + r'\(', l)), None)
    if ini is None:
        return ''
    a = ini
    while a > 0 and re.match(r'^\s{4}//', lin[a - 1]):
        a -= 1
    b = ini + 1
    while b < len(lin) and not re.match(r'^\s{4}(//|\w+\(|\};?$)', lin[b]) and not re.match(r'^\s{2}\};', lin[b]):
        b += 1
    return '\n'.join(lin[a:b])


def _sp(v):
    return [v] if isinstance(v, str) else [x[0] if isinstance(x, list) else x for x in v]


def sprites_movel(o):
    """todos os sprites de um objeto de moveis.js (direções, porta aberta, estados da janela)"""
    out = [s for v in o['d'].values() for s in _sp(v)] + [s for v in o.get('ab', {}).values() for s in _sp(v)] + [x for e in o.get('est', {}).values() for x in e.values()] + list(o.get('cima', {}).values())
    return list(dict.fromkeys(out))


def junta_prev(o):
    """peças planas de um objeto (quadro/toldo de 2+ ladrilhos na parede, tapete) que a prévia junta numa textura só (catalogo-prev.js pecasJuntas)"""
    if o['tipo'] != 'movel' or o.get('garagem'):
        return False
    ps = o['d'][next(x for x in ('S', 'E', 'W', 'N', '-') if x in o['d'])]
    if not isinstance(ps, list) or len(ps) < 2 or any(isinstance(p, list) and len(p) > 3 and p[3] for p in ps):
        return False
    b = o.get('b', {}); L = [b.get(p[0] if isinstance(p, list) else p) for p in ps]
    n0 = ps[0][0] if isinstance(ps[0], list) else ps[0]
    return (L[0] in ('W', 'N') and all(l == L[0] for l in L)) or (not any(L) and n0.startswith('floors_rugs'))


def sprites_previa(o):
    """sprites que aparecem na prévia (direção da frente, porta aberta, estados da janela, textura da porta 3D)"""
    d = next(x for x in ('S', 'E', 'W', 'N', '-') if x in o['d'])
    out = _sp(o['d'][d]) + [s for v in o.get('ab', {}).values() for s in _sp(v)] + [x for e in o.get('est', {}).values() for x in e.values()] + list(o.get('cima', {}).values())
    out += [v['tex'] for v in [x for w in (o.get('m3d') or {}).values() for x in ([y[1] for y in w] if isinstance(w, list) else [w])] if v and 'glb' in v and '/' not in v['tex']]
    if o['tipo'] == 'escada':
        out = [s for v in o['d'].values() for s in _sp(v)]
    return list(dict.fromkeys(out))


# sprites que já eram item do catálogo pelo orient.js antes do moveis.js (1 item por DIREÇÃO, 05/12). Os outros sprites que o orient.js
# confere (as outras direções do mesmo móvel) não viram item novo: o móvel inteiro já é esse item; os novos são 1 por objeto (moveis.js).
MOVEL_SPRITE = {'fixtures_sinks_01_9', 'furniture_tables_low_01_13', 'appliances_cooking_01_12', 'appliances_cooking_01_13',
                'appliances_refrigeration_01_0', 'appliances_refrigeration_01_1', 'appliances_television_01_0', 'appliances_television_01_1',
                'furniture_storage_01_12', 'furniture_storage_01_13', 'furniture_shelving_01_40', 'fixtures_counters_01_45', 'fixtures_counters_01_26',
                'fixtures_sinks_01_0', 'fixtures_sinks_01_1', 'furniture_seating_indoor_01_8', 'furniture_seating_indoor_01_9',
                'furniture_seating_indoor_01_56', 'furniture_seating_indoor_01_57', 'furniture_seating_indoor_01_58', 'furniture_seating_indoor_01_59',
                'furniture_seating_indoor_02_44', 'furniture_seating_indoor_02_45', 'furniture_seating_indoor_02_46', 'furniture_seating_indoor_02_47'}


def citado(nome):
    return r"""['"]""" + re.escape(nome) + r"""['"]"""


# ---------- inventário ----------
def inventario():
    itens = []

    def add(id, nome, cat, arquivo, codigo, uso, previa, params=None):
        assert cat in CATEGORIAS, cat
        if codigo is None:
            print('aviso: código não achado para', id, file=sys.stderr)
            codigo = ''
        itens.append({'id': id, 'nome': nome, 'categoria': cat, 'arquivo': arquivo,
                      'parametros': params or '', 'episodios': uso, 'hash': h(codigo), 'previa': previa})

    pz, eng, sets, cen = ler('pz.js'), ler('engine.js'), ler('sets.js'), ler('cenarios.js')
    models, animais = ler_lfs('assets/pz/models.js'), ler_lfs('assets/animais.js')

    # personagem e zumbis. parametros (13/12) = ficha legível para a Central (aba Catálogo › personagem): tipo, descrição e peças do jogo
    vozes = json.load(open(os.path.join(RAIZ, 'canal', 'vozes.json'), encoding='utf-8'))['vozes']
    voz_de = lambda pid: next((v['id'] for v in vozes if pid in v.get('personagens', [])), None)
    sob = bloco(pz, 'SOBREVIVENTE')
    add('personagem.sobrevivente', 'Sobrevivente (personagem fixo)', 'personagem', 'pz.js#SOBREVIVENTE',
        sob, usos(palavra('SOBREVIVENTE')), 'imagem',
        json.dumps({'tipo': 'dicas', 'descricao': 'jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila', 'ficha': ficha_js(sob),
                    'voz': voz_de('personagem.sobrevivente')}, ensure_ascii=False))
    # personagens dos curtas/histórias 3D (pz.js PERSONAGENS, 13/12): um item por ficha; hash = a linha da ficha
    pb = bloco(pz, 'PERSONAGENS') or ''
    for m in re.finditer(r"^  (\w+): \{ nome: '([^']+)'.*?(?=^  \w+: \{|^\};)", pb, re.M | re.S):
        pid = 'personagem.' + m.group(1)
        add(pid, m.group(2), 'personagem', 'pz.js#PERSONAGENS.' + m.group(1), m.group(0),
            usos(r'PERSONAGENS\.' + m.group(1)), 'imagem',
            json.dumps({'tipo': 'curta', 'descricao': 'curta/história 3D (regra 17)', 'ficha': ficha_js(m.group(0)), 'voz': voz_de(pid)}, ensure_ascii=False))
    # expressões faciais (22/12, expressoes.js): 1 item por expressão; hash = a linha dela + o motor que remonta o rosto
    ex = ler('expressoes.js'); motor_ex = ex[ex.index('const X0 ='):]
    for m in re.finditer(r"^  (\w+): \{ nome: '([^']+)', uso: '([^']+)'.*$", ex, re.M):
        add('acao.rosto_' + m.group(1), 'Rosto: ' + m.group(2), 'acao', 'expressoes.js#EXPRESSOES.' + m.group(1), m.group(0) + motor_ex,
            usos(r"rosto\([^)]*'" + m.group(1) + "'"), 'video',
            json.dumps({'descricao': 'expressão facial remontada da textura do jogo', 'quando usar': m.group(3), 'chamada': "rosto(S, '%s')" % m.group(1)}, ensure_ascii=False))
    zb = bloco(pz, 'ZUMBIS') or ''
    zuso = usos(r'zumbiPZ|ZUMBIS')
    for i, m in enumerate(re.finditer(r"^\s*\{ nome: '([^']+)'.*$", zb, re.M)):
        add('zumbi.%02d' % i, 'Zumbi: ' + m.group(1), 'zumbi', 'pz.js#ZUMBIS[%d]' % i, m.group(0), zuso, 'imagem')

    # animais (malha + clipes da B42)
    auso = usos(r'animalPZ|animalClip')
    # olhos de vaca e ovelha (pz.js OLHO, revisão 06/12) entram no hash do animal, das animações e do modelo parado
    olho = (bloco(pz, 'OLHO') or '') + (bloco(pz, 'olhos') or '')
    COM_OLHO = ('cow', 'sheep', 'sheared')
    import json as _j
    _ani = _j.loads(animais[animais.index('{'):animais.rindex('}') + 1]); VARI = _ani.get('vari', {})
    # texturas por raça (lua/shared/Definitions/animal): a tabela da espécie entra no hash do animal; cada raça fora do padrão vira um item `animal.<espécie>-<raça>`
    vari_txt = lambda a: (_j.dumps(VARI[('A_' + a)], sort_keys=True) + (bloco(pz, 'animalPZ') or '')) if 'A_' + a in VARI else ''
    # revisão 09/12 (Jose: "atravessa objeto ou corpo"): a medição do bicho na prévia (catalogo.js) entra no hash dos animais pequenos anotados
    _cj = ler('catalogo.js'); MEDE = ''.join(l for l in _cj.splitlines() if 'computeBoundingBox' in l or 'bicho.alto = Math.max' in l)
    PEQ = {'chick', 'kitten', 'mouse', 'rabbit', 'rat', 'turkey', 'poult'}
    mede = lambda a: MEDE if a in PEQ else ''
    # animal podre (mega revisão 07/12): chave própria ligada à malha da espécie (animais.js alias), textura *_Rotting do jogo
    for a in sorted(set(re.findall(r'"A_([a-z]+)":\[', animais)) | {k[2:] for k in _ani.get('alias', {})}):
        add('animal.' + a, {'cowtex': 'Animal: cow (raça holstein, 2ª textura do jogo Cow_BW_02)', 'sheeptex': 'Animal: sheep (raça rambouillet, textura Sheep_White)'}.get(a, 'Animal: ' + a), 'animal', 'assets/animais.js#A_' + a,
            (''.join(re.findall(r'"A_%s[^"]*":\{"n":[^}]{0,400}' % a, animais)) or a) + (olho if a in COM_OLHO else '') + vari_txt(a) + mede(a), auso, 'imagem')
    # móveis, eletrodomésticos e construções do jogo (regra 14): sprite ORIGINAL numa caixa 3D (tiles.js obj), direção conferida em assets/tiles/orient.js.
    # O hash cobre a linha do orient.js, o desenho (PNG) e o código de obj/assento do tiles.js; prévia = a peça no ladrilho, câmera dos vídeos (catalogo-prev.js).
    tl = ler('tiles.js'); cx = (bloco(tl, 'obj') or '') + (bloco(tl, 'assento') or '')
    # desenhos que só existem como lado de outro móvel (tiles_giros.py) não viram item próprio
    so_lado = set(' '.join(re.findall(r'^// so-lado: (.*)$', ler('assets/tiles/giros.js'), re.M)).split())
    orient_ids = set()
    for m in re.finditer(r"([a-z0-9_]+): \{ frente: '([NSEW])'(, encosta: 1)? \}", ler('assets/tiles/orient.js')):
        t, fr, enc = m.group(1), m.group(2), bool(m.group(3))
        png = os.path.join(PROJ, 'assets', 'tiles', t + '.png')
        if not os.path.exists(png) or t in so_lado:
            continue
        orient_ids.add(t)
        dh = hashlib.md5(open(png, 'rb').read()).hexdigest()
        par = next((l for l in (bloco(ler('catalogo-prev.js'), 'PAR_MOVEL') or '').splitlines() if t + ':' in l), '')   # revisão 09/12: a outra metade (mesa de 2 ladrilhos) entra no hash
        add('movel.' + t, 'Móvel (sprite do jogo): ' + t, 'movel', 'assets/tiles/orient.js#' + t, m.group(0) + dh + cx + par,
            usos(citado(t)), 'video', "obj('%s', i, j)  # frente %s%s" % (t, fr, ', encosta na parede' if enc else ''))
    # 07/12: os outros objetos do jogo (assets/tiles/moveis.js, gerado por pipeline/pz/add_moveis.py): 1 item por objeto, id = sprite da frente.
    # Hash = linha do objeto + md5 dos PNG da prévia + obj/assento (+ parede para porta/janela/cortina/quadro, + placa para luz, + malha .glb e portas3d.js da porta 3D).
    # 23/12: o método vem da base salva, não do tiles.js: código que só roda no kit reabria 1.400 móveis (327 aprovados) sem mudar a prévia
    bm = json.loads(ler('pipeline/catalogo_moveis_base.json')); cm = bm['obj'] + bm['assento']
    mv = ler('assets/tiles/moveis.js'); pd = bm['parede']; pl = bm['placa']; p3 = ler('portas3d.js')
    prev_cj = ler('catalogo-prev.js')
    portas = ler_lfs('assets/pz/portas_moveis.js'); PJ = json.loads(portas[portas.index('{'):portas.rindex('}') + 1])['mesh']
    # 1 item por objeto do jogo (moveis.js): as peças de um mesmo objeto já vêm juntas em "d" (SpriteGridPos do jogo; tapete sem
    # SpriteGridPos: add_moveis.py monta pela emenda do desenho). Variantes com o mesmo nome (v) são objetos DIFERENTES (cada quadro,
    # cada lixo, cada porta) e seguem 1 item cada (revisão 14/12, Bruno: o agrupamento por nome tirava itens da Sandbox).
    for m in re.finditer(r'^"([a-z0-9_]+)":(\{.*\}),?$', mv, re.M):
        k, o = m.group(1), json.loads(m.group(2))
        if any(s in orient_ids for s in sprites_movel(o)):
            continue   # já tem item pelo orient.js (correção manual)
        pngs = [os.path.join(PROJ, 'assets', 'tiles', s + '.png') for s in sprites_previa(o)]
        dh = ''.join(hashlib.md5(open(f, 'rb').read()).hexdigest() for f in pngs if os.path.exists(f))
        g3 = ''.join(json.dumps(PJ.get(v['glb']), sort_keys=True) for v in [x for w in (o.get('m3d') or {}).values() for x in ([y[1] for y in w] if isinstance(w, list) else [w])] if v and 'glb' in v)
        cod = m.group(0) + dh + cm + (pd if o.get('b') or o['tipo'] in ('porta', 'janela') else '') + (pl if o['g'] == 'luz' else '') + (g3 + p3 if g3 else '')
        if o['tipo'] == 'porta' and o.get('ab') and not o.get('garagem') and not g3:   # revisão 14/12: porta aberta sem malha (portaAberta) entra no hash
            cod += bloco(prev_cj, 'portaAberta') or ''
        if k in ('walls_garage_01_0', 'walls_garage_02_0'):   # 15/12 (Jose: "dá para ver a costura entre as partes"): as 3 peças num plano só também na cena e na Sandbox
            cod += bm['face']
        if junta_prev(o):   # revisão 14/12: peças vizinhas numa textura só (sem linha na emenda)
            cod += bloco(prev_cj, 'pecasJuntas') or ''
        if k == 'camping_01_9':   # 23/12 (Jose: listra na junção): mesa de piquenique em peça única
            cod += bloco(prev_cj, 'mesaInteira') + json.dumps(json.loads(ler('assets/tiles/malhas3d.json'))['modelos']['camping_01_8@0@1+camping_01_9@0@0+camping_01_10@1@1+camping_01_11@1@0'])
        nome = 'Portão de garagem' if k.startswith('walls_garage') else o.get('pt') or o['n']   # 23/12 (Jose): os 6 portões inteiros; textura.walls_garage = só as paredes
        add('movel.' + k, '%s: %s' % ({'porta': 'Porta', 'janela': 'Janela', 'escada': 'Escada'}.get(o['tipo'], 'Móvel'), nome) + ('' if o.get('pt') else ' (nome do jogo)'),
            'movel', 'assets/tiles/moveis.js#' + k, cod, usos(citado(k)), 'video', '%s %s · grupo %s' % (o['tipo'], o['n'], o['g']))
    for key, vv in sorted(VARI.items()):
        a = key[2:]
        for raca, txt in sorted(vv['v'].items()):
            if raca != vv['padrao']:
                # perua: no jogo é o estágio turkeyhen (fêmea, textura turkey_hen), não raça (o peru só tem a raça meleagris); só o nome muda
                add('animal.%s-%s' % (a, raca), 'Animal: turkey (fêmea: estágio turkeyhen, textura Turkey_Hen)' if key + raca == 'A_turkeyperua' else 'Animal: %s (raça %s)' % ({'cowtex': 'cow', 'sheeptex': 'sheep'}.get(a, a), raca), 'animal', 'assets/animais.js#%s' % key,
                    key + raca + txt + (bloco(pz, 'animalPZ') or '') + hashlib.md5(_ani['tex'].get(txt, '').encode()).hexdigest() + mede(a), auso, 'imagem')
    # objetos do jogo em lotes (add_itens.py, regra 14): malha + textura originais; o índice (não-LFS) traz categoria, nome em PT-BR e a impressão de cada um
    DUPLICADO_OBJ = {'blockanvil'}   # = blacksmithanvil (revisão 07/12)
    # revisão 14/12 (Jose: [Ruído] "um monte de versão da mesma coisa"): os segmentos de rampa saem; fica só iso_ramp10segment1 (o código fica)
    DUPLICADO_OBJ |= {'iso_ramp10segment%d' % i for i in range(2, 11)} | {'iso_ramp20segment%d' % i for i in range(1, 21)}
    if os.path.exists(os.path.join(PROJ, 'assets', 'pz', 'itens', '_index.js')):
        ix = ler('assets/pz/itens/_index.js'); IXJ = json.loads(ix[ix.index('{'):ix.rindex('}') + 1])
        for k, v in sorted(IXJ.items()):
            if k in DUPLICADO_OBJ:   # revisão 07/12 (Jose: [Duplicado]): fica só o indicado
                continue
            add('objeto.' + k, 'Objeto do jogo: ' + v['nome'], 'objeto', 'assets/pz/itens/%s.js#%s' % (v['cat'], k), k + v['h']
                + next((l for l in ler('catalogo.js').splitlines() if l.startswith('const GIRO_INI') and ' %s:' % k in l), ''), usos(palavra(k)), 'imagem')
    # a linha do clipe em pz.js AJUSTE_CLIP entra no hash (correção = versão nova), com o que ela usa (atadura, roupa)
    aj = bloco(pz, 'AJUSTE_CLIP') or ''

    def ajuste(c):
        m = re.search(r'^\s*%s:.*$' % re.escape(c), aj, re.M)
        if not m:
            return ''
        linha = m.group(0).strip()
        if 'atadura:' in linha:
            linha += ''.join(bloco(pz, n) or '' for n in ('ATAD', 'gaze', 'atadura'))
        if 'roupa:' in linha:
            linha += bloco(pz, 'ROUPAS') or ''
        return linha

    # galinha e galo: olhos, bico, crista e barbela (pz.js AVE) entram no hash das animações da ave
    AVE = {'hen': 'A_hen', 'rooster': 'A_rooster'}
    ave = ''.join(bloco(pz, n) or '' for n in ('aveCores', 'avePecas'))
    prev = ler('catalogo-prev.js')   # prévia montada no lugar (cow_onhook no gancho do jogo, revisão 07/12): o código dela entra no hash
    MONTADA = {'cow_onhook': 'ganchoVaca'}
    MONTADA.update({c: 'ganchoBicho' for c in ('calf_onhook', 'sheep_onhook', 'ram_onhook', 'pig_onhook', 'deer_onhook', 'doe_onhook', 'fawn_onhook')})   # mega revisão 07/12: os demais no gancho do jogo
    for c in sorted(set(re.findall(r'"([a-z]+_[A-Za-z0-9_]+)":\{"n":', animais))):
        a = AVE.get(c.split('_')[0])
        add('animacao.' + c, 'Animação do jogo (animal): ' + c, 'animacao', 'assets/animais.js',
            clip_json(animais, c) + ajuste(c) + vari_txt(c.split('_')[0]) + ((chave_obj(pz, 'AVE', a) or '') + ave if a else '') + (olho if c.split('_')[0] in COM_OLHO else '') + (bloco(prev, MONTADA[c]) or '' if c in MONTADA else '') + mede(c.split('_')[0]),
            usos(citado(c)), 'video')

    # 100 animações do jogo (humanos/zumbis)

    na_mao = dict(re.findall(r"^  (s_\w+): (\[.*\]),$", ler('catalogo.js').split('const NA_MAO = {', 1)[1].split('};', 1)[0].replace('\r', ''), re.M))   # 15/12: objeto do jogo na mão, na prévia
    for c in re.findall(r'"([sz]_[A-Za-z0-9_]+)":\{"n":', models):
        quem = 'zumbi' if c.startswith('z_') else 'sobrevivente'
        add('animacao.' + c, 'Animação do jogo (%s): %s' % (quem, c), 'animacao', 'assets/pz/models.js',
            clip_json(models, c) + ajuste(c) + na_mao.get(c, ''), usos(citado(c)), 'video', "pose(h, { clip: ['%s', quadro, loop] })" % c)

    # clipes em lote (15/12, pipeline/pz/add_clips_lote.py): assets/pz/clips/<lote>.js, carregados sob demanda (PZ.addClips)
    try: idx_txt = ler('assets/pz/clips/_index.js')
    except Exception: idx_txt = ''
    CLIPS_LOTE.clear()
    if idx_txt and not idx_txt.startswith('version https://git-lfs'):
        idx = json.loads(idx_txt[idx_txt.index('{'):idx_txt.rindex('}') + 1]); lote_txt = {}
        for c, (lote, n, arq_jogo) in idx.items():
            if lote not in lote_txt: lote_txt[lote] = ler_lfs('assets/pz/clips/%s.js' % lote)
            quem = 'zumbi' if c.startswith('z_') else 'sobrevivente'; CLIPS_LOTE[c] = lote
            add('animacao.' + c, 'Animação do jogo (%s): %s' % (quem, c), 'animacao', 'assets/pz/clips/%s.js' % lote,
                (clip_json(lote_txt[lote], c) or '') + ajuste(c), usos(citado(c)), 'video', "await PZ.addClips('%s'); pose(h, { clip: ['%s', quadro, loop] })  // %s" % (c, c, arq_jogo))

    # frentes de 15/12 (Jose conferiu, projeto/catalogo/prontos-para-render-2026-12-15.md): módulos extra/*.js + índices gerados pelos add_*.py.
    # Prévia montada em catalogo-prev.js (frentes15); o código da prévia entra no hash (correção = versão nova).
    def _jidx(p):
        try: t = ler_lfs(p) if p.endswith('.js') else ler(p)
        except Exception: return None
        if not t or t.startswith('version https://git-lfs'): return None
        i = t.index('{', t.index('export default') if 'export default' in t else 0)
        return json.JSONDecoder().raw_decode(t[i:])[0]
    _prev15 = bloco(ler('catalogo-prev.js'), 'frentes15') or ''
    _h = lambda *x: json.dumps(x, sort_keys=True, ensure_ascii=False) + _prev15
    # clipes de animal (add_clips_animais.py): {clipe: [lote, quadros, arquivo do jogo, malha]}
    for c, (lote, nq, arq_jogo, malha) in sorted((_jidx('assets/pz/clips/_index_animais.js') or {}).items()):
        add('animacao.' + c, 'Animação do jogo (animal): %s' % c, 'animacao', 'assets/pz/clips/%s.js' % lote,
            _h(c, lote, nq, arq_jogo, malha, hashlib.md5(ler_lfs('assets/pz/clips/%s.js' % lote).encode()).hexdigest()) + ajuste(c), usos(citado(c)), 'video',
            "await addClipsAnimais('%s'); PZ.animalClip(o, '%s', quadro, loop)  // %s" % (c, c, arq_jogo))
    # ferimento, curativo, sangue, sujeira e dano de zumbi (add_marcas.py); 'mascara' = apoio, sem prévia
    for k, v in sorted((_jidx('assets/pz/marcas/_index.js') or {}).items()):
        if v.get('g') == 'mascara' or v.get('tipo') == 'mascara': continue
        add('efeito.marca_' + k.replace('.', '_', 1), 'Marca do jogo no corpo: ' + v.get('nome', k), 'efeito', 'extra/marcas.js#' + k,
            _h(k, v) + (bloco(ler('catalogo-prev.js'), 'efeitoArma') or '' if v.get('alvo') == 'arma' else ''), usos(palavra(k.split('.')[0])), 'video',
            ("marcarArma(PZ.propMesh(malha, textura), '%s')" if v.get('alvo') == 'arma' else "await aplicarMarca(h, '%s')") % k)
    # cabelos e barbas que não estão em models.js (add_cabelos.py, lote Cabelo)
    _cab = _jidx('assets/pz/cabelos.js') or {}
    _vistos = set()
    for sx, est in sorted((_cab.get('estilos') or {}).items()):
        for e, v in sorted(est.items()):
            if v.get('lote') != 'Cabelo' or not v.get('malha') or v['malha'] in _vistos: continue
            _vistos.add(v['malha'])
            add('modelo.cabelo_' + v['malha'], 'Cabelo do jogo: %s (%s)' % (v['nome'], sx), 'modelo', 'extra/cabelos.js#%s:%s' % (sx, e),
                _h(sx, e, v), usos('cabelo'), 'video', "...cabelo('%s', '%s', cor)" % (sx, e))
    for e, v in sorted((_cab.get('barbas') or {}).items()):
        if v.get('lote') != 'Cabelo' or not v.get('malha') or v['malha'] in _vistos: continue
        _vistos.add(v['malha'])
        add('modelo.cabelo_' + v['malha'], 'Barba do jogo: %s' % v['nome'], 'modelo', 'extra/cabelos.js#barba:%s' % e,
            _h('barba', e, v), usos('barba'), 'video', "...barba('%s', cor)" % e)
    # clarão de tiro e traçante (add_fx.py); pedaços de sangue (gibs) ficam fora até aparecerem na cena (Jose, 15/12)
    # 17/12: a prévia deles e a do sangue na arma saiu do frentes15 para efeitoArma (catalogo-prev.js); o código dela entra no hash desses
    _arma = bloco(ler('catalogo-prev.js'), 'efeitoArma') or ''
    _fx = _jidx('assets/pz/fx/_index.js') or {}
    for k, v in sorted((_fx.get('clarao') or {}).items()):
        armas = sorted(a for a, d in (_fx.get('armas') or {}).items() if d.get('clarao') == k)
        add('efeito.clarao_' + k.replace('muzzle_flash_', ''), 'Clarão de tiro do jogo: %s' % (', '.join(_fx['armas'][a]['nome'] for a in armas) or k), 'efeito', 'extra/fx.js#clarao:' + k,
            _h(k, v, armas) + _arma, usos('tiro'), 'video', "FX.disparo(FX.armaNaMao(S, '%s'), quadro)" % (armas[0] if armas else k))
    for k, v in sorted((_fx.get('tracantes') or {}).items()):
        add('efeito.tracante_' + k, 'Traçante do jogo: %s' % k, 'efeito', 'extra/fx.js#tracante:' + k,
            _h(k, v) + _arma + (bloco(ler('catalogo-prev.js'), 'efeitoTracante') or ''), usos('tiro'), 'video', "FX.tracante('%s', de, para)" % k)
    # vento, tempestade e incêndio do jogo (add_clima.py, extra/clima2.js; ligados em 18/12): clima da cena (Sandbox: Clima; cena.js), sem peça para colocar
    _c2, _c2p = ler('extra/clima2.js'), (bloco(prev, 'clima2') or '') + (bloco(prev, 'lugar') or '')
    _c2a = ler('assets/clima/_index.json') if os.path.exists(os.path.join(PROJ, 'assets', 'clima', '_index.json')) else ''
    for k, nome, fns in (('vento', 'Vento do jogo: a vegetação balança em rajadas e a sombra das nuvens corre no chão', ('vegetacao', 'rajada', 'vento', 'parar', 'nuvens')),
                         ('tempestade', 'Tempestade do jogo: chuva forte inclinada pelo vento, céu escuro e relâmpago', ('vento', 'nuvens', 'montarChuva', 'chuva', 'tempestade')),
                         ('incendio', 'Incêndio do jogo: fogo que passa de ladrilho em ladrilho, com fumaça e chão queimado', ('ESTAGIO', 'MATF', 'quadroUV', 'incendio'))):
        add('clima.' + k, nome, 'clima', 'extra/clima2.js#' + k, ''.join(bloco(_c2, f) or '' for f in fns) + _c2p + _c2a, usos(r'CL2\.%s\(' % k), 'video',
            "CL2.%s(%s)" % (k, "f, k, { C }" if k == 'vento' else "f, { C, at: [x, z] }" if k == 'tempestade' else "{ C, i, j }, { raio }).update(f)"))
    # interface do jogo (add_ui.py): 1 item por família de tela; prévia = folha das peças originais (pipeline/pz/ui_folha.py, sem GPU)
    try: _ui = json.loads(ler('assets/ui-jogo/_index.json'))['familias']
    except Exception: _ui = {}
    for k, v in sorted(_ui.items()):
        add('tela.ui_' + k, 'Interface do jogo: %s' % v['nome'], 'tela', 'assets/ui-jogo/_index.json#' + k,
            _h(k, v, ler('pipeline/pz/ui_folha.py')), usos(palavra(k)), 'imagem', "assets/ui-jogo/%s/<peça>.png  // %s" % (k, v.get('tela', '')))
    # zumbis pelos trajes do jogo (add_zumbis.py): foto do traje padrão
    for k, v in sorted((_jidx('assets/pz/zumbis/_trajes.js') or {}).items()):
        add('zumbi.traje_' + k.lower(), 'Zumbi do jogo com traje: %s' % (v.get('nome', k) if isinstance(v, dict) else k), 'zumbi', 'extra/zumbis.js#' + k,
            _h(k, v), usos('zumbi'), 'imagem', "await zumbiDoTraje('%s', scene)" % k)

    # animações e efeitos criados nos episódios (animacoes.js): uma linha em ANIMACOES + a função; prévia = trecho do episódio de exemplo
    anim = ler('animacoes.js')
    # revisão 07/12 (Jose: "Ruído - não é usado em nada"): saem do catálogo; a função fica em animacoes.js
    # 16/12 (Jose: ruído): a abertura antiga (aberturaZumbi) sai do catálogo; o código fica (EP33-45 publicados usam)
    RUIDO_ANIM = {'aberturaZumbi', 'armadilhaJogo', 'arremessoCorpo', 'bichoVem', 'cheiro', 'fogueiraCadaveres', 'gramaLeve', 'iconeChao',
                  'moscas', 'pocaSangue', 'sentarNaBeirada', 'sumirAosPoucos'}
    for m in re.finditer(r"^\s*(\w+): \{ nome: '([^']+)'.*$", bloco(anim, 'ANIMACOES') or '', re.M):
        if m.group(1) in RUIDO_ANIM:
            continue
        add('animacao.ep.' + m.group(1), m.group(2), 'animacao', 'animacoes.js#' + m.group(1),
            m.group(0).strip() + (bloco(anim, m.group(1)) or ''), usos(palavra(m.group(1))), 'video', m.group(1) + '(...)')

    # ações v3 (engine.js); jogo() = o clipe do jogo de cada ação (modelos pz), entra no hash de cada uma
    jg = bloco(eng, 'jogo') or ''
    for k, nome, p in (('swing', 'Golpe a duas mãos', 'swing: strike(lf, hit)'),
                       ('shove', 'Empurrão', 'shove: shoveAt(lf, hit)'),
                       ('stomp', 'Pisão', 'stomp: stompAt(lf, hit)')):
        add('acao.' + k, 'Ação v3: ' + nome, 'acao', 'engine.js#ACT.' + k,
            (chave_obj(eng, 'ACT', k) or '') + (bloco(eng, 'ACTD') or '') + '\n'.join(l for l in jg.splitlines() if re.search(palavra(k), l)),
            usos(palavra(p.split('(')[0].split(': ')[1])), 'video', p)
    pose = (bloco(eng, 'pose') or '') + '\n' + jg
    for k, nome in (('guard', 'Guarda'), ('sit', 'Sentar'), ('slump', 'Ofegante'), ('crouch', 'Agachar'),
                    ('lean', 'Inclinar'), ('hold', 'Segurar'), ('flinch', 'Zumbi recua'), ('jolt', 'Zumbi caído leva pisão'),
                    ('attack', 'Zumbi agarra'), ('bite', 'Zumbi morde')):
        linhas = '\n'.join(l for l in pose.splitlines() if re.search(palavra(k), l))
        add('acao.' + k, 'Ação v3: ' + nome, 'acao', 'engine.js#pose', linhas, usos(r'\b' + k + r'\s*:'), 'video', k + ': ...')
    zd = (bloco(eng, 'zDead') or '') + jg
    # revisão 04/12: zdead0 e zwalk saem (repetiam animacao.z_shovefall / animacao.z_walk); o código continua igual
    for s, nome in ((1, 'girando'), (2, 'de bruços')):
        add('acao.zdead%d' % s, 'Ação v3: morte do zumbi ' + nome, 'acao', 'engine.js#zDead', zd,
            usos(r'deadStyle\s*:\s*%d' % s) if s else usos(r'\bdead\s*:'), 'video', 'dead: frames, deadStyle: %d' % s)
    # ações com objeto: empunhadura, ik, tronco, gira (peças do machadoNaMao/tomar remédio) e tomarRemedio/quadroPills (= animacao.s_pills)
    # saíram na revisão 04/12 (vídeo repetido); machadoNaMao fica e junta o código das peças no hash
    emp = ler('empunhar.js')
    add('acao.machadoNaMao', 'Ação com objeto: machadoNaMao', 'acao', 'empunhar.js#machadoNaMao',
        ''.join(bloco(emp, n) or '' for n in ('machadoNaMao', 'empunhadura', 'ik', 'tronco', 'gira')), usos(palavra('machadoNaMao')), 'video')
    for f, ids in ():
        src = ler(f)
        for n in ids:
            add('acao.' + n, 'Ação com objeto: ' + n, 'acao', f + '#' + n, bloco(src, n), usos(palavra(n)), 'video')

    # efeitos
    for n, nome in (('hitFx', 'Impacto'), ('burst', 'Estilhaço/sangue'), ('puff', 'Fumaça/vapor'),
                    ('flashAt', 'Clarão de tiro'), ('swoosh', 'Rastro do golpe')):
        add('efeito.' + n, 'Efeito: ' + nome, 'efeito', 'engine.js#' + n, bloco(eng, n) + (next((l for l in prev.splitlines() if "nome === 'puff'" in l), '') if n == 'puff' else ''), usos(palavra(n)), 'video')   # puff: a prévia (catalogo-prev.js) entra no hash
    add('efeito.shake', 'Efeito: tremor de câmera', 'efeito', 'engine.js#c.shake',
        '\n'.join(l for l in eng.splitlines() if 'shake' in l), usos(r'\.shake\b'), 'video')
    # efeitos de acabamento (A17, 21/12): permitidos no quadro com o id do catálogo em userData.uid (portão EFEITO FORA DO CATÁLOGO, cena_portoes.mjs)
    add('efeito.poeira_ar', 'Efeito de acabamento: poeira no ar (pontos claros flutuando em volta do enquadramento)', 'efeito', 'engine.js#dust',
        '\n'.join(l for l in eng.splitlines() if re.search(r'\bdust\b|updDust|\bdpos\b|\bDN\b', l)), usos(r'\bdust\b'), 'video', "userData.uid = 'efeito.poeira_ar'")
    _tom = ler('tomada.js')
    add('efeito.halo_lampiao', 'Efeito de acabamento: halo do lampião aceso (brilho aditivo em volta da chama)', 'efeito', 'tomada.js#BRILHO',
        '\n'.join(l for l in _tom.splitlines() if 'BRILHO' in l), usos(r'\blampiao\s*\('), 'video', "userData.uid = 'efeito.halo_lampiao'")

    # cenários, clima e objetos de cenarios.js
    CLIMA = {'neve', 'nevada', 'manchasNeve', 'pocas', 'chuvaChao', 'calor', 'calorOff', 'clarao', 'clima', 'luzInterior', 'coneLuz', 'neblina'}
    OBJ = {'arvore', 'ARBUSTO', 'arbustoFruta', 'COLCHAO'}
    UTIL = {'camOn', 'rota', 'VEL', 'PISO',  # ajudantes, não são elementos visuais
            'ARBUSTO_FRUTA', 'animalParado', 'borda', 'enfeita',
            'cochoCheio', 'porteiraFerro', 'PECAS_JOGO', 'pecaDoJogo', 'PECAS_3D', 'peca3d', 'em3d', 'luzAutomatica', 'semAtravessar', 'luzDoJogo',   # 15/12: viram objeto.cocho_comida, cocho_agua, porteira_ferro e as peças de PECAS_JOGO (abaixo)
            'arvore3d', 'arbusto3d', 'arbustoFruta3d',  # 14/12: a versão 3D entra no hash do item (arvore, ARBUSTO, arbustoFruta), não é item próprio
            'fecharCercas', 'umaLuz', 'sombras', 'DIA_DO_JOGO', 'luzDoDia'}   # 17/12: cerca fechada e luz única (ajustes de cena, não elementos)
            # 10/12: auxiliares dos lugares (lista de arbustos, animal parado, mato de borda, enfeite), não cenários
    # revisão 07/12 (Jose: "apagar cenário/elemento, ruído"): saem do catálogo; o código fica (episódios publicados usam)
    RUIDO = {'casaFora', 'centro', 'cercado', 'condominio', 'praca', 'quarto', 'sobrado'}
    RUIDO |= {'luzInterior', 'COLCHAO'}   # revisão 10/12 (Jose: ruído): saem do catálogo; o código fica
    for n in re.findall(r'^export (?:function|const) (\w+)', cen, re.M):
        if n in UTIL or n in RUIDO:
            continue
        cat = 'clima' if n in CLIMA else 'objeto' if n in OBJ else 'cenario'
        arbusto = n in ('ARBUSTO', 'arbustoFruta')   # 16/12 (Jose: categoria errada): aba Vegetação; o id continua objeto.* (cenas salvas usam)
        # a mata viva faz parte do lugar floresta: mudou ela, a floresta volta para revisão
        add('%s.%s' % (cat, n), {'ARBUSTO': 'Arbusto do jogo', 'arbustoFruta': 'Arbusto com fruta'}.get(n, n), 'vegetacao' if arbusto else cat, 'cenarios.js#' + n, bloco(cen, n) + (bloco(cen, 'mataViva') if n == 'floresta' else '') + (bloco(cen, 'arvore3d') + metodo(ler('tiles.js'), 'cruzada') if n == 'arvore' else '') + (''.join(l for l in prev.splitlines() if 's_tosleep' in l) if n == 'COLCHAO' else '') + (''.join(l for l in prev.splitlines() if "nome === 'ARBUSTO'" in l or 'const girando' in l) + bloco(cen, 'arbusto3d') + metodo(ler('tiles.js'), 'cruzada') if n == 'ARBUSTO' else '') + (''.join(l for l in prev.splitlines() if "nome === 'arbustoFruta'" in l or 'const girando' in l) + bloco(cen, 'arbustoFruta3d') + metodo(ler('tiles.js'), 'cruzada') if n == 'arbustoFruta' else '') + (''.join(l for l in prev.splitlines() if "nome === 'neblina'" in l or 'CEN.neblina(' in l) if n == 'neblina' else '') + ('categoria: vegetacao' if arbusto else ''), usos(r'neblina\(' if n == 'neblina' else palavra(n)),   # neblina(): a função do jogo, não a camada clima('neblina')
            'video' if cat == 'clima' or n == 'arvore' else 'imagem')   # árvore 3D (14/12): girando

    # peças em 3D (16/12, cenarios.js PECAS_3D): o hash leva o molde de moveis3d.py e a linha da peça
    m3d_py = ler('pipeline/pz/moveis3d.py').split('# ---------- peças de rua e de fazenda')[1].split('def _alinhar')[0]
    m3d_py2 = ler('pipeline/pz/moveis3d.py').split('# ---------- peças de rua redondas')[1].split('# ---------- galinheiro')[0]   # 23/12: hidrante, poste, placas e fogueira (bloco próprio: não reabre os outros)
    m3d_gal = ler('pipeline/pz/moveis3d.py').split('# ---------- galinheiro')[1].split('def pecas_rua')[0]
    _it3d, _lisas = json.loads(ler('assets/tiles/moveis3d.json'))['itens'], json.loads(ler('assets/tiles/malhas3d.json'))['modelos']   # 23/12: malha lisa no lugar das caixas entra no hash só da peça que tem
    lisa = lambda s: json.dumps(_lisas[_it3d[s]['m']]) if s in _it3d and _it3d[s]['m'] in _lisas else ''
    def em3d(n):
        bl = cen.split('PECAS_3D = {')[1].split('};')[0]
        m = re.search(r"\b%s: '([^']+)'" % n, bl)
        return (m.group(0) + bloco(cen, 'peca3d') + metodo(ler('tiles.js'), 'peca3d') + (m3d_gal if n == 'galinheiro' else m3d_py2 if n in ('fogueira', 'hidrante', 'poste_rua', 'placa_pare', 'placa_curva') else m3d_py) + lisa(m.group(1))) if m else ''
    for n, nome in (('cocho_comida', 'Cocho cheio de ração'), ('cocho_agua', 'Cocho cheio de água')):   # 15/12: peça vazia + conteúdo do jogo
        add('objeto.' + n, nome, 'objeto', 'cenarios.js#' + n, n + bloco(cen, 'cochoCheio') + em3d(n), [], 'imagem')

    for n, nome in PECAS_JOGO.items():   # peças do jogo que são só desenho no mapa (15/12)
        add('objeto.' + n, nome, 'objeto', 'cenarios.js#' + n, next(l for l in cen.split('PECAS_JOGO = {')[1].splitlines() if n + ': [' in l or (n.startswith('faixa_rua_') and 'faixa_rua_' in l)) + (n if n.startswith('faixa_rua_') else '') + bloco(cen, 'pecaDoJogo') + em3d(n) + ('grupo: Animais/Fazenda' if n == 'abrigo_animal' else ''), [], 'video' if n == 'fogueira' else 'imagem')
    add('objeto.porteira_ferro', 'Porteira de ferro fechada', 'objeto', 'cenarios.js#porteira_ferro', bloco(cen, 'porteiraFerro') + em3d('porteira_ferro') + metodo(ler('tiles.js'), 'face'), [], 'imagem')

    # lugares montados na Sandbox (assets/sandbox/<fn>.cena.json, 12/12): mapa na aba Mapas pelo montarSandbox (cena.js), como no vídeo
    for f in sorted(glob.glob(os.path.join(PROJ, 'assets', 'sandbox', '*.cena.json'))):
        n = os.path.basename(f)[:-len('.cena.json')]
        txt = open(f, encoding='utf-8').read()
        # 15/12 (Jose: "recrie TODO o cenário compatível com o Sandbox 3D"): arquivo com o nome de um lugar de cenarios.js = a versão nova DELE.
        # Mesmo item (a nota e o histórico seguem), hash com o mapa; a função antiga fica para os episódios que já a usam
        velho = next((i for i in itens if i['id'] == 'cenario.' + n), None)
        if velho:
            velho['hash'] = h(velho['hash'] + txt)
            velho['parametros'] = 'assets/sandbox/%s (Sandbox); %s() = versão dos episódios antigos' % (os.path.basename(f), n)
            continue
        add('cenario.sb_' + n, json.loads(txt)['nome'], 'cenario', 'assets/sandbox/' + os.path.basename(f), txt, [], 'imagem')

    # texturas de cenário do jogo (texturas.js, frente mega 07/12; entrou em 11/12 sem as que os cenario.base_* já cobrem): um item por grupo de
    # ladrilhos; hash = linha + desenho (PNG) de cada sprite
    for m in re.finditer(r"^\s{2}(\w+): \{ nome: '([^']+)', grupo: '([^']+)', tipo: '(\w+)', p: '(\w+)', ids: \[([^\]]*)\], fonte: '([^']*)' \},$", ler('texturas.js'), re.M):
        k, nome, grupo, tipo, pre, ids, fonte = m.groups()
        spr = [pre + i.strip().strip("'") for i in ids.split(',')]   # id pode vir como texto ('01_0' = folha + peça, item unificado de 2 folhas)
        dh = ''.join(hashlib.md5(open(os.path.join(PROJ, 'assets', 'tiles', s_ + '.png'), 'rb').read()).hexdigest() for s_ in spr)
        add('textura.' + k, 'Textura do jogo (%s): %s' % (grupo, nome), 'textura', 'texturas.js#' + k, m.group(0) + dh + (bloco(prev, 'textura') or '') + (bloco(prev, 'texturaSobreAsfalto') or '' if k.endswith('_faded') else ''),
            usos(r'\b(?:' + '|'.join(re.escape(s_) for s_ in spr) + r')\b'), 'imagem', ', '.join(s_ + '.png' for s_ in spr))

    # sets.js
    # revisão 07/12 (ruído): house, river, stream, itNails, itGas, itMag e itScrap saíram do catálogo (o código fica); 10/12: pot e tubWater
    SETS = {'fire': 'efeito', 'rain': 'clima',
            'collector': 'objeto', 'bottle': 'objeto', 'itPlanks': 'objeto',
            'itBags': 'objeto', 'inHand': 'acao', 'inHandL': 'acao'}
    for n, cat in SETS.items():
        add('%s.%s' % (cat, n), n, cat, 'sets.js#' + n, bloco(sets, n) + (''.join(bloco(sets, b) or '' for b in ('PEGA', 'naMao')) if n in ('inHand', 'inHandL') else '') + (bloco(prev, 'objeto') or '' if n in ('pot', 'tubWater') else '') + (''.join(l for l in prev.splitlines() if "'s_walk' : 's_idle'" in l) if n == 'inHand' else ''), usos(palavra(n)),   # revisão 09/12: a prévia anima a água
            'video' if cat in ('efeito', 'clima', 'acao') else 'imagem')

    # veículos do jogo (add_veiculos.py, regra 14): um item por malha-base (veiculo.car_<chave>) e um por skin original do script
    # (veiculo.car_<chave>-<skin>, como as raças dos animais); hash = chave + impressão (malha + dados do script) [+ skin e sua impressão]
    VEI = {}
    if os.path.exists(os.path.join(PROJ, 'assets', 'pz', 'veiculos', '_index.js')):
        vx = ler('assets/pz/veiculos/_index.js'); VX = json.loads(vx[vx.index('{'):vx.rindex('}') + 1]); VEI = VX['veiculos']
        # roda do jogo (malha + uv + textura) entra no hash de quem tem pneu: corrigir a roda (revisão 09/12, calota) refaz a prévia desses
        RODA_H = hashlib.md5(json.dumps(VX['roda'], sort_keys=True).encode()).hexdigest()[:10]
        for k, v in sorted(VEI.items()):
            if v['rodas']: v = {**v, 'h': v['h'] + RODA_H}
            add('veiculo.' + k, 'Veículo do jogo: %s (%s%s)' % (v['nome'], v['malha'].split('/')[-1], '' if v['tipo'] == 'base' else ', ' + v['tipo']), 'veiculo',
                'assets/pz/veiculos/%s.js' % k, k + v['h'], usos(citado(k) + '|' + r"vehicle\(\s*'%s[-']" % re.escape(k[4:])), 'imagem',
                "PZ.vehicle('%s', 'vermelho')" % k[4:])
            if v['tipo'] != 'base':
                continue
            for sk in v['skins'][1:]:
                add('veiculo.%s-%s' % (k, sk['s']), 'Veículo do jogo: %s (skin %s)' % (sk['nome'], sk['s']), 'veiculo', 'assets/pz/veiculos/skins/%s.png' % sk['s'],
                    k + sk['s'] + sk['h'] + v['h'], usos(re.escape(sk['s'])), 'imagem', "PZ.vehicle('%s-%s')" % (k[4:], sk['s']))

    # portas 3D do jogo (add_portas.py, B42 models_X/IsoObject; 10/12, 1ª pessoa): folha da porta com a textura do jogo, gira na dobradiça
    # portões de cerca e objetos parados (isoobjetos.js, carregado com PZ.loadIso()): mesma regra; hash = malha + textura do jogo
    _prev = ler('catalogo-prev.js')
    for arq_js in ('portas.js', 'isoobjetos.js'):
        if not os.path.exists(os.path.join(PROJ, 'assets', 'pz', arq_js)):
            continue
        px = ler_lfs('assets/pz/' + arq_js); PX = json.loads(px[px.index('{'):px.rindex('}') + 1])['mesh']
        for n, v in sorted(PX.items()):
            if '__' in n:   # poste fixo do portão: vai junto da folha
                continue
            if n.startswith('iso_'):
                k = n[4:]
                add('movel.' + n, 'Objeto 3D do jogo: %s' % v['nome'], 'movel', 'assets/pz/%s#%s' % (arq_js, n),
                    n + v['h'] + (bloco(_prev, 'isoPrev') or ''), usos(r"objetoIso\(\s*'%s'" % re.escape(k)), 'video', "await PZ.loadIso(); PZ.objetoIso('%s')" % k)
                continue
            k = n[6:]
            add('cenario.' + n, '%s 3D do jogo: %s (%s)' % ('Portão' if k.startswith('cerca_') else 'Porta', v['nome'], v['arq']), 'cenario', 'assets/pz/%s#%s' % (arq_js, n),
                n + v['h'] + (bloco(_prev, 'portaPrev') or ''), usos(r"porta\(\s*'%s'" % re.escape(k)), 'video',
                ("await PZ.loadIso(); " if arq_js == 'isoobjetos.js' else '') + "PZ.porta('%s')" % k)

    # modelos 3D do jogo (models.js)
    _pz = ler('pz.js'); _a = _pz.find('const ITEM_ROT'); ITEM_ROT_TXT = _pz[_a:_pz.find('};', _a)] if _a >= 0 else ''
    for n in re.findall(r'"([A-Za-z][A-Za-z0-9_]*)":\{"(?:v|pos|verts)"', models):
        if n in ('a_cow', 'a_hen', 'a_rooster', 'a_sheep') or n in VEI:   # revisão 07/12 (Jose): os animais novos (animal.*) substituem; veículo saiu para assets/pz/veiculos/
            continue
        if n.startswith('car_'):
            cat = 'veiculo'
        elif re.match(r'(w_|gascan|waterbottle|cookingpot|bag_|weldermask|cigarette|pillbottle|cigpack)', n):
            cat = 'objeto'
        else:
            cat = 'modelo'  # corpo, roupa, cabelo, mochila vestida: partes do personagem/zumbi
        i = models.find('"%s":{' % n)
        rot = re.search(r'\b%s: \[[^\]]*\]' % re.escape(n), ITEM_ROT_TXT)   # pose do PZ.itemModel (pz.js ITEM_ROT) também muda a prévia
        add('%s.%s' % (cat, n), 'Modelo do jogo: ' + n, cat, 'assets/pz/models.js#' + n,
            models[i:i + 4000] + (rot.group(0) if rot else '') + (olho if re.match(r'a_(cow|sheep|hen|rooster)$', n) else '') + (vari_txt(n[2:]) if n.startswith('a_') else '') + (bloco(prev, 'caixaPesca') or '' if n == 'tacklebox' else '') + (next((l for l in ler('catalogo.js').splitlines() if 'const alto = Math.max(sz.y' in l), '') if n == 'pillbottle' else '')
            + (next((l for l in ler('catalogo.js').splitlines() if l.startswith('const TEX_VESTIR') and "%s:" % n in l), '') + (next((l for l in ler('catalogo.js').splitlines() if 'const bar = n.match' in l), '') if n.startswith(('M_beard_', 'F_beard_')) else ''))
            + (next((l for l in ler('catalogo.js').splitlines() if l.startswith('const TEX_VESTIR2') and "%s:" % n in l), ''))
            + (next((l for l in ler('pz.js').splitlines() if l.startswith('  %s: [[' % n)), '')),   # revisão 14/12: textura/montagem da prévia
   # revisão 09/12: enquadramento pela largura
            usos(citado(n)), 'imagem')

    # interface (09/12): moodle do HUD pela regra do jogo (moodle.js = MoodlesUI.render); prévia em catalogo-prev.js (tela)
    add('tela.moodle', 'Interface: moodle do HUD (cor do nível e balanço do jogo)', 'tela', 'moodle.js', ler('moodle.js') + (bloco(prev, 'tela') or '') + (bloco(prev, 'MOODLES_PREV') or ''),
        usos(r'\.moodle\(|moodleHTML|pzMoodle'), 'video', "H.moodle(k, 'pz:Status_Hunger', 'FOME', quadro, false, null, 640, nivel)")
    # sprites do jogo por família (09/12): uma prévia por família com todas as peças de assets/tiles (gerado por pipeline/pz/tiles_familias.py)
    fam = ler('assets/tiles/familias.js'); nomes_fam = json.loads(re.search(r'export const NOMES = (\{.*\});', fam).group(1))
    cod_fam = (bloco(prev, 'familia') or '') + ''.join(l for l in prev.splitlines() if l.startswith('const FAM_COLS'))
    for k, nm in nomes_fam.items():
        linha = re.search(r'^export const %s = .*$' % k, fam, re.M).group(0)
        pre = sorted({n.rsplit('_', 2)[0] for n in re.findall(r'"([a-z]\w+?)"', linha)})
        add('cenario.sprites_' + k, 'Sprites: ' + nm, 'cenario', 'assets/tiles/familias.js#' + k, linha + cod_fam,
            usos(r"'(%s)" % '|'.join(map(re.escape, pre))), 'video')
    # chãos e paredes-base (pipeline/pz/tiles_bases.py): um item por tipo de lugar, com folha de amostra
    sys.path.insert(0, os.path.join(PROJ, 'pipeline', 'pz'))
    from tiles_bases import slug
    pal = ler('assets/tiles/paletas.js'); pal = json.loads(pal[pal.index('{'):pal.rindex('}') + 1])
    for tipo, rotulo in (('pisos', 'Chãos'), ('paredes', 'Paredes')):
        for grupo in dict.fromkeys(v['grupo'] for v in pal[tipo].values()):
            sel = {k: v for k, v in pal[tipo].items() if v['grupo'] == grupo}
            chave = '%s_%s' % (tipo, slug(grupo))
            add('cenario.base_' + chave, '%s do jogo: %s (%d)' % (rotulo, grupo, len(sel)), 'textura', 'assets/tiles/paletas.js#' + chave,   # 16/12 (Jose): folha de desenhos = textura
                json.dumps(sel, ensure_ascii=False, sort_keys=True) + ('categoria: textura' if chave == 'paredes_cercas' else ''), usos(r'(?!)'), 'imagem', 'Sandbox: ' + ', '.join(v['nome'] for v in sel.values()))
    # pontos de configuração dos vídeos 3D (aba Câmeras): a Central guarda anotação e aprovação; o texto vai em "parametros"
    with open(os.path.join(PROJ, '..', 'canal', 'video3d-pontos.json'), encoding='utf-8') as f:
        areas = json.load(f)
    for a in areas:
        for p in a['pontos']:
            txt = json.dumps({'area': a['area'], 'pergunta': p['pergunta'], 'definicao': p['definicao']}, ensure_ascii=False)
            add('camera.' + p['id'], 'Vídeo 3D: ' + p['nome'], 'camera', 'canal/video3d-pontos.json#' + p['id'], txt, [], 'imagem', txt)
    # vozes (canal/vozes.json, 13/12): configuração do ElevenLabs e personagens que usam cada voz; prévia = amostra pública
    for v in vozes:
        add('voz.' + v['id'], 'Voz: ' + v['nome'], 'voz', 'canal/vozes.json#' + v['id'], json.dumps(v, ensure_ascii=False, sort_keys=True),
            [], 'audio', json.dumps(v, ensure_ascii=False))
    # céu 360° dos vídeos 3D (ceu.js, 13/12): o jogo não tem céu; pintado em código. Hash = o céu + o pintor
    cj = ler('ceu.js')
    ceus = json.loads(js_json(cj[cj.index('export const CEUS = ') + 20:cj.index('\n};', cj.index('export const CEUS = ')) + 2]))
    pintor = cj[cj.index('const hex = '):]
    for k, c in ceus.items():
        add('ceu.' + k, 'Céu 360°: ' + c['nome'], 'ceu', 'ceu.js#CEUS.' + k, json.dumps(c, ensure_ascii=False, sort_keys=True) + pintor,
            usos(r"aplicarCeu\([^)]*'%s'|ceu['\"]?:\s*['\"]%s" % (re.escape(k), re.escape(k))), 'imagem', json.dumps({'id': k, **c}, ensure_ascii=False))
    # filtros/looks de cinema dos vídeos 3D (cinema/looks.json, 13/12): o pos.py aplica no vídeo; a Sandbox mostra ao vivo
    lk = json.load(open(os.path.join(PROJ, 'cinema', 'looks.json'), encoding='utf-8'))
    grade = (bloco(ler('pipeline/cinema.py'), 'grade') or '') + lk['celular']
    for k, L in lk['looks'].items():
        add('filtro.' + k, 'Filtro de cinema: ' + L['nome'], 'filtro', 'cinema/looks.json#' + k, json.dumps(L, ensure_ascii=False, sort_keys=True) + grade,
            usos(r'"look":\s*"%s"' % re.escape(k)), 'video', json.dumps({'id': k, 'celular': lk['celular'], **L}, ensure_ascii=False))
    # chip de item (09/12): H.item com o id do jogo → ícone do script + nome PT-BR oficial (assets/items/itens.js, pipeline/pz/itens_icones.py)
    add('tela.item', 'Interface: chip de item (ícone e nome oficiais do jogo)', 'tela', 'ep-core.js#item', ''.join(l for l in ler('ep-core.js').splitlines() if 'item(k, name' in l or "name.includes('.')" in l or 'PZ_ITENS' in l)
        + ''.join(l for l in ler('ep.css').splitlines() if l.startswith('.pzitem')) + (bloco(prev, 'chipItem') or '') + (bloco(prev, 'ITENS_PREV') or ''),
        usos(r'\.items?\('), 'video', "H.item(k, 'Base.Hammer', null, quadro)  // tag null = nome PT-BR oficial")
    # luz que sai dos elementos (09/12): luz.js com cor/raio/cone do jogo, separada da luz do ambiente; prévia na rua à noite
    cod_luz = ler('luz.js') + ler('luzmapa.js') + ler('assets/luzes.js') + (bloco(prev, 'luzPrev') or '')   # 10/12: pelo mapa de luz dinâmico
    # linha com "// @luz:a,b" só vale para as luzes a e b: ajuste de uma não reabre a revisão das outras (aprovadas)
    so = lambda cod, k: ''.join(l for l in cod.splitlines(True) if '// @luz:' not in l or k in l.split('// @luz:')[1].split()[0].split(','))
    for k, nm in (('fogueira', 'fogueira'), ('lareira', 'lareira / fogão a lenha'), ('lanterna', 'lanterna (cone)'), ('lampiao', 'lampião'), ('vela', 'vela'), ('isqueiro', 'isqueiro')):
        add('efeito.luz_' + k, 'Luz do elemento: ' + nm + ' (cor e raio do jogo)', 'efeito', 'luz.js', so(cod_luz, k) + ''.join(l for l in prev.splitlines() if 'luz_' + k + ':' in l),
            usos(r"luz\(\s*'"), 'video', "const L = luz('fogueira', { minutos: 360 }); L.set(f, x, z, k, ang)")
    # luz dinâmica (10/12): mapa de luz por canto de ladrilho (luzmapa.js) — lanterna seguindo o personagem, fogueira acendendo e apagando, paredes bloqueando
    add('efeito.luzDinamica', 'Luz dinâmica: lanterna andando e fogueira acendendo/apagando (mapa de luz do jogo)', 'efeito', 'luzmapa.js',
        so(ler('luzmapa.js') + ler('luz.js'), 'dinamica') + (bloco(prev, 'luzDinamica') or ''), usos(r'luzMapa\('), 'video',
        "const LM = luzMapa(C, { ambiente: 'noite' }); const L = luz('Base.HandTorch'); L.set(f, x, z, 1, ry); LM.update(f)")
    # telas réplica
    for f in sorted(glob.glob(os.path.join(RAIZ, 'referencias', 'telas-do-jogo', '*.png'))):
        b = os.path.basename(f)[:-4]
        add('tela.' + b, 'Print de referência: ' + b, 'tela', 'referencias/telas-do-jogo/' + b + '.png',
            'oid:' + lfs(f)[0], [], 'imagem')
        with open(f, 'rb') as fh:   # fórmula antiga (até 04/12), só com o PNG baixado: a troca de fórmula não cria versão nova
            dados = fh.read()
        if not dados.startswith(b'version https://git-lfs'):
            itens[-1]['_legado'] = [h(hashlib.sha1(dados).hexdigest())]
    for id, nome, arq, uso in (('tela.criacao', 'Tela de criação (profissão e traços)', 'ep13.cfg.js', ['13']),   # tela.busca: ruído (revisão 10/12)
                               ('tela.saude', 'Aba Saúde', 'ep15.cfg.js', ['15'])):
        add(id, nome, 'tela', arq, ler(arq), uso, 'imagem')

    # sons do jogo
    for f in sorted(glob.glob(os.path.join(PROJ, 'assets', 'sfx', '*', '*'))):
        rel = os.path.relpath(f, PROJ).replace(os.sep, '/')
        base = os.path.splitext(os.path.basename(f))[0]
        pasta = os.path.basename(os.path.dirname(f))
        add('som.' + re.sub(r'\W+', '_', pasta + '.' + os.path.basename(f)).lower(), 'Som: %s (%s)' % (base, pasta), 'som', rel,
            str(lfs(f)[1]) + rel, usos(re.escape(base)), 'audio')   # tamanho real (do ponteiro, se o LFS não foi baixado)
        # fórmula antiga: tamanho do arquivo NO DISCO (num PC sem LFS = tamanho do ponteiro) — aceita sem versão nova
        oid, tam = lfs(f)
        itens[-1]['_legado'] = [h(str(len('version https://git-lfs.github.com/spec/v1\noid sha256:%s\nsize %d\n' % (oid, tam))) + rel)]

    vegetacao(add)
    lugares(itens, cen)
    cenas(itens)
    itens += __import__('multiverso').inventario()   # catálogo Multiverso (17/12): o que não é do jogo, categorias mv_* (pipeline/multiverso.py)
    vistos = set()
    for it in itens:
        assert it['id'] not in vistos, 'id duplicado: ' + it['id']
        vistos.add(it['id'])
    return itens


# grupos de vegetação e chão que se colocam numa cena: os que não são folha em pé (VEG3D); 1 desenho por objeto (campo anim = nome do sprite)
# 18/12 (Bruno, frentes 4-6): varais de secagem (em pé) e marcas de parede (WallOverlay: trepadeira, rachadura, sujeira, pichação, lixo)
GRUPO_PE = {'vegetation_drying_01', 'vegetation_drying_02', 'crafted_skins_drying_01', 'f_wallvines_1', 'd_wallcracks_1', 'overlay_grime_wall_01',
            'overlay_messages_wall_01', 'trash_walls_01', 'trash_junk_01'}
GRUPO_CENA = {'d_generic_1', 'd_floorleaves_1', 'd_streetcracks_1', 'd_trash_1', 'trash_01', 'vegetation_farm_01', 'overlay_grime_floor_01', 'blood_floor'}
PECAS_JOGO = {'galinheiro': 'Galinheiro do jogo (2×2, porta aberta)', 'abrigo_animal': 'Abrigo de animal', 'fogueira': 'Fogueira acesa', 'lenha_empilhada': 'Lenha empilhada',
              'placa_pare': 'Placa Pare', 'placa_curva': 'Placa de curva', 'poste_rua': 'Poste de rua', 'caixa_correio': 'Caixa de correio de casa', 'caixa_correio_azul': 'Caixa de correio da rua',
              'hidrante': 'Hidrante', 'cone_transito': 'Cone de trânsito', 'barril_transito': 'Barril de trânsito', 'barreira_concreto': 'Barreira de concreto', 'bueiro': 'Bueiro',
              **{'faixa_rua_%d' % (k + 1): 'Faixa pintada na rua: %s' % t for k, t in enumerate(('amarela em x (1)', 'amarela em x (2)', 'branca em x', 'branca em z, vaga (1)',
                                                                                              'branca em z, vaga (2)', 'branca grossa em x (1)', 'branca grossa em x (2)'))}}   # 17/12: 1 item por pintura
CODIGO = {'objeto.arvore', 'objeto.ARBUSTO', 'objeto.arbustoFruta', 'objeto.collector', 'objeto.bottle', 'objeto.itPlanks', 'objeto.itBags', 'objeto.cocho_comida', 'objeto.cocho_agua', 'objeto.porteira_ferro'} | {'objeto.' + n for n in PECAS_JOGO}


_PARTES = None


def moveis_partes():
    """sprite da frente -> ({lado: [[sprite, x, y], ...]}, lado do sprite), só dos móveis de mais de um ladrilho (assets/tiles/moveis.js)."""
    global _PARTES
    if _PARTES is None:
        _PARTES = {}
        for linha in open(os.path.join(PROJ, 'assets', 'tiles', 'moveis.js'), encoding='utf-8'):
            m = re.match(r'"(\w+)":(\{.*\}),?$', linha.strip())
            if not m:
                continue
            d = json.loads(m.group(2)).get('d') or {}
            if not any(isinstance(v, list) and len(v) > 1 for v in d.values()):
                continue
            base = next((l for l, v in d.items() if isinstance(v, list) and any(p[0] == m.group(1) for p in v)), None)
            if base:
                _PARTES[m.group(1)] = ({l: v for l, v in d.items() if isinstance(v, list)}, base)
    return _PARTES


# ações v3 (engine.js pose/jogo) que a Sandbox toca em loop num personagem: nome -> quem faz (cena.js ACOES tem o tempo)
ACOES = {**{n: 'sobrevivente' for n in ('swing', 'shove', 'stomp', 'guard', 'sit', 'slump', 'crouch', 'lean', 'hold')},
         **{n: 'zumbi' for n in ('flinch', 'jolt', 'attack', 'bite', 'zdead1', 'zdead2')}}


def indice_js(p):
    """Índice gerado (export default {...}) de um .js; ausente ou ponteiro do LFS = {}."""
    try: t = ler_lfs(p)
    except Exception: return {}
    if not t or t.startswith('version https://git-lfs'): return {}
    i = t.index('{', t.index('export default') if 'export default' in t else 0)
    return json.JSONDecoder().raw_decode(t[i:])[0]


def cenas(itens):
    """Campo "cena": como o item entra numa cena (Sandbox -> .cena.json -> vídeo, projeto/cena.js) e onde já funciona
    ("em"). Sem o campo = o item não se coloca numa cena (ação, efeito, tela, som, clima, lugar pronto).
    Fica fora do hash: não muda versão nem aprovação."""
    prev = ler('catalogo.js')
    tabela = lambda nome: re.search(r'const %s = \{(.*?)\};' % nome, prev, re.S).group(1)
    tex = dict(re.findall(r"(\w+): '(\w+)'", tabela('TEX') + tabela('TEX_VESTIR') + tabela('TEX_VESTIR2')))
    bicho = {n: (m, float(k), n) for n, m, k in re.findall(r"(\w+): \['(A_\w+)', ([\d.]+),", tabela('BICHO'))}
    bicho.update({n: (m, .74, p) for n, m, p in re.findall(r"(\w+): \['(A_\w+)', '(\w+)'\]", tabela('NOVOS'))})
    clips = dict(re.findall(r"(\w+): '(\w+)'", tabela('CLIPDE')))
    esp = dict(re.findall(r"(\w+): '(\w+)'", tabela('ESP')))   # abate e podre (<esp>podre/headless/skel/skelnh): malha+textura do jogo, clipes da espécie, deitado (<esp>_dead)
    vid, tudo = ['video'], ['video', 'sandbox']
    veg3d = set(re.findall(r"'(\w+)'", (re.search(r'VEG3D = new Set\(\[(.*?)\]\)', ler('vegetacao.js')) or [None, ''])[1]))
    marcas = indice_js('assets/pz/marcas/_index.js')
    _cab = indice_js('assets/pz/cabelos.js')
    fx = indice_js('assets/pz/fx/_index.js').get('armas') or {}
    cabelos = {v['malha']: v.get('tex') or 'f_hair_white' for est in [*(_cab.get('estilos') or {}).values(), _cab.get('barbas') or {}] for v in est.values() if v.get('malha')}
    # 18/12 (frente 8): textura que fecha o ladrilho = chão ou parede da Sandbox e do vídeo (paletas.js/json, pipeline/pz/tiles_bases.py --aplicar)
    sys.path.insert(0, os.path.join(PROJ, 'pipeline', 'pz'))
    from tiles_bases import slug
    pal = ler('assets/tiles/paletas.js'); pal = json.loads(pal[pal.index('{'):pal.rindex('}') + 1])
    def paleta(k):
        for tipo, como in (('pisos', 'piso'), ('paredes', 'parede')):
            ts = [t for t in pal[tipo] if re.fullmatch(r'tx_%s_\d+' % re.escape(k), t)] if not k.startswith(tipo + '_') else \
                [t for t, v in pal[tipo].items() if '%s_%s' % (tipo, slug(v['grupo'])) == k]
            if ts:
                return {'como': como, 'tex': ts, 'em': tudo}
    for it in itens:
        i, cat, arq = it['id'], it['categoria'], it['arquivo']
        nome = i.split('.', 1)[1]
        c = None
        if arq.startswith('assets/pz/itens/'):
            c = {'como': 'malha', 'arq': 'itens/' + arq.split('/')[-1].split('.js')[0], 'malha': nome, 'em': tudo}
        elif cat == 'objeto' and arq.startswith('assets/pz/models.js#'):
            c = {'como': 'malha', 'arq': 'models', 'malha': nome, 'tex': tex.get(nome, nome), 'em': tudo}
        elif arq.startswith(('assets/tiles/orient.js#', 'assets/tiles/moveis.js#')):   # móvel = sprite do jogo (a Sandbox monta todos)
            c = {'como': 'sprite', 'sprite': arq.split('#')[1], 'em': tudo}
            partes = moveis_partes().get(c['sprite'])
            if partes:   # móvel de vários ladrilhos (cama, sofá): todas as partes, por lado, como a SpriteGridPos do jogo
                c['partes'], c['base'] = partes
                if it['nome'].startswith('Porta'):   # portão de garagem e de cerca: plano contínuo na borda (cena.js), sem costura
                    c['porta'] = 1
        elif cat == 'vegetacao' and arq.startswith('assets/tiles/vegetacao.js#arvores.'):   # árvore do jogo por espécie e tamanho, ou o toco (vegetacao.js)
            c = {'como': 'codigo', 'peca': nome, 'em': tudo}
        elif cat == 'vegetacao' and arq.startswith('assets/tiles/vegetacao.js#plantio.'):   # cultura e estágio da horta: placa cruzada (planta d3), estado no objeto (anim)
            cul, k = arq.split('#plantio.')[1].split('.')
            c = {'como': 'codigo', 'peca': 'plantio_' + cul, 'sprite': VEG_DADOS()['plantio'][cul]['estados']['saudavel'][int(k) - 1], 'em': tudo}
        elif arq.startswith('assets/tiles/vegetacao.js#grupos.') and arq.split('#grupos.')[1].split('.')[0] in veg3d:   # folha em pé: 1 desenho do tileset, como o arbusto3d
            g, spr = arq.split('#grupos.')[1].split('.', 1)
            c = {'como': 'codigo', 'peca': 'veg_' + g, 'sprite': spr, 'em': tudo}
        elif arq.startswith('assets/tiles/vegetacao.js#grupos.') and arq.split('#grupos.')[1].split('.')[0] in GRUPO_CENA:   # no chão: folhas, pedras, rachadura, lixo, feno (15/12, Jose)
            g, spr = arq.split('#grupos.')[1].split('.', 1)
            c = {'como': 'codigo', 'peca': 'grupo_' + g, 'sprite': spr, 'em': tudo}
        elif cat == 'modelo' and arq.startswith('assets/pz/models.js#') and not re.match(r'[MF]_', nome):   # roupa, corpo e cabelo só no boneco
            c = {'como': 'malha', 'arq': 'models', 'malha': nome, 'tex': tex.get(nome, nome), 'em': tudo}
        elif cat == 'modelo' and arq.startswith('assets/pz/models.js#'):   # roupa, mochila e cabelo: soltos, na pose de repouso
            sex = nome[0]
            c = {'como': 'roupa', 'malha': nome, 'tex': 'f_hair_white' if re.search(r'_(hair|beard)_', nome) else tex.get(nome, nome), 'em': tudo} if sex in 'MF' and not nome.endswith('_body') else None
        elif i in CODIGO:   # peças montadas por código (cenarios.js e sets.js)
            c = {'como': 'codigo', 'peca': nome, 'em': tudo}
        elif i.startswith('movel.iso_'):
            c = {'como': 'iso', 'nome': i[len('movel.iso_'):], 'em': tudo}
        elif arq.startswith(('assets/pz/portas.js#porta_', 'assets/pz/isoobjetos.js#porta_')):
            c = {'como': 'porta', 'chave': arq.split('#porta_')[1], 'em': tudo}
        elif cat == 'veiculo' and i.startswith('veiculo.car_'):
            c = {'como': 'veiculo', 'tipo': i[len('veiculo.car_'):], 'em': tudo}
        elif cat == 'animal':
            base, _, raca = nome.partition('-')
            if base == 'sheared':
                base_b = ('A_sheared', .82, 'sheep')
            else:
                base_b = bicho.get(base)
            morto = re.match(r'([a-z]+?)(podre|headless|skelnh|skel)$', base)
            if not base_b and morto and morto.group(1) in esp:
                base_b = ('A_' + base, .74, esp[morto.group(1)])
            if base_b:
                c = {'como': 'animal', 'malha': base_b[0], 'escala': base_b[1], 'clips': clips.get(base, base_b[2]), 'em': tudo}
                if raca:   # raça (textura) ou estado do abate (abatido/limpo = textureSkeletonBloody/textureSkeleton, add_animais.py)
                    c['raca'] = raca
                if not bicho.get(base) and morto:
                    c['parado'] = base_b[2] + '_dead'
        elif cat == 'zumbi' and nome.isdigit():
            c = {'como': 'zumbi', 'n': int(nome), 'em': tudo}
        elif i == 'personagem.sobrevivente':
            c = {'como': 'sobrevivente', 'em': tudo}
        elif cat == 'personagem':
            c = {'como': 'personagem', 'chave': nome, 'em': tudo}
        elif cat == 'animacao' and re.match(r'[sz]_', nome):
            c = {'como': 'pose', 'de': 'zumbi' if nome.startswith('z_') else 'sobrevivente', 'clip': nome, 'em': tudo}
            if nome in CLIPS_LOTE: c['lote'] = CLIPS_LOTE[nome]
        elif cat == 'acao' and nome in ACOES:   # ação v3 do engine (pose() dos episódios) tocada em loop: cena.js ACOES
            c = {'como': 'pose', 'de': ACOES[nome], 'clip': 'acao_' + nome, 'em': tudo}
        elif cat == 'animacao' and arq == 'assets/animais.js':   # cow_onhook: pose da vaca pendurada (o gancho do jogo é sprite, crafted_04_120, não malha)
            c = {'como': 'pose', 'de': 'animal', 'clip': nome, 'em': tudo}
        # 18/12 (Bruno, frentes 1-3 de 3D): zumbi por traje, marca no corpo e cabelo do lote Cabelo entram na cena e na Sandbox
        elif cat == 'zumbi' and arq.startswith('extra/zumbis.js#'):   # traje do jogo (extra/zumbis.js zumbiDoTraje): um zumbi próprio por objeto
            c = {'como': 'zumbi', 'traje': arq.split('#')[1], 'em': tudo}
        elif cat == 'efeito' and arq.startswith('extra/marcas.js#'):   # marca do jogo no corpo (extra/marcas.js aplicarMarca): no zumbi (ZedDmg) ou no sobrevivente
            k = arq.split('#')[1]
            if (marcas.get(k) or {}).get('alvo') != 'arma':   # sangue na arma: vai na arma da mão (efeitoArma), não é peça de cena
                c = {'como': 'zumbi' if k.startswith('zeddmg.') else 'sobrevivente', 'marca': k, 'em': tudo}
        elif cat == 'modelo' and arq.startswith('extra/cabelos.js#') and nome.startswith('cabelo_'):   # cabelo e barba do lote Cabelo: soltos, como os de models.js
            m = nome[len('cabelo_'):]
            c = {'como': 'roupa', 'arq': 'itens/Cabelo', 'malha': m, 'tex': cabelos.get(m, 'f_hair_white'), 'em': tudo}
        # 18/12 (Bruno, frentes 4-6): clarão e traçante = sobrevivente atirando com a arma do jogo que usa o efeito (a mesma da prévia, efeitoArma)
        elif cat == 'efeito' and re.match(r'extra/fx\.js#(clarao|tracante):', arq):
            tipo, chave = arq.split('#')[1].split(':', 1)
            sem = lambda x: x.lower().replace('_', '')
            armas = sorted((a for a, d in fx.items() if d.get(tipo) == chave), key=lambda a: (sem(a) not in sem(chave), a))
            if armas:   # sem arma do jogo que o use, o efeito fica só na prévia
                curta = re.search(r'pistol|revolver|handgun', armas[0] + ' ' + fx[armas[0]].get('malhaArma', ''), re.I)
                c = {'como': 'sobrevivente', 'arma': armas[0], 'tiro': tipo, 'chave': chave, 'clip': 's_shoothg' if curta else 's_idlesneak_shotgun', 'em': tudo}
                if c['clip'] in CLIPS_LOTE: c['lote'] = CLIPS_LOTE[c['clip']]
        elif arq.startswith('assets/tiles/vegetacao.js#grupos.') and arq.split('#grupos.')[1].split('.')[0] in GRUPO_PE:   # varal de secagem e marca de parede: o desenho do jogo (doGrupo)
            g, spr = arq.split('#grupos.')[1].split('.', 1)
            c = {'como': 'codigo', 'peca': 'grupo_' + g, 'sprite': spr, 'em': tudo}
        elif cat == 'textura' and arq.startswith(('texturas.js#', 'assets/tiles/paletas.js#')):   # pincel de chão/parede (o tex escolhido na Sandbox)
            c = paleta(arq.split('#')[1])
        if c:
            it['cena'] = c


_VEG = None


def VEG_DADOS():
    """assets/tiles/vegetacao.js (plantio, árvores, grupos), lido uma vez."""
    global _VEG
    if _VEG is None:
        src = ler('assets/tiles/vegetacao.js')
        _VEG = json.loads(src[src.index('{'):src.rindex('}') + 1])
    return _VEG


# tamanhos da árvore (vegetacao.js TAM): chave -> (tileset, rótulo)
TAM_ARVORE = (('muda', '', 'muda'), ('normal', '', 'normal'), ('jumbo', 'JUMBO', 'JUMBO'), ('xl', 'JUMBOXL', 'XL'), ('xxl', 'JUMBOXXL', 'XXL'))
ESTADOS_PLANTIO = ('saudavel', 'doente', 'morrendo', 'morto', 'pisoteado')
id_desenho = lambda n: re.sub(r'\W', '_', n)   # vegetacao.js idDesenho: trash&junk_01_0 -> trash_junk_01_0


def vegetacao(add):
    """Vegetação e chão do jogo (regra 14): sprites ORIGINAIS dos .pack, lista gerada do código do jogo por pipeline/pz/add_vegetacao.py
    (assets/tiles/vegetacao.js). 17/12 (Bruno: "cada elemento deve ser 1 item"): um item por espécie e tamanho de árvore
    (arvore_<esp>_<tam>), por toco da espécie (toco_<esp>_<k>), por cultura e estágio do plantio (plantio_<cultura>_<estágio>; o estado
    fica no objeto) e por desenho dos tilesets (id = nome do sprite; arbustos, jardinagem, secagem, detritos, lixo, sujeira, sangue).
    Hash = desenhos do item + oid de cada PNG (o mesmo com ou sem LFS baixado) + código da prévia (vegetacao.js)."""
    if not os.path.exists(os.path.join(PROJ, 'assets', 'tiles', 'vegetacao.js')):
        return
    V, vj = VEG_DADOS(), ler('vegetacao.js')
    meta = ler('assets/tiles/meta.js'); tem = lambda n: ('"%s":' % n) in meta
    VEG3D = set(re.findall(r"'(\w+)'", (re.search(r'VEG3D = new Set\(\[(.*?)\]\)', vj) or [None, ''])[1]))
    cod = lambda *ns: ''.join(bloco(vj, n) or '' for n in ('LX', 'chao', 'camera', 'PISOS', 'base', 'esconde', 'caixa', 'enquadra') + ns)
    cruz = cod('cruzadas', 'gira') + metodo(ler('tiles.js'), 'cruzada')
    # grupos com peças em 3D (16/12): o hash leva o código do 3D e os moldes de moveis3d.py
    G3D = set(re.findall(r"'(\w+)'", re.search(r'const G3D = new Set\(\[(.*?)\]\)', vj).group(1)))
    tres = cod('FENO', 'veg3d') + metodo(ler('tiles.js'), 'peca3d') + ler('pipeline/pz/moveis3d.py').split('# ---------- arbustos grandes e tocos')[1].split('def _alinhar')[0]
    oid = lambda ns: ''.join(lfs(os.path.join(PROJ, 'assets', 'tiles', n + '.png'))[0] for n in ns)
    lista = lambda d: json.dumps(d, sort_keys=True, ensure_ascii=False)
    nome_est = {'saudavel': 'saudável', 'doente': 'doente', 'morrendo': 'morrendo', 'morto': 'morta', 'pisoteado': 'pisoteada'}
    for c, v in V['plantio'].items():
        uso = usos(r"""planta\([^)]*['"]%s['"]""" % c)
        n = len(v['estados']['saudavel'])
        for k in range(n):
            sp = [v['estados'][e][k] for e in ESTADOS_PLANTIO if k < len(v['estados'].get(e, []))]
            add('vegetacao.plantio_%s_%d' % (c, k + 1), 'Plantio: %s (%s), estágio %d de %d' % (v['nome'], c, k + 1, n), 'vegetacao', 'assets/tiles/vegetacao.js#plantio.%s.%d' % (c, k + 1),
                lista(sp) + oid(sp) + cod('EST', 'planta', 'previaPlantio') + cruz, uso, 'video',
                "planta(C, i, j, '%s', estado, %d)  # estado no objeto (anim = sprite): %s" % (c, k, ', '.join(nome_est[e] for e in ESTADOS_PLANTIO)))
    for e, v in V['arvores'].items():
        uso = usos(r"""arvoreEspecie\([^)]*['"]%s['"]""" % e)
        sv = ' — sempre-verde' if v['sempreVerde'] else ''
        for tam, ts, rot in TAM_ARVORE:
            sp = v['sprites'].get(ts) or []
            if not sp or not tem('e_%s%s_1_%d' % (e, ts, 2 if tam == 'normal' else 0)):
                continue
            caixas = tam in ('xl', 'xxl') and os.path.exists(os.path.join(PROJ, 'assets', 'tiles', 'arvores3d', e + '.json'))   # árvore em caixas (CAIXAS; 18/12: todas as espécies)
            add('vegetacao.arvore_%s_%s' % (e, tam), 'Árvore do jogo: %s (e_%s), %s%s' % (v['nome'], e, rot, sv), 'vegetacao', 'assets/tiles/vegetacao.js#arvores.%s_%s' % (e, tam),
                lista([tam, sp]) + oid(sp) + cod('ESTACOES', 'TAM', 'spritesArvore', 'arvoreEspecie', 'previaArvore') + cruz
                + (cod('caixas3d') + lfs(os.path.join(PROJ, 'assets', 'tiles', 'arvores3d', e + '.json'))[0] if caixas else ''),
                uso, 'video', "arvoreEspecie(C, i, j, '%s', { tam: '%s', est: '%s' })" % (e, tam, 'verao|neve' if v['sempreVerde'] else 'primavera|verao|fimVerao|outono|inverno|neve'))
        for k, (n, nv) in enumerate(((12, 13), (15, 16), (14, None))):
            sp = ['e_%sJUMBOXL_1_%d' % (e, x) for x in (n, nv) if x is not None and tem('e_%sJUMBOXL_1_%d' % (e, x))]
            if not sp or not sp[0].endswith('_%d' % n):
                continue
            add('vegetacao.toco_%s_%d' % (e, k + 1), 'Toco da árvore do jogo: %s (e_%s), desenho %d%s' % (v['nome'], e, k + 1, ', com neve' if len(sp) > 1 else ''), 'vegetacao',
                'assets/tiles/vegetacao.js#arvores.%s_toco%d' % (e, k + 1), lista(sp) + oid(sp) + cod('toco', 'previaToco') + cruz, [], 'video',
                "toco(C, i, j, '%s', { k: %d, neve })" % (e, k))
    lisas = json.loads(ler('assets/tiles/malhas3d.json'))['modelos']   # 23/12: arbusto de malha lisa (malhas3d.py)
    for g, v in V['grupos'].items():
        couro = g == 'crafted_skins_drying_01'   # 16/12 (Jose: não é vegetação): aba Objetos; o id continua vegetacao.*
        extra = cod('previaDesenho', 'BLOCO') + (cod('VEG3D') + cruz if g in VEG3D else '') + (tres if g in G3D else '') + ('categoria: objeto' if couro else '')
        for k, (n, tipo) in enumerate(v['sprites']):
            if not tem(n):
                continue
            add('vegetacao.' + id_desenho(n), '%s: desenho %d (%s)' % (v['nome'], k + 1, n), 'objeto' if couro else 'vegetacao', 'assets/tiles/vegetacao.js#grupos.%s.%s' % (g, n),
                lista([g, n, tipo]) + oid([n]) + extra + (json.dumps(lisas['veg_' + n]) if g in G3D and 'veg_' + n in lisas else ''), usos(citado(n)), 'video',
                "C.placa('%s', i, j)  # %s%s" % (n, 'na parede' if tipo == 'parede' else 'desenho do tileset ' + g, ('; no jogo: ' + ', '.join(v['jogo'])) if v['jogo'] else ''))


def lugares(itens, cen):
    """Cenários: 'lugar' = elementos do catálogo que o código do lugar usa + linha do registro (canal/lugares-de-gravacao.md)."""
    reg = {}
    try:
        txt = open(os.path.join(RAIZ, 'canal', 'lugares-de-gravacao.md'), encoding='utf-8').read()
    except OSError:
        txt = ''
    for l in txt.splitlines():
        c = [x.strip() for x in l.strip().strip('|').split('|')]
        if len(c) == 5 and c[0] not in ('lugar', '---') and not c[0].startswith('-'):
            f = re.search(r'`(\w+)\(', c[1])
            if f:
                reg[f.group(1)] = {'lugar': c[0], 'codigo': c[1], 'episodios': c[2], 'status': c[3], 'proximo': c[4]}
    alvo = [i for i in itens if i['categoria'] in ('objeto', 'veiculo', 'modelo', 'animal', 'clima', 'cenario', 'efeito')]
    for it in itens:
        if it['categoria'] != 'cenario':
            continue
        n = it['nome']
        cod = bloco(cen, n) or '' if it['arquivo'].startswith('cenarios.js') else ''
        if n == 'floresta':
            cod += bloco(cen, 'mataViva') or ''
        usa = set()
        for o in alvo:
            t = o['id'].split('.', 1)[1]
            if o['id'] != it['id'] and re.search(r'(?<![\w.])' + re.escape(t) + (r'\s*\(' if o['categoria'] in ('cenario', 'clima') else r'\b'), cod):
                usa.add(o['id'])
        for a in re.findall(r"animalPZ\(\s*'(\w+)'", cod):
            usa.add('animal.' + a)
        for v in re.findall(r"vehicle\(\s*'(\w+)'", cod):
            usa.add('veiculo.car_' + v)
        ids = {o['id'] for o in itens}
        it['lugar'] = dict(reg.get(n, {}), usa=sorted(u for u in usa if u in ids))


def carregar():
    if not os.path.exists(SAIDA):
        return {}
    with open(SAIDA, encoding='utf-8') as f:
        return {i['id']: i for i in json.load(f)['itens']}


def mesclar(novos, antigos):
    for it in novos:
        a, legado = antigos.get(it['id']), it.pop('_legado', None)
        if not a:
            it.update(versao=1, status='a revisar', nota='')
        elif a['hash'] == it['hash'] or a['hash'] in (legado or []):   # _legado: hash antigo do print (sha1 do PNG), troca sem nova versão
            it.update(versao=a['versao'], status=a['status'], nota=a.get('nota', ''))
        else:  # código mudou: nova versão volta para revisão
            it.update(versao=a['versao'] + 1, status='a revisar', nota=a.get('nota', ''))
    return novos


def escrever(itens):
    os.makedirs(os.path.dirname(SAIDA), exist_ok=True)
    linhas = ',\n'.join('    ' + json.dumps(i, ensure_ascii=False) for i in itens)
    with open(SAIDA, 'w', encoding='utf-8', newline='\n') as f:
        f.write('{\n  "gerado_por": "projeto/pipeline/catalogo.py --gerar (não editar à mão)",\n'
                '  "itens": [\n' + linhas + '\n  ]\n}\n')


def resumo(itens):
    from collections import Counter
    c = Counter(i['categoria'] for i in itens)
    s = Counter(i['status'] for i in itens)
    for k in CATEGORIAS:
        if c[k]:
            print('%-11s %4d' % (k, c[k]))
    print('total       %4d   |  ' % len(itens) + '  '.join('%s: %d' % kv for kv in s.items()))


if __name__ == '__main__':
    antigos = carregar()
    itens = mesclar(inventario(), antigos)
    if '--gerar' in sys.argv:
        # sem as imagens do LFS o md5 dos sprites é o do ponteiro: 1.608 itens "mudaram" assim em 15/12 (PR 298) e voltariam todos para a revisão
        so_ponteiro = [p for p in glob.glob(os.path.join(PROJ, 'assets', 'tiles', '*.png')) if os.path.getsize(p) < 200 and open(p, 'rb').read(20).startswith(b'version https')]
        if so_ponteiro:
            sys.exit('ERRO: %d sprites só com o ponteiro do LFS: rode `git lfs pull` antes de --gerar (catálogo não gravado)' % len(so_ponteiro))
        escrever(itens)
        sys.path.insert(0, os.path.join(PROJ, 'pipeline'))
        __import__('sandbox_grupos').gerar(itens)   # grupo/subgrupo de cada item na Sandbox
        resumo(itens)
    elif '--checar' in sys.argv:
        velho = [(i['id'], i['hash']) for i in antigos.values()]
        novo = [(i['id'], i['hash']) for i in itens]
        if sorted(velho) != sorted(novo):
            print('catálogo desatualizado: rode python projeto/pipeline/catalogo.py --gerar')
            sys.exit(1)
        print('catálogo em dia (%d itens)' % len(itens))
    else:
        resumo(itens)
