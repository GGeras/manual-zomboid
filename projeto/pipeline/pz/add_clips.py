#!/usr/bin/env python3
"""add_clips.py — junta animações ORIGINAIS do jogo (.x de media/anims_X) em assets/pz/models.js sem refazer o resto.
Uso (na raiz do repo):  python pipeline/pz/add_clips.py "<...>/ProjectZomboid/media"   [--todos = refaz os que já existem]
                                                                  [--so s_eatbowl s_smoke = refaz só esses]
Lê a seção "clips" de pipeline/pz/lista.json. Cada clip: "nome": "Zombie_Walk.x" (pasta Zombie) ou "Bob/Bob_IdleReadBook.x"."""
import glob, sys, os, json
sys.path.insert(0, os.path.dirname(__file__)); import xparse
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'assets', 'pz', 'models.js')
r4 = lambda a: [round(float(x), 4) for x in a]


def _slerp(a, b, k):   # quatérnios [w, x, y, z]
    d = sum(x * y for x, y in zip(a, b))
    if d < 0: b = [-x for x in b]; d = -d
    if d > .9995: q = [x + (y - x) * k for x, y in zip(a, b)]
    else:
        import math
        th = math.acos(min(1, d)); s = math.sin(th); fa, fb = math.sin((1 - k) * th) / s, math.sin(k * th) / s; q = [fa * x + fb * y for x, y in zip(a, b)]
    n = sum(x * x for x in q) ** .5; return [x / n for x in q]


def _amostra(keys, t, quat):   # valor da trilha no tempo t (chaves [tempo, v...]): interpola entre as chaves vizinhas
    if t <= keys[0][0]: return keys[0][1:]
    for a, b in zip(keys, keys[1:]):
        if t <= b[0]:
            k = (t - a[0]) / (b[0] - a[0]) if b[0] > a[0] else 0
            return _slerp(a[1:], b[1:], k) if quat else [x + (y - x) * k for x, y in zip(a[1:], b[1:])]
    return keys[-1][1:]


def clip(path):
    """Clipe do .x com as chaves NO TEMPO CERTO (04/12): o exportador do jogo guarda menos chaves nas trilhas que mudam pouco,
    cada uma com o seu tempo. Antes o tempo era descartado e a trilha curta tocava acelerada (fora de sincronia com o resto:
    pés deslizando, perna da vaca subindo). Agora toda trilha é reamostrada no passo do clipe (a chave mais frequente)."""
    r = xparse.parse(path, anims=True); c = [v for n, v in r['clips'].items() if n != '_tps'][0]; out = {}
    trilhas = [k for bn, keys in c.items() if bn != 'Translation_Data' and 0 in keys for k in (keys[0], keys.get(2, [])) if len(k) > 1]
    passos = {}
    for k in trilhas:
        for a, b in zip(k, k[1:]):
            if b[0] > a[0]: passos[b[0] - a[0]] = passos.get(b[0] - a[0], 0) + 1
    passo = max(passos, key=passos.get) if passos else 1
    fim = max((k[-1][0] for k in trilhas), default=0); nf = max(1, round(fim / passo) + 1)
    def tri(keys, quat):
        if len(keys) < 2 or all(max(abs(x - y) for x, y in zip(k[1:], keys[0][1:])) < 1e-5 for k in keys): return keys   # parada: fica compacta
        return [[i * passo] + _amostra(keys, i * passo, quat) for i in range(nf)]
    for bn, keys in c.items():
        if bn in ('Translation_Data',) or 0 not in keys: continue
        R = tri(keys[0], True); T = tri(keys.get(2, []), False)
        out[bn] = {'r': r4(sum([[q[2], q[3], q[4], q[1]] for q in R], [])), 't': r4(sum([t[1:4] for t in T], []))}
    return {'n': nf, 'b': out}


def so():
    """--so a b c: só esses clipes (o resto do models.js fica igual)."""
    return sys.argv[sys.argv.index('--so') + 1:] if '--so' in sys.argv else None


if __name__ == '__main__':
    media = sys.argv[1]; L = json.load(open(os.path.join(HERE, 'lista.json'), encoding='utf-8'))
    s = open(OUT).read(); M = json.loads(s[s.index('{'):s.rindex('}') + 1]); M.setdefault('clips', {})
    for k, f in L.get('clips', {}).items():
        if so() is not None:
            if k not in so(): continue
        elif k in M['clips'] and '--todos' not in sys.argv: continue
        f = f if '/' in f else 'Zombie/' + f
        if '*' in f:   # busca (ex.: Bob/Bob_*Shove*.x): o 1º arquivo do jogo que casa, sem os de erro (Miss)
            achados = sorted(glob.glob(os.path.join(media, 'anims_X', f)), key=lambda a: ('miss' in a.lower(), len(a), a))
            if not achados: print('clip', k, 'não achado:', f); continue
            f = os.path.relpath(achados[0], os.path.join(media, 'anims_X')).replace(os.sep, '/')
        M['clips'][k] = clip(os.path.join(media, 'anims_X', f)); print(f"clip {k:16s} {M['clips'][k]['n']:4d} quadros  {f}")
    open(OUT, 'w').write('export default ' + json.dumps(M, separators=(',', ':')) + ';\n')
    print('models.js', os.path.getsize(OUT) // 1024, 'KB ·', len(M['clips']), 'clips')
