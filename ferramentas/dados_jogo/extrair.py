"""Extrai dados do jogo instalado (media/) para referencias/dados-do-jogo/.

Uso (raiz do repo):  python ferramentas/dados_jogo/extrair.py [caminho/da/pasta/media]
Sem caminho: procura a instalação Steam padrão.
Tudo sai dos arquivos do jogo; nada é escrito à mão. Para ir a vídeo, o fato ainda passa por info-validada/.
"""
import collections, json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import pzscript as P  # noqa: E402

RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
SAIDA = os.path.join(RAIZ, 'referencias', 'dados-do-jogo')

CANDIDATOS = [r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media',
              r'D:/SteamLibrary/steamapps/common/ProjectZomboid/media']
for L in 'CDEFGH':
    for p in ('SteamLibrary', 'Steam', 'Games/Steam'):
        CANDIDATOS.append(f'{L}:/{p}/steamapps/common/ProjectZomboid/media')


def achar_media():
    if len(sys.argv) > 1:
        return sys.argv[1]
    for c in CANDIDATOS:
        if os.path.isdir(c):
            return c
    sys.exit('Pasta media do jogo não encontrada: passe o caminho.')


MEDIA = achar_media()
SCR = os.path.join(MEDIA, 'scripts')
TR = os.path.join(MEDIA, 'lua', 'shared', 'Translate')


def tr(lingua):
    d = {}
    pasta = os.path.join(TR, lingua)
    for a in os.listdir(pasta):
        if a.endswith('.json') and a != 'language.json' and ', KY' not in a:
            try:
                d.update(P.ler_json(os.path.join(pasta, a)))
            except Exception as e:  # noqa: BLE001
                print('aviso: tradução ilegível', lingua, a, e)
    return d


PT, EN = tr('PTBR'), tr('EN')


def versao():
    acf = os.path.join(MEDIA, '..', '..', '..', 'appmanifest_108600.acf')
    b = ''
    if os.path.exists(acf):
        m = re.search(r'"buildid"\s+"(\d+)"', open(acf, encoding='utf-8').read())
        b = m.group(1) if m else ''
    return b


def chave_sem_mod(s):
    return s.split(':', 1)[1] if ':' in s else s


def nome_item(full):
    return PT.get(full) or PT.get('Base.' + full.split('.')[-1]) or ''


def nome_en(full, props=None):
    return EN.get(full) or (props or {}).get('DisplayName', '')


def perk_pt(p):
    return PT.get('IGUI_perks_' + p, p)


def md_tabela(cab, linhas):
    out = ['| ' + ' | '.join(cab) + ' |', '|' + '---|' * len(cab)]
    for l in linhas:
        out.append('| ' + ' | '.join(str(x).replace('|', '/').replace('\n', ' ') for x in l) + ' |')
    return '\n'.join(out)


def escreve(nome, texto):
    p = os.path.join(SAIDA, nome)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write(texto.rstrip() + '\n')


def escreve_json(nome, obj):
    p = os.path.join(SAIDA, nome)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(obj, f, ensure_ascii=False, indent=0, sort_keys=False)
        f.write('\n')


def cabecalho(titulo, fonte, extra=''):
    return (f'# {titulo}\n\nGERADO por `ferramentas/dados_jogo/extrair.py` (não editar). '
            f'Fonte: {fonte}. Build Steam {BUILD}.\n'
            'Dado bruto do jogo: para ir a vídeo, o fato passa por `info-validada/` (CLAUDE.md seção 3).\n'
            + (f'\n{extra}\n' if extra else '') + '\n')


BUILD = versao()

# ---------------------------------------------------------------- ícones do projeto
ICONES = set()
idx = os.path.join(RAIZ, 'projeto', 'assets', 'items', 'index.json')
if os.path.exists(idx):
    try:
        j = json.load(open(idx, encoding='utf-8'))
        ICONES = set(j if isinstance(j, list) else j.keys() if isinstance(j, dict) else [])
    except Exception:  # noqa: BLE001
        pass
if not ICONES and os.path.isdir(os.path.dirname(idx)):
    ICONES = {os.path.splitext(a)[0] for a in os.listdir(os.path.dirname(idx)) if a.endswith('.png')}


