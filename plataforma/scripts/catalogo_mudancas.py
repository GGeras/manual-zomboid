#!/usr/bin/env python3
"""Animações/elementos NOVOS ou MUDADOS de um episódio → Central, "para revisão", com a versão anterior ao lado (regra do Jose, 04/12).

Roda sozinho no render FINAL (build.py, etapa 'catalogo', junto da capa). À mão, na raiz do repo:
  python plataforma/scripts/catalogo_mudancas.py 33             # renderiza e sobe
  python plataforma/scripts/catalogo_mudancas.py 33 --simular   # só lista o que subiria (não renderiza nem envia)
  python plataforma/scripts/catalogo_mudancas.py 33 --local     # só renderiza, sem enviar

Entra: item usado no episódio (menos som) que mudou em relação ao origin/main, ou cuja prévia na Central é de outra versão,
e cuja prévia na Central ainda não é desta versão.
07/12 (Jose: "1 imagem por prévia, anterior e atual"): sobe só a prévia ATUAL, sozinha, em <id>-<hash>.<ext> (como o --previas).
A que estava no ar vai, sozinha, para anteriores/<id>_v<N>_<hash>.<ext>; sem prévia na Central, vale projeto/out/catalogo/antes/<id>.(mp4|jpg)
se existir. A Central mostra as duas com os botões Atual × Anterior (nunca as duas num quadro só).
A versão nova na Central invalida a aprovação antiga: o item volta para o Jose conferir.
"""
import sys, json, subprocess, urllib.parse
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import catalogo_central as central
import sync_repo

RAIZ = central.RAIZ
PROJ = RAIZ / 'projeto'
OUT = central.OUT
sys.path.insert(0, str(PROJ / 'pipeline'))


def itens_locais():
    return json.loads((PROJ / 'catalogo' / 'catalogo.json').read_text(encoding='utf-8'))['itens']


def base_main():
    """hash de cada item no origin/main (o projeto "antes" deste trabalho)."""
    r = subprocess.run(['git', 'show', 'origin/main:projeto/catalogo/catalogo.json'], cwd=RAIZ, capture_output=True)
    if r.returncode:
        return {}
    return {i['id']: i['hash'] for i in json.loads(r.stdout.decode('utf-8'))['itens']}


def _ep(e):
    """'07' e 7 viram '7'; episódio com nome ('site', 'diario', 'perdido') fica como está (int('site') derrubava a etapa, 20/12)."""
    e = str(e).strip()
    return str(int(e)) if e.isdigit() else e.lower()


def candidatos(ep, banco):
    import previas_catalogo as prev
    main_ = base_main()
    lista = []
    for i in itens_locais():
        if i['categoria'] == 'som' or _ep(ep) not in [_ep(e) for e in i['episodios']] or not prev.modo(i):
            continue
        b = (banco or {}).get(i['id'])
        mudou = main_.get(i['id']) != i['hash'] or bool(b and b.get('previa_path') and b.get('previa_hash') != i['hash'])
        if mudou and not (b and b.get('previa_hash') == i['hash']):
            lista.append((i, prev.EXT[prev.modo(i)]))
    return lista


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        sys.exit(__doc__)
    ep, ids = args[0], args[1:]
    simular, local = '--simular' in sys.argv, '--local' in sys.argv
    py = sys.executable
    subprocess.run([py, str(PROJ / 'pipeline' / 'catalogo.py'), '--gerar'], cwd=RAIZ, check=True)
    url = cab = banco = None
    if not local:
        try:
            url, cab = central.env()
            banco = {i['id']: i for i in central.req('GET', f'{url}/rest/v1/catalogo_itens?select=id,hash,previa_path,previa_hash', cab)}
        except SystemExit as e:
            if not simular:
                raise
            print('sem a Central:', e)
    lista = candidatos(ep, banco)
    if ids:
        lista = [x for x in lista if x[0]['id'] in ids]
    print(f'EP{ep}: {len(lista)} item(ns) novo(s)/mudado(s) para revisão')
    for i, _ in lista:
        print('  ', i['id'], '(na Central)' if banco and i['id'] in banco else '(novo)')
    if simular or not lista:
        return
    r = subprocess.run([py, str(PROJ / 'pipeline' / 'previas_catalogo.py'), *[i['id'] for i, _ in lista]], cwd=PROJ)
    linhas = {l['id']: l for l in sync_repo.catalogo(str(RAIZ))}
    erros = 1 if r.returncode else 0
    for i, ext in lista:
        id_, depois = i['id'], OUT / (i['id'] + ext)
        if not depois.exists():
            print('sem prévia, não subiu:', id_)
            erros += 1
            continue
        antes = next((p for e in ('.mp4', '.jpg') for p in [OUT / 'antes' / (id_ + e)] if p.exists()), None)
        b = (banco or {}).get(id_)
        if local:
            print('renderizado', depois, '(anterior local: %s)' % antes if antes else '')
            continue
        try:
            q = urllib.parse.quote(id_)
            caminho = f'{id_}-{i["hash"]}{ext}'
            if b and b.get('previa_path'):
                central.guardar_anterior(url, cab, id_, b)   # a prévia no ar (sozinha) vira a anterior
            elif antes:
                central.req('POST', f'{url}/storage/v1/object/catalogo/{urllib.parse.quote(f"anteriores/{id_}_v0_antes{antes.suffix}")}', cab,
                            antes.read_bytes(), central.TIPOS[antes.suffix], {'x-upsert': 'true'})
            central.req('POST', f'{url}/storage/v1/object/catalogo/{urllib.parse.quote(caminho)}', cab, depois.read_bytes(),
                        central.TIPOS[depois.suffix], {'x-upsert': 'true'})
            central.req('POST', f'{url}/rest/v1/catalogo_itens?on_conflict=id', cab, [linhas[id_]],
                        extra={'Prefer': 'resolution=merge-duplicates,return=minimal'})
            central.req('PATCH', f'{url}/rest/v1/catalogo_itens?id=eq.{q}', cab, {'previa_path': caminho, 'previa_hash': i['hash']},
                        extra={'Prefer': 'return=minimal'})
            velho = (b or {}).get('previa_path')
            lixo = [x for x in (velho, f'solo/{id_}{ext}') if x and x != caminho]
            if lixo:   # a velha já está em anteriores/; o solo/ era do ANTES | DEPOIS antigo
                try:
                    central.req('DELETE', f'{url}/storage/v1/object/catalogo', cab, {'prefixes': lixo})
                except Exception:
                    pass
            print('subiu para revisão:', id_, '(com a anterior)' if (b and b.get('previa_path')) or antes else '(novo)')
        except Exception as e:   # um item com problema não segura os outros
            print('ERRO em', id_, ':', getattr(e, 'read', lambda: e)())
            erros += 1
    sys.exit(1 if erros else 0)


if __name__ == '__main__':
    main()
