#!/usr/bin/env python3
"""add_fx.py — efeitos ORIGINAIS do jogo para o catálogo (frente "fx-tiro" de catalogo/frentes-faltantes.md; regra 14: malha + textura do jogo).
  clarão de tiro  media/models_X/weapons/firearm/fx/muzzle_flash_*.fbx (16 malhas) + media/textures/weapons/firearm/fx/muzzle_flash_00..05.png
                  -> lote assets/pz/itens/Fx.js ({mesh: fx_muzzle_flash_<nome>, tex: fx_muzzle_flash_0N}), lido por PZ.addModelos
  traçante        media/effects/bullet_tracer_effect_<calibre>.txt (8 arquivos, todos os campos) -> assets/pz/fx/_index.js (tracantes)
  pedaços         media/gibs/Giblet_0N_F.png (6) -> assets/pz/fx/gibs/*.png (cópia) + lista no índice
  quem usa o quê  scripts/generated/items/weapon.txt (MuzzleFlashModelKey, AmmoType, WeaponSprite, ProjectileCount, ProjectileSpread),
                  scripts/generated/weapons/firearm/fx/muzzle_flash_models.txt (model -> mesh, scale) e o `attachment muzzle` (offset, rotate)
                  do modelo da arma (models_weapons.txt / models_items.txt / TEMPORARY_TESTING_new_items) -> assets/pz/fx/_index.js (armas, clarao)
Nome PT-BR da arma: lua/shared/Translate/PTBR/ItemName.json. Nada é inventado: campo que o jogo não tem fica null.

Como o jogo usa (lido no projectzomboid.jar; os números vão em `regras` do índice, com a classe de origem):
  - EffectsManager: o clarão é a malha do MuzzleFlashModelKey presa no attachment `muzzle` da arma, com UMA das 6 texturas sorteada
    (Rand.Next(6)), sem luz da cena (ignoreLighting), por no máximo 0,04 s; junto nasce uma luz (0.8, 0.8, 0.6) x força, raio 18, vida 6.
  - ProcessedAiScene.initMeshTransform: o FBX entra com a transformação do nó (aqui Lcl Scaling 1/36) -> a malha é gravada já nessa escala,
    na unidade do modelo da arma (a mesma das malhas w_* do models.js), com a origem na boca do cano (NÃO centraliza nem apoia no chão).
  - IsoBulletTracerEffects: arquivo = "bullet_tracer_effect_" + AmmoType com [.:] -> "_"; calibre sem arquivo usa o padrão do código.
  - IsoZombieGiblets / CombatManager.splash: Giblet_00 (tipo A, 3 quadros) e Giblet_01 (tipo B, 3 quadros).
Só acrescenta o que falta; --refazer refaz tudo desta frente. Não mexe no itens/_index.js (o lote Fx é carregado pelo projeto/extra/fx.js).
Uso (de projeto/): python -X utf8 pipeline/pz/add_fx.py "<...>/ProjectZomboid/media" [--listar] [--so <malha|calibre> ...] [--refazer]"""
import os, re, sys, json, base64, shutil
sys.path.insert(0, os.path.dirname(__file__)); import convert
HERE = os.path.dirname(os.path.abspath(__file__)); ASSETS = os.path.join(HERE, '..', '..', 'assets', 'pz')
LOTE = os.path.join(ASSETS, 'itens', 'Fx.js'); DIR_FX = os.path.join(ASSETS, 'fx'); INDICE = os.path.join(DIR_FX, '_index.js'); DIR_GIBS = os.path.join(DIR_FX, 'gibs')
MEDIA_PADRAO = 'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media'
_ler = lambda p: json.loads(open(p, encoding='utf8').read().split('export default', 1)[1].rsplit(';', 1)[0]) if os.path.exists(p) else None
_txt = lambda p: open(p, encoding='utf8', errors='replace').read() if os.path.exists(p) else ''
_grava = lambda p, o: open(p, 'w', encoding='utf8', newline='').write('export default ' + json.dumps(o, separators=(',', ':'), ensure_ascii=False) + ';\n')