def icone(props):
    ic = props.get('Icon', '')
    if not ic:
        return '', False
    nome = 'Item_' + ic
    return nome, (nome in ICONES or ic in ICONES)


# ================================================================ ITENS
itens_b = P.ler_pasta(os.path.join(SCR, 'generated', 'items'), 'item')
ITENS = {}
for b in itens_b:
    full = f"{b['_modulo'] or 'Base'}.{b['_nome']}"
    ITENS[full] = b
print('itens', len(ITENS))


def tipo(b):
    return chave_sem_mod(b['_props'].get('ItemType', ''))


linhas_tsv = ['id\tnome_ptbr\tnome_en\ttipo\tcategoria\tpeso\ticone\ticone_no_projeto\tarquivo']
itens_json = {}
for full, b in sorted(ITENS.items()):
    pr = b['_props']
    ic, tem = icone(pr)
    linhas_tsv.append('\t'.join([full, nome_item(full), nome_en(full, pr), tipo(b), pr.get('DisplayCategory', ''),
                                 pr.get('Weight', ''), ic, 'sim' if tem else 'não', b['_arquivo']]))
    itens_json[full] = {'pt': nome_item(full), 'en': nome_en(full, pr), **pr}
escreve('itens.tsv', '\n'.join(linhas_tsv))
escreve_json('itens.json', itens_json)


def cat_pt(c):
    return PT.get('IGUI_ItemCat_' + c, c)


def n(full):
    return nome_item(full) or full.split('.')[-1]


def f2(v, casas=2):
    try:
        x = float(v)
    except (TypeError, ValueError):
        return v or ''
    s = f'{x:.{casas}f}'.rstrip('0').rstrip('.')
    return s.replace('.', ',')


# ---- armas corpo a corpo
CAT_PT = {'base:blunt': 'Contundentes Longos', 'base:smallblunt': 'Contundentes Curtos', 'base:axe': 'Machados',
          'base:longblade': 'Lâminas Longas', 'base:smallblade': 'Lâminas Curtas', 'base:spear': 'Lanças',
          'base:improvised': 'improvisada', 'base:unarmed': 'desarmado'}
linhas = []
fogo = []
for full, b in ITENS.items():
    pr = b['_props']
    if tipo(b) != 'weapon':
        continue
    ic, tem = icone(pr)
    if pr.get('SubCategory') == 'Firearm' or pr.get('AmmoType') or pr.get('IsAimedFirearm') == 'true':
        fogo.append((n(full), full, pr.get('AmmoType', '').split('.')[-1], f2(pr.get('MinDamage')), f2(pr.get('MaxDamage')),
                     f2(pr.get('MaxRange')), pr.get('MaxAmmo', ''), f2(pr.get('HitChance') or pr.get('ToHitModifier', '')),
                     f2(pr.get('CriticalChance')), pr.get('SoundRadius', ''), pr.get('ConditionMax', ''),
                     f2(pr.get('Weight')), ic + ('' if tem else ' (falta)')))
        continue
    cats = ' + '.join(CAT_PT.get(c, c) for c in pr.get('Categories', '').split(';') if c)
    linhas.append((cats, n(full), full, f2(pr.get('MinDamage')), f2(pr.get('MaxDamage')), f2(pr.get('MaxRange')),
                   f2(pr.get('BaseSpeed')), f2(pr.get('CriticalChance')), f2(pr.get('CritDmgMultiplier')),
                   pr.get('ConditionMax', ''), pr.get('ConditionLowerChanceOneIn', ''), pr.get('MaxHitcount', ''),
                   pr.get('TreeDamage', ''), pr.get('DoorDamage', ''), f2(pr.get('Weight')), ic + ('' if tem else ' (falta)')))
linhas.sort()
escreve('armas-corpo-a-corpo.md', cabecalho('Armas corpo a corpo', '`media/scripts/generated/items/weapon.txt` + PTBR ItemName',
        'Dano mín/máx e alcance em unidades do jogo. "Quebra 1 em N" = ConditionLowerChanceOneIn (quanto maior, mais dura).') +
        md_tabela(['categoria', 'nome PT-BR', 'id', 'dano mín', 'dano máx', 'alcance', 'velocidade', 'crítico %', 'crít ×',
                   'condição', 'quebra 1 em N', 'alvos', 'dano árvore', 'dano porta', 'peso', 'ícone'], linhas))
