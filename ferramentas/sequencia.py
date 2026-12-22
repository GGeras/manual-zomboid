"""LÓGICA DA SEQUÊNCIA (Bruno, 22/12: "sempre validar o cenário/contexto para que faça sentido lógico a sequência de ações/takes/animações").
Uso (de qualquer pasta), só texto e dados, em segundos, sem browser:
  python ferramentas/sequencia.py s_idle s_lootlow s_run          emenda de cada par: postura, ponte do jogo, quadros de mistura, avisos
  python ferramentas/sequencia.py --depois s_lootlow [--arma bat|1hand|handgun|rifle|2h_heavy|spear|knife|chainsaw] [--n 15]    o que encaixa depois
  python ferramentas/sequencia.py --ep NN [--tomadas ARQ]         valida a decupagem (sai com código 1 se houver ERRO)
Aceita clipe (s_x, animacao.s_x) ou chave de referencias/dados-do-jogo/acao-clipe.json (Loot:low, Eat:can).
Regras: ferramentas/logica_acoes.json (dado: ação → exige, produz, proíbe, com a fonte). Movimento: projeto/assets/pz/fluidez.json e transicoes.json.
Campo opcional da decupagem: "mata": true na ação do golpe que mata (depois dele, golpe no mesmo zumbi = ERRO).
O conferir_roteiro.py NN roda a validação como "SEQUÊNCIA SEM LÓGICA" (ERRO só no EP >= 63; antes, AVISO).
"""
import collections, difflib, functools, json, math, os, re, sys, unicodedata

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DADOS = os.path.join(RAIZ, 'referencias', 'dados-do-jogo')
EP_ERRO = 63          # antes disso, no portão, tudo é AVISO (publicados e o EP62 em montagem)
FPS = 30              # quadros dos clipes e do seq() do kit
LONGE = 8             # zumbi a partir daqui (ladrilhos) não conta como perto
MIN_MISTURA = 12      # mistura mínima do kit (tomada.js, seq), em quadros
ARMAS = {'bat': '2handed', '2hand': '2handed', '2handed': '2handed', '1hand': '1handed', '1handed': '1handed', 'handgun': 'handgun', 'rifle': 'firearm', 'shotgun': 'firearm',
         'firearm': 'firearm', '2h_heavy': 'heavy', 'heavy': 'heavy', 'spear': 'spear', 'knife': 'knife', 'chainsaw': 'chainsaw'}
NOME_ARMA = {'2handed': 'arma de duas mãos', '1handed': 'arma de uma mão', 'handgun': 'pistola ou revólver', 'firearm': 'arma longa de fogo', 'heavy': 'arma pesada (marreta)',
             'spear': 'lança', 'knife': 'faca', 'chainsaw': 'motosserra', 'throwing': 'arma de arremesso', '': 'item que não é arma'}


def sa(s):  # sem acento, minúsculo
    return ''.join(c for c in unicodedata.normalize('NFD', str(s or '')) if unicodedata.category(c) != 'Mn').lower()


def ler(*p):
    with open(os.path.join(*p), encoding='utf-8') as f:
        return json.load(f)


@functools.lru_cache(None)
def regras(): return ler(RAIZ, 'ferramentas', 'logica_acoes.json')
@functools.lru_cache(None)
def fluidez(): return {k: v for k, v in ler(RAIZ, 'projeto', 'assets', 'pz', 'fluidez.json').items() if k[0] != '_'}
@functools.lru_cache(None)
def trans(): return ler(RAIZ, 'projeto', 'assets', 'pz', 'transicoes.json')
@functools.lru_cache(None)
def acoes_jogo(): return {k: v for k, v in ler(DADOS, 'acao-clipe.json').items() if isinstance(v, dict)}
@functools.lru_cache(None)
def itens(): return ler(DADOS, 'itens.json')
@functools.lru_cache(None)
def catalogo():  # id -> nome
    try: return {x['id']: x.get('nome', '') for x in ler(RAIZ, 'projeto', 'catalogo', 'catalogo.json')['itens']}
    except (OSError, KeyError, ValueError): return {}
