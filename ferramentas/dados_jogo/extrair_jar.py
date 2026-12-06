"""Extrai tabelas de regra do projectzomboid.jar: XP por nível (PerkFactory) e limiares dos moodles (MoodleStat + Moodle.Update).

Uso (raiz do repo):  python ferramentas/dados_jogo/extrair_jar.py
"""
import os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import extrair as X  # noqa: E402

sys.argv = [sys.argv[0]]
_src = open(os.path.join(AQUI, 'jar.py'), encoding='utf-8').read().replace('\nmain()\n', '\n')
J = {}
exec(compile(_src, 'jar.py', 'exec'), J)  # carrega Classe/abre sem rodar o main

z = J['abre']()


def metodo(classe, nome):
    c = J['carrega'](z, classe)
    for m in c.metodos:
        if m['nome'] == nome:
            return [l.split(':', 1)[1].strip() for l in c.bytecode(m)]
    return []


def numero(op):
    nome, _, arg = op.partition(' ')
    if nome.startswith('iconst_'):
        return -1 if nome.endswith('m1') else int(nome[-1])
    if nome.startswith('fconst_'):
        return float(nome[-1])
    if nome in ('bipush', 'sipush'):
        return int(arg)
    if nome in ('ldc', 'ldc_w', 'ldc2_w'):
        try:
            return float(arg) if '.' in arg or 'e' in arg.lower() else int(arg)
        except ValueError:
            return None
    return None


# ================================================================ XP por nível
MULT = 1.5
perks = []
cur = None
for op in metodo('zombie/characters/skills/PerkFactory', 'init'):
    if op.startswith('getstatic PerkFactory$Perks.') and cur is None:
        cur = {'perk': op.split('.')[-1], 'nums': [], 'parent': ''}
    elif op.startswith('getstatic PerkFactory$Perks.') and cur:
        cur['parent'] = op.split('.')[-1]
    elif op.startswith('ldc "') and cur:
        cur['nome'] = op[5:-1]
    elif cur and numero(op) is not None:
        cur['nums'].append(numero(op))
    elif op.startswith('invokestatic PerkFactory.AddPerk') and cur:
        perks.append(cur)
        cur = None
    elif op.startswith('putfield') or op.startswith('pop'):
        if cur and not cur['nums']:
            cur = None
lin = []
for p in perks:
    xs = [int(v * MULT) for v in p['nums'][:10]]
    if len(xs) < 10:
        continue
    lin.append((X.perk_pt(p['perk']), p['perk'], X.perk_pt(p['parent']) if p['parent'] not in ('', 'None') else '',
                *xs, sum(xs)))
X.escreve('xp-por-nivel.md', X.cabecalho('XP para cada nível de habilidade', '`projectzomboid.jar` PerkFactory.init (AddPerk) '
          '× PERK_XP_REQ_MULTIPLIER 1.5 (PerkFactory.AddPerk, `(int)(valor × 1,5)`)',
          'XP que o nível pede (não acumulado); última coluna = total do 0 ao 10. Ganho de XP em si (por ação, livros, traços) não entra aqui.') +
          X.md_tabela(['habilidade PT-BR', 'id', 'grupo', *[f'nív {i}' for i in range(1, 11)], 'total 0→10'], lin))

# ================================================================ Moodles: limiares
lim = {}
tipo, nums = None, []
for op in metodo('zombie/characters/Moodles/MoodleStat', '<clinit>'):
    if op.startswith('getstatic MoodleType.'):
        tipo, nums = op.split('.')[-1], []
    elif numero(op) is not None:
        nums.append(numero(op))
    elif op.startswith('putstatic MoodleStat.') and tipo:
        lim[op.split('.')[-1]] = (tipo, nums[:5])
        tipo, nums = None, []
uso = {}
atual = None
anterior = ''
for op in metodo('zombie/characters/Moodles/Moodle', 'Update'):
    if op.startswith('getstatic MoodleType.') and anterior == 'getfield Moodle.moodleType':
        atual = op.split('.')[-1]
        uso.setdefault(atual, {'stat': '', 'dir': '', 'proprio': False, 'viu_lim': False})
    elif atual and op.startswith('getstatic CharacterStat.') and not uso[atual]['stat'] and not uso[atual]['viu_lim']:
        uso[atual]['stat'] = op.split('.')[-1]
    elif atual and op.startswith('getstatic MoodleStat.') and op.split('.')[-1] == atual:
        uso[atual]['proprio'] = True
    elif atual and 'MoodleStat.get' in op and 'Threshold' in op:
        uso[atual]['viu_lim'] = True
        if not uso[atual]['dir'] and uso[atual]['proprio']:
            uso[atual]['dir'] = 'cai' if 'Minimum' in op else 'sobe'
    anterior = op
TIPO_PT = {'HUNGRY': 'Hungry', 'TIRED': 'Tired', 'ENDURANCE': 'Endurance', 'ANGRY': 'Angry', 'PANIC': 'Panic', 'SICK': 'Sick',
           'BORED': 'Bored', 'UNHAPPY': 'Unhappy', 'STRESS': 'Stress', 'THIRST': 'Thirst', 'PAIN': 'Pain', 'WET': 'Wet',
           'HAS_A_COLD': 'HasACold', 'INJURED': 'Injured', 'DRUNK': 'Drunk', 'UNCOMFORTABLE': 'Uncomfortable',
           'NOXIOUS_SMELL': 'NoxiousSmell', 'HYPOTHERMIA': 'Hypothermia', 'WINDCHILL': 'Windchill', 'HEAVY_LOAD': 'HeavyLoad'}
lin = []
for nome, (tipo, v) in lim.items():
    u = uso.get(tipo, {})
    chave = TIPO_PT.get(tipo, tipo.title().replace('_', ''))
    nomes = ' / '.join(X.PT.get(f'Moodles_{chave}_lvl{i}', '') for i in range(1, 5))
    if tipo == 'HYPOTHERMIA':  # usa a temperatura do corpo (Moodle.Update): ver mecanicas.md
        niveis = ['corpo < 36,5 °C', '< 35 °C', '< 30 °C', '< 25 °C']
        u = {'stat': 'temperatura do corpo', 'dir': 'cai'}
    elif not u.get('dir'):
        niveis = ['conta própria (Moodle.Update)'] + [''] * 3
    elif u.get('dir') == 'cai':
        niveis = [f'≤ {X.f2(v[i], 4)}' for i in range(0, 4)]
    else:
        niveis = [f'> {X.f2(v[i], 4)}' for i in range(1, 5)]
    lin.append((tipo, nomes, u.get('stat', ''), u.get('dir', ''), *niveis, ' · '.join(X.f2(x, 4) for x in v)))
X.escreve('moodles-limiares.md', X.cabecalho('Moodles: em que valor cada nível aparece', '`projectzomboid.jar` MoodleStat.<clinit> '
          '(min, lowest, moderate, highest, maximum) + Moodle.Update (comparação)',
          '"sobe": nível N quando o valor passa do limiar (lowest→1, moderate→2, highest→3, maximum→4). '
          '"cai" (Vigor): nível 1 abaixo de minimum, 2 de lowest, 3 de moderate, 4 de highest. '
          'Valores na escala interna do jogo (0–1 na maioria). Moodle sem "stat" usa conta própria em Moodle.Update: conferir lá.') +
          X.md_tabela(['moodle', 'nomes PT-BR (1/2/3/4)', 'valor medido', 'sentido', 'nível 1', 'nível 2', 'nível 3', 'nível 4',
                       'limiares crus'], lin))
print('jar: perks', len(lin and perks), 'moodles', len(lim))
