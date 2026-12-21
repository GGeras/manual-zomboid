"""Mapa AÇÃO do jogo -> clipe do projeto -> item de cada mão -> som, lido só dos arquivos do jogo.

Uso (raiz do repo):  python ferramentas/dados_jogo/acao_clipe.py [caminho/da/pasta/media]
Saída: referencias/dados-do-jogo/acao-clipe.json (GERADO, não editar).

Fontes (o código do jogo é a referência absoluta):
- media/AnimSets/player/{actions,petanimal,milkanimal,shearanimal,fishing,emote}/*.xml: m_Name, m_AnimName (Bob_*),
  m_2DBlends (variante por tamanho do bicho / direção do puxão), m_Conditions (PerformingAction, LootPosition, FoodType,
  animal, milkAnim, FishingStage, sitonground, emote...), m_Events PlaySound. x_extends herda condições e animação.
- media/scripts/**/timedactions.txt (bloco timedAction): actionAnim, animVarKey/Val, prop1/prop2, sound.
- media/lua/**/TimedActions/*.lua e lua/client/Fishing/FishingStates.lua: setActionAnim, setAnimVariable/setVariable,
  setFishingStage, setOverrideHandModels, playSound (literais; expressão fica como "expr:...").
- CharacterActionAnims.X (enum do jar zombie/characters/CharacterActionAnims) = texto "X" (nome do enum).
Clipe do projeto: projeto/pipeline/pz/lista.json "clips" (base, sempre carregado no models.js) e
projeto/assets/pz/clips/_index.js (lote, carregar com PZ.addClips). Nome de lote = s_ + arquivo do jogo em minúsculas sem
"Bob_" (pipeline/pz/add_clips_lote.py). Prefere o nome de lote quando existem os dois (mesmo arquivo do jogo).
Animação do jogo sem clipe no projeto entra em "faltam" com o nome que o add_clips_lote.py daria ("extrair").

Chaves:
  "<PerformingAction>"            ex. "Loot", "Build", "Eat", "Read"         (AnimSets/player/actions)
  "<PerformingAction>:<variante>" ex. "Loot:low", "Eat:can", "Read:book"    (condição extra do nó)
  "PetAnimal:<bicho>[_small|_large]"  (AnimSets/player/petanimal; tamanho = AnimalSizeY do ISPetAnimal)
  "Milk:<cow_l|cow_l_in|...>", "Milk:cow", "Milk:sheep"   (milkanimal)
  "Shear"                         (shearanimal)
  "Fishing:<estágio>[_sit]"       ex. "Fishing:cast", "Fishing:strike", "Fishing:pickup"   (fishing)
  "Emote:<emote>[:<variante>]"    (emote)
  "TA:<id>"                       bloco timedAction de timedactions.txt (receitas/construção)
  "Lua:<Classe>"                  ação de tempo em Lua (ISPetAnimal, ISReadABook, ISEatFoodAction...)
"""
import collections, glob, json, os, re, sys
import xml.etree.ElementTree as ET

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import pzscript as P  # noqa: E402

RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
SAIDA = os.path.join(RAIZ, 'referencias', 'dados-do-jogo', 'acao-clipe.json')
LISTA = os.path.join(RAIZ, 'projeto', 'pipeline', 'pz', 'lista.json')
INDICE = os.path.join(RAIZ, 'projeto', 'assets', 'pz', 'clips', '_index.js')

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
AS = os.path.join(MEDIA, 'AnimSets', 'player')


def rel(p):
    return os.path.relpath(p, MEDIA).replace('\\', '/')


# ------------------------------------------------------------------ clipes do projeto
def _base(caminho):
    return os.path.splitext(os.path.basename(caminho))[0].lower()


def clipes_projeto():
    """bob (minúsculo, sem .x) -> {'lote': nome|None, 'base': nome|None}"""
    m = collections.defaultdict(lambda: {'lote': None, 'base': None})
    for nome, arq in json.load(open(LISTA, encoding='utf-8')).get('clips', {}).items():
        if arq.startswith('Bob/') and '*' not in arq:
            m[_base(arq)]['base'] = nome
    s = open(INDICE, encoding='utf-8').read()
    for nome, (_lote, _q, arq) in json.loads(s[s.index('{'):s.rindex('}') + 1]).items():
        if arq.startswith('Bob/'):
            m[_base(arq)]['lote'] = nome
    return m


