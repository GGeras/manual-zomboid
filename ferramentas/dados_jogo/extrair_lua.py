"""Extrai as tabelas Lua do jogo (horta, animais, exercícios, coleta, multiplicadores de livro) para referencias/dados-do-jogo/.

Uso (raiz do repo):  python ferramentas/dados_jogo/extrair_lua.py [caminho/da/pasta/media]
Roda depois do extrair.py (usa o mesmo cabeçalho e as traduções).
"""
import json, os, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import luatab  # noqa: E402
import extrair as X  # noqa: E402  (reaproveita PT, MEDIA, escreve, md_tabela, cabecalho, n)

LUA = os.path.join(X.MEDIA, 'lua')
PT = X.PT
MESES = ['', 'jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']


def meses(v):
    if not isinstance(v, list):
        return ''
    return ', '.join(MESES[m] if isinstance(m, int) and 0 < m < 13 else str(m) for m in v)


def lst(v):
    if isinstance(v, list):
        return ', '.join(map(str, v))
    if isinstance(v, dict):
        return ', '.join(f'{k} {w}' for k, w in v.items())
    return '' if v is None else str(v)


# ================================================================ HORTA
g = {}
for a in ('farming_vegetableconf.lua', 'farming_vegetableconf_vegetables.lua', 'farming_vegetableconf_herbs.lua'):
    p = os.path.join(LUA, 'server', 'Farming', a)
    if os.path.exists(p):
        g = luatab.ler(p, PT, g)
props = g.get('farming_vegetableconf', {}).get('props', {})
lin = []
for k, c in sorted(props.items()):
    if not isinstance(c, dict):
        continue
    veg = c.get('vegetableName', '')
    lin.append((X.n(veg) if isinstance(veg, str) and '.' in veg else k, k, c.get('timeToGrow', ''), c.get('waterNeeded', ''),
                c.get('waterLvl', ''), f"{c.get('minVeg', '')}–{c.get('maxVeg', '')}",
                f"{c.get('minVegAutorized', '')}–{c.get('maxVegAutorized', '')}", meses(c.get('sowMonth')),
                meses(c.get('bestMonth')), meses(c.get('riskMonth')), meses(c.get('badMonth')),
                'sim' if c.get('coldHardy') else '', c.get('harvestLevel', ''), c.get('mature', ''), c.get('fullGrown', ''),
                ', '.join(X.n(s) for s in c.get('seedTypes', []) if isinstance(s, str)), c.get('icon', '')))
X.escreve('horta.md', X.cabecalho('Horta: culturas', '`lua/server/Farming/farming_vegetableconf*.lua` + PTBR ItemName',
          'timeToGrow = horas por fase (o jogo avança a planta de fase em fase). Colheita normal (mín–máx) e '
          'com Agricultura alta/boas condições (autorizado). Meses: plantar, melhor, risco, ruim. '
          'Confira a regra exata em `lua/server/Farming/SPlantGlobalObject.lua` antes de afirmar em vídeo.') +
          X.md_tabela(['cultura PT-BR', 'id', 'horas por fase', 'água necessária', 'nível de água', 'colheita',
                       'colheita máx.', 'plantar', 'melhor mês', 'risco', 'ruim', 'aguenta frio', 'fase de colheita',
                       'fase madura', 'fase final', 'sementes', 'ícone'], lin))
X.escreve_json('horta.json', props)

# ================================================================ ANIMAIS
ad = {}
pasta = os.path.join(LUA, 'shared', 'Definitions', 'animal')
for a in sorted(os.listdir(pasta)):
    if a.endswith('Definitions.lua'):
        ad = luatab.ler(os.path.join(pasta, a), PT, ad)
animais = ad.get('AnimalDefinitions', {}).get('animals', {})
VISUAL = ('model', 'texture', 'shadow', 'anim', 'turnDelta', 'Emote', 'Skel', 'icon', 'Icon', 'sound', 'Sound', 'breed',
          'genes', 'stages', 'Avatar', 'ragdoll', 'Ragdoll', 'collision', 'Collision', 'trailer', 'Trailer', 'idle', 'Idle')
lin = []
for k, a in sorted(animais.items()):
    if not isinstance(a, dict):
        continue
    attrs = '; '.join(f'{kk}={lst(v)}' for kk, v in a.items()
                      if not any(s in kk for s in VISUAL) and not isinstance(v, dict) and v not in ('', None))
    lin.append((PT.get('IGUI_AnimalType_' + k, '') or PT.get('IGUI_Animal_' + k, ''), k, a.get('minAge', ''),
                a.get('maxAgeGeriatric', ''), a.get('eggsPerDay', ''), a.get('timeToHatch', ''), attrs))
X.escreve('animais.md', X.cabecalho('Animais: definições por estágio', '`lua/shared/Definitions/animal/*Definitions.lua`',
          'Idades e tempos em dias (o comentário do arquivo diz "18 * 7 -- 18 weeks"); timeToHatch/fertilizedTimeMax em horas. '
          'A coluna "atributos" traz todas as chaves de regra (sem as de visual).') +
          X.md_tabela(['animal PT-BR', 'id (estágio)', 'idade mín. (dias)', 'idade velhice', 'ovos/dia', 'chocar', 'atributos'], lin))
