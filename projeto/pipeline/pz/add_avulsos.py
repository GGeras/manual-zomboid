#!/usr/bin/env python3
"""add_avulsos.py — malhas ORIGINAIS do jogo que NENHUM item cita (regra 14): pedras, cristais, bigorna, cabeças de ferramenta, peças de carro,
armadilhas, presentes, peixe na mão por tamanho, armas antigas. Rodar DEPOIS do add_itens.py (ele traz tudo o que um item cita).
Grava o lote assets/pz/itens/Avulso.js ({mesh, tex}) + itens/_index.js (cat 'Avulso'); o catálogo mostra como objeto.<chave>.
Dois grupos:
  A. model script sem item (media/scripts: mesh, texture, scale) com a malha em models_X/WorldItems, models_X/weapons ou na raiz de models_X:
     tamanho pelo scale do script, com a mesma conta do add_itens.py (acerta). Chave = nome do model script em minúsculas.
  B. arquivo de malha em WorldItems/weapons que nenhum model script cita, com textura de mesmo nome em media/textures: o jogo não dá o scale;
     (ou a única de nome igual a menos de maiúsculas e '_'); vale o scale do model script "irmão" (mesma pasta, nome que começa igual) ou, sem irmão, o scale mais comum da pasta/extensão no jogo.
     São os de tamanho ESTIMADO (saem marcados com `est` no índice e na lista). Chave = nome do arquivo em minúsculas (com a pasta se já existir).
Ficam de fora (o --listar diz quais e por quê): roupa no chão (WorldItems/Clothing e *_Ground de roupa: add_roupas.py), clarão de tiro
(weapons/firearm/fx: frente fx-tiro), livro/revista/caderno (decisão do dono), arquivo de teste, o que o add_worlditems.py já trouxe, sem textura.
Uso (de projeto/): python -X utf8 pipeline/pz/add_avulsos.py "<...>/ProjectZomboid/media" [--listar] [--so chave ...] [--refazer]   (padrão: só acrescenta o que falta)"""
import sys, os, re, json, base64, hashlib, collections
sys.path.insert(0, os.path.dirname(__file__)); import add_itens as A, add_worlditems as W
PZ = A.PZ; DIR = os.path.join(PZ, 'itens'); CAT = 'Avulso'
PASTAS = ('WorldItems', 'weapons')
FORA_PASTA = (('worlditems/clothing/', 'roupa no chão (add_roupas.py)'), ('weapons/firearm/fx/', 'clarão de tiro (frente fx-tiro)'))
FORA_PASTA_B = (('weapons/firearm/', 'arma de fogo antiga ou já montada com acessório, sem model script (a atual já está no catálogo; no B42 o acessório é peça à parte)'),)
FORA_NOME = ((re.compile(r'^(Book|Magazine|Notebook|Diary|Journal|ComicBook|Newspaper)', re.I), 'livro/revista/caderno (fora por decisão do dono)'),
             (re.compile(r'_test\d*$', re.I), 'arquivo de teste'),
             (re.compile(r'^(BunnyEars_Ground|BunnyOutfit_Ground|Underwear\d|WeddingJacket_Ground|Holster)$', re.I), 'roupa no chão (add_roupas.py)'))
EXT = ('.fbx', '.FBX', '.x', '.X')
ler = lambda p: json.loads(open(p, encoding='utf8').read().split('export default', 1)[1].rsplit(';', 1)[0]) if os.path.exists(p) else None


def arquivos(media):
    """malhas de WorldItems e weapons (+ raiz de models_X): caminho sem extensão em minúsculas -> (caminho real sem extensão, extensão)."""
    out = {}
    for pasta in PASTAS:
        for root, _, fs in os.walk(os.path.join(media, 'models_X', pasta)):
            for f in fs:
                b, e = os.path.splitext(f)
                if e in EXT: r = os.path.relpath(os.path.join(root, b), os.path.join(media, 'models_X')).replace(chr(92), '/'); out[r.lower()] = (r, e.lower())
    for f in os.listdir(os.path.join(media, 'models_X')):
        b, e = os.path.splitext(f)
        if e in EXT: out.setdefault(b.lower(), (b, e.lower()))
    return out