# padrão do código para calibre sem arquivo em media/effects (IsoBulletTracerEffects$IsoBulletTracerEffectsConfigOptions.<init>)
TRACANTE_PADRAO = {'ProjectileRed': 1.0, 'ProjectileGreen': 0.84, 'ProjectileBlue': 0.53, 'ProjectileAlpha': 0.81, 'ProjectileLength': 0.2475,
                   'ProjectileStartThickness': 0.8982, 'ProjectileEndThickness': 0.9481, 'ProjectileFadeRate': 0.06,
                   'ProjectileTrailRed': 1.0, 'ProjectileTrailGreen': 0.84, 'ProjectileTrailBlue': 0.61, 'ProjectileTrailAlpha': 0.36, 'ProjectileTrailLength': 0.8982,
                   'ProjectileTrailStartThickness': 0.0499, 'ProjectileTrailEndThickness': 1.1477,
                   'ProjectilePathRed': 1.0, 'ProjectilePathGreen': 1.0, 'ProjectilePathBlue': 1.0, 'ProjectilePathAlpha': 0.44,
                   'ProjectilePathStartThickness': 0.01, 'ProjectilePathEndThickness': 0.55, 'ProjectilePathFadeRate': 0.86, 'ProjectilePathTime': 5.0,
                   'ProjectileSpeed': 1679.5799561}
# números do jar (classe.método), para o projeto/extra/fx.js reproduzir sem inventar
REGRAS = {
    'clarao': {'fonte': 'zombie/EffectsManager (startMuzzleFlash, initMuzzleFlashModel)', 'texturas': 6, 'duracao_s': 0.04, 'ignoraLuz': True,
               'luz': {'rgb': [0.8, 0.8, 0.6], 'raio': 18, 'vida': 6, 'forca': 'max(noite*0.8, [em sala: 1 - luz do ladrilho], 0.2)'}},
    'tracante': {'fonte': 'zombie/iso/objects/IsoBulletTracerEffects$Effect.render', 'avanco': 'timer*ProjectileSpeed/200 ladrilhos; timer += GameTime.getMultiplier()/1.6 por quadro',
                 'alfaCaminho': 'PathAlpha*(1 - frac*PathFadeRate)', 'alfaRastro': 'TrailAlpha*(1 - frac)', 'frac': 'avanco/alcance (0..1)',
                 'rastro': 'de (avanco - TrailLength) a avanco, só depois de avanco > TrailLength', 'projetil': 'de avanco a avanco + Length; no fim perde Alpha*FadeRate por quadro',
                 'mistura': 'aditiva (glBlendFunc 770, 1)', 'padrao': 'calibre sem arquivo usa o padrão do código (tracantePadrao)'},
    'gibs': {'fonte': 'zombie/CombatManager.splash + zombie/iso/objects/IsoZombieGiblets + zombie/iso/IsoPhysicsObject.update',
             'porNivelDeSangue': {'1': [0, 3], '2': [4, 5], '3': [7, 3], '4': [10, 2], '5': [15, 0]},   # [tentativas, 1 em N nasce; 0 = sempre]. 3 = padrão do switch
             'altura': 0.5, 'alturaNoChao': 0.2, 'velocidade': [1.5, 5.0], 'velocidadeEmpurrao': [0.0, 0.5], 'desvio': 0.2, 'invisivel': '2 em 3 (Rand.Next(3) != 0)',
             'cor': [0.5, 0.5, 0.5], 'alfa': '1 - clamp(tempo em s, 0, 1)', 'fisica30fps': {'atrito': 0.9, 'passo': 0.27, 'gravidade': 0.005, 'subida': 0.4, 'quique': 0.5},
             'manchaNoAr': '1 em 12 por quadro (IsoChunk.addBloodSplat)', 'tipos': {'A': 'Giblet_00 (3 quadros)', 'B': 'Giblet_01 (3 quadros)', 'Eye': 'Eyeball_00 (1 quadro; não está em media/gibs)'}},
}


def blocos(t, tipo):
    """[(nome, corpo)] dos blocos `tipo nome { ... }` de um script do jogo (chaves aninhadas contadas, sem regex guloso)."""
    out = []
    for m in re.finditer(r'\b' + tipo + r'\s+([\w\-]+)\s*\{', t):
        i = m.end(); n = 1
        while n and i < len(t): n += {'{': 1, '}': -1}.get(t[i], 0); i += 1
        out.append((m.group(1), t[m.end():i - 1]))
    return out


def campos(b):
    b = re.sub(r'\battachment\s+\w+\s*\{[^}]*\}', '', b)   # só os campos do próprio bloco
    return {k.strip(): v.strip() for k, v in re.findall(r'^\s*([\w:]+)\s*=\s*([^,\n]*),?', b, re.M)}


def boca(b):
    m = re.search(r'\battachment\s+muzzle\s*\{([^}]*)\}', b)
    if not m: return None
    c = campos(m.group(1)); f = lambda s: [float(x) for x in s.split()]
    return {'offset': f(c.get('offset', '0 0 0')), 'rotate': f(c.get('rotate', '0 0 0')), **({'scale': float(c['scale'])} if 'scale' in c else {})}