CLIPES = clipes_projeto()
BASE_CORINGA = {n: a for n, a in json.load(open(LISTA, encoding='utf-8')).get('clips', {}).items() if '*' in a}
ANIMS_BOB = {}
for p in glob.glob(os.path.join(MEDIA, 'anims_X', 'Bob', '**', '*.[xX]'), recursive=True):
    sub = os.path.relpath(p, os.path.join(MEDIA, 'anims_X', 'Bob')).replace('\\', '/')
    ANIMS_BOB.setdefault(_base(p), sub)
FALTAM = collections.defaultdict(set)    # Bob_X -> chaves que pedem


def clipe(bob, chave):
    if not bob:
        return None
    c = CLIPES.get(bob.lower())
    if c and (c['lote'] or c['base']):
        return c['lote'] or c['base']
    FALTAM[bob].add(chave)
    return None


def nome_lote(bob):
    """Nome que pipeline/pz/add_clips_lote.py daria (subpasta entra no nome)."""
    sub = ANIMS_BOB.get(bob.lower())
    if not sub:
        return None
    pasta, arq = os.path.split(sub)
    arq = os.path.splitext(arq)[0]
    arq = arq[4:] if arq.startswith('Bob_') else arq
    return 's_' + '_'.join([x for x in pasta.split('/') if x] + [arq]).lower()


# ------------------------------------------------------------------ AnimSets
def ler_no(p, cache):
    if p in cache:
        return cache[p]
    texto = open(p, encoding='utf-8-sig', errors='replace').read()
    r = ET.fromstring(texto.encode('utf-8'))
    no = {'arq': p, 'nome': r.findtext('m_Name'), 'anim': r.findtext('m_AnimName'), 'conds_x': {}, 'blends': [], 'eventos': []}
    linha = 1
    for i, l in enumerate(texto.splitlines(), 1):
        if '<m_AnimName>' in l:
            linha = i
            break
    no['linha'] = linha
    # x_extends: o filho herda tudo do pai; condição/evento com o mesmo x_name e blend na mesma posição só trocam os
    # campos que o filho escreve (BuildLow.xml só troca o m_Value do PerformingAction; petbull.xml deixa os blends vazios)
    bp, cx = [], {}
    pai = r.get('x_extends')
    if pai:
        pp = os.path.join(os.path.dirname(p), pai)
        if os.path.exists(pp):
            base = ler_no(pp, cache)
            cx = {k: dict(v) for k, v in base['conds_x'].items()}
            no['anim'] = no['anim'] or base['anim']
            bp = base['blends']
            no['eventos'] = list(base['eventos'])
    for i, c in enumerate(r.findall('m_Conditions')):
        k = c.get('x_name') or c.findtext('m_Name') or f'#{i}'
        d = cx.setdefault(k, {})
        for campo in ('m_Name', 'm_Type', 'm_Value'):
            if c.find(campo) is not None:
                d[campo] = c.findtext(campo) or ''
    no['conds_x'] = cx
    no['conds'] = {d['m_Name']: (d.get('m_Type', ''), d.get('m_Value', '')) for d in cx.values() if d.get('m_Name')}
    filhos = r.findall('m_2DBlends')
    for i in range(max(len(filhos), len(bp))):
        herd = bp[i] if i < len(bp) else {'anim': None, 'y': None}
        if i >= len(filhos):
            no['blends'].append(dict(herd))
            continue
        b = filhos[i]
        y = b.findtext('m_YPos')
        no['blends'].append({'anim': b.findtext('m_AnimName') or herd['anim'],
                             'y': float(y) if y is not None else herd['y']})
    for e in r.findall('m_Events'):
        if (e.findtext('m_EventName') or '') == 'PlaySound':
            no['eventos'].append(e.findtext('m_ParameterValue'))
    cache[p] = no
    return no


def nos(pasta):
    cache = {}
    return [ler_no(p, cache) for p in sorted(glob.glob(os.path.join(AS, pasta, '*.xml')))]


def tam(y):
    return None if y is None else ('small' if y < 0.25 else 'large' if y > 0.75 else 'normal')


def snake(s):
    return re.sub(r'(?<=[a-z])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])', '_', s).lower()


SAIDA_D = {}


def entrada(chave):
    return SAIDA_D.setdefault(chave, {'clipes': [], 'anims': [], 'variante_por_altura': None, 'prop1': None,
                                      'prop2': None, 'som': None, 'fonte': None})