fogo.sort()
escreve('armas-de-fogo.md', cabecalho('Armas de fogo', '`media/scripts/generated/items/weapon.txt` + PTBR ItemName') +
        md_tabela(['nome PT-BR', 'id', 'munição', 'dano mín', 'dano máx', 'alcance', 'pente', 'acerto', 'crítico %',
                   'raio do som', 'condição', 'peso', 'ícone'], fogo))

# ---- comida
linhas = []
for full, b in ITENS.items():
    pr = b['_props']
    if tipo(b) != 'food':
        continue
    ic, tem = icone(pr)
    linhas.append((cat_pt(pr.get('DisplayCategory', '')), n(full), full, f2(pr.get('Calories', '')), f2(pr.get('HungerChange', '')),
                   f2(pr.get('ThirstChange', '')), pr.get('DaysFresh', ''), pr.get('DaysTotallyRotten', ''),
                   f2(pr.get('UnhappyChange', '')), f2(pr.get('BoredomChange', '')),
                   'sim' if pr.get('IsCookable') == 'true' else '', pr.get('MinutesToCook', ''), pr.get('MinutesToBurn', ''),
                   'sim' if pr.get('DangerousUncooked') == 'true' else '', pr.get('FoodType', ''), f2(pr.get('Weight')),
                   ic + ('' if tem else ' (falta)')))
linhas.sort()
escreve('comida.md', cabecalho('Comida', '`items/food.txt` + PTBR ItemName',
        'Fome/sede/infelicidade/tédio: valor do item inteiro (negativo = reduz). Dias = idade com apodrecimento normal, fora da geladeira.') +
        md_tabela(['categoria', 'nome PT-BR', 'id', 'calorias', 'fome', 'sede', 'fresco (dias)', 'podre (dias)', 'infelicidade',
                   'tédio', 'cozinhável', 'min p/ cozinhar', 'min p/ queimar', 'perigoso cru', 'tipo', 'peso', 'ícone'], linhas))

# ---- roupas
linhas = []
for full, b in ITENS.items():
    pr = b['_props']
    if tipo(b) not in ('clothing', 'alarmclockclothing'):
        continue
    if not any(pr.get(k) for k in ('BiteDefense', 'ScratchDefense', 'BulletDefense', 'Insulation', 'WindResistance', 'WaterResistance')):
        continue
    ic, tem = icone(pr)
    linhas.append((pr.get('BodyLocation', '').split(':')[-1], n(full), full, pr.get('BiteDefense', ''), pr.get('ScratchDefense', ''),
                   pr.get('BulletDefense', ''), f2(pr.get('Insulation')), f2(pr.get('WindResistance')), f2(pr.get('WaterResistance')),
                   f2(pr.get('RunSpeedModifier')), f2(pr.get('CombatSpeedModifier')), f2(pr.get('DiscomfortModifier')),
                   pr.get('CorpseSicknessDefense', ''), pr.get('FabricType', ''), f2(pr.get('Weight')), ic + ('' if tem else ' (falta)')))
linhas.sort()
escreve('roupas.md', cabecalho('Roupas e proteção', '`items/clothing.txt` + PTBR ItemName',
        'Só peças com algum valor de proteção ou clima. Defesa em %; isolamento/vento/água 0–1.') +
        md_tabela(['local do corpo', 'nome PT-BR', 'id', 'mordida', 'arranhão', 'bala', 'isolamento', 'vento', 'água',
                   'veloc. corrida', 'veloc. combate', 'desconforto', 'def. cadáver', 'tecido', 'peso', 'ícone'], linhas))

# ---- bolsas
linhas = []
for full, b in ITENS.items():
    pr = b['_props']
    if tipo(b) != 'container' or not pr.get('Capacity'):
        continue
    ic, tem = icone(pr)
    linhas.append((n(full), full, pr.get('Capacity', ''), pr.get('WeightReduction', ''), f2(pr.get('Weight')),
                   chave_sem_mod(pr.get('CanBeEquipped', '') or pr.get('BodyLocation', '') or 'mão'),
                   f2(pr.get('RunSpeedModifier')), ic + ('' if tem else ' (falta)')))
