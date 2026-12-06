"""Ficha rápida de um item, receita ou texto, a partir de referencias/dados-do-jogo/ (gerado pelo extrair.py).

Uso (raiz do repo):
  python ferramentas/dados_jogo/buscar.py martelo          # procura em nome PT-BR, EN e id
  python ferramentas/dados_jogo/buscar.py Base.Hammer      # ficha completa: props, receitas, onde acha, ícone
  python ferramentas/dados_jogo/buscar.py --receita pote   # receitas pelo nome/id
"""
import json, os, re, sys, unicodedata

RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
D = os.path.join(RAIZ, 'referencias', 'dados-do-jogo')
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')


def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFD', str(s).lower()) if unicodedata.category(c) != 'Mn')


def carrega(n):
    with open(os.path.join(D, n), encoding='utf-8') as f:
        return json.load(f)


def ficha(full, itens, receitas, onde):
    it = itens[full]
    print(f"\n== {it.get('pt') or '(sem nome PT-BR)'}  [{full}]  EN: {it.get('en', '')}")
    for k, v in it.items():
        if k not in ('pt', 'en'):
            print(f'  {k} = {v}')
    curto = full.split('.')[-1]
    tags = [t.lower() + ']' for t in it.get('Tags', '').split(';') if t] + [t.lower() + ' ' for t in it.get('Tags', '').split(';') if t] + [t.lower() + ';' for t in it.get('Tags', '').split(';') if t]
    pt = it.get('pt') or '#sem-nome#'

    def cita(txt):
        low = txt.lower()
        return (re.search(r'base\.' + re.escape(curto.lower()) + r'(?![\w])', low) or f'[{pt}' in txt or f'/ {pt}' in txt or f' {pt} ×' in txt
                or f'{pt}]' in txt or any(t in low for t in tags))
    faz = [r for r in receitas if any(cita(s) for s in r['saidas'])]
    usa = [r for r in receitas if any(cita(s) for s in r['entradas'])]
    if usa:
        print('  -- usado em: ' + '; '.join(f"{r['pt'] or r['id']}" for r in usa[:25]))
    if faz:
        print('  -- feito por: ' + '; '.join(f"{r['pt'] or r['id']}" for r in faz[:25]))
    if full in onde:
        print('  -- onde acha (lista, peso): ' + ', '.join(f'{c} {p:g}' for c, p in onde[full][:15]))
    print(f"  -- ícone: Item_{it.get('Icon') or curto}")


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        return
    itens = carrega('itens.json')
    receitas = carrega('receitas.json')
    onde = carrega('onde-encontrar.json')
    if a[0] == '--receita':
        q = norm(' '.join(a[1:]))
        for r in receitas:
            if q in norm(r['pt']) or q in norm(r['id']) or q in norm(r['en']):
                print(f"\n== {r['pt']}  [{r['id']}]  categoria {r['categoria']}, tempo {r['tempo']}, XP {r['xp']}, "
                      f"aprender {r['aprender']} {r['aprende_sozinho']}  ({r['arquivo']})")
                for e in r['entradas']:
                    print('  entra:', e)
                for s in r['saidas']:
                    print('  sai:  ', s)
        return
    q = ' '.join(a)
    if q in itens:
        ficha(q, itens, receitas, onde)
        return
    nq = norm(q)
    achados = [k for k, v in itens.items() if nq in norm(v.get('pt', '')) or nq in norm(v.get('en', '')) or nq in norm(k)]
    if len(achados) == 1:
        ficha(achados[0], itens, receitas, onde)
        return
    for k in achados[:80]:
        print(f"{k:45} {itens[k].get('pt', '')}")
    print(f'({len(achados)} itens)')


main()