@functools.lru_cache(None)
def rx(p): return re.compile(p)


def casa(r, clipe, chave=''):  # a regra vale para este clipe ou chave?
    if r.get('chaves') and rx(r['chaves']).fullmatch(chave or ''): return True
    return bool(r.get('clipes') and clipe and rx(r['clipes']).fullmatch(clipe) and not (r.get('menos') and rx(r['menos']).fullmatch(clipe)))


def clipe_de(acao):
    """'animacao.s_x' | 's_x' | 'Loot:low' -> (clipe principal ou '', chave)"""
    a = str(acao or '').strip()
    if a.startswith('animacao.'): a = a[9:]
    if a in acoes_jogo():
        c = acoes_jogo()[a].get('clipes') or []
        return (c[0].lower() if c else ''), a
    m = re.match(r'(\w+):(low|mid|high)$', a, re.I)               # Loot:mid -> o clipe da altura, da mesma ação
    if m and f's_{m.group(1)}{m.group(2)}'.lower() in fluidez(): return f's_{m.group(1)}{m.group(2)}'.lower(), a
    return re.sub(r'^jogo:', '', a).lower(), a


# ---------------------------------------------------------------- itens e armas
@functools.lru_cache(None)
def modelos():  # nome de modelo ou sprite do jogo -> itens
    m = collections.defaultdict(list)
    for k, v in itens().items():
        m[k.split('.', 1)[-1].lower()].insert(0, k)
        for c in ('WeaponSprite', 'WeaponSpritesByIndex', 'StaticModel', 'WorldStaticModel'):
            for s in (v.get(c) or '').split(';'):
                if s: m[s.lower()].append(k)
    return m


def coord(txt):  # 'chão, 22.0,4.0' | 'mesa@16,14' -> (x, z)
    m = re.search(r'(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)', str(txt or '')); return (float(m.group(1)), float(m.group(2))) if m else None


@functools.lru_cache(None)
def item(cid):  # 'Base.X' ou 'objeto.x' -> propriedades do jogo, ou None
    c = str(cid or '')
    if c in itens(): return itens()[c]
    n = c.split('.', 1)[-1].lower()
    while n:
        if n in modelos(): return itens()[modelos()[n][0]]
        k = re.sub(r'(_ground|_hand|_lhand|_rhand|_world|_open|ground|\d+)$', '', n)
        if k == n: return None
        n = k


def base_item(cid):  # mesma coisa na mão e no chão
    n = str(cid or '').split('.', 1)[-1].lower()
    return re.sub(r'(_ground|_hand|_lhand|_rhand|ground)$', '', n)


def mesmo(a, b):
    if base_item(a) == base_item(b): return True
    x, y = item(a), item(b)
    return x is not None and x is y


def nome_item(cid): v = item(cid); return (v or {}).get('pt') or str(cid)


def classe_arma(cid):
    """Tipo de arma como o jogo escolhe (projectzomboid.jar, WeaponType.getWeaponType). '' = item sem golpe; None = não sei."""
    v = item(cid)
    if v is None: return None
    s = (v.get('SwingAnim') or '').lower(); duas = str(v.get('TwoHandWeapon')).lower() == 'true'
    if s != 'throw' and str(v.get('Ranged')).lower() == 'true': return 'firearm' if duas else 'handgun'   # a escopeta não declara SwingAnim
    if not s: return ''
    if s in ('stab', 'heavy', 'throw'): return {'stab': 'knife', 'heavy': 'heavy', 'throw': 'throwing'}[s]
    if not duas: return '1handed'
    return 'spear' if s == 'spear' else 'chainsaw' if v is itens().get('Base.Chainsaw') else '2handed'


def arma_do_clipe(c):  # classes de arma que o clipe pede ([] = qualquer uma)
    for r in regras()['armas']:
        if casa(r, c): return r['classes']
    return []


