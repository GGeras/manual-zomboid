#!/usr/bin/env python3
"""cobertura_catalogo.py [--top N] — placar do plano do catálogo (plataforma/plano-catalogo-bases.md).

Mede quanto do jogo o catálogo já cobre, pelo USO REAL:
  1. mapa: cada sprite colocado no mapa (lista de nomes dos .lotheader de Muldraugh, 1 conta por célula) está no catálogo?
     (id movel/cenario/vegetacao, peças de texturas.js, familias.js, paletas.js, vegetacao.js)
  2. loot: cada modelo 3D de item (WorldStaticModel) está no catálogo? peso = soma do spawn (onde-encontrar.json)
Saída: % coberto e as famílias/modelos que mais faltam (ordem de prioridade das próximas ondas).
Só leitura; precisa do jogo instalado (Steam) e de referencias/dados-do-jogo/."""
import collections, glob, json, os, re, sys

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
P = lambda *a: os.path.join(RAIZ, *a)
MAPAS = [r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media/maps/Muldraugh, KY',
         r'D:/SteamLibrary/steamapps/common/ProjectZomboid/media/maps/Muldraugh, KY']


def uso_mapa():
    pasta = next((m for m in MAPAS if os.path.isdir(m)), None)
    if not pasta:
        sys.exit('jogo não encontrado (mapa de Muldraugh)')
    c = collections.Counter()
    for f in glob.glob(pasta + '/*.lotheader'):
        d = open(f, 'rb').read()
        for n in set(re.findall(rb'([a-z][A-Za-z0-9_]+_\d+)\n', d)):
            c[n.decode()] += 1
    return c


def coberto():
    cat = json.load(open(P('projeto', 'catalogo', 'catalogo.json'), encoding='utf-8'))['itens']
    cov = {i['id'].split('.', 1)[1] for i in cat}
    tx = open(P('projeto', 'texturas.js'), encoding='utf-8').read()
    for p, ids in re.findall(r"p: '(\w+)', ids: \[([^\]]*)\]", tx):
        cov |= {p + i.strip() for i in ids.split(',')}
    for f in ('familias.js', 'paletas.js', 'vegetacao.js', 'moveis.js'):
        a = P('projeto', 'assets', 'tiles', f)
        if os.path.exists(a):
            cov |= set(re.findall(r'"([a-z]\w+_\d+)"', open(a, encoding='utf-8').read()))
    return cat, cov


def main():
    top = int(sys.argv[sys.argv.index('--top') + 1]) if '--top' in sys.argv else 25
    cat, cov = coberto()
    u = uso_mapa()
    tot, ok = sum(u.values()), sum(k for n, k in u.items() if n in cov)
    falta, todo = collections.Counter(), collections.Counter()
    for n, k in u.items():
        f = n.rsplit('_', 1)[0]
        todo[f] += k
        if n not in cov:
            falta[f] += k
    print(f'MAPA: {100 * ok / tot:.1f}% do uso coberto ({sum(1 for n in u if n in cov)} de {len(u)} sprites)')
    print(f'  famílias que mais faltam (uso faltando / total):')
    for f, k in falta.most_common(top):
        print(f'  {k:7} / {todo[f]:7}  {f}')
    it = json.load(open(P('referencias', 'dados-do-jogo', 'itens.json'), encoding='utf-8'))
    oe = json.load(open(P('referencias', 'dados-do-jogo', 'onde-encontrar.json'), encoding='utf-8'))
    ids = ' '.join(i['id'].lower() for i in cat) + ' '
    mod = collections.defaultdict(lambda: [0.0, 0, ''])
    total = collections.Counter()
    for k, v in it.items():
        m = v.get('WorldStaticModel') or v.get('StaticModel')
        if not m:
            continue
        w = sum(p for _, p in oe.get(k, [])) if isinstance(oe.get(k), list) else 0
        total[m] += w
        if f".{k.split('.')[-1].lower()} " in ids or f'.{m.lower()} ' in ids:
            continue
        r = mod[m]
        r[0] += w; r[1] += 1; r[2] = r[2] or v['pt']
    pt, pf = sum(total.values()), sum(r[0] for r in mod.values())
    print(f'\nLOOT: {100 * (pt - pf) / pt:.1f}% do peso de spawn coberto; faltam {len(mod)} modelos 3D')
    for m, (w, n, nome) in sorted(mod.items(), key=lambda x: -x[1][0])[:top]:
        print(f'  {w:8.0f}  {m:26} {n:3} item(ns)  ex.: {nome}')


if __name__ == '__main__':
    main()