linhas.sort(key=lambda l: (-float(l[2] or 0), l[0]))
escreve('bolsas.md', cabecalho('Bolsas e recipientes', '`items/container.txt` + PTBR ItemName') +
        md_tabela(['nome PT-BR', 'id', 'capacidade', 'redução de peso %', 'peso', 'equipa em', 'veloc. corrida', 'ícone'], linhas))

# ---- literatura
linhas = []
for full, b in ITENS.items():
    pr = b['_props']
    if tipo(b) != 'literature':
        continue
    if not (pr.get('SkillTrained') or pr.get('LearnedRecipes')):
        continue
    ic, tem = icone(pr)
    receitas = ', '.join(PT.get('Recipe_' + r, r) for r in pr.get('LearnedRecipes', '').split(';') if r)
    linhas.append((perk_pt(pr.get('SkillTrained', '')) if pr.get('SkillTrained') else 'receitas', n(full), full,
                   pr.get('LvlSkillTrained', ''), pr.get('NumLevelsTrained', ''), pr.get('NumberOfPages', ''), receitas,
                   ic + ('' if tem else ' (falta)')))
linhas.sort()
escreve('livros-e-revistas.md', cabecalho('Livros de habilidade e revistas de receitas', '`items/literature.txt` + PTBR',
        'Livro: nível inicial (LvlSkillTrained) e quantos níveis cobre.') +
        md_tabela(['habilidade', 'nome PT-BR', 'id', 'a partir do nível', 'níveis', 'páginas', 'receitas que ensina', 'ícone'], linhas))

# ---- medicina e itens "drenáveis" com efeito
linhas = []
CHAVES_MED = ('CanBandage', 'BandagePower', 'AlcoholPower', 'ReduceInfectionPower', 'Medical', 'PoisonPower', 'FoodSicknessChange')
for full, b in ITENS.items():
    pr = b['_props']
    if not any(k in pr for k in CHAVES_MED):
        continue
    ic, tem = icone(pr)
    linhas.append((n(full), full, tipo(b), '; '.join(f'{k}={pr[k]}' for k in CHAVES_MED if k in pr),
                   pr.get('Tags', ''), ic + ('' if tem else ' (falta)')))
linhas.sort()
escreve('medicina-e-efeitos.md', cabecalho('Itens médicos e com efeito no corpo', 'items/*.txt (chaves médicas) + PTBR') +
        md_tabela(['nome PT-BR', 'id', 'tipo', 'efeito (chave=valor)', 'tags', 'ícone'], linhas))

# ================================================================ RECEITAS
rec_b = P.ler_pasta(SCR, 'craftRecipe')


def resumo_entrada(l):
    l = re.sub(r'\bmode:\w+|flags\[[^\]]*\]|mappers\[[^\]]*\]', '', l)
    l = re.sub(r'\[([^\]]*)\]', lambda m: '[' + ' / '.join(
        (n(x.split(':')[-1] if x.count(':') == 1 and x.split(':')[0].isdigit() else x) +
         (f" ×{x.split(':')[0]}" if x.count(':') == 1 and x.split(':')[0].isdigit() else ''))
        if '.' in x else x for x in m.group(1).split(';')) + ']', l)
    return re.sub(r'\s+', ' ', l).strip()


receitas = []
for b in rec_b:
    pr = b['_props']
    ent, sai = [], []
    for f in b['_filhos']:
        if f['_tipo'] == 'inputs':
            ent += [resumo_entrada(l) for l in f['_linhas']]
        elif f['_tipo'] == 'outputs':
            sai += [resumo_entrada(l) for l in f['_linhas']]
    nome = b['_nome']
    receitas.append({'id': nome, 'pt': PT.get('Recipe_' + nome, ''), 'en': EN.get('Recipe_' + nome, ''),
                     'categoria': pr.get('category', ''), 'tempo': pr.get('time', ''), 'acao': pr.get('timedAction', ''),
                     'habilidade': pr.get('SkillRequired', ''), 'aprender': pr.get('NeedToBeLearn', '') == 'true',
                     'aprende_sozinho': pr.get('AutoLearnAny', '') or pr.get('AutoLearnAll', ''), 'xp': pr.get('xpAward', ''),
                     'tags': pr.get('Tags', ''), 'entradas': ent, 'saidas': sai, 'oncreate': pr.get('OnCreate', ''),
                     'arquivo': b['_arquivo'], 'props': pr})
