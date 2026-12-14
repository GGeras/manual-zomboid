"""tapetes.py — junta as peças de um tapete do jogo num objeto só (regra do catálogo, 14/12: "o que é separado em 2 ou mais partes = 1 elemento").

O jogo desenha o tapete grande em vários ladrilhos com o mesmo nome (GroupName + CustomName) e SEM SpriteGridPos; o add_moveis.py via
cada ladrilho como variante (v). Aqui a posição de cada peça sai do próprio desenho: duas peças vizinhas continuam a mesma cor na emenda.
Testa todas as grades (linhas x colunas) e ordens; fica a de menor diferença nas emendas, e só se ela for clara (senão as peças seguem soltas).
Saída: o objeto da 1ª peça passa a ter d = {'-': [[sprite, i, j], ...]} (como os móveis de SpriteGridPos) e as outras chaves saem.

Uso (pasta projeto): python pipeline/pz/tapetes.py          (aplica no assets/tiles/moveis.js que já existe e lista o que juntou)
O add_moveis.py chama juntar(objs) antes de gravar.
"""
import itertools, json, os, re, sys

import numpy as np
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
TILES = os.path.join(os.path.dirname(os.path.dirname(AQUI)), 'assets', 'tiles')
FOLHA = re.compile(r'^floors_rugs')
LIMITE = 18.0      # diferença média máxima na emenda (0..255) para aceitar a montagem
MARGEM = 1.35      # a 2ª melhor montagem (diferente) precisa ser pelo menos isto pior

# losango do chão no sprite 2x (128 x 256): topo (64, 192), direita (128, 224), baixo (64, 256), esquerda (0, 224)
T, R, B, L, C = (64, 192), (128, 224), (64, 256), (0, 224), (64, 224)


def _faixa(im, a, b, n=32, dentro=3):
    """cores RGBA ao longo da aresta a→b, 'dentro' px para o centro do losango"""
    out = []
    for t in np.linspace(.06, .94, n):
        x, y = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t
        dx, dy = C[0] - x, C[1] - y; k = dentro / max(1e-6, (dx * dx + dy * dy) ** .5)
        x, y = int(round(x + dx * k)), int(round(y + dy * k))
        out.append(im[min(255, max(0, y)), min(127, max(0, x))])
    return np.array(out, float)


def _bordas(nome):
    im = np.array(Image.open(os.path.join(TILES, nome + '.png')).convert('RGBA'))
    # +i: a aresta direita→baixo encosta na esquerda→topo... da vizinha (na ordem topo→esquerda); +j: baixo→esquerda encosta na direita→topo
    return {'i+': _faixa(im, R, B), 'i-': _faixa(im, T, L), 'j+': _faixa(im, B, L), 'j-': _faixa(im, R, T)}


def _dif(a, b):
    m = (a[:, 3] > 128) & (b[:, 3] > 128)
    if m.sum() < len(a) * .5:
        return 255.0   # um dos lados é borda recortada (transparente): não é emenda
    return float(np.abs(a[m, :3] - b[m, :3]).mean())


