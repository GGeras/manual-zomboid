#!/usr/bin/env python3
"""sandbox_grupos.py — grupo e subgrupo de cada item do catálogo na Sandbox (plataforma/app/src/sandbox/grupos.json).

Sai dos dados do jogo (referencias/dados-do-jogo/itens.json: DisplayCategory e FoodType, casados pelo nome PT-BR),
da folha do sprite (móveis) e do nome da malha (veículos, animais, roupas). Roda junto do catalogo.py --gerar.
Uso (pasta projeto): python pipeline/sandbox_grupos.py
"""
import json, os, re, unicodedata

PROJ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAIZ = os.path.dirname(PROJ)
SAIDA = os.path.join(RAIZ, 'plataforma', 'app', 'src', 'sandbox', 'grupos.json')
COLOCAVEIS = ('movel', 'objeto', 'veiculo', 'animal', 'personagem', 'zumbi', 'modelo', 'cenario', 'vegetacao', 'efeito')

MOVEIS = (('furniture_seating', 'Assentos'), ('furniture_tables', 'Mesas'), ('furniture_storage', 'Armários e prateleiras'),
          ('furniture_shelving', 'Armários e prateleiras'), ('appliances_cooking', 'Cozinha e banheiro'),
          ('appliances_refrigeration', 'Cozinha e banheiro'), ('fixtures_counters', 'Cozinha e banheiro'),
          ('fixtures_sinks', 'Cozinha e banheiro'), ('fixtures_bathroom', 'Cozinha e banheiro'), ('appliances_', 'Eletrônicos'))