def citados(media):
    """todo model script citado por QUALQUER item do jogo (qualquer arquivo e categoria) + as variantes por sufixo: o que sobra é avulso de verdade.
    Item que o add_itens.py deixa fora por categoria (roupa, acessório, livro, Hidden) não entra aqui como avulso."""
    out = set(); d = os.path.join(media, 'scripts', 'generated', 'items')
    for f in os.listdir(d):
        t = open(os.path.join(d, f), encoding='utf8', errors='ignore').read()
        for ch, v in re.findall(r'\b(WorldStaticModel|StaticModel|StaticModelOn|WeaponSprite|WorldStaticModelsByIndex|StaticModelsByIndex|WeaponSpritesByIndex|ModelWeaponPart|VehiclePartModel)\s*=\s*([^,\n]+)', t):
            out.update(x for x in re.split(r'[;\s]+', v.strip()) if x)
    for m in list(out): out.update(m + suf for suf, _ in A.SUFIXOS)
    return out


_TX = {}
def textura_parecida(media, mesh):
    """malha sem textura de mesmo nome: a ÚNICA textura da pasta irmã (textures/WorldItems, textures/weapons/<pasta>) cujo nome só difere em
    maiúsculas, '_' ou espaço (LightBulbBlue.fbx -> LightBulb_Blue.png). Duas candidatas = não escolhe."""
    pasta = os.path.dirname(mesh); norm = lambda x: re.sub(r'[_\s-]', '', x.lower())
    if pasta not in _TX:
        _TX[pasta] = collections.defaultdict(list); d = os.path.join(media, 'textures', pasta)
        for f in (os.listdir(d) if os.path.isdir(d) else []):
            if f.lower().endswith('.png'): _TX[pasta][norm(f[:-4])].append(os.path.join(d, f))
    c = _TX[pasta].get(norm(os.path.basename(mesh)), [])
    return c[0] if len(c) == 1 else None


def motivo_fora(mesh):
    m = mesh.lower() + ('' if '/' in mesh else '')
    for pre, por in FORA_PASTA:
        if (m + '/').startswith(pre) or m.startswith(pre): return por
    for rx, por in FORA_NOME:
        if rx.search(os.path.basename(mesh)): return por
    return None


def levantar(media):
    """-> (A: [(chave, nome, mesh, tx, sc, arma)], B: [(chave, nome, mesh, None, sc, arma, origem do scale)], fora: [(o quê, motivo)])"""
    MS, CIT = A.modelos(media), citados(media); ARQ = arquivos(media)
    s = open(os.path.join(PZ, 'models.js'), encoding='utf8').read(); base = json.loads(s[s.index('{'):s.rindex('}') + 1])['mesh']
    IDX = ler(os.path.join(DIR, '_index.js')) or {}
    tem = lambda k: k in base or (k in IDX and IDX[k].get('cat') != CAT)
    limpa = lambda m: m.replace(chr(92), '/').split('|')[0]
    ga, gb, fora = [], [], []
    citadas = collections.defaultdict(list)   # arquivo (minúsculas) -> model scripts que o usam
    for n, (mesh, tx, sc) in MS.items(): citadas[limpa(mesh).lower()].append(n)
    for n, (mesh, tx, sc) in sorted(MS.items()):
        m = limpa(mesh); ml = m.lower()
        if ml not in ARQ or n in CIT or tem(n.lower()): continue   # fora das pastas desta frente (Skinned, vehicles, IsoObject), citado por item ou já no catálogo
        por = motivo_fora(ARQ[ml][0])
        if por: fora.append((n, por)); continue
        ga.append((n.lower(), n, ARQ[ml][0], tx, sc, ml.startswith('weapons/') or '/' not in ml))
    # B: arquivo sem model script
    modal = collections.defaultdict(collections.Counter); irmaos = collections.defaultdict(list)
    for n, (mesh, tx, sc) in MS.items():
        ml = limpa(mesh).lower()
        if ml in ARQ: modal[(os.path.dirname(ml), ARQ[ml][1])][sc] += 1; irmaos[os.path.dirname(ml)].append((os.path.basename(ml), sc))
    ja_wi = {('worlditems/' + v[0]).lower() for v in W.ITENS.values()}
    chaves = {a[0] for a in ga}
    for ml, (real, e) in sorted(ARQ.items()):
        if ml in citadas or '/' not in ml: continue   # raiz sem script: sobra do B41, fora desta frente (o --listar mostra)
        por = motivo_fora(real) or ('já trazido pelo add_worlditems.py' if ml in ja_wi else None) or next((q for pre, q in FORA_PASTA_B if ml.startswith(pre)), None)
        if por: fora.append((real + e, por)); continue
        pasta, b = os.path.dirname(ml), os.path.basename(ml)
        ir = sorted(((len(os.path.commonprefix([b, ib])), s2, ib) for ib, s2 in irmaos[pasta] if len(os.path.commonprefix([b, ib])) >= max(5, min(len(b), len(ib)) - 3) and (b.startswith(ib) or ib.startswith(b))), reverse=True)
        if ir: sc, origem = ir[0][1], 'irmão ' + ir[0][2]
        elif modal[(pasta, e)]: sc = modal[(pasta, e)].most_common(1)[0][0]; origem = 'scale mais comum de ' + pasta + e
        else: fora.append((real + e, 'sem scale de referência na pasta')); continue
        k = b if (b not in chaves and not tem(b) and b not in MSL(MS)) else re.sub(r'[^a-z0-9_]', '_', ml)
        chaves.add(k); gb.append((k, os.path.basename(real), real, None, sc, ml.startswith('weapons/'), origem))
    raiz = sorted(real + e for ml, (real, e) in ARQ.items() if '/' not in ml and ml not in citadas)
    return ga, gb, fora, raiz, base, IDX