def eh_grupo(cid, g):  # o item é do grupo?
    G, v = regras()['grupos'][g], item(cid) or {}
    if set((v.get('Tags') or '').split(';')) & set(G.get('tags', [])): return True
    if any(str(v.get(c)).lower() == 'true' for c in G.get('campo', [])): return True
    if any(v.get(c) in vs for c, vs in G.get('campo_valor', {}).items()): return True
    return bool(rx(G['re']).search(sa(f"{cid} {v.get('pt', '')} {catalogo().get(cid, '')}")))


# ---------------------------------------------------------------- emenda de dois clipes
def ini(c): return (fluidez().get(c) or ['pe'])[0]
def fim(c): return (fluidez().get(c) or ['pe', 'pe'])[1]
POST = {'pe': 'em pé', 'agachado': 'agachado', 'sentado': 'sentado no chão ou na cama', 'cadeira': 'na cadeira', 'joelhos': 'de joelhos', 'deitado': 'deitado'}


def familia(c): return next((f for f in regras()['passagens']['familias'] if casa(f, c)), None)


def passagem(a, b, arma=None):
    """(clipe de passagem, quem põe) quando a postura muda e a mistura não resolve; ('', '') = não precisa; (None, '') = não existe."""
    P = regras()['passagens']; de, para = fim(a), ini(b)
    if de == para or not ({de, para} & set(P['duras'])): return '', ''
    fa, fb = familia(a), familia(b)
    if fa and para == 'pe' and fa['sai'] in fluidez(): return fa['sai'], 'cena'
    if fb and de == 'pe' and fb['entra'] in fluidez(): return fb['entra'], 'cena'
    ar = arma or next(iter(arma_do_clipe(b) or arma_do_clipe(a)), '')
    suf = P['sufixo'].get(ar, {'chao': '', 'senta': '', 'levanta': ''})
    if de == 'agachado': de = 'pe'     # agachado levanta só com a mistura
    if para == 'agachado': para = 'pe'
    for n in P['kit'].get(f'{de}>{para}', []):
        n = n.format(**suf)
        if n in fluidez(): return n, 'kit'
    return None, ''


def emenda(a, b, arma=None):
    F, T = fluidez(), trans(); av = []
    for c in (a, b):
        if c not in F:
            perto = difflib.get_close_matches(c, F, 3)
            av.append(f'{c} sem ficha em fluidez.json' + (f' (parecidos: {", ".join(perto)})' if perto else ''))
    p = T['pontes'].get(f'{a}>{b}'); ponte, tipo = '', ''
    if p: ponte, tipo = p['clipe'], 'jogo'
    else:
        ponte, tipo = passagem(a, b, arma)
        if ponte is None: ponte = ''; av.append(f'{POST[fim(a)]} → {POST[ini(b)]} sem clipe de passagem: cortar ou pôr uma ação no meio')
        elif tipo == 'cena': av.append(f'escrever {ponte} na sequência: o kit não escolhe sozinho a saída certa desta ação')
    m = T['mistura'].get(b); q = max(MIN_MISTURA, round((m or .4) * FPS))
    ca, cb = arma_do_clipe(a), arma_do_clipe(b)
    if ca and cb and not set(ca) & set(cb): av.append(f'muda de arma no meio: {NOME_ARMA[ca[0]]} → {NOME_ARMA[cb[0]]} (guardar ou pegar antes)')
    if not ponte and abs((F.get(b) or [0] * 6)[4]) < .3 and rx(r's_(run|sprint)(?!.*to).*').fullmatch(a) and not rx(r's_(run|sprint|walk|climb|v[al]).*').fullmatch(b):
        av.append('corrida que para de repente sem ponte: passar por s_idle (o jogo usa s_runtostop) ou por s_walk')
    if b in F and T['laco'].get(b) and F[b][5] > 15 and ini(b) == fim(b): av.append(f'{b} em laço salta {F[b][5]} cm na emenda: tocar uma vez só')
    return {'de': a, 'para': b, 'post': (fim(a), ini(b)), 'ponte': ponte, 'tipo': tipo, 'mistura': m, 'quadros': q, 'avisos': av}


