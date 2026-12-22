#!/usr/bin/env python3
"""add_moveis.py — móveis, eletrodomésticos, construções, portas, janelas e escadas do jogo (regra 14: sprite e malha ORIGINAIS).

Lê (só arquivos do jogo):
  media/tile_definitions/newtiledefinitions.tiles.txt  propriedades de cada sprite (CustomName, GroupName, Facing, SpriteGridPos,
                                                        IsMoveAble, doorW/N, windowW/N, curtain*, attached*, stairs*)
  media/texturepacks/Tiles2x.pack                       os desenhos (PNG) — extrai SÓ os que faltam em assets/tiles (os que já
                                                        existem não são regravados: o md5 entra no hash do catálogo)
  media/lua/shared/Translate/PTBR/Moveables.json        nome PT-BR oficial (chave GroupName_CustomName)
  media/spriteModels.txt + scripts/generated/models_isoobject.txt + models_X/IsoObject/*.glb   portas e portões 3D do jogo
Gera:
  assets/tiles/*.png + meta.js (tiles_meta.py)
  assets/tiles/moveis.js   1 linha por objeto (a linha entra no hash do item movel.<sprite> do catálogo)
  assets/pz/portas_moveis.js      malhas .glb das portas/portões (pele DoorBone/PostBone + animações Open/Close) e texturas que não são sprite

Uso (na pasta projeto/):  python pipeline/pz/add_moveis.py ["<...>/ProjectZomboid/media"]   [--sem-png = não extrai nada]"""
import os, re, sys, json, base64, collections, subprocess, hashlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import unpack, glbparse
PROJ = os.path.dirname(os.path.dirname(HERE)); TILES = os.path.join(PROJ, 'assets', 'tiles')
MEDIA = next((a for a in sys.argv[1:] if not a.startswith('--')), r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media')

# ---------- leitura ----------
def tiledefs():
    """{tileset: {'n': colunas, 't': {sprite: {prop: valor, 'i': índice}}}} (formato texto que vem com o jogo)"""
    ts, cur, tile = {}, None, None
    for line in open(os.path.join(MEDIA, 'tile_definitions', 'newtiledefinitions.tiles.txt'), encoding='latin1'):
        s = line.strip()
        if s.startswith('file = '): cur = s[7:]; ts[cur] = {'n': 8, 't': {}}; tile = None; continue
        if cur and tile is None and s.startswith('size = '): ts[cur]['n'] = int(s[7:].split(',')[0])
        if cur and s.startswith('// '): tile = s[3:]; ts[cur]['t'][tile] = {'i': int(tile.rsplit('_', 1)[1])}; continue
        if tile and '=' in s:
            k, _, v = s.partition('='); k = k.strip()
            if k != 'xy': ts[cur]['t'][tile][k] = v.strip()
        if s == '}' and tile: tile = None
    return ts

def sprite_models():
    """spriteModels.txt: {sprite: {runtime | model, texture, t, r, s, anim}}"""
    out, ts = {}, None
    for b in re.finditer(r'name = (\w+),|tile\s*\{(.*?)\}', open(os.path.join(MEDIA, 'spriteModels.txt'), encoding='latin1').read(), re.S):
        if b.group(1): ts = b.group(1); continue
        kv = dict((k.strip(), v.strip().rstrip(',')) for k, v in re.findall(r'(\w+) = ([^\n]*)', b.group(2)))
        x, y = map(int, kv['xy'].split()); e = {}
        if 'runtime' in kv: e['runtime'] = kv['runtime']
        if 'modelScript' in kv: e['model'] = kv['modelScript'].split('.', 1)[1]
        for k, k2 in (('texture', 'tex'), ('animation', 'anim')):
            if k in kv: e[k2] = kv[k]
        for k, k2 in (('translate', 't'), ('rotate', 'r')):
            if k in kv: e[k2] = [float(v) for v in kv[k].split()]
        if 'scale' in kv: e['s'] = float(kv['scale'])
        out[(ts, x, y)] = e
    return out

def model_scripts():
    """scripts/generated/models_isoobject.txt: {nome: {mesh, texture, scale, undoCoreScale}}"""
    out = {}
    src = open(os.path.join(MEDIA, 'scripts', 'generated', 'models_isoobject.txt'), encoding='latin1').read()
    for m in re.finditer(r'model (\w+)\s*\{(.*?)\}', src, re.S):
        out[m.group(1)] = dict((k, v.strip()) for k, v in re.findall(r'(\w+) = ([^,\n]*),', m.group(2)))
    return out

# ---------- grupos (para a Central) ----------
PLACA = re.compile(r'\b(Poster|Posters|Notices?|Sign|Signs|Bunting|Banner|Flag|Board|Certificate|Menu|Map|Neon)\b', re.I)
EXC = re.compile(r'_on$|^(walls_(?!decoration)|roofs|floors?_(?!rugs)|blends|street|overlay|vegetation_(?!indoor)|signs|advertising|e_|d_|f_|z_|'
                 r'object_snow|animaltracks|brokenglass|ceilings|invisible|preset|underground|boulders|fencing_(burnt|damaged)|industry_railroad|walls_exterior)')
ENCOSTA_CONT = {'counter', 'fridge', 'freezer', 'stove', 'shelves', 'wardrobe', 'dresser', 'dishescabinet', 'metal_shelves', 'locker', 'sidetable', 'filingcabinet'}

def grupo(tsn, p):
    cn = (p.get('CustomName') or '').lower()
    if tsn.startswith('appliances'): return 'eletrodomestico'
    if tsn.startswith('lighting') or cn in ('lamp', 'wall lamp', 'outdoor lamp', 'lights', 'wall light', 'chandelier', 'candle'): return 'luz'
    if tsn.startswith('fixtures_bathroom') or cn in ('toilet', 'bath', 'shower'): return 'banheiro'
    if 'curtain' in tsn or any(k.startswith('curtain') for k in p): return 'cortina'
    if tsn.startswith(('fixtures_counters', 'fixtures_sinks')) or cn in ('counter', 'sink') or p.get('container') == 'counter': return 'cozinha'
    if 'BedType' in p and ('bed' in cn or 'sleeping' in cn or 'mattress' in cn or tsn.startswith('furniture_bedding')): return 'cama'
    if tsn.startswith('furniture_seating') or cn in ('chair', 'couch', 'bench', 'seat', 'stool', 'pew', 'seating', 'chairs', 'ottoman', 'sofa', 'armchair'): return 'sentar'
    if 'IsTable' in p or tsn.startswith('furniture_tables') or 'table' in cn or 'desk' in cn: return 'mesa'
    if 'container' in p or tsn.startswith(('furniture_storage', 'furniture_shelving')): return 'armazenamento'
    if tsn.startswith(('walls_decoration', 'vegetation_indoor', 'floors_rugs', 'recreational')) or cn in ('painting', 'mirror', 'rug', 'clock', 'plant'): return 'decoracao'
    if tsn.startswith(('carpentry', 'crafted', 'constructedobjects', 'construction')): return 'construcao'
    return 'outros'

def sentar(g, p):   # personagem senta/deita: assento (tiles.js) em vez de caixa cheia
    return g in ('sentar', 'cama') or 'BedType' in p

# ---------- montagem ----------
def montar():
    ts = tiledefs(); SM = sprite_models(); MS = model_scripts()
    pack = set(unpack.run(os.path.join(MEDIA, 'texturepacks', 'Tiles2x.pack'), None, only_list=True))
    PT = json.load(open(os.path.join(MEDIA, 'lua', 'shared', 'Translate', 'PTBR', 'Moveables.json'), encoding='utf-8'))
    objs, fora, glbs = collections.OrderedDict(), collections.Counter(), {}

    def pt(gn, cn):
        k = '_'.join(x for x in (gn, cn) if x).replace(' ', '_'); return PT.get(k)

    def borda(p):
        for k in ('doorW', 'windowW', 'curtainW', 'attachedW'):
            if k in p: return 'W'
        for k in ('doorN', 'windowN', 'curtainN', 'attachedN'):
            if k in p: return 'N'
        if 'curtainE' in p or 'attachedE' in p: return 'E'
        if 'curtainS' in p or 'attachedS' in p: return 'S'
        return None

    def p3d(tsn, T, s):
        """porta/portão 3D do jogo (spriteModels.txt): {glb, tex (sprite ou textura do jogo), t, r, s, anim} ou o motivo de não ter"""
        n = T['t'][s]['i']; cols = T['n']; x, y = n % cols, n // cols; e = SM.get((tsn, x, y))
        if not e: return None
        if 'runtime' in e:
            w = e['runtime'].split()
            if w[0] == 'standard_door':   # SpriteModel.parseStandardDoor (jar): textura = sprite W aberta do conjunto de 4
                d, est = w[1], w[2]; tex = '%s_%d' % (tsn, x // 4 * 4 + 2 + y * cols)
                t, r, glb = ([-0.469, 0, -0.375], [0, 90, 0], 'door_w_se') if d == 'w' else ([-0.383, 0, -0.445], [0, 0, 0], 'door_n_sw')
                o = dict(glb=glb, tex=tex, t=t, r=r, s=0.6667 * 1.5, anim='Open' if est == 'closed' else 'Close')
            elif w[0] == 'pair_door':      # SpriteModel.parsePairDoor (jar): tabela de textura/posição de cada folha
                lado, d, est = w[1], w[2], w[3]
                tab = {('left', 'w'): ([-0.492, 0, -0.1], [0, 90, 0], 4, 2, 'door_pair_left_w', 'door_pair_left_w_open'),
                       ('right', 'w'): ([-0.49, 0, 0.1], [0, 90, 0], 7, 7, 'door_pair_right_w', 'door_pair_right_w'),
                       ('left', 'n'): ([0.1, 0, -0.47], [0, 0, 0], x + 1, x - 1, 'door_pair_left_n', 'door_pair_left_n'),
                       ('right', 'n'): ([-0.117, 0, -0.47], [0, 0, 0], 5, 7, 'door_pair_right_n', 'door_pair_right_n_open')}[(lado, d)]
                fe = est == 'closed'; tex = '%s_%d' % (tsn, (tab[2] if fe else tab[3]) + y * cols)
                o = dict(glb=tab[4] if fe else tab[5], tex=tex, t=tab[0], r=tab[1], s=0.6667 * 1.5, anim='Open' if fe else 'Close')
            else:
                return {'sem': 'runtime ' + w[0]}
        else:
            ms = MS.get(e['model'])
            if not ms: return {'sem': 'modelo %s (item, não IsoObject)' % e['model']}
            mesh = ms['mesh'].split('/')[-1]
            if not os.path.exists(os.path.join(MEDIA, 'models_X', 'IsoObject', mesh + '.glb')): return {'sem': 'malha %s não é .glb' % ms['mesh']}
            o = dict(glb=mesh, tex=e.get('tex') or ms.get('texture'), t=e.get('t', [0, 0, 0]), r=e.get('r', [0, 0, 0]),
                     s=e.get('s', 1.0) * float(ms.get('scale', 1)) * (1 if ms.get('undoCoreScale') == 'true' else 1.5), anim=e.get('anim', 'Open'))
        glbs[o['glb']] = 1; o['s'] = round(o['s'], 4); return o

    for tsn in sorted(ts):
        exc = EXC.search(tsn)   # tileset de parede/piso: só as portas e janelas (garagem, cabana de troncos, vitrine)
        T = ts[tsn]; tl = T['t']; nomes = sorted((s for s in tl if s in pack), key=lambda s: tl[s]['i'])
        por_i = {tl[s]['i']: s for s in nomes}
        usados = set()
        # portão de garagem: o jogo divide em 3 ladrilhos (GarageDoor 1/2/3 = esquerda/meio/direita fechado, 4/5/6 = aberto, CutawayHint
        # GarageDoorLeft/Middle/Right). Vira 1 objeto só: d = 3 peças em linha na parede (W ao longo de y, N ao longo de x), ab = as 3 abertas.
        def tres(i, k0):   # a peça k0 (1 ou 4) e as duas seguintes, mesma parede
            e = [por_i.get(i + q) for q in range(3)]
            return e if all(x and tl[x].get('GarageDoor') == str(k0 + q) for q, x in enumerate(e)) else None
        for s in nomes:
            p = tl[s]
            if p.get('GarageDoor') != '1' or 'doorW' not in p: continue
            i = p['i']; fW, fN = tres(i, 1), tres(i + 3, 1)
            if not fW: continue
            aW, aN = tres(i + 8, 4), tres(i + 11, 4)
            fN = fN if fN and 'doorN' in tl[fN[0]] else None; aN = aN if fN and aN and 'doorN' in tl[aN[0]] else None
            lin = lambda l, d: [[x, 0, q] if d == 'W' else [x, q, 0] for q, x in enumerate(l)]
            o = {'tipo': 'porta', 'g': 'porta', 'n': 'Garage Door', 'pt': pt(p.get('GroupName'), 'Garage Door') or pt(None, 'Door'), 'garagem': 1,
                 'd': {'W': lin(fW, 'W'), **({'N': lin(fN, 'N')} if fN else {})},
                 'ab': {k: lin(v, k) for k, v in (('W', aW), ('N', aN)) if v},
                 'b': {**{x: 'W' for x in fW + (aW or [])}, **{x: 'N' for x in (fN or []) + (aN or [])}}}
            usados.update(x for l in (fW, fN, aW, aN) if l for x in l); objs[s] = o
        # portão duplo (cerca, troncos): o jogo divide em 4 ladrilhos por parede (DoubleDoor 1..4 = fechado, da ponta 1 à ponta 4;
        # 5..8 = as mesmas folhas abertas), num bloco de 16 sprites com o W e o N. Vira 1 objeto: 4 peças em linha, fechado e aberto.
        blocos = collections.defaultdict(dict)
        for s in nomes:
            p = tl[s]
            if p.get('DoubleDoor', '').isdigit() and s not in usados:
                dd = 'W' if 'doorW' in p else 'N' if 'doorN' in p else None
                if dd: blocos[p['i'] // 16].setdefault(dd, {})[int(p['DoubleDoor'])] = s
        for b, dirs in sorted(blocos.items()):
            W = dirs.get('W', {})
            if not all(k in W for k in (1, 2, 3, 4)): continue
            lin = lambda m, k0, d: [[m[k], 0, k - k0] if d == 'W' else [m[k], k - k0, 0] for k in range(k0, k0 + 4) if k in m]
            o = {'tipo': 'porta', 'g': 'porta', 'n': tl[W[1]].get('CustomName') or 'Double Door', 'pt': pt(tl[W[1]].get('GroupName'), tl[W[1]].get('CustomName') or 'Door'),
                 'garagem': 1, 'duplo': 1, 'd': {}, 'ab': {}, 'b': {}}
            for d, m in dirs.items():
                if all(k in m for k in (1, 2, 3, 4)):
                    o['d'][d] = lin(m, 1, d)
                    if all(k in m for k in (5, 6, 7, 8)): o['ab'][d] = [[m[k], 0, 8 - k] if d == 'W' else [m[k], 8 - k, 0] for k in (8, 7, 6, 5)]   # aberto: 8 na ponta da 1, 5 na da 4
                    o['b'].update({x: d for x in m.values()}); usados.update(m.values())
                    # folhas 3D do jogo (spriteModels.txt: as peças das pontas têm a malha .glb da folha inteira)
                    f3 = [[k - 1, p3d(tsn, T, m[k])] for k in (1, 2, 3, 4)]
                    f3 = [[q, v] for q, v in f3 if v and 'glb' in v and v.get('anim') == 'Open']
                    if f3: o.setdefault('m3d', {})[d] = f3
            objs[W[1]] = o
        # portas: 1 por sprite doorW (fechada W) + N fechada, W/N abertas (+2/+3 do conjunto)
        for s in nomes:
            p = tl[s]
            if 'doorW' not in p or s in usados: continue
            i = p['i']; base = i // 4 * 4 if (SM.get((tsn, i % T['n'], i // T['n'])) or {}).get('runtime', '').startswith('standard') else i
            n = next((por_i[k] for k in (i + 1, i - 1, i + 3) if k in por_i and 'doorN' in tl[por_i[k]]), None)
            ab = {}
            for d, k in (('W', base + 2), ('N', base + 3)):
                if k in por_i and 'doorW' not in tl[por_i[k]] and 'doorN' not in tl[por_i[k]]: ab[d] = por_i[k]
            if base != i: ab = {}
            sp = [s] + ([n] if n else []) + list(ab.values()); usados.update(sp)
            o = {'tipo': 'porta', 'g': 'porta', 'n': p.get('CustomName') or 'Door', 'pt': pt(p.get('GroupName'), p.get('CustomName') or 'Door'),
                 'd': {'W': s, **({'N': n} if n else {})}, 'ab': ab, 'b': {s: 'W', **({n: 'N'} if n else {})}}
            m = {d: p3d(tsn, T, x) for d, x in (('W', s), ('N', n)) if x}
            if (m.get('W') or {}).get('anim') == 'Close':   # spriteModels.txt: este sprite é a folha ABERTA de outro portão (animação Close), não um objeto
                fora['porta/portão aberto (estado aberto de outra porta, spriteModels.txt animation = Close)'] += 1; continue
            if (m.get('N') or {}).get('anim') == 'Close': m['N'] = None   # N casado com a folha aberta: fica só o sprite
            if any(v and 'glb' in v for v in m.values()): o['m3d'] = m
            elif any(m.values()): o['sem3d'] = next(v['sem'] for v in m.values() if v)
            objs[s] = o
        # janelas: 1 por sprite windowW fechada; estados = OpenTileOffset / SmashedTileOffset / GlassRemovedOffset do jogo
        alvo = set()
        for s in nomes:
            p = tl[s]
            for k in ('OpenTileOffset', 'SmashedTileOffset', 'GlassRemovedOffset'):
                if k in p and p[k].lstrip('-').isdigit() and int(p[k]) != 0: alvo.add(p['i'] + int(p[k]))
        for s in nomes:
            p = tl[s]
            if 'windowW' not in p or p['i'] in alvo: continue
            if p.get('SpriteGridPos', '').count(',') == 2: continue   # peça do andar de cima: entra junto com a de baixo (abaixo)
            i = p['i']; n = next((por_i[k] for k in (i + 1, i - 1) if k in por_i and 'windowN' in tl[por_i[k]]), None)
            est = {}
            for k, nm in (('OpenTileOffset', 'aberta'), ('SmashedTileOffset', 'quebrada'), ('GlassRemovedOffset', 'semvidro')):
                if k in p and int(p[k]) and i + int(p[k]) in por_i: est[nm] = {'W': por_i[i + int(p[k])], **({'N': por_i[tl[n]['i'] + int(p[k])]} if n and tl[n]['i'] + int(p[k]) in por_i else {})}
            # janela alta (igreja): o jogo põe a parte de cima no andar de cima (SpriteGridPos x,y,1), mesmo GroupName/CustomName/Facing
            chave = lambda q: (q.get('GroupName'), q.get('CustomName'), q.get('Facing'))
            gp = p.get('SpriteGridPos')
            cima = next((x for x in nomes if gp and tl[x].get('SpriteGridPos') == gp + ',1' and chave(tl[x]) == chave(p) and 'windowW' in tl[x]
                         and tl[x].get('SmashedTileOffset') == p.get('SmashedTileOffset')), None) if gp else None
            sp = [s] + ([n] if n else []) + [x for e in est.values() for x in e.values()]; usados.update(sp)
            objs[s] = {'tipo': 'janela', 'g': 'janela', 'n': ' '.join(x for x in (p.get('GroupName'), p.get('CustomName')) if x) or 'Window',
                       'pt': pt(p.get('GroupName'), p.get('CustomName')), 'd': {'W': s, **({'N': n} if n else {})}, 'est': est,
                       'b': {s: 'W', **({n: 'N'} if n else {})}}
            if cima:
                cn_ = next((por_i[k] for k in (tl[cima]['i'] + 1, tl[cima]['i'] - 1) if k in por_i and 'windowN' in tl[por_i[k]]), None)
                c = {'W': cima, **({'N': cn_} if cn_ else {})}
                for k, nm in (('OpenTileOffset', 'aberta'), ('SmashedTileOffset', 'quebrada'), ('GlassRemovedOffset', 'semvidro')):
                    q = tl[cima]
                    if k in q and int(q[k]) and tl[cima]['i'] + int(q[k]) in por_i: c[nm] = por_i[tl[cima]['i'] + int(q[k])]
                objs[s]['cima'] = c; usados.update(v for v in c.values())
        if exc: continue
        # escadas: stairsB/M/T × W/N (3 ladrilhos por direção)
        esc = {}
        for s in nomes:
            for k in tl[s]:
                m = re.match(r'stairs([BMT])([WN])$', k)
                if m: esc.setdefault(m.group(2), {}).setdefault(m.group(1), []).append(s)
        for k in range(max([len(v.get('B', [])) for v in esc.values()] or [0])):
            d = {dd: [esc[dd][q][k] for q in 'BMT' if len(esc[dd].get(q, [])) > k] for dd in esc}
            if not d.get('W') or len(d['W']) < 3: continue
            usados.update(x for v in d.values() for x in v)
            objs[d['W'][0]] = {'tipo': 'escada', 'g': 'escada', 'n': 'Stairs', 'pt': None, 'd': d}
        # móveis: IsMoveAble com nome, agrupados por (GroupName, CustomName); variante nova quando (Facing, SpriteGridPos) se repete
        grupos = collections.OrderedDict()
        for s in nomes:
            if s in usados: continue
            p = tl[s]; cn, gn = p.get('CustomName'), p.get('GroupName')
            if not cn or 'IsMoveAble' not in p:
                fora['peça sem nome ou não removível (sem CustomName/IsMoveAble: pedaço de cenário)'] += 1; continue
            if PLACA.search(' '.join(x for x in (gn, cn) if x)) or (tsn.startswith('location_entertainment_theatre') and 'Light' in cn):
                fora['placa/cartaz/aviso (texto em inglês na arte, baixa relevância)'] += 1; continue
            sig, v = (p.get('Facing'), p.get('SpriteGridPos')), 0
            while ((gn, cn), v) in grupos and sig in grupos[((gn, cn), v)]['sig']: v += 1
            g = grupos.setdefault(((gn, cn), v), {'sig': set(), 'sp': []}); g['sig'].add(sig); g['sp'].append(s)
        for ((gn, cn), v), g in grupos.items():
            sp = g['sp']; P = tl[sp[0]]; dirs = collections.OrderedDict()
            for s in sp: dirs.setdefault(tl[s].get('Facing', '-'), []).append(s)
            fr = next(d for d in ('S', 'E', 'W', 'N', '-') if d in dirs)
            fs = dirs[fr]; anc = next((s for s in fs if tl[s].get('SpriteGridPos') in (None, '0,0')), fs[0])
            gp = lambda s: [int(x) for x in tl[s]['SpriteGridPos'].split(',')] if 'SpriteGridPos' in tl[s] else None
            d = {k: (l[0] if len(l) == 1 and not gp(l[0]) else [[s] + (gp(s) or [0, 0]) for s in l]) for k, l in dirs.items()}
            gr = grupo(tsn, P)
            o = {'tipo': 'movel', 'g': gr, 'n': ' '.join(x for x in (gn, cn) if x), 'pt': pt(gn, cn), 'd': d}
            b = {s: borda(tl[s]) for s in sp if borda(tl[s])}
            if b: o['b'] = b
            if P.get('container') in ENCOSTA_CONT or tsn.startswith(('fixtures_counters', 'fixtures_sinks', 'furniture_shelving', 'furniture_storage')): o['enc'] = 1
            if sentar(gr, P) and fr in ('S', 'E', 'W', 'N'): o['senta'] = 1
            if P.get('BedType'): o['cama'] = 1
            m = [SM[(tsn, tl[s]['i'] % T['n'], tl[s]['i'] // T['n'])] for s in sp if (tsn, tl[s]['i'] % T['n'], tl[s]['i'] // T['n']) in SM]
            if m and 'model' in m[0]: o['modelo'] = m[0]['model']   # item 3D do jogo no lugar do sprite (rádio, walkie): registro, a prévia usa o sprite
            if v: o['v'] = v
            objs[anc] = o
    for anc, o in ENTIDADES.items(): objs.setdefault(anc, o)
    return objs, fora, glbs

# construções de scripts/generated/entities que não são IsMoveAble (o laço de móveis não as vê): SpriteConfig do script, coluna = x e linha = y
# (conferido na Roda de Oleiro, que está nos dois lugares). entity_forge_i.txt: face S = 61 20; face E = 21 / 62. Pedida pelo EP63 (22/12)
ENTIDADES = {'crafted_01_61': {'tipo': 'movel', 'g': 'construcao', 'n': 'Primitive Forge', 'pt': 'Forja Primitiva',
             'd': {'S': [['crafted_01_61', 0, 0], ['crafted_01_20', 1, 0]], 'E': [['crafted_01_21', 0, 0], ['crafted_01_62', 0, 1]]}}}

def m3ds(o):   # malhas 3D de um objeto: {dir: m} ou, no portão duplo, {dir: [[peça, m], ...]}
    return [x for v in (o.get('m3d') or {}).values() for x in ([y[1] for y in v] if isinstance(v, list) else [v])]

def sprites(o):
    out = []
    for v in list(o['d'].values()) + list(o.get('ab', {}).values()) + [x for e in o.get('est', {}).values() for x in e.values()]:
        out += [v] if isinstance(v, str) else [x[0] if isinstance(x, list) else x for x in v]
    for m in m3ds(o):
        if m and 'glb' in m and '/' not in m['tex']: out.append(m['tex'])
    return list(dict.fromkeys(out))

if __name__ == '__main__':
    objs, fora, glbs = montar()
    todos = sorted({s for o in objs.values() for s in sprites(o)})
    falta = [s for s in todos if not os.path.exists(os.path.join(TILES, s + '.png'))]
    print(len(objs), 'objetos', collections.Counter(o['tipo'] for o in objs.values()), '|', len(todos), 'sprites,', len(falta), 'faltam em assets/tiles')
    if falta and '--sem-png' not in sys.argv:
        fs = set(falta); unpack.run(os.path.join(MEDIA, 'texturepacks', 'Tiles2x.pack'), TILES, lambda n: n in fs)
        subprocess.run([sys.executable, os.path.join(HERE, 'tiles_meta.py'), TILES], check=True)
    # portas.js: malhas .glb (já no formato do runtime) + texturas do jogo que não são sprite (portões: IsoObject/MODELS_*)
    P = {'mesh': {}, 'tex': {}}
    glbs = {m['glb'] for o in objs.values() for m in m3ds(o) if m and 'glb' in m}   # só as malhas usadas
    for g in sorted(glbs):
        m, _ = glbparse.malha(os.path.join(MEDIA, 'models_X', 'IsoObject', g + '.glb')); P['mesh'][g] = m
    for o in objs.values():
        for m in m3ds(o):
            if m and 'glb' in m and '/' in m['tex'] and m['tex'] not in P['tex']:
                P['tex'][m['tex']] = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(MEDIA, 'textures', m['tex'] + '.png'), 'rb').read()).decode()
    open(os.path.join(PROJ, 'assets', 'pz', 'portas_moveis.js'), 'w', encoding='utf-8', newline='\n').write(
        '// portas_moveis.js — portas e portões 3D do jogo (media/models_X/IsoObject/*.glb, pipeline/pz/add_moveis.py). Não editar à mão.\nexport default '
        + json.dumps(P, separators=(',', ':')) + ';\n')
    import tapetes   # revisão 14/12: tapete do jogo em peças sem SpriteGridPos = 1 objeto (montado pela emenda do desenho)
    for anc, ps in tapetes.juntar(objs): print('tapete juntado:', anc, len(ps), 'peças')
    sem_png = [k for k, o in objs.items() if not os.path.exists(os.path.join(TILES, k + '.png'))]
    for k in sem_png: objs.pop(k)
    cab = ['// moveis.js — GERADO por pipeline/pz/add_moveis.py a partir dos arquivos do jogo (não editar à mão; correção manual vai em orient.js, que prevalece).',
           '// 1 linha por objeto, chave = sprite da frente (S; senão E, W, N). Campos: tipo (movel|porta|janela|escada), g (grupo), n (nome no jogo: GroupName CustomName),',
           '//   pt (PT-BR de Translate/PTBR/Moveables.json; null = o jogo não tem), d (direção -> sprite, ou [[sprite, x, y]] pela SpriteGridPos), b (sprite -> borda:',
           '//   doorW/N, windowW/N, curtain*, attached*), enc (HEURÍSTICA, não é propriedade do jogo: container de encostar na parede ou tileset de bancada/pia/estante),',
           '//   senta (assento de sentar/deitar), cama (BedType), ab (porta aberta W/N), est (janela: aberta/quebrada/semvidro pelos *TileOffset do jogo),',
           '//   m3d (porta 3D: glb em assets/pz/portas_moveis.js, tex = sprite do jogo ou textura IsoObject, t/r/s/anim de spriteModels.txt e do jar), sem3d (por que não tem 3D),',
           '//   modelo (o jogo desenha um item 3D no lugar do sprite; aqui fica o sprite), v (variante).',
           '// Janela e escada: sem 3D (o jogo não tem .glb de janela; stairs3/stairs4.glb não têm textura e só servem de profundidade).',
           '// Fora (%s).' % '; '.join('%d %s' % (n, k) for k, n in fora.items())]
    open(os.path.join(TILES, 'moveis.js'), 'w', encoding='utf-8', newline='\n').write(
        '\n'.join(cab) + '\nexport default {\n' + ',\n'.join(json.dumps(k) + ':' + json.dumps(o, ensure_ascii=False, separators=(',', ':')) for k, o in objs.items()) + '\n};\n')
    print('moveis.js', len(objs), 'objetos', os.path.getsize(os.path.join(TILES, 'moveis.js')) // 1024, 'KB · portas_moveis.js', len(P['mesh']), 'malhas',
          os.path.getsize(os.path.join(PROJ, 'assets', 'pz', 'portas_moveis.js')) // 1024, 'KB · fora:', dict(fora))