_msl = {}
def MSL(MS):
    if not _msl: _msl.update({k.lower(): 1 for k in MS})
    return _msl


if __name__ == '__main__':
    media = sys.argv[1].rstrip('/' + chr(92)); so = [x for x in sys.argv[sys.argv.index('--so') + 1:] if not x.startswith('--')] if '--so' in sys.argv else None
    REFAZER = '--refazer' in sys.argv
    ga, gb, fora, raiz, base, IDX = levantar(media)
    if '--listar' in sys.argv:
        print('A. model script sem item: %d' % len(ga)); print('  ' + ' '.join(a[1] for a in ga))
        print('B. arquivo sem model script (tamanho estimado): %d' % len(gb)); print('  ' + ' '.join('%s[%s]' % (b[2], b[4]) for b in gb))
        c = collections.Counter(p for _, p in fora); print('FORA: %d' % len(fora))
        for por, n in c.most_common(): print('  %-48s %3d  %s' % (por, n, ' '.join(x for x, p in fora if p == por)))
        print('raiz de models_X sem model script (sobra do B41, fora desta frente): %d' % len(raiz)); print('  ' + ' '.join(raiz))
        print('no lote Avulso:', sum(1 for v in IDX.values() if v.get('cat') == CAT)); sys.exit()
    L = ler(os.path.join(DIR, CAT + '.js')) or {'mesh': {}, 'tex': {}}; sem = collections.defaultdict(list); novos = 0
    for it in ga + gb:
        k, nome, mesh, tx, sc, arma = it[:6]; est = it[6] if len(it) > 6 else None
        if (so and k not in so) or (k in L['mesh'] and not (so and REFAZER) and not (REFAZER and not so)): continue
        png = A.textura(media, tx, mesh)
        if not png: png = textura_parecida(media, mesh)
        if not png: sem['sem textura'].append(nome); continue
        try: d = A.carrega(media, mesh)
        except Exception as e: sem['erro'].append('%s (%s)' % (nome, str(e)[:40])); continue
        if not d or not d.get('pos'): sem['sem malha'].append(nome); continue
        d = A.acerta(media, d, mesh, sc, arma)
        if not (.005 <= max(d['ext']) <= 6): sem['tamanho fora do plausível'].append('%s (%.3f m)' % (nome, max(d['ext']))); continue
        L['mesh'][k] = d; L['tex'][k] = 'data:image/png;base64,' + base64.b64encode(open(png, 'rb').read()).decode()
        IDX[k] = {'cat': CAT, 'nome': nome, 'h': hashlib.md5((json.dumps(d, sort_keys=True) + L['tex'][k]).encode()).hexdigest()[:12]}
        if est: IDX[k]['est'] = est   # tamanho estimado: o jogo não tem model script para esta malha
        novos += 1; print('%-44s %s %s%s' % (k, d['ext'], os.path.relpath(png, os.path.join(media, 'textures')).replace(chr(92), '/'), '  ~' + est if est else ''))
    open(os.path.join(DIR, CAT + '.js'), 'w', encoding='utf8', newline='').write('export default ' + json.dumps(L, separators=(',', ':')) + ';' + chr(10))
    open(os.path.join(DIR, '_index.js'), 'w', encoding='utf8', newline='').write('export default ' + json.dumps(IDX, separators=(',', ':'), ensure_ascii=False) + ';' + chr(10))
    print('novos', novos, '| no lote', len(L['mesh']), '| índice', len(IDX), '| KB', os.path.getsize(os.path.join(DIR, CAT + '.js')) // 1024)
    for t, v in sem.items(): print(' ', t, len(v), ' '.join(v))