def mostra_sequencia(nomes):
    for a, b in zip(nomes, nomes[1:]):
        e = emenda(a, b)
        print(f'{a} → {b}')
        print(f'  postura  {POST[e["post"][0]]} → {POST[e["post"][1]]}' + ('' if e['post'][0] == e['post'][1] else ' (muda)'))
        quem = {'jogo': 'ponte do jogo (AnimSets)', 'kit': 'passagem de postura (o kit põe no EP >= 63)', 'cena': 'saída ou entrada da própria ação'}.get(e['tipo'])
        n = fluidez().get(e['ponte'], [0, 0, 0])[2]
        print('  ponte    ' + (f'{e["ponte"]}, {n} quadros ({n / FPS:.1f} s): {quem}' if e['ponte'] else 'nenhuma: só a mistura'))
        print(f'  mistura  {e["quadros"]} quadros' + (f' ({e["mistura"]:g} s no jogo)' if e['mistura'] is not None else ' (o jogo não diz: padrão do kit, 0,4 s)'))
        for x in e['avisos']: print('  AVISO    ' + x)


# ---------------------------------------------------------------- o que encaixa depois
@functools.lru_cache(None)
def acao_de():  # clipe -> 1ª ação do jogo que o usa
    m = {}
    for k, v in acoes_jogo().items():
        for c in v.get('clipes') or []:                            # a ação com o nome do clipe ganha (Loot em s_lootmid), depois a mais simples
            n = (k.split(':')[0].lower() not in c, k.startswith(('Lua:', 'TA:')), len(k))
            if c not in m or n < m[c][0]: m[c] = (n, k)
    return {c: k for c, (_, k) in m.items()}


@functools.lru_cache(None)
def usados():  # clipe -> vezes em decupagens (o que já foi montado vem primeiro)
    n = collections.Counter()
    for d in ('projeto', 'roteiros'):
        for f in os.listdir(os.path.join(RAIZ, d)):
            if f.endswith('.tomadas.json') or (d == 'roteiros' and f.endswith('.md')):
                with open(os.path.join(RAIZ, d, f), encoding='utf-8') as h: n.update(clipe_de(x)[0] for x in re.findall(r'"acao":\s*"([^"]+)"', h.read()))
    return n


def grupo_nome(c):
    a = acao_de().get(c)
    if rx(r's_idle(aim.*|_heavybreathing.*|bat|2h|hg|rifle)?').fullmatch(c): return 'parado'
    if c.startswith(('s_emote', 's_thumbs')): return 'gesto'
    if rx(r's_attack.*|s_shove.*|s_shoot.*|s_stomp.*').fullmatch(c): return 'golpe'
    if a: return a.split(':')[0] if not a.startswith(('Lua:', 'TA:')) else a
    m = rx(r's_(idle|walk|run|sprint|sneak|sitground|satchair|emote|pain|vault|climb|pushup|situp|squat|burpee)').match(c)
    return {'idle': 'parado', 'walk': 'andar', 'run': 'correr', 'sprint': 'correr', 'sneak': 'furtivo', 'sitground': 'sentar no chão', 'satchair': 'sentar', 'emote': 'gesto',
            'pain': 'dor', 'vault': 'pular cerca', 'climb': 'escalar', 'pushup': 'exercício', 'situp': 'exercício', 'squat': 'exercício', 'burpee': 'exercício'}.get(m.group(1) if m else '', 'outros')


def depois(a, arma=None, n=15):
    """[(nota, clipe, ponte, motivo)] do que encaixa depois de a."""
    R, T, F = regras(), trans(), fluidez(); ca = arma_do_clipe(a); ar = arma or (ca[0] if ca else None); out = []
    cont = [r for r in R['continuacoes'] if rx(r['de']).fullmatch(a)]
    for b in F:
        if b == a or b.startswith('z_') or rx(R['fora_da_sugestao']).fullmatch(b): continue
        cb = arma_do_clipe(b)
        if cb and ar not in cb: continue                                   # clipe de outra arma
        if ar and not cb and rx(r's_(idle|walk|run|sprint|shove|attackfloorstamp|sneak.*)|s_reload.*').fullmatch(b) and ar in ('2handed', 'heavy', 'firearm', 'handgun', 'chainsaw', 'spear'): continue   # o corpo usa a versão com a arma
        if fim(b) != ini(b) and ini(b) != fim(a): continue
        jogo = T['pontes'].get(f'{a}>{b}'); p, quem = passagem(a, b, ar)
        if p is None and not jogo: continue
        c = next((r for r in cont if rx(r['para']).fullmatch(b)), None)
        s = (4 if c else 0) + (3 if jogo else 0) + (1.5 if fim(a) == ini(b) else 0) + min(2, usados()[b] * .4) + (.5 if b in acao_de() else 0) - (1.5 if p else 0)
        por = [x for x in (c and c['porque'], jogo and 'ponte do jogo', p and 'com passagem', usados()[b] and f'já usado {usados()[b]}×') if x]
        out.append((s, b, jogo['clipe'] if jogo else p, ', '.join(por) or 'mesma postura'))
    return sorted(out, key=lambda x: (-x[0], x[1]))[:n]