COMIDA, CASA, TRAB, ARMAS = 'Comida e bebida', 'Casa e pessoal', 'Ferramentas e materiais', 'Armas'
# DisplayCategory do jogo → (grupo, subgrupo)
CATEGORIA = {
    'Cooking': (COMIDA, 'Utensílios de cozinha'), 'CookingWeapon': (COMIDA, 'Utensílios de cozinha'), 'WaterContainer': (COMIDA, 'Garrafas e recipientes'),
    'Tool': (TRAB, 'Ferramentas'), 'ToolWeapon': (TRAB, 'Ferramentas'), 'Material': (TRAB, 'Materiais'), 'VehicleMaintenance': (TRAB, 'Mecânica'),
    'Paint': (TRAB, 'Pintura'), 'Gardening': (TRAB, 'Horta'), 'GardeningWeapon': (TRAB, 'Horta'), 'Fishing': (TRAB, 'Pesca'),
    'Camping': (TRAB, 'Acampamento e luz'), 'FireSource': (TRAB, 'Acampamento e luz'), 'LightSource': (TRAB, 'Acampamento e luz'),
    'Weapon': (ARMAS, 'Armas'), 'Water': (COMIDA, 'Garrafas e recipientes'), 'JunkWeapon': (ARMAS, 'Armas'), 'SportsWeapon': (ARMAS, 'Armas'), 'MaterialWeapon': (ARMAS, 'Armas'),
    'InstrumentWeapon': (ARMAS, 'Armas'), 'HouseholdWeapon': (ARMAS, 'Armas'), 'Ammo': (ARMAS, 'Munição'), 'WeaponPart': (ARMAS, 'Peças de arma'), 'Explosives': (ARMAS, 'Explosivos'),
    'FirstAid': (CASA, 'Primeiros socorros'), 'FirstAidWeapon': (CASA, 'Primeiros socorros'), 'Bandage': (CASA, 'Primeiros socorros'),
    'Household': (CASA, 'Utilidades da casa'), 'Electronics': (CASA, 'Eletrônicos'), 'Communications': (CASA, 'Eletrônicos'),
    'Container': (CASA, 'Caixas e recipientes'), 'Bag': (CASA, 'Bolsas'), 'Memento': (CASA, 'Lembranças'), 'Junk': (CASA, 'Tralha'),
    'Sports': (CASA, 'Lazer'), 'Instrument': (CASA, 'Lazer'), 'Entertainment': (CASA, 'Lazer'), 'Security': (CASA, 'Chaves e segurança'),
    'AnimalPart': ('Animais', 'Partes de animal'), 'Animal': ('Animais', 'Partes de animal'), 'Bug': ('Animais', 'Insetos'),
}
TIPO_COMIDA = {  # FoodType do jogo
    'Fruits': 'Frutas', 'Berry': 'Frutas', 'Vegetables': 'Verduras e legumes', 'Vegetable': 'Verduras e legumes', 'Mushroom': 'Verduras e legumes',
    'Bean': 'Verduras e legumes', 'Meat': 'Carnes, peixes e ovos', 'Beef': 'Carnes, peixes e ovos', 'Sausage': 'Carnes, peixes e ovos',
    'Poultry': 'Carnes, peixes e ovos', 'Game': 'Carnes, peixes e ovos', 'Fish': 'Carnes, peixes e ovos', 'Seafood': 'Carnes, peixes e ovos',
    'Egg': 'Carnes, peixes e ovos', 'Bread': 'Pães, massas e grãos', 'Pasta': 'Pães, massas e grãos', 'Rice': 'Pães, massas e grãos',
    'Candy': 'Doces', 'Herb': 'Ervas e temperos', 'Insect': 'Insetos',
}
# comida sem FoodType no jogo: pelo nome PT-BR (a primeira regra que casar)
NOME_COMIDA = (
    ('Caça e bichos mortos', r'mort[oa]s?\b|esfolad'),
    ('Ração de bicho', r'racao|petiscos para'),
    ('Carnes, peixes e ovos', r'achiga|sauger|girino|mexilh|torresmo|peixe|bagre|crappie|bluegill|carpa|truta|lucio|salmao|atum|robalo|perca|lagosta|camarao|bacon|frango|galinha|porco|carne|bife|presunto|linguica|salsicha|corn dog|ovo|salame|costela|peru'),
    ('Verduras e legumes', r'abobora|alface|couve|salsa|gengibre|algas|picles|picao|dentes? de leao|dente.de.leao'),
    ('Frutas', r'limao'),
    ('Plantas e feixes', r'grama cortada|feno|canhamo|lupulo|feixe|sementes'),
    ('Laticínios', r'queijo|iogurte|creme de leite|nata\b'),
    ('Lanches', r'batatas? fritas|bolinhas de batata|amendoins|salgadinho|batata frita|pipoca|biscoito|bolacha|amendoim|nozes|barra de|chips|pretzel|cracker'),
    ('Enlatados e conservas', r'^(lata|pote|conserva|vidro de)\b|enlatad|em conserva'),
    ('Bebidas', r'gin\b|xerez|granadina|caixinha|caixa de (leite|latas|garrafas)|sache de cha|conhaque|cidra|licor|curacao|vermute|scotch|bourbon|brandy|^(suco|refrigerante|agua|cerveja|vinho|leite|cafe|cha|uisque|whisky|vodka|rum|gim|tequila|champanhe|bebida|garrafa|caixa de suco|refresco)\b'),
    ('Doces', r'pico?le|fudgee|glace|rocambole|marshmallow|smore|hi his|plonkies|quagga|waffle|rolinho de canela|folhado|creamocle|cheesecake|cone|cacau|bolo|torta|biscoito|chocolate|doce|bala|sorvete|rosquinha|cookie|panqueca|pudim|geleia|mel\b|pirulito|chiclete|donut|muffin|cupcake'),
    ('Pratos prontos', r'maki|onigiri|pierogi|guacamole|rolinho primavera|legumes salteados|lamen|charuto de repolho|torrada|sopa|ensopado|salada|sanduiche|pizza|hamburguer|burrito|taco|prato|assado|refeicao|omelete|lasanha|cachorro.quente'),
    ('Pães, massas e grãos', r'cevada|fuba|trigo|pao|massa|macarrao|arroz|cereal|aveia|farinha|biscoito salgado|tortilha|bagel|croissant'),
    ('Ervas e temperos', r'wasabi|azeite|extrato|papoula|em po|caldo|po de|sal\b|pimenta|acucar|oleo|molho|ketchup|mostarda|maionese|vinagre|fermento|tempero|manteiga|margarina|banha|xarope'),
)
VEICULOS = (('stepvan', 'Furgões'), ('van', 'Vans'), ('pickup', 'Picapes'), ('trailer', 'Reboques'), ('suv', 'SUV e off-road'),
            ('offroad', 'SUV e off-road'), ('', 'Carros'))
