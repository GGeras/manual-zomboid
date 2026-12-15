#!/usr/bin/env python3
"""add_clips_lote.py — animações ORIGINAIS do jogo (media/anims_X) em LOTES por família, fora do models.js (frente "clipes" de
catalogo/frentes-faltantes.md): assets/pz/clips/<lote>.js ({clips: {...}}) + clips/_index.js ({clipe: [lote, quadros, arquivo do jogo]}).
O motor carrega o lote só quando o clipe é pedido (PZ.addClips). Clipe que já está no models.js (lista.json "clips") fica onde está.
Nome do clipe = z_/s_ + nome do arquivo do jogo em minúsculas (Zombie_CrawlLunge01.x -> z_crawllunge01).
Uso (de projeto/): python pipeline/pz/add_clips_lote.py "<...>/ProjectZomboid/media" zumbi|sobrevivente [--so clipe ...] [--refazer] [--listar]"""
import os, re, sys, json
sys.path.insert(0, os.path.dirname(__file__)); from add_clips import clip
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'assets', 'pz', 'clips')
# grupo -> (pasta em anims_X, prefixo no arquivo, prefixo do clipe, [(lote, regex no nome do arquivo)]; o 1º que casa vale)
GRUPOS = {
    'zumbi': ('Zombie', 'Zombie_', 'z_', [
        ('z_rastejar', r'Crawl'), ('z_tiro', r'Shot'), ('z_obstaculo', r'Door|Fence|Climb|LowWall|Thump'), ('z_comer', r'Eating'),
        ('z_levantar', r'GetUp|OnKnees|AgainstWall|Floor|FaceDown|OnBack|OnFront'), ('z_golpe', r'HitDeath|HitReact|HeadReact|Death|Shove|Pushed|Stagger|Knock|Fall'),
        ('z_mover', r'')]),
}


def load(p):
    if not os.path.exists(p): return {}
    s = open(p, encoding='utf8').read(); return json.loads(s[s.index('{'):s.rindex('}') + 1])
def save(p, d): open(p, 'w', encoding='utf8', newline='\n').write('export default ' + json.dumps(d, separators=(',', ':')) + ';\n')


if __name__ == '__main__':
    a = sys.argv[1:]; media, grupo = a[0], a[1]; pasta, pre_arq, pre, lotes = GRUPOS[grupo]
    so = a[a.index('--so') + 1:] if '--so' in a else None; refazer = '--refazer' in a
    L = json.load(open(os.path.join(HERE, 'lista.json'), encoding='utf8'))
    ja = {os.path.basename(v).lower() for v in L.get('clips', {}).values() if isinstance(v, str)}   # já no models.js
    os.makedirs(OUT, exist_ok=True); IDX = load(os.path.join(OUT, '_index.js')); mud = {}
    base = os.path.join(media, 'anims_X', pasta)
    for f in sorted(os.listdir(base)):
        if not f.lower().endswith('.x') or f.lower() in ja: continue
        nome = pre + re.sub(r'[^a-z0-9_]', '', (f[len(pre_arq):] if f.startswith(pre_arq) else f)[:-2].lower())
        if so is not None and nome not in so: continue
        lote = next(l for l, rx in lotes if re.search(rx, f[len(pre_arq):]))
        if '--listar' in a: print(f'{nome:34s} {lote:14s} {f}' + ('  (feito)' if nome in IDX else '')); continue
        if nome in IDX and not refazer and so is None: continue
        try: c = clip(os.path.join(base, f))
        except Exception as e: print('ERRO', f, e); continue
        if not c['b']: print('vazio', f); continue
        mud.setdefault(lote, {})[nome] = c; IDX[nome] = [lote, c['n'], pasta + '/' + f]; print(f"clip {nome:34s} {c['n']:4d} quadros  {lote}")
    for lote, cs in mud.items():
        p = os.path.join(OUT, lote + '.js'); d = load(p); d.setdefault('clips', {}).update(cs); d['clips'] = dict(sorted(d['clips'].items())); save(p, d)
    if mud: save(os.path.join(OUT, '_index.js'), dict(sorted(IDX.items())))
    print('novos:', sum(len(v) for v in mud.values()), '| no índice:', len(IDX))