escreve_json('receitas.json', receitas)
por_cat = collections.defaultdict(list)
for r in receitas:
    por_cat[r['categoria'] or '(sem)'].append(r)
partes = [cabecalho('Receitas (craftRecipe)', '`media/scripts/**/recipes*.txt` + PTBR Recipes.json',
          f'{len(receitas)} receitas. Tempo em ticks de ação do jogo. Entradas resumidas: ver `receitas.json` para o texto completo.')]
for cat in sorted(por_cat):
    nome_cat = PT.get('IGUI_CraftCategory_' + cat, cat)
    partes.append(f'\n## {nome_cat} ({cat})\n')
    partes.append(md_tabela(['receita PT-BR', 'id', 'tempo', 'requisito', 'aprender', 'XP', 'entradas', 'saídas'],
                            [(r['pt'], r['id'], r['tempo'], r['habilidade'],
                              ('sim' + (f" (sozinho: {r['aprende_sozinho']})" if r['aprende_sozinho'] else '')) if r['aprender'] else '',
                              r['xp'], ' · '.join(r['entradas']), ' · '.join(r['saidas'])) for r in sorted(por_cat[cat], key=lambda r: r['pt'] or r['id'])]))
escreve('receitas.md', '\n'.join(partes))

# receitas que ensinam / quem dá: índice receita -> fontes
fonte_rec = collections.defaultdict(list)
for full, b in ITENS.items():
    for r in b['_props'].get('LearnedRecipes', '').split(';'):
        if r:
            fonte_rec[r].append('livro/revista: ' + n(full))

# evolved recipes (pratos)
evo = P.ler_pasta(SCR, 'evolvedrecipe')
escreve('pratos-evoluidos.md', cabecalho('Pratos que aceitam ingredientes (evolvedrecipe)', '`evolvedrecipes.txt` + PTBR EvolvedRecipeName') +
        md_tabela(['prato PT-BR', 'id', 'base', 'resultado', 'máx. ingredientes', 'cozinhável', 'props'],
                  [(PT.get('EvolvedRecipeName_' + e['_nome'], '') or PT.get('EvolvedRecipeName_Base.' + e['_nome'], ''), e['_nome'],
                    n('Base.' + e['_props'].get('BaseItem', '')), n('Base.' + e['_props'].get('ResultItem', '')),
                    e['_props'].get('MaxItems', ''), e['_props'].get('Cookable', ''),
                    '; '.join(f'{k}={v}' for k, v in e['_props'].items() if k not in ('BaseItem', 'ResultItem', 'MaxItems', 'Cookable', 'Name')))
                   for e in sorted(evo, key=lambda e: e['_nome'])]))

# ================================================================ TRAÇOS E PROFISSÕES
tracos = P.ler_pasta(SCR, 'character_trait_definition')
profs = P.ler_pasta(SCR, 'character_profession_definition')
TRACO_PT = {t['_nome']: PT.get(t['_props'].get('UIName', ''), t['_nome']) for t in tracos}


def boosts(s):
    return ', '.join(f"{perk_pt(k)} +{v}" for k, v in (x.split('=') for x in s.split(';') if '=' in x))


def recs(s):
    return ', '.join(PT.get('Recipe_' + r, r) for r in s.split(';') if r)


lin = []
for t in tracos:
    pr = t['_props']
    lin.append((TRACO_PT[t['_nome']], t['_nome'], pr.get('Cost', ''), 'profissão' if pr.get('IsProfessionTrait') == 'true' else '',
                PT.get(pr.get('UIDescription', ''), ''), boosts(pr.get('XPBoosts', '')), recs(pr.get('GrantedRecipes', '')),
                ', '.join(TRACO_PT.get(x, x) for x in pr.get('MutuallyExclusiveTraits', '').split(';') if x)))
