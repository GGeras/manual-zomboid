#!/usr/bin/env python3
"""add_carcacas.py — cadáveres humanos ORIGINAIS do jogo (regra 14) para o catálogo, como objeto.corpo_* e objeto.esqueleto_*
(lote assets/pz/itens/Carcaca.js, formato {mesh, tex} do PZ.addModelos). São os itens Base.CorpseMale / Base.CorpseFemale
("Cadáver", scripts/generated/items/normal.txt): no chão o jogo desenha o IsoDeadBody = malha do corpo na pose de morto.

De onde sai cada coisa (tudo do jogo, nada inventado):
  malha     models_X/Skinned/MaleBody.x, FemaleBody.x, Male_Skeleton.x, Female_Skeleton.x (models_characters.txt; o esqueleto é
            ModelManager "skinned/Male_Skeleton" / "skinned/Female_Skeleton", usado quando o corpo isSkeleton()).
  pose      AnimSets/player/deadbody/deadbody_default.xml -> Bob_Deadbody_OnBack (de costas, a pose padrão do corpo no chão) e
            anims_X/Bob/Bob_Deadbody_OnFront.x (de bruços, FallOnFront). A pele é aplicada aqui (último quadro do clipe) e a malha
            sai parada, deitada, pronta para a Sandbox (cena "malha").
  textura   textures/Body, as listas de zombie/core/skinnedmodel/population/PopTemplateManager.init (jar):
            MaleBody01..05 / FemaleBody01..05 (pele do sobrevivente), MaleBody01a..05a (homem com pelo no peito, HumanVisual.getSkinTexture),
            M_ZedBody01..04_level1..3 / F_ZedBody01..04_level1..3 (zumbi, zombieRotStage 1..3 = estágio de podridão) e
            SkeletonBurned, Skeleton, SkeletonMuscle (índices 0, 1, 2 do esqueleto, homem e mulher).

Animais mortos NÃO entram aqui: já estão em assets/animais.js (add_animais.py: A_<esp>headless, skel, skelnh e A_<esp>podre com as
texturas *_Skinned, *Skeleton*, *_Butchered e *_Rotting; deitados pelo clipe <esp>_dead). Ver --listar.

Uso (de projeto/): python -X utf8 pipeline/pz/add_carcacas.py ["<...>/ProjectZomboid/media"] [--listar] [--so chave ...] [--refazer] [--indice]
  --listar   só mostra o que o jogo tem, o que já está no catálogo e o que falta (não grava nada)
  --so       só as chaves pedidas
  --refazer  refaz as chaves deste script (padrão: só acrescenta o que falta)
  --indice   também grava as chaves em assets/pz/itens/_index.js (arquivo compartilhado: só na integração).
             Sem ele, o índice do lote fica em assets/pz/itens/Carcaca._index.js"""
import os, sys, json, base64, hashlib
import numpy as np
sys.path.insert(0, os.path.dirname(__file__)); import convert
from add_clips import clip
from lote3d import apoia, DIR, MEDIA_PADRAO, _ler

CAT = 'Carcaca'
POSES = {'': ('de costas', 'Bob/Bob_Deadbody_OnBack.x'), '_brucos': ('de bruços', 'Bob/Bob_Deadbody_OnFront.x')}
# (prefixo da chave, rótulo, malha, [texturas de textures/Body])
CORPOS = [
    ('corpo_homem', 'Cadáver (homem', 'MaleBody.x',
     ['MaleBody%02d' % i for i in range(1, 6)] + ['MaleBody%02da' % i for i in range(1, 6)] + ['M_ZedBody%02d_level%d' % (i, n) for n in (1, 2, 3) for i in range(1, 5)]),
    ('corpo_mulher', 'Cadáver (mulher', 'FemaleBody.x',
     ['FemaleBody%02d' % i for i in range(1, 6)] + ['F_ZedBody%02d_level%d' % (i, n) for n in (1, 2, 3) for i in range(1, 5)]),
    ('esqueleto_homem', 'Cadáver em esqueleto (homem', 'Male_Skeleton.x', ['SkeletonBurned', 'Skeleton', 'SkeletonMuscle']),
    ('esqueleto_mulher', 'Cadáver em esqueleto (mulher', 'Female_Skeleton.x', ['SkeletonBurned', 'Skeleton', 'SkeletonMuscle']),
]
# malhas de models_X/Skinned (raiz) que ficam fora, com o motivo (sem corte silencioso)
FORA = {
    'Sheep_EweFleece_Headless.x': 'nenhum model de models_animals.txt nem bodyModelHeadless de lua/shared/Definitions/animal usa (sem textura definida pelo jogo)',
    'Sheep_RamFleece_Headless.x': 'idem', 'Sheep_Lamb_Headless.x': 'idem', 'FarmPig_PigletHeadless.x': 'idem', 'Fawn_Headless.x': 'idem',
}

