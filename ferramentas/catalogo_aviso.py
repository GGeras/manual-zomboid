#!/usr/bin/env python3
"""Aviso do catálogo: itens que um episódio usa e que não estão aprovados na versão atual.

Uso (na raiz do repo):
  python ferramentas/catalogo_aviso.py           resumo por episódio (só os não publicados)
  python ferramentas/catalogo_aviso.py --ep 32   lista item por item do EP32
  python ferramentas/catalogo_aviso.py --ficha 32          ficha curta do EP32: item, etapa, código e uso (ler antes de mexer no episódio)
  python ferramentas/catalogo_aviso.py --aprovados [cat]   só os aprovados (reusar antes de criar), opcional por categoria
O validar.py chama este módulo (mesmo --ep). Só avisa: nunca dá erro.

Itens e episódios: projeto/catalogo/catalogo.json (campo "episodios").
Status: view `catalogo` da Central (id, etapa, versao), lida com SUPABASE_SECRET_KEY (ambiente ou .env da raiz).
Sem chave ou sem internet: usa o último status salvo em projeto/out/catalogo/status.json (fora do git).
"""
import os, re, sys, json, time, urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
CATALOGO = RAIZ / 'projeto' / 'catalogo' / 'catalogo.json'
CACHE = RAIZ / 'projeto' / 'out' / 'catalogo' / 'status.json'
ETAPAS = ['anotado', 'sem render', 'para conferir', 'a revisar']


def _chave():
    """Mesma leitura do env() de plataforma/scripts/catalogo_central.py, sem sair quando falta a chave."""
    f = RAIZ / '.env'
    if f.exists():
        for l in f.read_text(encoding='utf-8').splitlines():
            if '=' in l and not l.lstrip().startswith('#'):
                k, v = l.split('=', 1)
                os.environ.setdefault(k.strip(), v.strip().strip('"'))
    url = os.environ.get('SUPABASE_URL', 'https://tephnuzsuoamhfukeqsi.supabase.co').rstrip('/')
    chave = os.environ.get('SUPABASE_SECRET_KEY') or os.environ.get('SUPABASE_SERVICE_ROLE_KEY')
    return url, chave


def status_central():
    """{id: {etapa, versao}}, origem ('central' | 'cache de <data>'), ou (None, motivo)."""
    url, chave = _chave()
    if chave:
        cab = {'apikey': chave}
        if chave.startswith('eyJ'):
            cab['Authorization'] = f'Bearer {chave}'
        try:
            linhas = []   # o Supabase devolve no máximo 1000 linhas por pedido: lê em páginas (com 2300 itens o status ficava só com 1000)
            while True:
                r = urllib.request.Request(f'{url}/rest/v1/catalogo?select=id,etapa,versao&order=id&limit=1000&offset={len(linhas)}', headers=cab)
                with urllib.request.urlopen(r, timeout=10) as resp:
                    lote = json.loads(resp.read().decode('utf-8'))
                linhas += lote
                if len(lote) < 1000:
                    break
            st = {l['id']: {'etapa': l['etapa'], 'versao': l['versao']} for l in linhas}
            try:
                CACHE.parent.mkdir(parents=True, exist_ok=True)
                CACHE.write_text(json.dumps({'em': time.strftime('%Y-%m-%d %H:%M'), 'itens': st}, ensure_ascii=False), encoding='utf-8')
            except OSError:
                pass
            return st, 'central'
        except Exception:
            pass
    try:
        c = json.loads(CACHE.read_text(encoding='utf-8'))
        return c['itens'], f"cache de {c.get('em', '?')}"
    except Exception:
        return None, 'sem chave' if not chave else 'sem conexão'


def publicados():
    eps = set()
    for f in (RAIZ / 'roteiros').glob('*.md'):
        t = f.read_text(encoding='utf-8')
        m = re.match(r'---\n(.*?)\n---', t, re.S)
        if m and re.search(r'^status:\s*publicado\s*$', m.group(1), re.M):
            e = re.search(r'^ep:\s*(\d+)', m.group(1), re.M)
            if e:
                eps.add(e.group(1).zfill(2))
    return eps


