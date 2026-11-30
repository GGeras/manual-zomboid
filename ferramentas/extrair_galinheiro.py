"""extrair_galinheiro.py <pasta media do jogo> <saida>
Acha no jogo os sprites do Chicken Hutch (scripts/lua/mapas) e extrai os PNG de Tiles2x.pack."""
import os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'projeto', 'pipeline', 'pz'))
import unpack
media, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
SP = re.compile(r'\b([A-Za-z][A-Za-z0-9_]*_\d+_\d+)\b')
achados = {}; linhas = []
for raiz, _, fs in os.walk(media):
    if 'texturepacks' in raiz or 'maps' in raiz: continue
    for f in fs:
        if not f.lower().endswith(('.txt', '.lua')): continue
        p = os.path.join(raiz, f)
        try: t = open(p, encoding='utf-8', errors='ignore').read()
        except Exception: continue
        if not re.search('hutch|coop', t, re.I): continue
        ls = t.splitlines()
        for i, l in enumerate(ls):
            if re.search('hutch|coop', l, re.I):
                bloco = ' '.join(ls[max(0, i - 3): i + 6])
                for s in SP.findall(bloco): achados[s] = achados.get(s, 0) + 1
                linhas.append(f'{os.path.relpath(p, media)}:{i + 1}: {l.strip()[:200]}')
open(os.path.join(out, 'linhas.txt'), 'w', encoding='utf-8').write('\n'.join(linhas))
pack = os.path.join(media, 'texturepacks', 'Tiles2x.pack')
nomes = set(achados)
print(len(nomes), 'candidatos;', len(linhas), 'linhas com hutch/coop')
unpack.run(pack, os.path.join(out, 'png'), lambda n: n in nomes)
# tambem as pecas vizinhas (mesmo prefixo, ate 8 indices) para achar as outras metades
prefs = {re.sub(r'_\d+$', '', n) for n in nomes}
unpack.run(pack, os.path.join(out, 'png_prefixos'), lambda n: re.sub(r'_\d+$', '', n) in prefs)
print('PRONTO', out)