M4 = lambda a: np.array(a, float).reshape(4, 4).T   # mesma lista de números do pz.js (M4 = fromArray, coluna a coluna)


def _rot(x, y, z, w):
    n = (x * x + y * y + z * z + w * w) ** .5 or 1; x, y, z, w = x / n, y / n, z / n, w / n
    return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
                     [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
                     [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])


def deitado(arq_malha, arq_clipe):
    """Malha com pele na pose do ÚLTIMO quadro do clipe, já parada ({pos, nrm, uv, idx}). Mesma conta do pz.js (clipPose/animalClip):
    giro do osso = conjugado do quatérnio do clipe, posição = a do clipe (ou a de repouso); vértice = soma dos pesos de (osso x inversa)."""
    sk = convert.skeleton(arq_malha); m = convert.mesh(arq_malha); c = clip(arq_clipe)['b']
    if isinstance(m, list): raise ValueError('malha em várias partes')
    B = {b['n']: b for b in sk}; W = {}
    def mundo(n):
        if n in W: return W[n]
        b = B[n]; L = M4(b['m']); d = c.get(n)
        if d:
            nr = len(d['r']) // 4; x, y, z, w = d['r'][(nr - 1) * 4:nr * 4]; L = L.copy(); L[:3, :3] = _rot(-x, -y, -z, w)
            nt = len(d['t']) // 3
            if nt: L[:3, 3] = d['t'][(nt - 1) * 3:nt * 3]
        W[n] = mundo(b['p']) @ L if b['p'] in B else L
        return W[n]
    OSSO = np.array([mundo(n) @ M4(i) for n, i in zip(m['bones'], m['inv'])])
    nv = len(m['pos']) // 3; si = np.array(m['si']).reshape(nv, 4); sw = np.array(m['sw']).reshape(nv, 4)
    MV = (sw[:, :, None, None] * OSSO[si]).sum(1)   # matriz de cada vértice
    P = np.c_[np.array(m['pos']).reshape(nv, 3), np.ones(nv)]; pos = np.einsum('vij,vj->vi', MV, P)[:, :3]
    N = np.array(m['nrm']).reshape(nv, 3) if m.get('nrm') else np.tile([0, 1, 0], (nv, 1))
    nrm = np.einsum('vij,vj->vi', MV[:, :3, :3], N); nrm /= np.maximum(np.linalg.norm(nrm, axis=1, keepdims=True), 1e-9)
    return {'pos': [float(v) for v in pos.flatten()], 'nrm': [float(v) for v in nrm.flatten()], 'uv': m['uv'] or [0, 0] * nv, 'idx': m['idx']}


def lista():
    """[(chave, nome, malha, clipe, textura)] de tudo o que o script traz."""
    out = []
    for pref, rot, malha, texs in CORPOS:
        for suf, (como, anim) in POSES.items():
            for t in texs: out.append((('%s_%s%s' % (pref, t, suf)).lower(), '%s, %s, %s)' % (rot, como, t), malha, anim, t))
    return out