ANIMAIS = (('cow|bull|calf', 'Gado'), ('pig|boar', 'Porcos'), ('sheep|ram|lamb|sheared', 'Ovelhas'), ('hen|rooster|chick|turkey|poult', 'Aves'),
           ('deer|doe|fawn', 'Cervos'), ('', 'Pequenos'))


# peças do cenário (objeto.*, cenarios.js): grupo pelo lugar onde o jogo as usa (Jose, 16/12: estavam em 'Casa e pessoal > Outros objetos')
PECAS = {n: g for g, ns in (
    (['Rua', 'Trânsito'], 'cone_transito barril_transito barreira_concreto placa_pare placa_curva ' + ' '.join('faixa_rua_%d' % k for k in range(1, 8))),
    (['Rua', 'Calçada'], 'poste_rua caixa_correio caixa_correio_azul hidrante bueiro'),
    (['Animais', 'Fazenda'], 'galinheiro abrigo_animal cocho_comida cocho_agua'),
    ([TRAB, 'Acampamento e luz'], 'fogueira lenha_empilhada'),
    (['Construção', 'Cercas e portões'], 'porteira_ferro')) for n in ns.split()}


def sem_acento(t):
    return unicodedata.normalize('NFD', t).encode('ascii', 'ignore').decode().lower()