def mostra_depois(a, arma, n):
    e = fluidez().get(a)
    if not e: sys.exit(f'{a} não está em fluidez.json (parecidos: {", ".join(difflib.get_close_matches(a, fluidez(), 5)) or "nenhum"})')
    ca = arma_do_clipe(a)
    if arma and ca and arma not in ca: print(f'AVISO: {a} é de {NOME_ARMA[ca[0]]}, não de {NOME_ARMA[arma]}')
    print(f'depois de {a} (acaba {POST[fim(a)]}' + (f', {NOME_ARMA[arma or ca[0]]}' if arma or ca else '') + '):')
    g = collections.OrderedDict()
    for s, b, p, por in depois(a, arma, n): g.setdefault(grupo_nome(b), []).append((b, p, por))
    for k, L in g.items():
        print(f'  {k}')
        for b, p, por in L: print(f'    {b:<30}{"via " + p + " · " if p else ""}{por}')


# ---------------------------------------------------------------- validação da decupagem
def ids_de(t): return [(o if isinstance(o, dict) else {'id': str(o)}) for o in t.get('objetos') or []]
def cenario(t, ant=''):
    m = re.search(r'cenario\.[\w-]+', str(t.get('lugar') or '')); return m.group(0) if m else ant
def zumbi_de(txt): m = re.search(r'zumbi\.[\w.-]+', str(txt or '')); return m.group(0).rstrip('.') if m else ''


def texto_cena(t):
    p = [t.get('lugar'), t.get('bicho_acao')] + [q for q in t.get('quem') or [] if not str(q).startswith('zumbi')]
    for o in ids_de(t): p += [o.get('id'), catalogo().get(o.get('id'), ''), o.get('onde'), o.get('dentro'), o.get('estado')]
    for a in t.get('acoes') or []:
        if isinstance(a, dict): p += [a.get('alvo'), (a.get('larga') or {}).get('onde')]
    return sa(' · '.join(str(x) for x in p if x))


def _noite(h, est):
    from conferir_roteiro import eh_noite
    return eh_noite(h, est)


def _acesa(t):  # alguma fonte de luz acesa na tomada?
    for f in t.get('fontes') or []:
        if isinstance(f, dict) and (f.get('acende') or f.get('acesa')): return True
    return bool(re.search(r'\bacesa?s?\b|\bacesos?\b|lampada|eletrica', sa(t.get('luz'))))


