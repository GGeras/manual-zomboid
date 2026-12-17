#!/usr/bin/env python3
"""ids_antigos.py — itens antigos que juntavam vários elementos -> o item de 1 elemento (17/12, Bruno: "cada elemento deve ser 1 item").

Antes: vegetacao.arvore_<esp> (5 tamanhos no anim), vegetacao.<tileset> (desenho no anim), vegetacao.plantio_<cultura>
(estágio e estado no anim) e objeto.faixa_rua (pintura no anim). Agora: arvore_<esp>_<tam>, o desenho pelo nome do sprite
(vegetacao.js idDesenho), plantio_<cultura>_<estágio> (o estado segue no anim) e faixa_rua_<n>.

Uso (pasta projeto):
  python pipeline/ids_antigos.py            # grava plataforma/app/src/sandbox/ids-antigos.json (a Sandbox migra as cenas salvas ao abrir, cena.ts lerCena)
  python pipeline/ids_antigos.py --cenas    # e migra os assets/sandbox/*.cena.json do repo (mesma regra)
"""
import glob, json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(AQUI)
SAIDA = os.path.join(os.path.dirname(PROJ), 'plataforma', 'app', 'src', 'sandbox', 'ids-antigos.json')
TAMANHOS = ['muda', 'normal', 'jumbo', 'xl', 'xxl']
CAIXAS = {'redmaple', 'americanholly'}   # vegetacao.js CAIXAS: sem tamanho, a cena antiga punha XL
ESTADOS = ('saudavel', 'doente', 'morrendo', 'morto', 'pisoteado')


def dados():
    src = open(os.path.join(PROJ, 'assets', 'tiles', 'vegetacao.js'), encoding='utf-8').read()
    V = json.loads(src[src.index('{'):src.rindex('}') + 1])
    return {
        'tamanhos': TAMANHOS,
        'arvores': {e: 'xl' if e in CAIXAS else 'normal' for e in V['arvores']},   # tamanho padrão de cena.js quando o anim não tinha
        'grupos': {g: v['sprites'][0][0] for g, v in V['grupos'].items()},          # desenho padrão (o 1º do tileset, cena.js spriteVegetal)
        # por estágio, os desenhos dos estados (o 1º é o saudável): o anim antigo acha o estágio; sem anim = saudável no último estágio
        'plantio': {c: [[v['estados'][e][k] for e in ESTADOS if k < len(v['estados'].get(e, []))] for k in range(len(v['estados']['saudavel']))]
                    for c, v in V['plantio'].items()},
        'faixas': 7,
    }


def migrar(A, item, anim=None):
    """(item, anim) antigo -> (item, anim) novo; o que não é antigo volta igual. Mesma regra de cena.ts migrarItem."""
    m = re.match(r'^vegetacao\.arvore_(\w+)$', item)
    if m and m.group(1) in A['arvores']:
        return '%s_%s' % (item, anim if anim in A['tamanhos'] else A['arvores'][m.group(1)]), None
    m = re.match(r'^vegetacao\.plantio_(\w+)$', item)
    if m and m.group(1) in A['plantio']:
        P = A['plantio'][m.group(1)]
        k = next((k for k, l in enumerate(P) if anim in l), None) if anim else None
        if k is None:
            return '%s_%d' % (item, len(P)), None
        return '%s_%d' % (item, k + 1), (anim if anim != P[k][0] else None)   # saudável = o padrão do item
    m = re.match(r'^vegetacao\.(\w+)$', item)
    if m and m.group(1) in A['grupos']:
        return 'vegetacao.' + re.sub(r'\W', '_', anim or A['grupos'][m.group(1)]), None
    if item == 'objeto.faixa_rua':
        return 'objeto.faixa_rua_%d' % ((int(anim or 0) % A['faixas']) + 1), None
    return item, anim


def cenas(A):
    """Troca no texto só o item e o anim dos objetos antigos: o resto do arquivo (formato, ordem, espaços) fica como estava."""
    ids = {i['id'] for i in json.load(open(os.path.join(PROJ, 'catalogo', 'catalogo.json'), encoding='utf-8'))['itens']}
    OBJ = re.compile(r'\{[^{}]*"item"\s*:\s*"(?:vegetacao\.[^"]+|objeto\.faixa_rua)"[^{}]*\}')
    for f in sorted(glob.glob(os.path.join(PROJ, 'assets', 'sandbox', '*.cena.json'))):
        txt = open(f, encoding='utf-8').read()
        n = [0]

        def troca(m):
            t = m.group(0)
            o = json.loads(t)
            item, anim = migrar(A, o['item'], o.get('anim'))
            if item == o['item'] and anim == o.get('anim'):
                return t
            assert item in ids, '%s: %s -> %s fora do catálogo' % (os.path.basename(f), o['item'], item)
            t = re.sub(r'("item"\s*:\s*")[^"]+"', lambda x: x.group(1) + item + '"', t, count=1)
            if anim is None:
                t = re.sub(r',\s*"anim"\s*:\s*"[^"]*"|"anim"\s*:\s*"[^"]*"\s*,\s*', '', t, count=1)
            else:
                t = re.sub(r'("anim"\s*:\s*")[^"]*"', lambda x: x.group(1) + anim + '"', t, count=1)
            assert json.loads(t)['item'] == item and json.loads(t).get('anim') == anim, t
            n[0] += 1
            return t
        novo = OBJ.sub(troca, txt)
        if n[0]:
            json.loads(novo)
            open(f, 'w', encoding='utf-8', newline='').write(novo)
            print('%s: %d objetos' % (os.path.basename(f), n[0]))


if __name__ == '__main__':
    A = dados()
    with open(SAIDA, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(A, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n')
    print('gravado', os.path.relpath(SAIDA, os.path.dirname(PROJ)))
    if '--cenas' in sys.argv:
        cenas(A)
