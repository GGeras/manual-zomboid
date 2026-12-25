#!/usr/bin/env python3
"""add_itens.py — TODOS os objetos 3D do jogo com malha e textura (regra 14): item -> WorldStaticModel -> model (mesh, texture, scale) -> models_X + textures.
Grava assets/pz/itens/<Categoria>.js ({mesh, tex}; idx = n de vértices) + itens/_index.js; o catálogo e o PZ.addModelos() carregam o lote da categoria sob demanda (fora do models.js).
Tamanho real = maior lado nativo x scale do jogo x K (K = 5/128, calibrado em 16 itens de tamanho conhecido: erro típico < 20%).
Frente objetos (15/12): entram também literature.txt (sementes, recordações e lixo de papel; livro/revista seguem fora), map.txt (mapa dobrado),
clothing.txt só nas categorias Memento e WaterContainer (o resto é da frente de roupas), Appearance (maquiagem), a malha da MÃO de cada item
(StaticModel / StaticModelOn / WeaponSprite / *ByIndex, nome com " (na mão)") e as variantes que o jogo monta pelo sufixo do model script
(Rotten, Cooked, Burnt, _Fluid: ItemModelRenderer / ModelKey). A malha da mão usa, dos fatores do jogo, o que mais aproxima do tamanho do item no chão.
Uso (de projeto/): python pipeline/pz/add_itens.py "<...>/ProjectZomboid/media" [--listar] [--so modelo ... [--refazer]]   (padrão: só acrescenta o que falta; --listar não grava)
Depois de acrescentar item: rodar pipeline/pz/pose_jogo.py (a pose de chão e de mão do jogo; o "deitar pelo eixo mais fino" daqui é só a base)."""
import sys, os, re, json, base64, csv, hashlib, math
sys.path.insert(0, os.path.dirname(__file__)); import convert
from fbxbin import fbx_bin
HERE = os.path.dirname(os.path.abspath(__file__)); PZ = os.path.join(HERE, '..', '..', 'assets', 'pz'); REPO = os.path.join(HERE, '..', '..', '..')
K = 5 / 128
ROT_REV = {l.strip() for l in open(os.path.join(HERE, 'rotacao_0712.txt'), encoding='utf8') if l.strip() and not l.startswith('#')} if os.path.exists(os.path.join(HERE, 'rotacao_0712.txt')) else set()
ARQS = ('normal.txt', 'container.txt', 'drainable.txt', 'weapon.txt', 'radio.txt', 'alarmclock.txt', 'key.txt', 'weaponpart.txt', 'moveable.txt', 'food.txt', 'literature.txt', 'map.txt', 'clothing.txt')
SO_CAT = {'clothing.txt': {'Memento', 'WaterContainer'}}   # desses arquivos só entram estas categorias (roupa no chão = add_roupas.py)
FORA = {'SkillBook', 'Literature', 'RecipeResource', 'Hidden', 'Clothing', 'ZedDmg', 'Wound', 'Accessory'}   # roupa, livros/revistas e ferimentos não são objetos 3D de cena
ROUPA = {}   # modelo -> ClothingItem do item (textura de quem não tem texture no model)
ARMA = set()   # modelos que vieram do WeaponSprite (malha da mão)
MAO = {}   # malha da mão (StaticModel/WeaponSprite de item que também tem malha de chão) -> WorldStaticModel do mesmo item (referência de tamanho)
SUFIXOS = (('Rotten', ' (Podre)'), ('Cooked', ' (Cozido)'), ('Burnt', ' (Queimado)'), ('_Fluid', ' (com líquido)'))   # variantes que o jogo monta pelo nome do model script
# livro e revista liberados pelo Bruno (22/12, EP63/64/72): só os modelos desta lista entram; episódio que precisar de outro acrescenta aqui (nome None = o do item)
LIBERADOS = {'Magazine': 'Revista', 'MagazineGround': 'Revista', 'SurvivalMag1': None, 'BookBrown': 'Livro de Habilidade Marrom (Carpintaria, Manutenção)', 'BookBrown_Ground': 'Livro de Habilidade Marrom (Carpintaria, Manutenção), aberto', 'BookClosedBrown_Ground': 'Livro de Habilidade Marrom (Carpintaria, Manutenção), fechado'}
FORA_MODELO = re.compile(r'^(Magazine|SeedPacket|BookClosed|BookHand|BookOpen|Book$|DeadRat)', re.I)