def valida(TD, est=''):
    """[(T, 'ERRO'|'AVISO', id da regra, mensagem)] na ordem das tomadas."""
    R = regras(); out, visto = [], set()
    TD = [t if isinstance(t, dict) else {} for t in TD or []]
    cen, c = [], ''
    for t in TD: c = cenario(t, c); cen.append(c)
    txt = [texto_cena(t) for t in TD]
    lugar = collections.defaultdict(str)
    for c, x in zip(cen, txt): lugar[c] += ' · ' + x           # o que existe no lugar vale em toda tomada do mesmo cenário

    def diz(i, nivel, rid, msg, fonte=''):
        if (i, rid, msg) in visto: return
        visto.add((i, rid, msg)); out.append((i, nivel, rid, msg + (f' [{fonte}]' if fonte else '')))

    estado, tocados, mortos = set(), set(), collections.Counter()
    ult, maos, hora_ant = {}, None, None    # ult: ator -> último clipe
    for i, t in enumerate(TD):
        if not t: ult, maos = {}, None; continue
        h = t.get('hora'); h = h if isinstance(h, list) else [h] if h is not None else []
        tr = t.get('transicao') or {}; tipo = tr.get('tipo') if isinstance(tr, dict) else str(tr)
        seguida = bool(i) and cen[i] == cen[i - 1] and tipo in ('mistura', 'giro', 'deslocamento') and not t.get('passagem')
        salto = bool(t.get('passagem')) or (h and hora_ant is not None and 1 <= ((h[0] or 0) - hora_ant) % 24 < 23)   # 23+ = recuo de minutos entre fichas
        if salto: estado -= {'mancando', 'ofegante', 'linha', 'arrastando'}
        if i and cen[i] != cen[i - 1]: estado -= {'linha'}
        hora_ant = h[-1] if h else hora_ant
        quem = collections.Counter(z for z in map(zumbi_de, t.get('quem') or []) if z)
        for z in list(mortos):                                   # saiu da ficha: outro zumbi com a mesma roupa pode entrar depois
            if z not in quem and z not in txt[i] or salto: del mortos[z]
        tocados &= set(quem) | set(re.findall(r'zumbi\.[\w-]+', ' '.join(str(o.get('id')) for o in ids_de(t))))
        for o in ids_de(t):
            z = zumbi_de(o.get('id'))
            e = sa(f"{o.get('onde')} {o.get('estado')}")
            if z and re.search(r'\bmort[oa]\b|cadaver|abatid', e) and not re.search(r'no fim|depois|\bleva\b|golpe|vira ', e): mortos[z] = max(mortos[z], 1)
        seguros = {zumbi_de(o.get('id')) for o in ids_de(t) if zumbi_de(o.get('id')) and rx(R['seguro']).search(sa(f"{o.get('onde')} {o.get('estado')} {o.get('dentro')}"))}

        eu = coord(str(t.get('lugar') or '').partition('@')[2]) or next((c for a in t.get('acoes') or [] if isinstance(a, dict) for c in [coord(a.get('alvo'))] if c), None)
        for o in ids_de(t):                                      # zumbi com posição na ficha a LONGE ladrilhos ou mais: não é perigo
            p = coord(o.get('onde'))
            if zumbi_de(o.get('id')) and eu and p and math.dist(eu, p) >= LONGE: seguros.add(zumbi_de(o.get('id')))

        mi = t.get('maos_inicio') or {}; inicio = {m: mi.get(m) or None for m in 'RL'}
        if seguida and maos is not None and mi:
            for m in 'RL':
                if (inicio[m] or maos[m]) and not (inicio[m] and maos[m] and mesmo(inicio[m], maos[m])) and not (inicio[m] and any(maos[x] and mesmo(inicio[m], maos[x]) for x in 'RL')):
                    diz(i, 'ERRO', 'mao-muda', f'a ação segue sem corte e a mão {"direita" if m == "R" else "esquerda"} muda sozinha: {maos[m] and nome_item(maos[m]) or "vazia"} no fim da T{i - 1} → '
                        f'{inicio[m] and nome_item(inicio[m]) or "vazia"} no começo da T{i} (declarar pega ou larga)', 'lógica de cena')
                    inicio[m] = inicio[m] or maos[m]             # segue com o que estava na mão: um achado só, sem cascata
        maos = inicio
        if not seguida: ult = {}
        for a in t.get('acoes') or []:
            if not isinstance(a, dict): continue
            cl, chave = clipe_de(a.get('acao')); ator = zumbi_de(a.get('de')) or ('zumbi' if cl.startswith('z_') and cl not in ('z_idleto_onknees', 'z_onknees_toidle') else 'S'); pega, larga = a.get('pega') or {}, a.get('larga') or {}
            pi, li = pega.get('item'), larga.get('item'); na_mao = [x for x in (maos['R'], maos['L'], pi) if x]
            alvo = zumbi_de(a.get('alvo')); nome = cl or chave
            if cl and cl not in fluidez() and not re.search(r'^(lua|ta):', chave, re.I):
                perto = difflib.get_close_matches(cl, fluidez(), 3)
                diz(i, 'AVISO', 'clipe-desconhecido', f'{cl} não está em fluidez.json' + (f' (parecidos: {", ".join(perto)})' if perto else ''))
            # item largado sem estar na mão, item pego com a mão cheia
            if li and not any(mesmo(li, x) for x in na_mao): diz(i, 'ERRO', 'larga-sem-ter', f'{nome} larga {nome_item(li)}, que não está na mão (na mão: {", ".join(map(nome_item, na_mao)) or "nada"})', 'lógica de cena')
            mp = pega.get('mao') if pega.get('mao') in ('R', 'L') else 'R'
            if pi and maos[mp] and not mesmo(maos[mp], pi) and not (li and mesmo(li, maos[mp])):
                diz(i, 'AVISO', 'mao-cheia', f'{nome} pega {nome_item(pi)} na mão {"direita" if mp == "R" else "esquerda"}, que ainda segura {nome_item(maos[mp])} (declarar larga antes)', 'lógica de cena')
            if ator != 'S':                                      # ação do zumbi: só a morte importa
                if re.match(r'z_.*death', cl): mortos[ator if ator != 'zumbi' else alvo] += 1
                continue
            if cl:
                # postura sem passagem
                u = ult.get(ator)
                if u:
                    p, quem_poe = passagem(u, cl)   # passagem do kit (EP >= 63) o motor põe sozinho: nada a cobrar
                    if p is None: diz(i, 'ERRO', 'postura', f'{POST[fim(u)]} ({u}) → {POST[ini(cl)]} ({cl}) sem passagem: não há clipe do jogo para emendar; cortar ou pôr uma ação no meio', 'projeto/assets/pz/fluidez.json')
                    elif quem_poe == 'cena': diz(i, 'ERRO', 'postura', f'{POST[fim(u)]} ({u}) → {POST[ini(cl)]} ({cl}) sem passagem: falta {p} entre os dois', regra_fonte(u, cl))
                ult[ator] = cl if cl in fluidez() else None
                # arma do clipe × arma na mão
                r = next((r for r in R['armas'] if casa(r, cl)), None)
                if r:
                    k = [(x, classe_arma(x)) for x in na_mao]
                    if not any(y is None or y in r['classes'] or (y in ('2handed', 'spear') and '1handed' in r['classes'] and len({base_item(x) for x in na_mao}) > 1) for _, y in k):
                        tem = ', '.join(f'{nome_item(x)}: {NOME_ARMA[y]}' for x, y in k) or 'nada na mão'
                        diz(i, r['nivel'], r['id'], f'{cl} é clipe de {NOME_ARMA[r["classes"][0]]} e ele está com {tem}', r['fonte'])
            atende = lambda e: (any(na_mao) if e == 'mao:*' else any(eh_grupo(x, e[4:]) for x in na_mao) if e.startswith('mao:')
                                else bool(rx(R['grupos'][e[5:]]['re']).search(lugar[cen[i]] + (' · ' + sa(f"{t.get('fala')} {t.get('titulo')}") if e == 'cena:ferida' else ''))) if e.startswith('cena:')
                                else (e[7:] in estado or e == 'estado:morto' and bool(mortos)))
            soltos = sorted(z for z in quem if z not in tocados and z not in seguros and not mortos[z] and z != alvo)
            ativas = [r for r in R['acoes'] if casa(r, cl, chave)]
            for r in ativas:
                if r.get('se') and not atende(r['se']): continue
                for alt in r.get('exige', []):
                    if not any(atende(e) for e in alt): diz(i, r['nivel'], r['id'], f'{nome}: {r["diz"]}', r['fonte'])
                for p in r.get('proibe', []):
                    det = ''
                    if p == 'zumbi_solto': ruim = bool(soltos); det = f' ({", ".join(soltos[:3])}{"…" if len(soltos) > 3 else ""})'
                    elif p == 'alvo_morto': ruim = bool(alvo) and mortos[alvo] >= max(1, quem[alvo]); det = f' ({alvo})'
                    elif p == 'escuro': ruim = bool(h) and h[0] is not None and _noite(h[0], est) and not _acesa(t)
                    elif p == 'dia': ruim = bool(h) and h[0] is not None and 7 <= h[0] % 24 < 19 and not rx(R['motivo_dormir_de_dia']).search(sa(f"{t.get('fala')} {t.get('passagem')} {tr} {t.get('entra_de')}"))
                    else: ruim = atende(p)
                    if ruim: diz(i, r['nivel'], r['id'], f'{nome}: {r["diz"]}{det}', r['fonte'])
            for r in ativas: estado |= set(r.get('produz', []))
            for r in ativas: estado -= set(r.get('tira', []))
            if alvo and re.match(r's_(attack|shove|stomp|shoot)', cl): tocados.add(alvo)
            if a.get('mata') is True and alvo: mortos[alvo] += 1
            # mãos depois da ação
            if li:
                for m in 'RL':
                    if maos[m] and mesmo(maos[m], li): maos[m] = None; break
            if pi and not (li and mesmo(pi, li)): maos[mp] = pi
    return out


