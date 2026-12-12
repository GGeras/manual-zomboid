"""lote3d.py — base comum de add_roupas.py, add_isofixos.py e add_manequins.py (regra 14: malha + textura originais do jogo).
Grava no mesmo formato do add_itens.py: assets/pz/itens/<Categoria>.js ({mesh, tex}) + itens/_index.js (chave -> {cat, nome, h}),
que o catálogo (objeto.<chave>) e o PZ.addModelos() já leem. Só acrescenta o que falta; --refazer refaz as chaves do script."""
import os, sys, json, base64, hashlib, struct
sys.path.insert(0, os.path.dirname(__file__)); import convert, glbparse
from fbxbin import fbx_bin
HERE = os.path.dirname(os.path.abspath(__file__)); DIR = os.path.join(HERE, '..', '..', 'assets', 'pz', 'itens')
MEDIA_PADRAO = 'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media'
_ler = lambda p: json.loads(open(p, encoding='utf8').read().split('export default', 1)[1].rsplit(';', 1)[0]) if os.path.exists(p) else None


def junta(partes):
    """lista de malhas -> uma só (índices deslocados)."""
    if isinstance(partes, dict): return partes
    out = {'pos': [], 'nrm': [], 'uv': [], 'idx': []}
    for d in partes:
        n0 = len(out['pos']) // 3; nv = len(d['pos']) // 3
        out['pos'] += d['pos']; out['nrm'] += d.get('nrm') or [0, 1, 0] * nv; out['uv'] += d.get('uv') or [0, 0] * nv
        ix = d.get('idx'); out['idx'] += [i + n0 for i in (ix if isinstance(ix, list) else range(nv))]
    return out


def ler_x(p):
    d = junta(convert.mesh(p, static=True)); d['nrm'] = d.get('nrm') or [0, 1, 0] * (len(d['pos']) // 3); d['uv'] = d.get('uv') or [0, 0] * (len(d['pos']) // 3); return d


def ler_fbx(p, geom=None):
    d = fbx_bin(p, None, 'auto', geom=geom)
    if d.pop('zup', False):   # como no add_worlditems.py: o render inverte o x (escala -1)
        d['pos'] = [-v if i % 3 == 0 else v for i, v in enumerate(d['pos'])]; d['nrm'] = [-v if i % 3 == 0 else v for i, v in enumerate(d['nrm'])]
    return d


def ler_glb(p, no=None):
    """.glb sem esqueleto (rampas, escadas): junta as malhas dos nós (ou só o nó `no`) com o translation de cada nó."""
    j, b = glbparse.ler(p); partes = []
    for n in j['nodes']:
        if 'mesh' not in n or (no and n.get('name') != no): continue
        t = n.get('translation', [0, 0, 0])
        for pr in j['meshes'][n['mesh']]['primitives']:
            A = pr['attributes']; P = glbparse.acc(j, b, A['POSITION']); nv = len(P)
            N = glbparse.acc(j, b, A['NORMAL']) if 'NORMAL' in A else [(0, 1, 0)] * nv
            U = glbparse.acc(j, b, A['TEXCOORD_0']) if 'TEXCOORD_0' in A else [(0, 0)] * nv
            I = [x[0] for x in glbparse.acc(j, b, pr['indices'])] if 'indices' in pr else list(range(nv))
            partes.append({'pos': [c + t[k % 3] for v in P for k, c in enumerate(v)], 'nrm': [c for v in N for c in v], 'uv': [c for v in U for c in v], 'idx': I})
    return junta(partes)


ESC_PERSONAGEM = 1.94   # malha feita na escala do personagem (Bob/Kate, manequim): a mesma do PZ.weapon


def apoia(d, esc=1):
    """centra em x/z, apoia no chão (y min = 0), arredonda; ext em metros (malhas do jogo já em metros)."""
    P = [d['pos'][i::3] for i in range(3)]; mn = [min(a) for a in P]; mx = [max(a) for a in P]
    d['pos'] = [round((v - ((mn[i % 3] + mx[i % 3]) / 2 if i % 3 != 1 else mn[1])) * esc, 3) for i, v in enumerate(d['pos'])]
    d['nrm'] = [round(x, 2) for x in d['nrm']]; d['uv'] = [round(x, 3) for x in d['uv']]
    d['ext'] = [round((mx[i] - mn[i]) * esc, 3) for i in range(3)]; n = len(d['pos']) // 3
    d['frame'] = None; d['tex'] = None; ix = d.get('idx'); d['idx'] = ix if isinstance(ix, list) and ix != list(range(n)) else n
    return d


class Lote:
    def __init__(self, refazer=False):
        os.makedirs(DIR, exist_ok=True); self.IDX = _ler(os.path.join(DIR, '_index.js')) or {}; self.SH = {}; self.refazer = refazer; self.novos = 0; self.falhas = []
    def tem(self, k): return k in self.IDX and not self.refazer
    def poe(self, cat, k, nome, d, png, esc=1):
        if cat not in self.SH: self.SH[cat] = _ler(os.path.join(DIR, cat + '.js')) or {'mesh': {}, 'tex': {}}
        L = self.SH[cat]; d = apoia(d, esc); L['mesh'][k] = d; L['tex'][k] = 'data:image/png;base64,' + base64.b64encode(open(png, 'rb').read()).decode()
        self.IDX[k] = {'cat': cat, 'nome': nome, 'h': hashlib.md5((json.dumps(d, sort_keys=True) + L['tex'][k]).encode()).hexdigest()[:12]}; self.novos += 1
        print(f"{k:40s} tris {(len(d['idx']) if isinstance(d['idx'], list) else d['idx']) // 3:6d}  tamanho {d['ext']}")
    def tenta(self, cat, k, nome, carregar, png, esc=1):
        if self.tem(k): return
        if not png or not os.path.exists(png): self.falhas.append((k, 'sem textura')); return
        try: self.poe(cat, k, nome, carregar(), png, esc)
        except Exception as e: self.falhas.append((k, str(e)[:60]))
    def salva(self):
        for c, L in self.SH.items(): open(os.path.join(DIR, c + '.js'), 'w', encoding='utf8', newline='').write('export default ' + json.dumps(L, separators=(',', ':')) + ';\n')
        open(os.path.join(DIR, '_index.js'), 'w', encoding='utf8', newline='').write('export default ' + json.dumps(self.IDX, separators=(',', ':'), ensure_ascii=False) + ';\n')
        print('novos', self.novos, '| total no índice', len(self.IDX), '| falhas', len(self.falhas)); [print('  FALHA', k, m) for k, m in self.falhas[:30]]


def args():
    a = [x for x in sys.argv[1:] if not x.startswith('--')]
    return (a[0] if a else MEDIA_PADRAO).rstrip('/\\'), '--refazer' in sys.argv