def listar(media):
    """O que models_X/Skinned (raiz) tem contra o que o catálogo já usa (add_animais.py, add_manequins.py, models.js) e este script."""
    import add_animais
    sk = os.path.join(media, 'models_X', 'Skinned'); todos = sorted(f for f in os.listdir(sk) if f.lower().endswith('.x'))
    animais = {v[0]: k for k, v in add_animais.ANIMAIS.items()}; daqui = {c[2] for c in CORPOS}
    man = {'Mannequin_Scarecrow.x': 'add_manequins.py', 'Mannequin_Skeleton.x': 'add_manequins.py'}
    print('models_X/Skinned (raiz): %d malhas' % len(todos)); n = {'animal': 0, 'aqui': 0, 'manequim': 0, 'fora': 0}
    for f in todos:
        if f in daqui: n['aqui'] += 1; print('  %-34s add_carcacas.py (%d itens)%s' % (f, sum(1 for c in lista() if c[2] == f), ' + personagem/manequim' if 'Body' in f else ''))
        elif f in animais: n['animal'] += 1; print('  %-34s já no catálogo: animais.js %s' % (f, animais[f]))
        elif f in man: n['manequim'] += 1; print('  %-34s já no catálogo: Manequim.js (%s)' % (f, man[f]))
        else: n['fora'] += 1; print('  %-34s FORA: %s' % (f, FORA.get(f, 'sem motivo anotado')))
    print(n); ix = _indice(); L = lista()
    print('itens deste script: %d | já no lote: %d | faltam: %d' % (len(L), sum(1 for c in L if c[0] in ix), sum(1 for c in L if c[0] not in ix)))


IDX_PROPRIO = os.path.join(DIR, CAT + '._index.js'); IDX_GERAL = os.path.join(DIR, '_index.js')
_indice = lambda: _ler(IDX_PROPRIO) or {}
_grava = lambda p, o: open(p, 'w', encoding='utf8', newline='').write('export default ' + json.dumps(o, separators=(',', ':'), ensure_ascii=False) + ';\n')

if __name__ == '__main__':
    a = sys.argv[1:]; so = None
    if '--so' in a: i = a.index('--so'); so = {x.lower() for x in a[i + 1:] if not x.startswith('--')}; a = a[:i] + [x for x in a[i + 1:] if x.startswith('--')]
    pos = [x for x in a if not x.startswith('--')]; media = (pos[0] if pos else MEDIA_PADRAO).rstrip('/\\'); refazer = '--refazer' in a
    if '--listar' in a: listar(media); sys.exit(0)
    ix = _indice(); L = _ler(os.path.join(DIR, CAT + '.js')) or {'mesh': {}, 'tex': {}}; novos = 0; falhas = []; poses = {}
    for k, nome, malha, anim, t in lista():
        if so is not None and k not in so: continue
        if k in ix and k in L['mesh'] and not refazer: continue
        png = os.path.join(media, 'textures', 'Body', t + '.png')
        if not os.path.exists(png): falhas.append((k, 'sem textura ' + t)); continue
        try:
            if (malha, anim) not in poses: poses[malha, anim] = deitado(os.path.join(media, 'models_X', 'Skinned', malha), os.path.join(media, 'anims_X', anim))
            d = apoia(json.loads(json.dumps(poses[malha, anim])))   # sem escala própria: o PZ.itemModel já aplica a do personagem (1,94), a mesma do PZ.humanPZ
        except Exception as e: falhas.append((k, str(e)[:80])); continue
        L['mesh'][k] = d; L['tex'][k] = 'data:image/png;base64,' + base64.b64encode(open(png, 'rb').read()).decode()
        ix[k] = {'cat': CAT, 'nome': nome, 'h': hashlib.md5((json.dumps(d, sort_keys=True) + L['tex'][k]).encode()).hexdigest()[:12]}; novos += 1
        print(f"{k:44s} tris {len(d['idx']) // 3 if isinstance(d['idx'], list) else d['idx'] // 3:5d}  tamanho {d['ext']}")
    if novos:
        _grava(os.path.join(DIR, CAT + '.js'), L); _grava(IDX_PROPRIO, ix)
    if '--indice' in a:
        G = _ler(IDX_GERAL) or {}; G.update(ix); _grava(IDX_GERAL, G); print('_index.js: %d chaves (%d deste lote)' % (len(G), len(ix)))
    print('novos', novos, '| no lote', len(ix), '| falhas', len(falhas)); [print('  FALHA', k, m) for k, m in falhas]
    if os.path.exists(os.path.join(DIR, CAT + '.js')): print(CAT + '.js', os.path.getsize(os.path.join(DIR, CAT + '.js')) // 1024, 'KB')