def por_clipe(e, bob, chave):
    if not bob or bob in e['anims']:
        return
    e['anims'].append(bob)
    c = clipe(bob, chave)
    if c and c not in e['clipes']:
        e['clipes'].append(c)


def fonte(e, no):
    f = f"{rel(no['arq'])}:{no['linha']}"
    if not e['fonte']:
        e['fonte'] = f
    elif f not in e['fonte']:
        e.setdefault('fontes_extra', []).append(f)


def som_evento(e, no):
    for s in no['eventos']:
        if s and not e['som']:
            e['som'] = s
            e['som_fonte'] = 'm_Events PlaySound'


def sufixo(conds, tirar):
    partes = []
    for k, (t, v) in sorted(conds.items()):
        if k in tirar:
            continue
        if t == 'BOOL':
            if v.lower() == 'true':
                partes.append(k.lower())
        elif v:
            partes.append(v.lower())
    return '_'.join(partes)


def com_blends(e, no, chave, por_tamanho=True):
    por_clipe(e, no['anim'], chave)
    vt = {}
    for b in no['blends']:
        por_clipe(e, b['anim'], chave)
        if por_tamanho and b['y'] is not None:
            t = tam(b['y'])
            c = clipe(b['anim'], chave)
            if c and t not in vt:
                vt[t] = c
    if por_tamanho and len(set(vt.values())) > 1:
        e['variante_por_tamanho'] = vt
    return vt


# actions: PerformingAction
ACOES = collections.defaultdict(list)     # valor minúsculo -> [chaves]
for no in nos('actions'):
    pa = no['conds'].get('PerformingAction')
    if not pa:
        continue
    v = pa[1]
    base = v[:1].upper() + v[1:]
    suf = sufixo(no['conds'], {'PerformingAction'})
    chave = f'{base}:{suf}' if suf else base
    e = entrada(chave)
    e['tipo'] = 'animset'
    e['PerformingAction'] = v
    if suf:
        e['condicoes'] = {k: tv[1] for k, tv in no['conds'].items() if k != 'PerformingAction'}
    com_blends(e, no, chave)
    fonte(e, no)
    som_evento(e, no)
    if chave not in ACOES[v.lower()]:
        ACOES[v.lower()].append(chave)

# base de cada ação recebe os clipes das variantes e a variante por altura (LootPosition)
for v, chaves in ACOES.items():
    base = next((c for c in chaves if ':' not in c), None)
    if not base:
        base = chaves[0].split(':')[0]
        e = entrada(base)
        e['tipo'] = 'animset'
        e['PerformingAction'] = SAIDA_D[chaves[0]]['PerformingAction']
        e['fonte'] = SAIDA_D[chaves[0]]['fonte']
        chaves.insert(0, base)
    eb = SAIDA_D[base]
    alt = {}
    for c in chaves:
        if c == base:
            continue
        ev = SAIDA_D[c]
        eb.setdefault('variantes', []).append(c)
        lp = ev.get('condicoes', {}).get('LootPosition')
        if lp and ev['clipes']:
            alt[lp.lower()] = ev['clipes'][0]
    if alt:
        if 'mid' not in alt and eb['clipes']:
            alt['mid'] = eb['clipes'][0]
        eb['variante_por_altura'] = alt
        for c in chaves:
            if c != base and 'LootPosition' in SAIDA_D[c].get('condicoes', {}):
                SAIDA_D[c]['variante_por_altura'] = alt

# petanimal: variável animal (= getAnimalType do bicho) + tamanho (AnimalSizeY)
for no in nos('petanimal'):
    bicho = no['nome'][3:].lower() if no['nome'].lower().startswith('pet') else no['nome'].lower()
    if no['nome'] == 'defaultpet':
        bicho = 'default'
    chave = f'PetAnimal:{bicho}'
    e = entrada(chave)
    e['tipo'] = 'animset'
    e['animal_jogo'] = no['conds'].get('animal', ('', ''))[1] or None
    vt = com_blends(e, no, chave)
    fonte(e, no)
    for t, c in vt.items():
        if t == 'normal':
            continue
        es = entrada(f'{chave}_{t}')
        es.update({'tipo': 'animset', 'animal_jogo': e['animal_jogo'], 'clipes': [c], 'tamanho': t})
        es['anims'] = [b['anim'] for b in no['blends'] if tam(b['y']) == t][:1]
        fonte(es, no)