def montar(nomes, folha=()):
    """[(sprite, i, j)] da melhor grade, ou None se nenhuma for clara. O jogo monta o tapete grande peça a peça (cantos, bordas e miolo):
    quando falta 1 peça no meio, o miolo sai da folha (o sprite com a menor diferença para as 4 vizinhas)."""
    n = len(nomes)
    if n < 2 or n > 9:
        return None
    E = [_bordas(s) for s in nomes]
    # aresta de fora do tapete: transparente logo depois da borda; tem que ficar na beira da grade (e a de dentro, no meio)
    fora = [{k: (v[:, 3] > 128).mean() < .5 for k, v in e.items()} for e in E]
    tem_fora = any(any(f.values()) for f in fora)
    ci = [[_dif(E[a]['i+'], E[b]['i-']) for b in range(n)] for a in range(n)]
    cj = [[_dif(E[a]['j+'], E[b]['j-']) for b in range(n)] for a in range(n)]
    res = []
    for cel in (n, n + 1):
        for r in range(2, cel):
            if cel % r:
                continue
            c = cel // r
            if c < 2 or (cel > n and (r < 3 or c < 3)):
                continue
            furo = (r // 2) * c + c // 2 if cel > n else None   # miolo vazio (só o do centro)
            for perm in itertools.permutations(range(n)):
                q = list(perm)
                if furo is not None:
                    q.insert(furo, None)
                g = [q[a * c:(a + 1) * c] for a in range(r)]   # g[a][b]: peça no ladrilho (i = a, j = b)
                if tem_fora and any(g[a][b] is not None and (fora[g[a][b]]['i-'] != (a == 0) or fora[g[a][b]]['i+'] != (a == r - 1)
                                    or fora[g[a][b]]['j-'] != (b == 0) or fora[g[a][b]]['j+'] != (b == c - 1)) for a in range(r) for b in range(c)):
                    continue
                cs = [ci[g[a][b]][g[a + 1][b]] for a in range(r - 1) for b in range(c) if g[a][b] is not None and g[a + 1][b] is not None]
                cs += [cj[g[a][b]][g[a][b + 1]] for a in range(r) for b in range(c - 1) if g[a][b] is not None and g[a][b + 1] is not None]
                res.append((sum(cs) / len(cs), r, c, tuple(q)))
    if not res:
        return None
    res.sort(key=lambda x: x[0])
    melhor = res[0]
    if melhor[0] > LIMITE:
        return None
    lugar = lambda x: {x[3][k]: (k // x[2], k % x[2]) for k in range(len(x[3])) if x[3][k] is not None}
    a0 = lugar(melhor)
    outra = next((x for x in res[1:] if lugar(x) != a0), None)
    if outra and outra[0] < max(melhor[0], 1.0) * MARGEM:
        return None   # ambíguo
    out = [[nomes[p], a0[p][0], a0[p][1]] for p in range(n)]
    if None in melhor[3]:   # miolo: o sprite da folha que continua as 4 vizinhas
        k = melhor[3].index(None); a, b, c = k // melhor[2], k % melhor[2], melhor[2]
        viz = {d: next(p for p in range(n) if a0[p] == pos) for d, pos in (('i-', (a - 1, b)), ('i+', (a + 1, b)), ('j-', (a, b - 1)), ('j+', (a, b + 1)))}
        cands = []
        for s in folha:
            if s in nomes:
                continue
            e = _bordas(s)
            if any((v[:, 3] > 128).mean() < .9 for v in e.values()):
                continue
            d = (_dif(E[viz['i-']]['i+'], e['i-']) + _dif(e['i+'], E[viz['i+']]['i-']) + _dif(E[viz['j-']]['j+'], e['j-']) + _dif(e['j+'], E[viz['j+']]['j-'])) / 4
            cands.append((d, s))
        cands.sort()
        if not cands or cands[0][0] > LIMITE:
            return None
        out.append([cands[0][1], a, b])
    return sorted(out, key=lambda x: (x[1], x[2]))


def juntar(objs):
    """objs: {chave: objeto} do moveis.js. Junta as variantes de tapete por (folha, nome); devolve [(âncora, peças)] do que juntou."""
    grupos = {}
    for k, o in objs.items():
        d = o.get('d', {})
        if o.get('tipo') == 'movel' and FOLHA.match(k) and list(d) == ['-'] and isinstance(d['-'], str):
            grupos.setdefault((k.rsplit('_', 1)[0], o.get('n')), []).append(k)
    feito = []
    for (_, _n), ks in grupos.items():
        if len(ks) < 2 or not all(os.path.exists(os.path.join(TILES, k + '.png')) for k in ks):
            continue
        # miolo: só o ladrilho liso do jogo ("Rug", MoveType FloorTile/FloorRug sem desenho próprio), nunca peça de outro tapete
        folha = sorted(k for k, o in objs.items() if k.startswith(ks[0].rsplit('_', 1)[0] + '_') and o.get('n') == 'Rug' and isinstance(o['d'].get('-'), str))
        ps = montar(ks, folha)
        if not ps:
            continue
        anc = ks[0]
        o = dict(objs[anc]); o.pop('v', None); o['d'] = {'-': ps}
        objs[anc] = o
        for k in ks[1:]:
            objs.pop(k)
        feito.append((anc, ps))
    return feito


if __name__ == '__main__':
    f = os.path.join(TILES, 'moveis.js')
    txt = open(f, encoding='utf-8').read()
    ini, fim = txt.index('export default {\n') + len('export default {\n'), txt.rindex('\n};')
    linhas = txt[ini:fim].split(',\n')
    objs = {}
    for l in linhas:
        k, v = l.split(':', 1); objs[json.loads(k)] = json.loads(v)
    feito = juntar(objs)
    for anc, ps in feito:
        print(anc, objs[anc].get('pt') or objs[anc]['n'], '->', ' '.join('%s@%d,%d' % (s.rsplit('_', 1)[1], i, j) for s, i, j in ps))
    if '--ver' not in sys.argv:
        corpo = ',\n'.join(json.dumps(k) + ':' + json.dumps(o, ensure_ascii=False, separators=(',', ':')) for k, o in objs.items())
        open(f, 'w', encoding='utf-8', newline='\n').write(txt[:ini] + corpo + txt[fim:])
    print(len(feito), 'tapete(s) juntado(s)')