def regra_fonte(a, b): f = familia(a) or familia(b); return (f or {}).get('fonte', 'projeto/assets/pz/fluidez.json')


def no_portao(TD, nn, est, E, A):
    """Chamada do conferir_roteiro.py: E(i, msg) e A(i, msg) são os do portão (o 'aceitos' do ep.json vale igual)."""
    n = int(re.sub(r'\D', '', str(nn)) or 0)
    for i, nivel, _rid, msg in valida(TD, est): (E if nivel == 'ERRO' and n >= EP_ERRO else A)(i, 'SEQUÊNCIA SEM LÓGICA: ' + msg)


def tomadas(nn, arq=None):
    arq = arq or os.path.join(RAIZ, 'projeto', f'ep{nn}.tomadas.json')
    if os.path.exists(arq):
        d = ler(arq); return (d.get('tomadas', []), d.get('estacao', '')) if isinstance(d, dict) else (d, '')
    import decupagem                                              # ainda sem json: lê a ficha do roteiro em memória (nada é gravado)
    r = decupagem.tomadas_do_roteiro(nn); return r[0] or [], ''


def main(argv):
    op = {}; pos = []; it = iter(argv)
    for x in it:
        if x in ('--ep', '--depois', '--arma', '--n', '--tomadas'):
            op[x] = next(it, None)
            if op[x] is None: sys.exit(f'falta o valor de {x}')
        elif x.startswith('--'): sys.exit(f'opção desconhecida: {x}\n\n{__doc__}')
        else: pos.append(x)
    if '--ep' in op:
        TD, est = tomadas(op['--ep'], op.get('--tomadas'))
        if not TD: sys.exit(f'EP{op["--ep"]}: sem decupagem (projeto/ep{op["--ep"]}.tomadas.json nem ficha no roteiro)')
        L = valida(TD, est)
        for i, nivel, rid, msg in L: print(f'{nivel} T{i} · {rid} · {msg}')
        ne = sum(x[1] == 'ERRO' for x in L); print(f'sequência EP{op["--ep"]}: {len(TD)} tomadas, {ne} erro(s), {len(L) - ne} aviso(s)' + (' -> REPROVADA' if ne else ' -> ok'))
        return 1 if ne else 0
    if '--depois' in op:
        if op.get('--arma') and op['--arma'] not in ARMAS: sys.exit(f'--arma: use {", ".join(ARMAS)}')
        if not str(op.get('--n') or 15).isdigit(): sys.exit('--n: use um número')
        mostra_depois(clipe_de(op['--depois'])[0], ARMAS.get(op.get('--arma')), int(op.get('--n') or 15)); return 0
    if len(pos) < 2: sys.exit(__doc__)
    mostra_sequencia([clipe_de(x)[0] for x in pos]); return 0


if __name__ == '__main__':
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')
    sys.exit(main(sys.argv[1:]))