def modelos(media):
    sc = {}
    for root, _, fs in os.walk(os.path.join(media, 'scripts')):
        for f in fs:
            if not f.endswith('.txt'): continue
            t = open(os.path.join(root, f), encoding='utf8', errors='ignore').read()
            for n, b in re.findall(r'\bmodel\s+(\w+)\s*\{(.*?)\}', t, re.S):
                m = re.search(r'mesh\s*=\s*([^,\s]+)', b); s = re.search(r'scale\s*=\s*([\d.]+)', b); x = re.search(r'texture\s*=\s*([^,\s]+)', b)
                if m: sc.setdefault(n, (m.group(1), x.group(1) if x else None, float(s.group(1)) if s else 1.0))
    return sc


def itens(media):
    nomes = {}
    tsv = os.path.join(REPO, 'referencias', 'dados-do-jogo', 'itens.tsv')
    if os.path.exists(tsv):
        for r in csv.DictReader(open(tsv, encoding='utf8'), delimiter='\t'): nomes[r['id'].split('.')[-1]] = r['nome_ptbr']
    out = {}; mao = []
    lista = lambda b, ch: [v for v in re.split(r'[;\s]+', (re.search(r'\b' + ch + r'\s*=\s*([^,\n]+)', b) or [0, ''])[1].strip()) if v and v != 'null']
    for f in ARQS:
        p = os.path.join(media, 'scripts', 'generated', 'items', f)
        if not os.path.exists(p): continue
        for n, b in re.findall(r'\bitem\s+(\w+)\s*\{(.*?)\n    \}', open(p, encoding='utf8', errors='ignore').read(), re.S):
            dc = re.search(r'DisplayCategory\s*=\s*(\w+)', b); wm = re.search(r'\bWorldStaticModel\s*=\s*(\w+)', b); cat = dc.group(1) if dc else ''
            ci = re.search(r'ClothingItem\s*=\s*(\w+)', b)
            if wm and ci: ROUPA.setdefault(wm.group(1), ci.group(1))
            if f in SO_CAT and cat not in SO_CAT[f]: continue
            if wm and cat not in FORA and not FORA_MODELO.match(wm.group(1)): out.setdefault(wm.group(1), (n, cat, nomes.get(n, n)))
            for v, chao in ((wm.group(1) if wm else None, 1), *((x, 0) for x in lista(b, 'StaticModel'))):
                if v in LIBERADOS and chao: out.setdefault(v, (n, cat, LIBERADOS[v] or nomes.get(n, n)))
                elif v in LIBERADOS: mao.append((v, n, cat, wm.group(1) if wm else None, False, None))
            if cat in FORA: continue
            for v in lista(b, 'WorldStaticModelsByIndex'):   # variações do mesmo item no chão (carteiras, chaveiros, cereais)
                if not FORA_MODELO.match(v): out.setdefault(v, (n, cat, nomes.get(n, n)))
            # frente mega-objetos (11/12): arma sem WorldStaticModel = o jogo põe no chão a malha da mão (WeaponSprite / WeaponSpritesByIndex, ItemModelRenderer)
            ws = lista(b, 'WeaponSprite') + lista(b, 'WeaponSpritesByIndex')
            if not wm:
                for v in ws: out.setdefault(v, (n, cat, nomes.get(n, n))); ARMA.add(v)
            # frente objetos (15/12): a malha da mão do item que também tem malha de chão entra à parte, com " (na mão)"
            for v in ws + lista(b, 'StaticModel') + lista(b, 'StaticModelOn') + lista(b, 'StaticModelsByIndex'):
                if (not wm or v != wm.group(1)) and not FORA_MODELO.match(v): mao.append((v, n, cat, wm.group(1) if wm else None, v in ws, ci.group(1) if ci else None))
            for p in re.findall(r'ModelWeaponPart\s*=\s*([^,\n]+)', b):   # peça montada na arma (item modelo attachment attachment): mira, lanterna
                pi, pm = p.split()[:2]; out.setdefault(pm, (pi, 'WeaponPart', nomes.get(pi, pi) + ' (na arma)'))
    for v, n, cat, wm, arma, ci in mao:   # depois dos de chão: malha que já é o chão de algum item fica com o nome dele
        if v in out: continue
        out[v] = (n, cat, (LIBERADOS.get(v) or nomes.get(n, n)) + ' (na mão)')
        if wm: MAO[v] = wm
        if arma: ARMA.add(v)
        if ci: ROUPA.setdefault(v, ci)
    for mod, (n, c, nome) in list(out.items()):   # variante com model script próprio (Apple_GroundRotten, FishFilletCooked, Mug_Fluid): só entra se o script existir
        for suf, rot in SUFIXOS:
            if not mod.endswith(suf) and mod + suf not in out:
                out[mod + suf] = (n, c, nome + rot)
                if mod in MAO: MAO[mod + suf] = MAO[mod]
                if mod in ARMA: ARMA.add(mod + suf)
    return out