lin.sort(key=lambda l: (-int(l[2] or 0) if str(l[2]).lstrip('-').isdigit() else 0, l[0]))
escreve('tracos.md', cabecalho('Traços', '`characters/character_traits.txt` + PTBR UI.json',
        'Custo positivo = traço bom (gasta pontos); negativo = traço ruim (dá pontos).') +
        md_tabela(['traço PT-BR', 'id', 'custo', 'só de profissão', 'descrição do jogo', 'XP inicial', 'receitas', 'exclui'], lin))
lin = []
for p in profs:
    pr = p['_props']
    lin.append((PT.get(pr.get('UIName', ''), p['_nome']), p['_nome'], pr.get('Cost', ''), boosts(pr.get('XPBoosts', '')),
                ', '.join(TRACO_PT.get(x, x) for x in pr.get('GrantedTraits', '').split(';') if x), recs(pr.get('GrantedRecipes', '')),
                pr.get('IconPathName', '')))
lin.sort()
escreve('profissoes.md', cabecalho('Profissões', '`characters/character_professions.txt` + PTBR UI.json',
        'Custo positivo = dá pontos; negativo = custa pontos (como aparece na tela de criação).') +
        md_tabela(['profissão PT-BR', 'id', 'pontos', 'habilidades iniciais', 'traços que vêm junto', 'receitas', 'ícone'], lin))

# ================================================================ HABILIDADES (nomes)
perks = sorted((k[len('IGUI_perks_'):], v) for k, v in PT.items() if k.startswith('IGUI_perks_') and '_Description' not in k)
escreve('habilidades.md', cabecalho('Habilidades (nomes e descrição do jogo)', 'PTBR IG_UI.json (IGUI_perks_*)') +
        md_tabela(['id', 'nome PT-BR', 'nome EN', 'descrição do jogo'],
                  [(k, v, EN.get('IGUI_perks_' + k, ''), PT.get('IGUI_perks_' + k + '_Description', '') or PT.get('IGUI_perks_' + v + '_Description', ''))
                   for k, v in perks]))

# ================================================================ MOODLES
mood = collections.OrderedDict()
for k, v in PT.items():
    m = re.match(r'Moodles_(\w+?)_(lvl(\d)|desc_lvl(\d)|Desc_lvl(\d)|.*)$', k)
    if not k.startswith('Moodles_'):
        continue
    nome = k[len('Moodles_'):]
    mood[nome] = v
grupos = collections.defaultdict(dict)
for k, v in mood.items():
    m = re.match(r'(.+?)_(desc_|Desc_)?lvl(\d)$', k)
    if m:
        grupos[m.group(1)][('desc' if m.group(2) else 'nome') + m.group(3)] = v
    else:
        grupos[k]['outro'] = v
lin = []
for g in sorted(grupos):
    d = grupos[g]
    for nv in '1234':
        if 'nome' + nv in d or 'desc' + nv in d:
            lin.append((g, nv, d.get('nome' + nv, ''), d.get('desc' + nv, '')))
    if 'outro' in d:
        lin.append((g, '', d['outro'], ''))
escreve('moodles.md', cabecalho('Moodles (nomes e textos por nível)', 'PTBR Moodles.json',
        'Ícones no projeto: `pz:Mood_*` / `pz:Status_*`. Texturas no jogo: `media/ui/Moodles/`.') +
        md_tabela(['moodle', 'nível', 'nome PT-BR', 'texto do jogo'], lin))

# ================================================================ FLUIDOS
fl = P.ler_pasta(SCR, 'fluid')
lin = []
for f in fl:
    cats, props, veneno = [], {}, {}
    for c in f['_filhos']:
        if c['_tipo'] == 'Categories':
            cats = c['_linhas']
        elif c['_tipo'] == 'Properties':
            props = c['_props']
        elif c['_tipo'] == 'Poison':
            veneno = c['_props']
    lin.append((PT.get(f['_props'].get('DisplayName', ''), f['_nome']), f['_nome'], ', '.join(cats),
                '; '.join(f'{k}={v}' for k, v in props.items()), '; '.join(f'{k}={v}' for k, v in veneno.items())))
lin.sort()
escreve('fluidos.md', cabecalho('Fluidos', '`fluids*.txt` + PTBR Fluids.json') +
        md_tabela(['fluido PT-BR', 'id', 'categorias', 'efeitos por porção', 'veneno'], lin))