X.escreve_json('animais.json', {'animals': animais, 'stages': ad.get('AnimalDefinitions', {}).get('stages', {}),
                                'genome': ad.get('AnimalDefinitions', {}).get('genome', {})})

# ================================================================ EXERCÍCIOS
fe = luatab.ler(os.path.join(LUA, 'shared', 'Definitions', 'FitnessExercises.lua'), PT)
ex = fe.get('FitnessExercises', {}).get('exercisesType', {})
lin = []
for k, e in ex.items():
    if isinstance(e, dict):
        lin.append((PT.get(e.get('name', ''), e.get('name', '')), k, e.get('item', '') and X.n(e['item']), e.get('stiffness', ''),
                    str(e.get('metabolics', '')).split('.')[-1], e.get('xpMod', ''),
                    '; '.join(f'{kk}={lst(v)}' for kk, v in e.items() if kk not in ('type', 'name', 'tooltip', 'item', 'stiffness', 'metabolics', 'xpMod'))))
X.escreve('exercicios.md', X.cabecalho('Exercícios (Aptidão Física e Força)', '`lua/shared/Definitions/FitnessExercises.lua` + PTBR IG_UI',
          'stiffness = onde dá distensão; xpMod = multiplicador de XP do exercício.') +
          X.md_tabela(['exercício PT-BR', 'id', 'item', 'distensão em', 'esforço', 'XP ×', 'outros'], lin))

# ================================================================ LIVROS (multiplicadores)
sb = luatab.ler(os.path.join(LUA, 'server', 'XpSystem', 'XPSystem_SkillBook.lua'), PT).get('SkillBook', {})
lin = [(X.perk_pt(str(v.get('perk', '')).split('.')[-1]), k, *(v.get(f'maxMultiplier{i}', '') for i in range(1, 6)))
       for k, v in sorted(sb.items()) if isinstance(v, dict)]
X.escreve('livros-multiplicadores.md', X.cabecalho('Livros: multiplicador de XP por volume', '`lua/server/XpSystem/XPSystem_SkillBook.lua`') +
          X.md_tabela(['habilidade PT-BR', 'id', 'vol. I', 'vol. II', 'vol. III', 'vol. IV', 'vol. V'], lin))

# ================================================================ COLETA
cat_dir = os.path.join(LUA, 'shared', 'Foraging', 'Categories')
base = {}
for a in ('forageDefinitions.lua', 'forageZones.lua', 'forageSkills.lua'):
    base = luatab.ler(os.path.join(LUA, 'shared', 'Foraging', a), PT, base)
lin_def, lin_grp = [], []
for a in sorted(os.listdir(cat_dir)):
    g = luatab.ler(os.path.join(cat_dir, a), PT)
    for nome, d in (g.get('itemDefs') or {}).items() if isinstance(g.get('itemDefs'), dict) else []:
        if isinstance(d, dict):
            t = d.get('type', '')
            lin_def.append((a[:-4], X.n(t) if isinstance(t, str) and '.' in t else nome, t, d.get('skill', ''), d.get('xp', ''),
                            f"{d.get('minCount', '')}–{d.get('maxCount', '')}", meses(d.get('months')), lst(d.get('zones')),
                            d.get('poisonChance', '') or '', lst(d.get('recipes'))))
    for nome, grp in g.items():
        if isinstance(grp, dict):
            for sub, s in grp.items():
                if isinstance(s, dict) and 'chance' in s and isinstance(s.get('items'), dict):
                    lin_grp.append((a[:-4], f'{nome}.{sub}', s.get('chance', ''), meses(s.get('months')) or 'todos',
                                    s.get('poisonChance', '') or '', s.get('xp', ''), s.get('maxCount', ''),
                                    ', '.join(X.n(i) for i in s['items'].values() if isinstance(i, str))))
X.escreve('coleta.md', X.cabecalho('Coleta (forrageamento)', '`lua/shared/Foraging/Categories/*.lua` + forageZones/forageSkills',
          'Itens fixos: zona = peso por tipo de terreno. Grupos sorteados: chance por grupo, meses e chance de veneno (%).') +
          '## Itens com definição própria\n\n' +
          X.md_tabela(['arquivo', 'item PT-BR', 'id', 'nível', 'XP', 'qtd', 'meses', 'zonas (peso)', 'veneno %', 'receitas'], sorted(lin_def)) +
          '\n\n## Grupos sorteados\n\n' +
          X.md_tabela(['arquivo', 'grupo', 'chance', 'meses', 'veneno %', 'XP', 'máx.', 'itens'], lin_grp))
X.escreve_json('coleta-zonas.json', base.get('forageSystem', {}))
print('lua: culturas', len(props), 'animais', len(animais), 'exercícios', len(ex), 'livros', len(sb),
      'coleta', len(lin_def), '+', len(lin_grp), 'grupos')