def avisos(ep=None):
    """Lista de textos de AVISO. ep=None: resumo dos episódios não publicados; ep='32': item por item."""
    try:
        itens = json.loads(CATALOGO.read_text(encoding='utf-8'))['itens']
    except Exception:
        return ['catálogo: projeto/catalogo/catalogo.json ausente ou inválido']
    st, origem = status_central()
    if st is None:
        return [f'status do catálogo indisponível ({origem}); avisos do catálogo não conferidos']
    ep = ep.zfill(2) if ep else None
    pub = set() if ep else publicados()
    por_ep = {}
    for i in itens:
        c = st.get(i['id'])
        if c is None or (c.get('versao') or 0) < i.get('versao', 1):
            etapa = 'a revisar'   # item novo ou versão nova ainda não sincronizada na Central
        else:
            etapa = c['etapa']
        if etapa == 'aprovado':
            continue
        for e in i.get('episodios', []):
            if (ep and e == ep) or (not ep and e not in pub):
                por_ep.setdefault(e, []).append((i['id'], etapa))
    out = []
    fonte = '' if origem == 'central' else f' [{origem}]'
    if ep:
        lst = sorted(por_ep.get(ep, []), key=lambda x: (ETAPAS.index(x[1]) if x[1] in ETAPAS else 9, x[0]))
        out += [f'catálogo EP{ep} · {i} · {etapa}{fonte}' for i, etapa in lst]
        if not lst:
            print(f'catálogo EP{ep}: todos os itens aprovados{fonte}')
    else:
        for e in sorted(por_ep):
            lst = por_ep[e]
            cont = ' · '.join(f'{n} {k}' for k in ETAPAS if (n := sum(1 for _, x in lst if x == k)))
            out.append(f'catálogo EP{e}: {len(lst)} item(ns) não aprovado(s) ({cont}){fonte} → validar.py --ep {e}')
    return out


def _etapas(itens, st):
    out = {}
    for i in itens:
        c = (st or {}).get(i['id'])
        out[i['id']] = '?' if st is None else ('a revisar' if c is None or (c.get('versao') or 0) < i.get('versao', 1) else c['etapa'])
    return out


def ficha(ep=None, categoria=None, so_aprovados=False):
    """Texto curto para o Claude: uma linha por item (id · etapa · código · uso). Evita ler o código e o catalogo.json inteiro."""
    itens = json.loads(CATALOGO.read_text(encoding='utf-8'))['itens']
    st, origem = status_central()
    et = _etapas(itens, st)
    ep = ep.zfill(2) if ep else None
    sel = [i for i in itens if (not ep or ep in i.get('episodios', [])) and (not categoria or i['categoria'] == categoria)
           and (not so_aprovados or et[i['id']] == 'aprovado')]
    titulo = f'EP{ep}' if ep else 'aprovados' + (f' ({categoria})' if categoria else '')
    linhas = [f'# Catálogo · {titulo} · {len(sel)} item(ns) · status: {origem if st is not None else "indisponível (" + origem + ")"}']
    for cat in sorted({i['categoria'] for i in sel}):
        linhas.append(f'## {cat}')
        for i in sorted((i for i in sel if i['categoria'] == cat), key=lambda i: i['id']):
            uso = f" · uso: {i['parametros']}" if i.get('parametros') else ''
            linhas.append(f"- {i['id']} · {et[i['id']]} · v{i.get('versao', 1)} · {i['arquivo']}{uso}")
    return '\n'.join(linhas)


def ep_arg(argv):
    if '--ep' in argv:
        i = argv.index('--ep')
        if i + 1 < len(argv):
            return argv[i + 1]
    return None


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--ficha' in a and a.index('--ficha') + 1 < len(a):
        print(ficha(ep=a[a.index('--ficha') + 1]))
    elif '--aprovados' in a:
        resto = [x for x in a if not x.startswith('--')]
        print(ficha(categoria=resto[0] if resto else None))   # 31/12: sem aprovação na Central, lista tudo
    else:
        for x in avisos(ep_arg(a)):
            print('AVISO:', x)