# ================================================================ VEÍCULOS
ve = P.ler_pasta(os.path.join(SCR, 'generated', 'vehicles'), 'vehicle')
tpl = {b['_nome'].split(None, 1)[1]: b for b in P.ler_pasta(os.path.join(SCR, 'generated', 'vehicles'), 'template')
       if b['_nome'].startswith('vehicle ')}


def herda(v, prof=0):
    """Props do veículo com a herança 'template! = X' (template vehicle X)."""
    pr = {}
    filhos = []
    base = v['_props'].get('template!')
    if base and base in tpl and prof < 5:
        bpr, bf = herda(tpl[base], prof + 1)
        pr.update(bpr)
        filhos += bf
    pr.update(v['_props'])
    return pr, filhos + v['_filhos']


lin = []
for v in ve:
    if 'Burnt' in v['_nome'] or 'Smashed' in v['_nome']:
        continue
    pr, filhos = herda(v)
    car = pr.get('carModelName', '')
    nome_pt = PT.get('IGUI_VehicleName' + v['_nome'], '') or (PT.get('IGUI_VehicleName' + car, '') if car else '')
    porta_malas = ''
    for f in filhos:
        if f['_tipo'] == 'part' and ('TruckBed' in f['_nome'] or 'Trunk' in f['_nome']):
            for c in f['_filhos']:
                if c['_tipo'] == 'container' and c['_props'].get('capacity'):
                    porta_malas = c['_props']['capacity']
    lin.append((nome_pt, v['_nome'], pr.get('mass', ''), pr.get('engineForce', ''), pr.get('maxSpeed', ''),
                pr.get('engineQuality', ''), pr.get('engineLoudness', ''), pr.get('brakingForce', ''),
                pr.get('seats', ''), porta_malas, pr.get('mechanicType', ''), pr.get('engineRepairLevel', ''),
                pr.get('playerDamageProtection', ''), pr.get('offRoadEfficiency', ''), v['_arquivo']))
lin.sort()
escreve('veiculos.md', cabecalho('Veículos', '`scripts/generated/vehicles/*.txt` (com herança template!) + PTBR IG_UI (IGUI_VehicleName*)',
        'mechanicType: 1 comum, 2 pesado, 3 esportivo. Porta-malas = capacidade do TruckBed/Trunk quando escrita no próprio script.') +
        md_tabela(['nome PT-BR', 'id', 'massa', 'força do motor', 'vel. máx', 'qualidade motor', 'barulho motor',
                   'freio', 'assentos', 'porta-malas', 'tipo mecânica', 'nível p/ reparar motor', 'proteção ao jogador',
                   'fora de estrada', 'arquivo'], lin))

# ================================================================ AÇÕES (timedAction)
ta = P.ler_pasta(SCR, 'timedAction')
escreve('acoes.md', cabecalho('Ações de tempo (timedAction)', '`timedactions.txt`') +
        md_tabela(['id', 'props'], [(t['_nome'], '; '.join(f'{k}={v}' for k, v in t['_props'].items())) for t in sorted(ta, key=lambda t: t['_nome'])]))

# ================================================================ SANDBOX
LUA_SB = os.path.join(MEDIA, 'lua', 'shared', 'Sandbox')


def lua_tabela(p):
    """Lê 'return { A = 1, B = { C = 2 } }' simples."""
    t = open(p, encoding='utf-8').read()
    out, pilha = {}, []
    atual = out
    for l in t.splitlines():
        l = l.split('--')[0].strip().rstrip(',')
        m = re.match(r'(\w+)\s*=\s*\{', l)
        if m:
            novo = {}
            atual[m.group(1)] = novo
            pilha.append(atual)
            atual = novo
            continue
        if l.startswith('}') and pilha:
            atual = pilha.pop()
            continue
        m = re.match(r'(\w+)\s*=\s*(.+)$', l)
        if m:
            atual[m.group(1)] = m.group(2).strip().strip('"')
    return out


presets = {}
for a in sorted(os.listdir(LUA_SB)):
    if a.endswith('.lua') and a != 'SandboxVars.lua':
        presets[a[:-4]] = lua_tabela(os.path.join(LUA_SB, a))
ordem = ['Apocalypse'] + [k for k in presets if k != 'Apocalypse']