def fator(media, mesh, sc):
    """malha .fbx com scale <= 0.012 no script do jogo (bagas, latas, armações...): o fbx está em cm, então o tamanho real é nativo x scale (metros).
    O K abaixo foi calibrado em malhas .x; nelas o scale 0.01 deixava o objeto com ~2 mm (prévia vazia, revisão 07/12)."""
    fbx = any(os.path.exists(os.path.join(media, 'models_X', mesh + e)) for e in ('.fbx', '.FBX'))
    return sc if (fbx and sc <= 0.012) else sc * K


def carrega(media, mesh):
    for ext in ('.fbx', '.FBX', '.x', '.X'):
        p = os.path.join(media, 'models_X', mesh + ext)
        if os.path.exists(p): break
    else: return None
    cab = open(p, 'rb').read(24)
    if p.lower().endswith('.x'): d = convert.mesh(p, static=True); return d if isinstance(d, dict) else d[0]
    return fbx_bin(p, None, 'auto') if cab.startswith(b'Kaydara') else convert.fbx(p, None)


def textura(media, tx, mesh, roupa=None):
    # frente mega-objetos (11/12): arma da mão usa a textura com o caminho da malha (weapons/2handed/Katana); model sem texture de item de roupa
    # (ALICE no chão) usa a do ClothingItem (clothing/clothingItems/<X>.xml, textureChoices / m_BaseTextures), como o jogo
    if roupa:
        x = os.path.join(media, 'clothing', 'clothingItems', roupa + '.xml')
        if os.path.exists(x) and not tx:
            for c in re.findall(r'<(?:textureChoices|m_BaseTextures)>([^<]+)<', open(x, encoding='utf-8-sig', errors='ignore').read()):
                p = os.path.join(media, 'textures', c.strip().replace(chr(92), '/') + '.png')
                if os.path.exists(p): return p
    # revisão 17/12 (Jose: tigela "textura errada"): model sem texture com malha fora de WorldItems/ (a da mão) usa o desenho da própria malha antes do do chão
    proprio = os.path.join(media, 'textures', mesh + '.png')
    if not tx and not mesh.lower().startswith('worlditems') and os.path.exists(proprio): return proprio
    for c in ([tx] if tx else []) + ['WorldItems/' + os.path.basename(mesh), os.path.basename(mesh), mesh]:
        for d in ('', 'WorldItems/'):
            p = os.path.join(media, 'textures', d, c + '.png') if d == '' else os.path.join(media, 'textures', c + '.png')
            if os.path.exists(p): return p
        p = os.path.join(media, 'textures', c + '.png')
        if os.path.exists(p): return p
    return None


