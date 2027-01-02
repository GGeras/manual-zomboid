#!/usr/bin/env python3
"""Catálogo por contexto da simulação e coerência das tomadas (Klistro, 02/01: pouco uso do catálogo, cenário fraco, falta de lógica).

Uso (na raiz do repo):
  python ferramentas/contexto.py               lista os contextos
  python ferramentas/contexto.py dormir        kit do contexto: ordem lógica, lugar, móveis, objetos, animações e sons (ids e nomes do catálogo)
  python ferramentas/contexto.py --ep 77       confere as tomadas do EP (projeto/ep77.tomadas.json): variedade, cenário vazio, salto de lugar e fala × tela
  python ferramentas/contexto.py --ep 77 --contexto dormir
Contextos em canal/contextos.json. Só AVISA (não barra): sai sempre 0, salvo id do contexto que não existe no catálogo (sai 1).
O conferir_roteiro.py chama avisos(NN) deste módulo.
"""
import json, re, sys, unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
MIN_ITENS = 12        # objetos e móveis diferentes no episódio
MIN_POR_CONTEXTO = 6  # deles, vindos do kit do contexto
PREFIXOS = ('objeto.', 'movel.', 'vegetacao.', 'veiculo.')


def ler(p):
    return json.loads((RAIZ / p).read_text(encoding='utf-8'))


def catalogo():
    return {i['id']: i for i in ler('projeto/catalogo/catalogo.json')['itens']}


def contextos():
    return {k: v for k, v in ler('canal/contextos.json').items() if not k.startswith('_')}


def sem_acento(t):
    return unicodedata.normalize('NFD', t or '').encode('ascii', 'ignore').decode().lower()


def faltando_no_catalogo():
    cat = catalogo()
    return [(c, i) for c, v in contextos().items() for g in ('moveis', 'objetos', 'animacoes', 'sons') for i in v.get(g, []) if i not in cat]


def contexto_do_ep(nn, tomadas):
    """Contexto declarado no roteiro (cabeçalho `contexto:`) ou o que mais divide ids com as tomadas."""
    for md in RAIZ.glob(f'roteiros/ep{nn}-*.md'):
        m = re.search(r'^contexto:\s*(\w+)', md.read_text(encoding='utf-8'), re.M)
        if m and m.group(1) in contextos():
            return m.group(1)
    usados = {o['id'] for t in tomadas for o in t.get('objetos', []) if isinstance(o, dict) and o.get('id')}
    usados |= {a.get('acao') for t in tomadas for a in t.get('acoes', [])}
    pontos = {c: len(usados & {i for g in ('moveis', 'objetos', 'animacoes') for i in v.get(g, [])}) for c, v in contextos().items()}
    melhor = max(pontos, key=pontos.get)
    return melhor if pontos[melhor] else None


def avisos(nn, ctx=None):
    arq = RAIZ / 'projeto' / f'ep{nn}.tomadas.json'
    if not arq.exists():
        return []
    tomadas = json.loads(arq.read_text(encoding='utf-8')).get('tomadas', [])
    out, itens, anterior = [], set(), None
    for t in tomadas:
        ids = [o['id'] if isinstance(o, dict) else o for o in t.get('objetos', [])]
        ids = [i for i in ids if i and i.startswith(PREFIXOS)]
        itens.update(ids)
        n = f"T{t.get('T')}"
        if len(set(ids)) < 2:
            out.append(f'{n}: cenário com {len(set(ids))} objeto(s) na ficha (mínimo 2: o que a fala ensina e o que situa o lugar)')
        lugar = (t.get('lugar') or '').split(',')[0].strip()
        tr = t.get('transicao') or {}
        if anterior and lugar and lugar != anterior and not (isinstance(tr, dict) and tr.get('motivo')):
            out.append(f'{n}: muda de lugar ({anterior} -> {lugar}) sem transicao.motivo; o público não sabe por que foi para lá')
        anterior = lugar or anterior
        ex = t.get('exemplo')
        if isinstance(ex, dict):
            for p in ex.get('partes', []):
                if p.get('onde') == 'cena' and p.get('id', '').startswith(PREFIXOS) and p['id'] not in ids:
                    out.append(f"{n}: a fala diz \"{p.get('palavra')}\" e {p['id']} não está nos objetos da tomada")
    ctx = ctx or contexto_do_ep(nn, tomadas)
    if len(itens) < MIN_ITENS:
        out.append(f'EP{nn}: {len(itens)} objetos/móveis diferentes no vídeo (mínimo {MIN_ITENS}); ver python ferramentas/contexto.py {ctx or "<contexto>"}')
    if ctx:
        v = contextos()[ctx]
        do_kit = itens & set(v.get('moveis', []) + v.get('objetos', []))
        if len(do_kit) < MIN_POR_CONTEXTO:
            livres = [i for i in v.get('objetos', []) + v.get('moveis', []) if i not in itens][:6]
            out.append(f'EP{nn}: só {len(do_kit)} itens do kit "{ctx}" (mínimo {MIN_POR_CONTEXTO}); ainda livres: {", ".join(livres)}')
    return out


def mostra(ctx):
    cat, v = catalogo(), contextos()[ctx]
    print(f'{ctx}\n  ordem: {v["ideia"]}\n  lugar: {v["lugar"]}')
    for g in ('moveis', 'objetos', 'animacoes', 'sons'):
        print(f'  {g}:')
        for i in v.get(g, []):
            print(f'    {i}  ({cat.get(i, {}).get("nome", "NÃO EXISTE NO CATÁLOGO")})')


def main(a):
    ruins = faltando_no_catalogo()
    for c, i in ruins:
        print(f'ERRO contexto {c}: {i} não está no catalogo.json')
    if '--ep' in a:
        nn = a[a.index('--ep') + 1]
        ctx = a[a.index('--contexto') + 1] if '--contexto' in a else None
        r = avisos(nn, ctx)
        print('\n'.join('AVISO ' + x for x in r) or f'EP{nn}: sem aviso de contexto')
    elif a:
        if a[0] not in contextos():
            print('contexto desconhecido:', a[0], '| há:', ', '.join(contextos()))
        else:
            mostra(a[0])
    else:
        print('contextos:', ', '.join(contextos()))
    return 1 if ruins else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
