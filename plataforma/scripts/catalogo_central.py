#!/usr/bin/env python3
"""Catálogo ↔ Central (Supabase). Só biblioteca padrão.

Uso (na raiz do repo):
  python plataforma/scripts/catalogo_central.py --previas      # sobe projeto/out/catalogo/*.mp4 (bucket privado 'catalogo')
      antes de trocar, a prévia que estava no ar vai para anteriores/<id>_v<N>_<hash>.<ext> (só a última; a mais velha é apagada).
      Assim a Central mostra atual × anterior lado a lado e o bucket não cresce: no máximo 2 prévias por item.
  python plataforma/scripts/catalogo_central.py --pendencias   # anotações abertas por etapa (para o Claude corrigir em lote)
  python plataforma/scripts/catalogo_central.py --resolver ID [ID...]   # marca as correções desses itens como feitas

Precisa de SUPABASE_SECRET_KEY no ambiente ou em .env na raiz (fora do git: .gitignore).
SUPABASE_URL é opcional (padrão: projeto da Central).
"""
import os, sys, json, subprocess, urllib.request, urllib.parse
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
OUT = RAIZ / 'projeto' / 'out' / 'catalogo'
TIPOS = {'.mp4': 'video/mp4', '.png': 'image/png', '.jpg': 'image/jpeg', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg'}


def env():
    f = RAIZ / '.env'
    if not f.exists():   # pasta de trabalho separada (git worktree): vale o .env da pasta principal do mesmo repo
        r = subprocess.run(['git', 'rev-parse', '--path-format=absolute', '--git-common-dir'], cwd=RAIZ, capture_output=True, text=True)
        if r.returncode == 0:
            f = Path(r.stdout.strip()).parent / '.env'
    if f.exists():
        for l in f.read_text(encoding='utf-8').splitlines():
            if '=' in l and not l.lstrip().startswith('#'):
                k, v = l.split('=', 1)
                os.environ.setdefault(k.strip(), v.strip().strip('"'))
    url = os.environ.get('SUPABASE_URL', 'https://tephnuzsuoamhfukeqsi.supabase.co').rstrip('/')
    chave = os.environ.get('SUPABASE_SECRET_KEY') or os.environ.get('SUPABASE_SERVICE_ROLE_KEY')
    if not chave:
        sys.exit('faltou SUPABASE_SECRET_KEY (ambiente ou .env na raiz do repo)')
    cab = {'apikey': chave}
    if chave.startswith('eyJ'):
        cab['Authorization'] = f'Bearer {chave}'
    return url, cab


def req(metodo, url, cab, corpo=None, tipo='application/json', extra=None):
    dados = corpo if isinstance(corpo, (bytes, type(None))) else json.dumps(corpo).encode()
    r = urllib.request.Request(url, method=metodo, data=dados, headers={**cab, 'Content-Type': tipo, **(extra or {})})
    with urllib.request.urlopen(r, timeout=120) as resp:
        txt = resp.read().decode('utf-8', 'replace')
        return json.loads(txt) if txt.strip().startswith(('[', '{')) else txt


def guardar_anterior(url, cab, id_, item):
    """Copia a prévia no ar para anteriores/ antes de ser trocada. Falhar aqui nunca impede a prévia nova de subir."""
    velho, hv = item.get('previa_path'), item.get('previa_hash')
    if not velho or not hv:
        return
    try:
        # (o Supabase recusa '~' em nome de arquivo: InvalidKey)
        # versão da prévia velha: a das anotações feitas nela; senão a do banco, se o hash ainda é o mesmo
        r = req('GET', f'{url}/rest/v1/catalogo_revisoes?item_id=eq.{urllib.parse.quote(id_)}&hash=eq.{urllib.parse.quote(hv)}&select=versao&limit=1', cab)
        v = r[0]['versao'] if r else (item.get('versao') if item.get('hash') == hv else 0)
        destino = f'anteriores/{id_}_v{v or 0}_{hv}{Path(velho).suffix}'
        lst = req('POST', f'{url}/storage/v1/object/list/catalogo', cab, {'prefix': 'anteriores', 'search': id_ + '_v', 'limit': 20})
        antigos = [f"anteriores/{o['name']}" for o in lst if o.get('name', '').startswith(id_ + '_v')]
        if antigos:
            req('DELETE', f'{url}/storage/v1/object/catalogo', cab, {'prefixes': antigos})
        req('POST', f'{url}/storage/v1/object/copy', cab, {'bucketId': 'catalogo', 'sourceKey': velho, 'destinationKey': destino})
    except Exception as ex:
        print(f'  (anterior de {id_} não guardada: {ex.__class__.__name__} {getattr(ex, "read", lambda: b"")()[:200]!r})')


def previas():
    url, cab = env()
    man = json.loads((OUT / 'previas.json').read_text(encoding='utf-8')) if (OUT / 'previas.json').exists() else {}
    no_banco = {i['id']: i for i in req('GET', f'{url}/rest/v1/catalogo_itens?select=id,hash,versao,previa_path,previa_hash', cab)}
    n = 0
    for id_, h in sorted(man.items()):
        arq = next((OUT / (id_ + e) for e in TIPOS if (OUT / (id_ + e)).exists()), None)
        item = no_banco.get(id_)
        if not arq or not item:
            print('pulado (sem arquivo ou item fora do banco):', id_)
            continue
        if item['previa_hash'] == h:
            continue
        # caminho novo a cada versão (<id>-<hash>.<ext>): sobrescrever o mesmo caminho fazia o cache servir a prévia velha como "atual"
        caminho = f'{id_}-{h}{arq.suffix}'
        guardar_anterior(url, cab, id_, item)
        meta = arq.with_suffix('.json')   # mapa de cenário: conversão pixel -> mundo (mapa_catalogo.mjs)
        mapa = {'mapa': json.loads(meta.read_text(encoding='utf-8'))} if meta.exists() else {}
        req('POST', f'{url}/storage/v1/object/catalogo/{urllib.parse.quote(caminho)}', cab, arq.read_bytes(),
            TIPOS[arq.suffix], {'x-upsert': 'true'})
        req('PATCH', f'{url}/rest/v1/catalogo_itens?id=eq.{urllib.parse.quote(id_)}', cab,
            {'previa_path': caminho, 'previa_hash': h, **mapa}, extra={'Prefer': 'return=minimal'})
        velho = item.get('previa_path')
        if velho and velho != caminho:   # a velha já foi copiada para anteriores/; não deixa lixo no bucket
            try:
                req('DELETE', f'{url}/storage/v1/object/catalogo', cab, {'prefixes': [velho]})
            except Exception as ex:
                print(f'  (prévia velha {velho} não apagada: {ex.__class__.__name__})')
        n += 1
        print('subiu', caminho)
    print(f'{n} prévia(s) enviada(s)')


def pendencias():
    """O que fazer, por etapa: anotadas (corrigir o código), sem render (rodar catalogo.bat + --previas), para conferir (Jose olha)."""
    url, cab = env()
    notas = req('GET', f'{url}/rest/v1/catalogo_notas?estado=neq.resolvida&select=item_id,versao,nota,tempo,autor_nome,estado&order=item_id,criado_em', cab)
    if not notas:
        print('Nenhuma anotação aberta.')
        return
    for estado, titulo in (('anotada', 'CORRIGIR NO CÓDIGO'), ('sem render', 'FALTA RENDER (catalogo.bat e --previas)'),
                           ('para conferir', 'PARA O JOSE CONFERIR NA CENTRAL')):
        lista = [n for n in notas if n['estado'] == estado]
        if not lista:
            continue
        print(f'\n## {titulo}: {len(lista)} anotação(ões) em {len({n["item_id"] for n in lista})} item(ns)')
        for n in lista:
            t = f" [{n['tempo']}s]" if n['tempo'] is not None else ''
            print(f"- {n['item_id']} (v{n['versao']}){t} — {n['autor_nome']}: {n['nota']}")


def resolver(ids):
    url, cab = env()
    lista = ','.join('"%s"' % i for i in ids)
    req('PATCH', f'{url}/rest/v1/catalogo_revisoes?decisao=eq.corrigir&resolvida=eq.false&item_id=in.({urllib.parse.quote(lista, safe=",")})',
        cab, {'resolvida': True}, extra={'Prefer': 'return=minimal'})
    print('marcadas como feitas:', ', '.join(ids))


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--previas' in a:
        previas()
    elif '--pendencias' in a:
        pendencias()
    elif '--resolver' in a:
        resolver([x for x in a if not x.startswith('--')])
    else:
        print(__doc__)
