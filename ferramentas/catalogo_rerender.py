#!/usr/bin/env python3
"""catalogo_rerender.py [tamanho=100] [--listar] — refaz e sobe as prévias de TODOS os itens "a revisar" da Central, com as regras novas.
Para quando o Jose aprovou o que já estava certo e deixou o resto (sem anotar) esperando as correções de regra do projeto (revisão 07/12).
- Lê o status da Central (paginado; a Central devolve 1000 por pedido) e pega só etapa "a revisar" (nunca aprovado, anotado, sem render ou para conferir).
- Roda `ferramentas/catalogo.bat --refazer <ids>` em lotes (o .bat detecta a placa e sobe as prévias ao fim de cada lote).
- Pode parar e rodar de novo: lotes já feitos (prévia da Central com o hash atual) são pulados. Itens sem prévia no projeto são ignorados.
Opção --etapa=anotado,"a revisar" escolhe as etapas (padrão: a revisar; aprovado nunca entra).
Uso (CMD, na raiz, com SUPABASE_SECRET_KEY no .env, depois de `git pull`):  python ferramentas/catalogo_rerender.py   |   ... 50   |   ... --listar"""
import os, sys, json, subprocess
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
sys.path.insert(0, os.path.join(RAIZ, 'ferramentas'))
import catalogo_aviso as A
env = {**os.environ, 'PYTHONUTF8': '1'}


def a_revisar(etapas=('a revisar',)):
    st, origem = A.status_central()
    if not st or origem != 'central':
        sys.exit('sem conexão com a Central (precisa de SUPABASE_SECRET_KEY): ' + str(origem))
    cat = json.load(open(os.path.join(RAIZ, 'projeto', 'catalogo', 'catalogo.json'), encoding='utf-8'))['itens']
    sys.path.insert(0, os.path.join(RAIZ, 'projeto', 'pipeline'))
    import previas_catalogo as P
    return [i['id'] for i in cat if st.get(i['id'], {}).get('etapa') in etapas and P.modo(i)], len(st)


if __name__ == '__main__':
    args = [x for x in sys.argv[1:] if not x.startswith('--')]
    n = int(args[0]) if args else 100
    et = tuple(x.strip() for x in next((a[8:] for a in sys.argv if a.startswith('--etapa=')), 'a revisar').split(','))   # --etapa=anotado,a revisar (revisão 08/12: refaz também os anotados; aprovado nunca)
    et = tuple(e for e in et if e != 'aprovado')
    ids, total = a_revisar(et)
    print(f'{total} itens na Central · {len(ids)} com prévia em {et}')
    if '--listar' in sys.argv:
        print(' '.join(ids)); sys.exit(0)
    for k in range(0, len(ids), n):
        lote = ids[k:k + n]; print(f'=== lote {k // n + 1}/{(len(ids) + n - 1) // n} ({len(lote)} itens)', flush=True)
        subprocess.run(['cmd', '/c', os.path.join('ferramentas', 'catalogo.bat'), '--refazer', *lote], cwd=RAIZ, env={**env, 'NOPAUSE': '1'}, stdin=subprocess.DEVNULL)
    print('Fim. Conferir: python plataforma/scripts/catalogo_central.py --conferir')