def achata(d, pre=''):
    for k, v in d.items():
        if isinstance(v, dict):
            yield from achata(v, pre + k + '.')
        else:
            yield pre + k, v


ALIAS_SB = {'Zombies': 'ZombieCount'}


def rotulo(chave, valor=None):
    base = ALIAS_SB.get(chave.split('.')[-1], chave.split('.')[-1])
    grupo = chave.split('.')[0] if '.' in chave else ''
    cand = [f'Sandbox_{grupo}_{base}' if grupo else '', f'Sandbox_{base}', f'Sandbox_ZombieLore_{base}' if grupo else '', f'Sandbox_Z{base}' if grupo == 'ZombieLore' else '']
    nome = next((PT[c] for c in cand if c and c in PT), '')
    if valor is None:
        return nome
    for c in cand:
        if c and f'{c}_option{valor}' in PT:
            return PT[f'{c}_option{valor}']
    return ''


todas = collections.OrderedDict()
for nome_p in ordem:
    for k, v in achata(presets[nome_p]):
        todas.setdefault(k, {})[nome_p] = v
lin = []
for k, vals in todas.items():
    cel = []
    for p in ordem:
        v = vals.get(p, '')
        r = rotulo(k, v) if v != '' else ''
        cel.append(f'{v} ({r})' if r else v)
    lin.append((k, rotulo(k), *cel))
escreve('sandbox.md', cabecalho('Sandbox: opções e predefinições', '`lua/shared/Sandbox/*.lua` + PTBR Sandbox.json',
        'Valor numérico = índice da opção (texto entre parênteses quando o jogo tem nome para ele). '
        'Apocalipse é o padrão usado no canal.') +
        md_tabela(['opção', 'nome PT-BR', *[PT.get('UI_NewGame_' + {'SixMonthsLater': 'SixMonths'}.get(p, p), p) + f' ({p})' for p in ordem]], lin))

# ================================================================ ONDE ENCONTRAR (ProceduralDistributions)
pd = open(os.path.join(MEDIA, 'lua', 'server', 'Items', 'ProceduralDistributions.lua'), encoding='utf-8', errors='replace').read()
onde = collections.defaultdict(list)
for m in re.finditer(r'\n\t(\w+) = \{(.*?)\n\t\},', pd, re.S):
    cont, corpo = m.group(1), m.group(2)
    corpo_items = corpo.split('junk = {')[0]
    for it, peso in re.findall(r'"([\w.]+)",\s*([\d.]+)', corpo_items):
        full = it if '.' in it else 'Base.' + it
        onde[full].append((cont, float(peso)))
onde_ord = {k: sorted(v, key=lambda x: -x[1]) for k, v in sorted(onde.items())}
escreve_json('onde-encontrar.json', {'_ajuda': 'item -> [[lista de spawn (ProceduralDistributions), peso]] do maior para o menor. '
                                     'Peso é relativo dentro da lista, não %. Nomes das listas = tipo de móvel/cômodo.',
                                     **onde_ord})

# ================================================================ SONS (eventos)
sons = P.ler_pasta(SCR, 'sound')
son = {}
for s in sons:
    arqs = []
    for c in s['_filhos']:
        for cc in [c] + c['_filhos']:
            if 'file' in cc['_props']:
                arqs.append(cc['_props']['file'])
            if 'event' in cc['_props']:
                arqs.append('fmod:' + cc['_props']['event'])
    son[s['_nome']] = {'categoria': s['_props'].get('category', ''), 'arquivo': s['_arquivo'], 'fontes': arqs[:6],
                       'pt': PT.get('GameSound_' + s['_nome'], '')}
escreve_json('sons.json', son)

# ================================================================ README
contagem = {
    'itens': len(ITENS), 'receitas': len(receitas), 'pratos evoluídos': len(evo), 'traços': len(tracos),
    'profissões': len(profs), 'fluidos': len(fl), 'veículos': len(ve), 'ações': len(ta), 'eventos de som': len(son),
    'itens com lugar de spawn': len(onde_ord),
}
escreve('_contagem.json', json.dumps({'build_steam': BUILD, **contagem}, ensure_ascii=False, indent=1))
print(json.dumps(contagem, ensure_ascii=False))