def acerta(media, d, mesh, sc, arma=False, alvo=None):
    """malha crua do jogo -> objeto do catálogo: caixa, deitar pelo eixo fino, chão em y = 0, tamanho real (metros). alvo = maior lado (m) do item no chão."""
    if 'ext' not in d:   # malha .x estática: caixa a partir dos vértices, apoiada no chão e centrada (como o fbx)
        P = [d['pos'][i::3] for i in range(3)]; mn = [min(a) for a in P]; mx = [max(a) for a in P]; d['ext'] = [mx[i] - mn[i] for i in range(3)]
        d['pos'] = [v - ((mn[i % 3] + mx[i % 3]) / 2 if i % 3 != 1 else mn[1]) for i, v in enumerate(d['pos'])]; d['idx'] = d.get('idx') or list(range(len(d['pos']) // 3))
    # objeto fino (lâmina, fatia, pacote) que o jogo modelou "de pé": deita pelo eixo mais fino, como fica no chão (o eixo vertical passa a ser o mais fino)
    ex, ey, ez = d['ext']
    # revisão 07/12: todo objeto novo deita pelo eixo mais fino quando ele é < 75% do lado médio (nos 230 aprovados, 188 já estão assim e só 10 violariam a regra;
    # 'Virado para o lado errado' foi a anotação mais comum). rotacao_0712.txt = os anotados que foram refeitos com ela
    meio = sorted((ex, ey, ez))[1]
    if d.pop('zup', False):   # FBX é destro (Blender): o render inverte o x (scale -1, feito para o .x do jogo), então o x entra já invertido e o texto da lata/garrafa sai legível
        d['pos'] = [-v if i % 3 == 0 else v for i, v in enumerate(d['pos'])]; d['nrm'] = [-v if i % 3 == 0 else v for i, v in enumerate(d['nrm'])]   # revisão 08/12: FBX Z-up com a base em z=0 já foi posto de pé pelo fbxbin (a pose do jogo manda); a regra do eixo fino fica só para o resto (.x, fbx sem base marcada)
    elif min(ex, ez) < ey and (min(ex, ez) < .3 * max(ex, ey, ez) or min(ex, ez) < .75 * meio):
        if ez <= ex: d['pos'] = [v for i in range(0, len(d['pos']), 3) for v in (d['pos'][i], d['pos'][i + 2], -d['pos'][i + 1])]; d['nrm'] = [v for i in range(0, len(d['nrm']), 3) for v in (d['nrm'][i], d['nrm'][i + 2], -d['nrm'][i + 1])]; d['ext'] = [ex, ez, ey]
        else: d['pos'] = [v for i in range(0, len(d['pos']), 3) for v in (d['pos'][i + 1], -d['pos'][i], d['pos'][i + 2])]; d['nrm'] = [v for i in range(0, len(d['nrm']), 3) for v in (d['nrm'][i + 1], -d['nrm'][i], d['nrm'][i + 2])]; d['ext'] = [ey, ex, ez]
        ys = d['pos'][1::3]; mn = min(ys); d['pos'] = [v - mn if i % 3 == 1 else v for i, v in enumerate(d['pos'])]   # apoia no chão
    f = fator(media, mesh, sc)
    _raw = max(d['ext'])   # revisão 08/12: malha .x com scale 1.0 (latas, garrafas) ficava com 2-9 mm pelo K; se o tamanho NATIVO (raw x scale, em metros) é plausível (3-45 cm) e com o K some (< 3 cm), vale o nativo
    if _raw * f < .03 and .03 <= _raw * sc <= .45: f = sc
    if arma and .2 <= _raw * sc * 1.94 <= 2.5: f = sc * 1.94   # malha da mão (11/12): feita na escala do personagem (1,94 = a do PZ.weapon); fora do plausível fica o K
    if alvo:   # malha da mão de item que tem malha de chão (15/12): dos fatores do jogo (o padrão, escala do personagem 1,94, nativo, K), o que mais aproxima do tamanho do chão
        f = min((f, sc * 1.94, sc, sc * K), key=lambda c: abs(math.log(max(_raw * c, 1e-6) / alvo)))
    d['pos'] = [round(x * f, 3) for x in d['pos']]; d['nrm'] = [round(x, 2) for x in d['nrm']]; d['uv'] = [round(x, 3) for x in d['uv']]; d['ext'] = [round(x * f, 3) for x in d['ext']]
    n = len(d['pos']) // 3; ix = d.get('idx')
    # idx = 0..n-1 (sem índice): guarda só n; PZ.addModelos expande. Malha .x indexada (latas, garrafas, talheres, rádios) guarda a lista:
    # antes o índice era jogado fora e os triângulos ligavam vértices errados ("elementos bugados", revisão 09/12)
    d['frame'] = None; d['idx'] = ix if isinstance(ix, list) and ix != list(range(n)) else n
    return d


if __name__ == '__main__':
    media = sys.argv[1].rstrip('/' + chr(92)); so = sys.argv[sys.argv.index('--so') + 1:] if '--so' in sys.argv else None
    if '--nao-aprovados' in sys.argv:   # refaz com as regras de hoje TODO objeto que o Jose ainda não aprovou na Central (aprovado nunca é tocado); precisa de SUPABASE_SECRET_KEY
        sys.path.insert(0, os.path.join(REPO, 'ferramentas')); import catalogo_aviso as _A
        _st, _o = _A.status_central()
        if _o != 'central': sys.exit('precisa da Central (SUPABASE_SECRET_KEY) para saber o que está aprovado: ' + str(_o))
        _ap = {k[7:] for k, x in _st.items() if k.startswith('objeto.') and x['etapa'] == 'aprovado'}
        print('Central: %d itens, %d objetos aprovados (intocados)' % (len(_st), len(_ap)))
        so = [m for m in itens(media) if m.lower() not in _ap]; sys.argv += ['--refazer']
    REFAZER = '--refazer' in sys.argv; so = [x for x in so if x != '--refazer'] if so else so   # --refazer: refaz os de --so mesmo que já estejam no lote
    MS, IT = modelos(media), itens(media)
    s = open(os.path.join(PZ, 'models.js'), encoding='utf8').read(); base = json.loads(s[s.index('{'):s.rindex('}') + 1])['mesh']
    DIR = os.path.join(PZ, 'itens'); os.makedirs(DIR, exist_ok=True)
    ler = lambda p: json.loads(open(p, encoding='utf8').read().split('export default', 1)[1].rsplit(';', 1)[0]) if os.path.exists(p) else None
    IDX = ler(os.path.join(DIR, '_index.js')) or {}   # chave -> {cat, nome}: o catálogo acha o arquivo (lote) de cada objeto por aqui
    SH = {}   # categoria -> {mesh, tex}
    def lote(c):
        if c not in SH: SH[c] = ler(os.path.join(DIR, c + '.js')) or {'mesh': {}, 'tex': {}}
        return SH[c]
    RO = {}   # lotes lidos só para medir (não são regravados)
    def alvo(mod):
        w = (MAO.get(mod) or '').lower()
        if not w: return None
        if w in base: return max(base[w]['ext']) if base[w].get('ext') else None
        for L in SH.values():
            if w in L['mesh']: return max(L['mesh'][w]['ext'])
        c = IDX.get(w, {}).get('cat')
        if not c: return None
        if c not in RO: RO[c] = ler(os.path.join(DIR, c + '.js')) or {'mesh': {}}
        return max(RO[c]['mesh'][w]['ext']) if w in RO[c]['mesh'] else None
    sem = {'sem textura': [], 'erro': [], 'sem malha': []}; novos = 0
    if '--listar' in sys.argv or '--lista' in sys.argv:   # só mostra o que falta, por categoria (não grava)
        falta = {}
        for mod, (item, cat, nome) in sorted(IT.items()):
            if mod.lower() in base or mod.lower() in IDX or mod not in MS: continue
            falta.setdefault(cat or 'Outros', []).append(mod)
        for c, v in sorted(falta.items()): print('%-22s %4d  %s' % (c, len(v), ' '.join(v[:10]) + (' ...' if len(v) > 10 else '')))
        print('faltam', sum(len(v) for v in falta.values()), '| no catálogo', len(IDX)); sys.exit()
    for mod, (item, cat, nome) in sorted(IT.items(), key=lambda x: (x[0] in MAO, x[0])):   # os de chão primeiro: a malha da mão mede o chão do mesmo item
        k = mod.lower(); cat = cat or 'Outros'
        if k in base or (k in IDX and not (so and REFAZER)) or (so and mod not in so): continue
        if mod not in MS: continue   # variante/peça sem model script
        mesh, tx, sc = MS[mod]; png = textura(media, tx, mesh, ROUPA.get(mod))
        if not png: sem['sem textura'].append(mod); continue
        try: d = carrega(media, mesh)
        except Exception as e: sem['erro'].append((mod, str(e)[:50])); continue
        if not d: sem['sem malha'].append(mod); continue
        d = acerta(media, d, mesh, sc, mod in ARMA, alvo(mod))
        L = lote(cat); L['mesh'][k] = d; L['tex'][k] = 'data:image/png;base64,' + base64.b64encode(open(png, 'rb').read()).decode(); IDX[k] = {'cat': cat, 'nome': nome, 'h': hashlib.md5((json.dumps(d, sort_keys=True) + L['tex'][k]).encode()).hexdigest()[:12]}; novos += 1   # h = impressão da malha+textura (o catálogo lê só o índice, sem baixar o LFS)
    for c, L in SH.items(): open(os.path.join(DIR, c + '.js'), 'w', encoding='utf8', newline='').write('export default ' + json.dumps(L, separators=(',', ':')) + ';' + chr(10))
    open(os.path.join(DIR, '_index.js'), 'w', encoding='utf8', newline='').write('export default ' + json.dumps(IDX, separators=(',', ':'), ensure_ascii=False) + ';' + chr(10))
    pequenos = [k for c, L in SH.items() for k, d in L['mesh'].items() if max(d['ext']) < .03 and (not so or any(k == m.lower() for m in so))]
    if pequenos: print('  CONFERIR tamanho (< 3 cm):', ' '.join(sorted(pequenos)[:40]))   # ver também: python pipeline/pz/checar_itens.py
    print('novos', novos, '| total', len(IDX), '| lotes', {c: os.path.getsize(os.path.join(DIR, c + '.js')) // 1024 for c in SH}); [print(' ', k, len(v), v[:8]) for k, v in sem.items()]