def malha_fbx(p):
    """FBX ASCII do clarão -> {pos, nrm, uv, idx(n), ext}: coordenadas do arquivo x Lcl Scaling do nó (como o jogo carrega), origem mantida."""
    t = open(p, encoding='latin1').read(); d = convert.fbx(p, bruto=True)
    m = re.search(r'"Lcl Scaling"[^\n]*?"A",\s*([-\d.e]+)\s*,\s*([-\d.e]+)\s*,\s*([-\d.e]+)', t[t.index('Model::'):]); s = [float(x) for x in m.groups()] if m else [1, 1, 1]   # o do nó da malha (o 1º do arquivo é o modelo-padrão das Definitions)
    P = d['pos'] * s; mn, mx = P.min(0), P.max(0)
    return {'pos': [round(float(v), 4) for v in P.flatten()], 'nrm': [round(float(v), 2) for v in d['nrm'].flatten()], 'uv': [round(float(v), 4) for v in d['uv'].flatten()],
            'idx': len(P), 'ext': [round(float(v), 4) for v in mx - mn], 'min': [round(float(v), 4) for v in mn], 'max': [round(float(v), 4) for v in mx], 'frame': None, 'tex': None}


def levantar(media):
    """lê os scripts do jogo: modelos de clarão, armas que atiram, traçantes e pedaços."""
    g = os.path.join(media, 'scripts', 'generated')
    clarao = {}
    for n, b in blocos(_txt(os.path.join(g, 'weapons', 'firearm', 'fx', 'muzzle_flash_models.txt')), 'model'):
        c = campos(b); clarao[n] = {'malha': 'fx_' + c['mesh'].split('/')[-1].lower(), 'arquivo': c['mesh'], 'escala': float(c.get('scale', 1)), 'texturaNoScript': c.get('texture')}
    modelos = {}
    fontes = [os.path.join(g, f) for f in ('models_weapons.txt', 'models_items.txt')]; tt = os.path.join(g, 'TEMPORARY_TESTING_new_items')
    fontes += [os.path.join(tt, f) for f in sorted(os.listdir(tt))] if os.path.isdir(tt) else []
    for f in fontes:
        for n, b in blocos(_txt(f), 'model'): modelos.setdefault(n, b)
    nomes = json.load(open(os.path.join(media, 'lua', 'shared', 'Translate', 'PTBR', 'ItemName.json'), encoding='utf8'))
    armas = {}
    itens = [os.path.join(g, 'items', 'weapon.txt')] + [f for f in fontes if 'TEMPORARY' in f]
    for f in itens:
        for n, b in blocos(_txt(f), 'item'):
            c = campos(b); k = c.get('MuzzleFlashModelKey')
            if not k or n in armas: continue
            sp = c.get('WeaponSprite'); mb = modelos.get(sp); cal = (c.get('AmmoType') or '').replace('base:', '') or None
            arq = 'bullet_tracer_effect_' + re.sub(r'[.:]', '_', c.get('AmmoType') or '') + '.txt'
            armas[n] = {'nome': nomes.get('Base.' + n), 'clarao': k, 'sprite': sp, 'malhaArma': campos(mb).get('mesh') if mb else None, 'boca': boca(mb) if mb else None,
                        'municao': cal, 'tracante': cal if os.path.exists(os.path.join(media, 'effects', arq)) else None,
                        'projeteis': int(c.get('ProjectileCount', c.get('Projectilecount', 1))), 'espalha': float(c['ProjectileSpread']) if 'ProjectileSpread' in c else None}
    tracantes = {}
    for f in sorted(os.listdir(os.path.join(media, 'effects'))):
        m = re.match(r'bullet_tracer_effect_base_(\w+)\.txt$', f)
        if not m: continue
        d = {}
        for l in open(os.path.join(media, 'effects', f), encoding='utf8', errors='replace'):
            l = l.strip()
            if l and not l.startswith('#') and '=' in l:
                k, v = l.split('=', 1)
                if k != 'Version': d[k] = float(v)
        tracantes[m.group(1)] = dict(d, arquivo='effects/' + f)
    gibs = {}
    for f in sorted(os.listdir(os.path.join(media, 'gibs'))):
        m = re.match(r'(Giblet_(\d\d))_(\d)\.png$', f)
        if m: gibs.setdefault({'00': 'A', '01': 'B'}.get(m.group(2), m.group(2)), []).append(f[:-4])
    return clarao, armas, tracantes, gibs