# milkanimal: variável milkAnim (CowL/CowLIn/... ) + tamanho
MILK = collections.defaultdict(list)
for no in nos('milkanimal'):
    nome = no['nome'][4:] if no['nome'].lower().startswith('milk') else no['nome']
    chave = 'Milk:' + snake(nome)
    e = entrada(chave)
    e['tipo'] = 'animset'
    e['milkAnim'] = no['conds'].get('milkAnim', ('', ''))[1] or None
    com_blends(e, no, chave)
    fonte(e, no)
    MILK[snake(nome).split('_')[0]].append(chave)
for bicho, chaves in MILK.items():
    e = entrada(f'Milk:{bicho}')
    e['tipo'] = 'animset'
    e['variantes'] = chaves
    for c in chaves:
        for cl in SAIDA_D[c]['clipes']:
            if cl not in e['clipes']:
                e['clipes'].append(cl)
        e['anims'] += [a for a in SAIDA_D[c]['anims'] if a not in e['anims']]
    e['fonte'] = SAIDA_D[chaves[0]]['fonte']

# shearanimal
for no in nos('shearanimal'):
    e = entrada('Shear')
    e['tipo'] = 'animset'
    com_blends(e, no, 'Shear')
    fonte(e, no)

# fishing: FishingStage (+ sitonground)
for no in nos('fishing'):
    st = no['conds'].get('FishingStage', ('', ''))[1]
    # fishingPickup_sit.xml não tem a condição sitonground: o nome do nó (sit_*) marca a variante sentada
    sit = no['conds'].get('sitonground', ('', 'false'))[1].lower() == 'true' or (no['nome'] or '').lower().startswith('sit_')
    chave = f'Fishing:{st.lower()}' + ('_sit' if sit else '')
    e = entrada(chave)
    e['tipo'] = 'animset'
    e['FishingStage'] = st
    com_blends(e, no, chave, por_tamanho=False)
    fonte(e, no)
    som_evento(e, no)

# emote
for no in nos('emote'):
    em = no['conds'].get('emote')
    if not em or not no['anim']:
        continue
    suf = sufixo(no['conds'], {'emote'})
    chave = f'Emote:{em[1]}' + (f':{suf}' if suf else '')
    e = entrada(chave)
    e['tipo'] = 'animset'
    com_blends(e, no, chave, por_tamanho=False)
    fonte(e, no)
    som_evento(e, no)


# ------------------------------------------------------------------ Lua
def args_topo(s):
    out, prof, cur = [], 0, ''
    for ch in s:
        if ch in '([{':
            prof += 1
        elif ch in ')]}':
            prof -= 1
        if ch == ',' and prof == 0:
            out.append(cur.strip())
            cur = ''
        else:
            cur += ch
    if cur.strip():
        out.append(cur.strip())
    return out


def chamada(linha, nome):
    i = linha.find(nome + '(')
    if i < 0:
        return None
    j, prof = i + len(nome) + 1, 1
    k = j
    while k < len(linha) and prof:
        if linha[k] == '(':
            prof += 1
        elif linha[k] == ')':
            prof -= 1
        k += 1
    return args_topo(linha[j:k - 1])


def valor(a):
    a = a.strip()
    if a in ('nil', ''):
        return None
    m = re.fullmatch(r'"([^"]*)"|\'([^\']*)\'', a)
    if m:
        return m.group(1) if m.group(1) is not None else m.group(2)
    m = re.fullmatch(r'CharacterActionAnims\.(\w+)', a)
    if m:
        return m.group(1)
    return 'expr:' + a


def ler_lua(p):
    """funções -> {'linha', 'anim': [(v, linha)], 'vars': [(k, v, linha)], 'maos': [(a, b, linha)], 'sons': [(s, linha)]}"""
    funcs, atual = {}, None
    cls = None
    for i, l in enumerate(open(p, encoding='utf-8', errors='replace').read().splitlines(), 1):
        s = l.split('--')[0]
        m = re.match(r'\s*(\w+)\s*=\s*[\w.]+:derive\(\s*"(\w+)"', s)
        if m and not cls:
            cls = m.group(2)
        m = re.match(r'\s*function\s+([\w.:]+)\s*\(', s)
        if m:
            atual = funcs.setdefault(m.group(1), {'linha': i, 'anim': [], 'vars': [], 'maos': [], 'sons': []})
            continue
        if atual is None:
            continue
        a = chamada(s, 'setActionAnim')
        if a:
            atual['anim'].append((valor(a[0]), i))
        for fn in ('setAnimVariable', 'setVariable'):
            a = chamada(s, fn)
            if a and len(a) >= 2:
                atual['vars'].append((valor(a[0]), valor(a[1]), i))
        a = chamada(s, 'setFishingStage')
        if a:
            atual['vars'].append(('FishingStage', valor(a[0]), i))
        a = chamada(s, 'setOverrideHandModels')
        if a is not None:
            a = a + [None, None]
            atual['maos'].append((valor(a[0]) if a[0] else None, valor(a[1]) if a[1] else None, i))
        for m2 in re.finditer(r'playSound\w*\(\s*"([^"]+)"', s):
            atual['sons'].append((m2.group(1), i))
    return cls, funcs


