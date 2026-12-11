#!/usr/bin/env python3
"""Notas do Jose nas regras (aba Regras da Central) -> o que o Claude ajusta. Só biblioteca padrão.

  python plataforma/scripts/regras_central.py --pendencias        # notas abertas, com o trecho da regra (início de sessão)
  python plataforma/scripts/regras_central.py --resolver ID [ID]  # marca como feitas

Estado: 'mudou' = a seção mudou desde a nota (conferir se atende e resolver); 'aberta' = ainda igual (falta fazer).
Precisa de SUPABASE_SECRET_KEY (igual ao catalogo_central.py).
"""
import sys
import urllib.parse
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from catalogo_central import env, req  # noqa: E402
from regras import gerar  # noqa: E402


def pendencias():
    url, cab = env()
    try:
        notas = req('GET', f'{url}/rest/v1/regras_notas_v?resolvida=eq.false&select=id,alvo,hash,nota,autor_nome,criado_em&order=alvo,criado_em', cab)
    except Exception as e:  # tabela ainda não criada
        print(f'Sem notas de regra (banco: aplicar plataforma/supabase/migrations/20261211150000_regras_notas.sql). {e}')
        return
    if not notas:
        print('Nenhuma nota aberta nas regras.')
        return
    m = gerar()
    secoes = {s['id']: s for d in m['docs'] for s in d['secoes']}
    # nota no doc inteiro: o hash é o das seções juntas (igual à tela)
    secoes.update({d['id']: {'hash': ''.join(s['hash'] for s in d['secoes'])} for d in m['docs']})
    docs = {d['id']: d for d in m['docs']}
    for n in notas:
        s = secoes.get(n['alvo'])
        estado = 'SUMIU (doc/seção não existe mais)' if not s and n['alvo'] not in docs else 'mudou' if s and n['hash'] and s['hash'] != n['hash'] else 'aberta'
        print(f"\n#{n['id']} [{estado}] {n['alvo']} — {n['autor_nome']} {n['criado_em'][:10]}\n  {n['nota']}")
    print(f'\n{len(notas)} nota(s). Aplicar no doc e depois: --resolver ID')


def resolver(ids):
    url, cab = env()
    lista = ','.join(str(int(i)) for i in ids)
    req('PATCH', f'{url}/rest/v1/regras_notas?id=in.({urllib.parse.quote(lista, safe=",")})', cab,
        {'resolvida': True, 'resolvida_em': datetime.now(timezone.utc).isoformat()}, extra={'Prefer': 'return=minimal'})
    print('resolvidas:', lista)


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--pendencias' in a:
        pendencias()
    elif '--resolver' in a:
        resolver([x for x in a if not x.startswith('--')])
    else:
        print(__doc__)