if __name__ == '__main__':
    a = sys.argv[1:]; so = set(); pos = []
    i = 0
    while i < len(a):
        if a[i] == '--so':
            i += 1
            while i < len(a) and not a[i].startswith('--'): so.add(a[i].lower()); i += 1
            continue
        if not a[i].startswith('--'): pos.append(a[i])
        i += 1
    media = (pos[0] if pos else MEDIA_PADRAO).rstrip('/\\'); refazer = '--refazer' in a; listar = '--listar' in a
    clarao, armas, tracantes, gibs = levantar(media)
    dm = os.path.join(media, 'models_X', 'weapons', 'firearm', 'fx'); dt = os.path.join(media, 'textures', 'weapons', 'firearm', 'fx')
    fbxs = sorted(f for f in os.listdir(dm) if f.lower().endswith('.fbx')); pngs = sorted(f for f in os.listdir(dt) if re.match(r'muzzle_flash_\d\d\.png$', f))
    L = _ler(LOTE) or {'mesh': {}, 'tex': {}}
    if listar:
        usados = {}
        for n, A in armas.items(): usados.setdefault(clarao.get(A['clarao'], {}).get('malha'), []).append(n)
        print('MALHAS de clarão (%d) | no lote | armas que usam' % len(fbxs))
        for f in fbxs: k = 'fx_' + f[:-4].lower(); print('  %-46s %-3s %s' % (k, 'sim' if k in L['mesh'] else 'NÃO', ', '.join(usados.get(k, [])) or '(nenhuma arma do weapon.txt)'))
        print('TEXTURAS (%d):' % len(pngs), ', '.join('fx_' + f[:-4] + ('' if 'fx_' + f[:-4] in L['tex'] else ' (falta)') for f in pngs))
        print('MODELOS de clarão do script (%d):' % len(clarao)); [print('  %-48s -> %s escala %s' % (k, v['malha'], v['escala'])) for k, v in clarao.items()]
        print('ARMAS (%d): item | nome | clarão | boca (offset / rotate) | munição -> traçante | projéteis' % len(armas))
        for n, A in armas.items(): print('  %-28s %-38s %-44s %s | %s -> %s | %s%s' % (n, A['nome'], A['clarao'], (A['boca'] or {}).get('offset'), A['municao'], A['tracante'] or 'padrão do código', A['projeteis'], ' espalha %s' % A['espalha'] if A['espalha'] else ''))
        print('TRAÇANTES (%d):' % len(tracantes), ', '.join(tracantes)); print('PEDAÇOS:', gibs); sys.exit()
    novos = 0; falhas = []
    for f in fbxs:
        k = 'fx_' + f[:-4].lower()
        if (so and k not in so and k[3:] not in so) or (k in L['mesh'] and not refazer): continue
        try: L['mesh'][k] = malha_fbx(os.path.join(dm, f)); novos += 1; print('%-46s tris %3d  caixa %s .. %s' % (k, L['mesh'][k]['idx'] // 3, L['mesh'][k]['min'], L['mesh'][k]['max']))
        except Exception as e: falhas.append((k, str(e)[:80]))
    for f in pngs:
        k = 'fx_' + f[:-4].lower()
        if (so and k not in so) or (k in L['tex'] and not refazer): continue
        L['tex'][k] = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(dt, f), 'rb').read()).decode(); novos += 1; print('%-46s textura' % k)
    os.makedirs(DIR_GIBS, exist_ok=True)
    for f in sorted(os.listdir(os.path.join(media, 'gibs'))):
        if f.lower().endswith('.png') and (refazer or not os.path.exists(os.path.join(DIR_GIBS, f))): shutil.copyfile(os.path.join(media, 'gibs', f), os.path.join(DIR_GIBS, f)); novos += 1; print('%-46s pedaço' % f)
    for k, v in clarao.items():
        if v['malha'] not in L['mesh']: falhas.append((k, 'malha do modelo ausente no lote: ' + v['malha']))
    for n, A in armas.items():
        if A['clarao'] not in clarao: falhas.append((n, 'MuzzleFlashModelKey sem model: ' + str(A['clarao'])))
        if not A['boca']: falhas.append((n, 'modelo da arma sem attachment muzzle: ' + str(A['sprite'])))
    _grava(LOTE, L)
    _grava(INDICE, {'lote': 'itens/Fx.js', 'texturas': sorted(k for k in L['tex']), 'clarao': clarao, 'armas': armas, 'tracantes': tracantes, 'tracantePadrao': TRACANTE_PADRAO,
                    'gibs': gibs, 'regras': REGRAS})
    print('novos', novos, '| malhas', len(L['mesh']), '| texturas', len(L['tex']), '| modelos de clarão', len(clarao), '| armas', len(armas), '| traçantes', len(tracantes),
          '| pedaços', sum(len(v) for v in gibs.values()), '| falhas', len(falhas)); [print('  FALHA', k, m) for k, m in falhas]