def grupo(i, jogo):
    cat, chave = i['categoria'], i['id'].split('.', 1)[1]
    arq = i['arquivo']
    alvo = arq.split('#')[-1]
    if cat == 'movel':
        return ['Móveis', next((s for p, s in MOVEIS if alvo.startswith(p)), 'Outros móveis')]
    if cat == 'veiculo':
        return ['Veículos', next(s for p, s in VEICULOS if p in chave.split('-')[0])]
    if cat == 'animal':
        return ['Animais', next(s for p, s in ANIMAIS if re.match(r'^(%s)' % p, chave))]
    if cat == 'efeito':   # 18/12: só as marcas do jogo no corpo (pessoa com a marca); o resto dos efeitos não é peça de colocar
        ce = i.get('cena') or {}
        if ce.get('arma'):   # clarão e traçante: sobrevivente atirando
            return [ARMAS, 'Tiro (clarão e traçante)']
        if not ce.get('marca'):
            return None
        g = chave.split('_')[1]
        return ['Pessoas', {'ferimento': 'Ferimentos', 'curativo': 'Curativos', 'zeddmg': 'Dano de zumbi'}.get(g, 'Sangue e sujeira')]
    if cat == 'zumbi' and chave.startswith('traje_'):
        return ['Pessoas', 'Zumbis por traje']
    if cat == 'modelo' and chave.startswith('cabelo_'):   # lote Cabelo (add_cabelos.py)
        return ['Pessoas', 'Cabelos']
    if cat in ('personagem', 'zumbi'):
        return ['Pessoas', 'Sobrevivente e zumbis']
    if cat == 'cenario':
        if chave.startswith('porta_cerca'):
            return ['Construção', 'Cercas e portões']
        return ['Construção', 'Portas'] if chave.startswith('porta_') else None   # os outros cenários não são peça de colocar
    if cat == 'modelo' and re.match(r'^[MF]_', chave):
        if '_hair_' in chave:
            return ['Pessoas', 'Cabelos']
        if re.search(r'bag|pack', chave):
            return ['Pessoas', 'Mochilas']
        return ['Pessoas', 'Corpo' if chave.endswith('_body') else 'Roupas']
    if i['id'] == 'objeto.' + chave and chave in PECAS:
        return list(PECAS[chave])
    if chave.startswith('crafted_skins_drying'):   # 23/12 (Jose: não é vegetação): varal de couro junto dos materiais
        return [TRAB, 'Materiais']
    if chave in ('arvore', 'ARBUSTO', 'arbustoFruta'):
        return ['Natureza', 'Árvores e arbustos']
    if cat == 'vegetacao' or i['id'].startswith('vegetacao.'):   # só o que tem cena (catalogo.py): árvore por espécie, cultura da horta, folhas em pé; o resto é chão/parede
        peca = (i.get('cena') or {}).get('peca', '')
        if peca.startswith(('arvore_', 'toco_')):   # 17/12: 1 item por tamanho de árvore e por toco
            return ['Natureza', 'Árvores e arbustos']
        if peca.startswith('plantio_'):
            return ['Natureza', 'Horta']
        if re.match(r'grupo_(vegetation_drying_0[12]|crafted_skins_drying_01)$', peca):   # varais de secagem (18/12)
            return ['Natureza', 'Secagem']
        if re.match(r'grupo_(f_wallvines_1|d_wallcracks_1|overlay_grime_wall_01|overlay_messages_wall_01|trash_walls_01|trash_junk_01)$', peca):   # marcas de parede do jogo (18/12)
            return ['Construção', 'Na parede']
        if peca.startswith('grupo_'):   # folhas, pedras, rachadura, lixo, feno (15/12)
            return ['Natureza', 'Chão e detalhes']
        return ['Natureza', 'Arbustos e plantas'] if peca.startswith('veg_') else None
    v = jogo.get(i['nome'].replace('Objeto do jogo: ', ''))
    if v:
        dc = v.get('DisplayCategory', '')
        if dc == 'Food':
            nome = sem_acento(v['pt'])
            sub = TIPO_COMIDA.get(v.get('FoodType')) or next((s for s, r in NOME_COMIDA if re.search(r, nome)), 'Outras comidas')
            return [COMIDA, sub]
        if dc in CATEGORIA:
            return list(CATEGORIA[dc])
        return [CASA, 'Brinquedos e enfeites']   # categorias de bicho de pelúcia (Fox, Bunny, Teddy…)
    # malhas soltas dos episódios (models.js, sets.js): pelo nome
    for regra, destino in (('w_(axe|bat|knife|handgun|shotgun|m9|pump|crowbar|kitchenknife|shovel|hoe)', (ARMAS, 'Armas')),
                           ('bag_', (CASA, 'Bolsas')), ('pot|bottle', (COMIDA, 'Garrafas e recipientes')),
                           ('hammer|saw|blowtorch|welder|gascan|collector|jack|anvil|bellows', (TRAB, 'Ferramentas')),
                           ('plank|bags|barbedwire|campfire', (TRAB, 'Materiais')), ('car(door|seat|battery)|generator', (TRAB, 'Mecânica'))):
        if re.search(regra, chave, re.I):
            return list(destino)
    return [CASA, 'Outros objetos']


def gerar(itens=None):
    if itens is None:
        itens = json.load(open(os.path.join(PROJ, 'catalogo', 'catalogo.json'), encoding='utf-8'))['itens']
    dados = json.load(open(os.path.join(RAIZ, 'referencias', 'dados-do-jogo', 'itens.json'), encoding='utf-8'))
    jogo = {}
    for v in dados.values():
        if v.get('pt'):
            jogo.setdefault(v['pt'], v)
    out = {i['id']: g for i in itens if i['categoria'] in COLOCAVEIS for g in [grupo(i, jogo)] if g}
    linhas = ',\n'.join('%s:%s' % (json.dumps(k), json.dumps(v, ensure_ascii=False, separators=(',', ':'))) for k, v in sorted(out.items()))
    with open(SAIDA, 'w', encoding='utf-8', newline='\n') as f:
        f.write('{\n%s\n}\n' % linhas)
    return out


if __name__ == '__main__':
    import collections
    r = gerar()
    c = collections.Counter(tuple(v) for v in r.values())
    for (g, s), n in sorted(c.items()):
        print('%-24s %-26s %d' % (g, s, n))
    print(len(r), 'itens')