def chave_acao(v):
    v = (v or '').lower()
    if v in ACOES:
        return next((c for c in ACOES[v] if ':' not in c), ACOES[v][0])
    return None


LUA_ARQS = sorted(set(glob.glob(os.path.join(MEDIA, 'lua', '**', 'TimedActions', '**', '*.lua'), recursive=True)))
LUA = {}
for p in LUA_ARQS:
    cls, funcs = ler_lua(p)
    if cls:
        LUA[cls] = (p, funcs)

for cls, (p, funcs) in sorted(LUA.items()):
    anims = [(v, ln) for f in funcs.values() for v, ln in f['anim']]
    maos = [(a, b, ln) for f in funcs.values() for a, b, ln in f['maos']]
    sons = [(s, ln) for f in funcs.values() for s, ln in f['sons']]
    vars_ = [(k, v, ln) for f in funcs.values() for k, v, ln in f['vars'] if k and not str(k).startswith('expr:')]
    gat = [k for k, v, ln in vars_ if k in ('petanimal', 'milkanimal', 'shearanimal') and v == 'expr:true']
    if not anims and not gat:
        continue
    chave = 'Lua:' + cls
    e = entrada(chave)
    e['tipo'] = 'lua'
    e['actionAnim'] = list(dict.fromkeys(v for v, _ in anims)) or None
    if gat:
        e['estado'] = gat[0]
    av = {}
    for k, v, ln in vars_:
        if k in ('AnimalSizeX', 'AnimalSizeY', 'petanimal', 'milkanimal', 'shearanimal', 'milkanimalout'):
            continue
        av.setdefault(k, [])
        if v not in av[k]:
            av[k].append(v)
    if av:
        e['anim_vars'] = av
    if maos:
        a, b, ln = maos[0]
        e['prop1'], e['prop2'] = a, b
        if len({(x, y) for x, y, _ in maos}) > 1:
            e['maos_outras'] = [[x, y] for x, y, _ in maos[1:]]
    if sons:
        e['som'] = sons[0][0]
        if len({s for s, _ in sons}) > 1:
            e['sons'] = list(dict.fromkeys(s for s, _ in sons))
    ln = anims[0][1] if anims else next(ln for k, v, ln in vars_ if k in gat)
    e['fonte'] = f'{rel(p)}:{ln}'
    # clipes pela ação (PerformingAction) ou pelo estado do bicho
    for v in e['actionAnim'] or []:
        ca = chave_acao(v)
        if not ca:
            continue
        lp = [x for x in av.get('LootPosition', []) if x and not str(x).startswith('expr:')]
        if lp and len(lp) == 1 and f'{ca}:{lp[0].lower()}' in SAIDA_D:
            alvo = SAIDA_D[f'{ca}:{lp[0].lower()}']
        else:
            alvo = SAIDA_D[ca]
            if alvo.get('variante_por_altura'):
                e['variante_por_altura'] = alvo['variante_por_altura']
        for c in alvo['clipes']:
            if c not in e['clipes']:
                e['clipes'].append(c)
        e.setdefault('animset', []).append(ca)
    fam = {'petanimal': 'PetAnimal', 'milkanimal': 'Milk', 'shearanimal': 'Shear'}.get(e.get('estado'))
    if fam:
        e['animset'] = sorted(k for k in SAIDA_D if k == fam or k.startswith(fam + ':'))
        # item e som do estado valem para as chaves do animset
        for k in e['animset']:
            ek = SAIDA_D[k]
            ek.setdefault('acao_lua', chave)
            if ek['prop1'] is None and ek['prop2'] is None and e['prop1'] is not None:
                ek['prop1'], ek['prop2'] = e['prop1'], e['prop2']
            if not ek['som'] and e['som']:
                ek['som'] = e['som']
                ek['som_fonte'] = e['fonte']

# pesca: estado definido em lua/client/Fishing/FishingStates.lua (setFishingStage + playSound na mesma função)
pf = os.path.join(MEDIA, 'lua', 'client', 'Fishing', 'FishingStates.lua')
if os.path.exists(pf):
    _, funcs = ler_lua(pf)
    for fn, f in funcs.items():
        for k, v, ln in f['vars']:
            if k == 'FishingStage' and v and f['sons']:
                for suf in ('', '_sit'):
                    ch = f'Fishing:{v.lower()}{suf}'
                    if ch in SAIDA_D and not SAIDA_D[ch]['som']:
                        SAIDA_D[ch]['som'] = f['sons'][0][0]
                        SAIDA_D[ch]['som_fonte'] = f'{rel(pf)}:{f["sons"][0][1]} ({fn})'

# ------------------------------------------------------------------ timedactions.txt (TA:<id>)
SCR = os.path.join(MEDIA, 'scripts')
for t in P.ler_pasta(SCR, 'timedAction'):
    pr = t['_props']
    chave = 'TA:' + t['_nome']
    e = entrada(chave)
    e['tipo'] = 'script'
    e['actionAnim'] = pr.get('actionAnim')
    if pr.get('animVarKey'):
        e['anim_vars'] = {pr['animVarKey']: [pr.get('animVarVal')]}
    e['prop1'], e['prop2'] = pr.get('prop1'), pr.get('prop2')
    e['som'] = pr.get('sound')
    if pr.get('completionSound'):
        e['som_fim'] = pr['completionSound']
    arq = os.path.join(SCR, t['_arquivo'])
    ln = next((i for i, l in enumerate(open(arq, encoding='utf-8', errors='replace'), 1)
               if re.search(r'timedAction\s+' + re.escape(t['_nome']) + r'\b', l)), 1)
    e['fonte'] = f'scripts/{t["_arquivo"]}:{ln}'
    ca = chave_acao(pr.get('actionAnim'))
    if ca:
        var = None
        if pr.get('animVarKey') and pr.get('animVarVal'):
            var = f'{ca}:{pr["animVarVal"].lower()}'
        alvo = SAIDA_D[var] if var in SAIDA_D else SAIDA_D[ca]
        e['clipes'] = list(alvo['clipes'])
        e['animset'] = [var if var in SAIDA_D else ca]
        if not e['som'] and alvo['som']:
            e['som'] = alvo['som']
            e['som_fonte'] = alvo['fonte']

# ------------------------------------------------------------------ faltam e gravar
faltam = []
for bob, chaves in sorted(FALTAM.items()):
    f = {'anim': bob, 'extrair': nome_lote(bob), 'usado_em': sorted(chaves)}
    if f['extrair'] in BASE_CORINGA:
        f['obs'] = f"projeto tem {f['extrair']} de {BASE_CORINGA[f['extrair']]} (lista.json, arquivo não fixo): conferir"
    faltam.append(f)
# ação por estado (bicho) escolhe o clipe pela chave do animset (PetAnimal:<bicho>...): não conta como sem clipe
sem_clipe = sorted(k for k, e in SAIDA_D.items() if not e['clipes'] and not e.get('estado')
                   and (e.get('anims') or e.get('actionAnim') or e.get('animset')))
for k, e in SAIDA_D.items():
    if not e.get('anims'):
        e.pop('anims', None)

saida = {'_sobre': 'GERADO por ferramentas/dados_jogo/acao_clipe.py a partir dos arquivos do jogo (não editar). '
                   'clipes = nomes do projeto (lote: PZ.addClips antes de posar); anims = arquivo do jogo (Bob_*); '
                   'prop1 = mão direita, prop2 = mão esquerda (setOverrideHandModels / timedactions.txt); '
                   '"expr:" = item vindo do código (ex. o item da ação), não literal.',
         **dict(sorted(SAIDA_D.items())),
         'faltam': faltam, 'sem_clipe': sem_clipe}
os.makedirs(os.path.dirname(SAIDA), exist_ok=True)
with open(SAIDA, 'w', encoding='utf-8') as f:
    json.dump(saida, f, ensure_ascii=False, indent=1)
n = len(SAIDA_D)
print(f'{os.path.relpath(SAIDA, RAIZ)}: {n} ações · {n - len(sem_clipe)} com clipe · {len(sem_clipe)} sem clipe · '
      f'{len(faltam)} animações do jogo faltando no projeto')
