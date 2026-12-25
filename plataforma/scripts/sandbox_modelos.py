#!/usr/bin/env python3
"""Sobe malhas, sprites e skins do jogo para a Sandbox da Central (regra 14). Só biblioteca padrão.

  python plataforma/scripts/sandbox_modelos.py            # sobe o que mudou
  python plataforma/scripts/sandbox_modelos.py --simular  # só lista

Bucket privado 'catalogo', pasta modelos/:
  itens/<Cat>.json          <- projeto/assets/pz/itens/<Cat>.js      (objetos: malha + textura)
  itens/_models.json        <- as malhas de models.js que o catálogo coloca numa cena (campo "cena")
  tiles/meta.json + <n>.png <- projeto/assets/tiles/ (desenhos do jogo)
  tiles/vegetacao.json      <- assets/tiles/vegetacao.js (sprites do plantio por estado/estágio e das folhas, para a placa cruzada)
  tiles/moveis3d.json (índice: sprite -> modelo e pacote) + tiles/moveis3d/<família>.json (caixas e textura) <- assets/tiles/moveis3d.json
    (a Sandbox baixa só o pacote da família que a cena usa, não os ~15 MB)
  veiculos/_index.json, <car>.json, skins/<s>.png <- projeto/assets/pz/veiculos/ (+ roda.png do tex.js)
  figuras/v3/<id>.json, anim/<esqueleto>/<clipe>.json         <- projeto/out/figuras/ (animais, zumbis, personagem; gerar antes: node pipeline/figuras.mjs)
Pula o que já está no ar com o mesmo hash (modelos/_hash.json). Sem o registro (apagado, envio interrompido), confere o
md5 de cada arquivo no storage: o que já está igual lá não sobe de novo. Envia 8 arquivos por vez (--paralelo N muda).
Precisa de SUPABASE_SECRET_KEY (igual ao catalogo_central.py).
"""
import base64
import hashlib
import json
import math
import re
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from catalogo_central import RAIZ, env, req  # noqa: E402

ASSETS = RAIZ / 'projeto' / 'assets'


def js_para_json(f: Path) -> bytes:
    """`export default {...}` (com comentários antes) -> JSON."""
    t = f.read_text(encoding='utf-8')
    i = t.find('export default')
    if i < 0:
        raise SystemExit(f'{f}: falta "export default"')
    s = t[i + len('export default'):].strip().rstrip(';')
    json.loads(s)  # confere
    return s.encode('utf-8')


def exportado(f: Path):
    return json.loads(js_para_json(f))


def models_json() -> bytes:
    """Objetos cuja malha mora em models.js: só as que o catálogo usa, com a textura e a pose de chão (pz.js ITEM_ROT)."""
    itens = json.loads((RAIZ / 'projeto' / 'catalogo' / 'catalogo.json').read_text(encoding='utf-8'))['itens']
    usa = {c['malha']: c['tex'] for i in itens if (c := i.get('cena')) and c.get('arq') == 'models'}
    malhas, tex = exportado(ASSETS / 'pz' / 'models.js')['mesh'], exportado(ASSETS / 'pz' / 'tex.js')
    pz = (RAIZ / 'projeto' / 'pz.js').read_text(encoding='utf-8')
    bloco = re.search(r'const ITEM_ROT = \{(.*?)\};', pz, re.S).group(1)
    ang = {'-Math.PI / 2': -math.pi / 2, 'Math.PI / 2': math.pi / 2, 'Math.PI': math.pi, '0': 0}
    rot = {n: [ang[a.strip()] for a in v.split(',')] for n, v in re.findall(r'(\w+): \[([^\]]*)\]', bloco)}
    mesh = {n: {**malhas[n], **({'rot': rot[n]} if n in rot else {})} for n in usa if n in malhas}
    return json.dumps({'mesh': mesh, 'tex': {n: tex[t] for n, t in usa.items() if t in tex}}, separators=(',', ':')).encode()


def roda_png() -> bytes:
    """Textura da roda do jogo (tex.js, a mesma do vídeo)."""
    return base64.b64decode(exportado(ASSETS / 'pz' / 'tex.js')['vehicle_wheel'].split(',', 1)[1])


_M3D = {}
def moveis3d():
    """moveis3d.json partido por família (campo f do modelo): índice leve + um pacote por família."""
    if not _M3D:
        d = json.loads((ASSETS / 'tiles' / 'moveis3d.json').read_text(encoding='utf-8'))
        lisas = ASSETS / 'tiles' / 'malhas3d.json'   # malha lisa (malhas3d.py) vai junto do modelo de caixas
        for m, v in (json.loads(lisas.read_text(encoding='utf-8'))['modelos'] if lisas.exists() else {}).items():
            if m in d['modelos']:
                d['modelos'][m]['malha'] = v
        pac = {m: v.get('f', 'outros') for m, v in d['modelos'].items()}
        _M3D['indice'] = json.dumps({'itens': {s: {**i, 'p': pac[i['m']]} for s, i in d['itens'].items() if i['m'] in pac}},
                                    separators=(',', ':')).encode()
        for f in sorted(set(pac.values())):
            _M3D[f] = json.dumps({'modelos': {m: v for m, v in d['modelos'].items() if pac[m] == f}}, separators=(',', ':')).encode()
    return _M3D


def pacotes3d():
    return [k for k in moveis3d() if k != 'indice']


LIMITE = 18 * 2**20   # tamanho de cada parte; o bucket 'catalogo' recusa arquivo acima de 20 MB
DIVIDE = int(19.5 * 2**20)   # só divide o que não cabe inteiro
_partes = {}


def partes_itens(p: Path) -> list:
    """Categoria grande em partes: [índice, parte 1, parte 2, ...] (bytes JSON), cada parte abaixo do LIMITE."""
    if p not in _partes:
        d = json.loads(js_para_json(p))
        grupos, atual, tam = [], {}, 0
        for k in sorted(d['mesh']):
            t = len(json.dumps(d['mesh'][k], separators=(',', ':'))) + len(d['tex'].get(k) or '') + 64
            if atual and tam + t > LIMITE:
                grupos.append(atual); atual, tam = {}, 0
            atual[k] = d['mesh'][k]; tam += t
        grupos.append(atual)
        idx = {k: i + 1 for i, g in enumerate(grupos) for k in g}
        _partes[p] = [json.dumps({'partes': idx}, separators=(',', ':')).encode()] + [
            json.dumps({'mesh': g, 'tex': {k: d['tex'][k] for k in g if k in d['tex']}}, separators=(',', ':')).encode() for g in grupos]
    return _partes[p]


def arquivos():
    """(caminho no bucket, arquivo local, tipo, converter?)"""
    for p in sorted((ASSETS / 'pz' / 'itens').glob('*.js')):
        if p.name.startswith('_'):
            continue
        if p.stat().st_size <= DIVIDE:
            yield f'itens/{p.stem}.json', p, 'application/json', True
            continue
        # 14/12: o bucket aceita até 20 MB por arquivo (Roupa tem 35 MB e nunca subia): <Cat>.json vira o índice
        # {"partes": {malha: n}} e as malhas vão em <Cat>-pN.json (o storage não aceita '~' no nome) (modelos.ts baixa só a parte da malha)
        n = len(partes_itens(p))
        yield f'itens/{p.stem}.json', p, 'application/json', lambda p=p: partes_itens(p)[0]
        for i in range(1, n):
            yield f'itens/{p.stem}-p{i}.json', p, 'application/json', lambda p=p, i=i: partes_itens(p)[i]
    yield 'itens/_models.json', ASSETS / 'pz' / 'models.js', 'application/json', models_json
    yield 'tiles/meta.json', ASSETS / 'tiles' / 'meta.js', 'application/json', True
    yield 'tiles/vegetacao.json', ASSETS / 'tiles' / 'vegetacao.js', 'application/json', True   # plantio e folhas: estados/desenhos (modelos.ts vegetal)
    m3d = ASSETS / 'tiles' / 'moveis3d.json'
    yield 'tiles/moveis3d.json', m3d, 'application/json', lambda: moveis3d()['indice']
    for f in pacotes3d():
        yield f'tiles/moveis3d/{f}.json', m3d, 'application/json', lambda f=f: moveis3d()[f]
    for p in sorted((ASSETS / 'tiles').glob('*.png')):
        yield f'tiles/{p.name}', p, 'image/png', False
    V = ASSETS / 'pz' / 'veiculos'
    yield 'veiculos/_index.json', V / '_index.js', 'application/json', True
    yield 'veiculos/roda.png', ASSETS / 'pz' / 'tex.js', 'image/png', roda_png
    for p in sorted(V.glob('car_*.js')):
        yield f'veiculos/{p.stem}.json', p, 'application/json', True
    for p in sorted((V / 'skins').glob('*.png')):
        yield f'veiculos/skins/{p.name}', p, 'image/png', False
    F = RAIZ / 'projeto' / 'out' / 'figuras'
    for p in sorted(F.rglob('*.json')):
        yield f'figuras/v3/{p.relative_to(F).as_posix()}', p, 'application/json', False


def no_storage(url, cab, chaves):
    """md5 de cada arquivo já no storage (eTag), lendo as pastas em páginas de 1000."""
    md5 = {}
    for pasta in sorted({k.rsplit('/', 1)[0] for k in chaves if '/' in k}):
        off = 0
        while True:
            lote = req('POST', f'{url}/storage/v1/object/list/catalogo', cab, {'prefix': f'modelos/{pasta}/', 'limit': 1000, 'offset': off})
            for o in lote:
                e = ((o.get('metadata') or {}).get('eTag') or '').strip('"')
                if e and '-' not in e:   # eTag com "-" é de envio em partes: não é md5
                    md5[f"{pasta}/{o['name']}"] = e
            if len(lote) < 1000:
                break
            off += 1000
    return md5


def enviar(url, cab, k, corpo, tipo):
    for tentativa in range(4):
        try:
            return req('POST', f'{url}/storage/v1/object/catalogo/modelos/{k}', cab, corpo, tipo=tipo,
                       extra={'x-upsert': 'true', 'cache-control': 'max-age=3600'})
        except Exception:
            if tentativa == 3:
                raise
            time.sleep(2 ** tentativa)


def main():
    simular = '--simular' in sys.argv
    paralelo = int(sys.argv[sys.argv.index('--paralelo') + 1]) if '--paralelo' in sys.argv else 8
    lista = list(arquivos())
    # arquivo gerado (conv é função): o hash é do que sai, não do que entra
    prontos = {k: conv() for k, _, _, conv in lista if callable(conv)}
    novos = {k: hashlib.sha1(prontos[k] if k in prontos else p.read_bytes()).hexdigest()[:12] for k, p, _, _ in lista}
    if simular:
        for k, p, _, conv in lista:
            if conv is True:
                js_para_json(p)
        print(f'{len(lista)} arquivo(s) ({sum(p.stat().st_size for _, p, _, _ in lista) // 2**20} MB)')
        return
    url, cab = env()
    try:
        velhos = req('GET', f'{url}/storage/v1/object/catalogo/modelos/_hash.json', cab)
        velhos = velhos if isinstance(velhos, dict) else {}
    except Exception:
        velhos = {}
    corpo = lambda k, p, conv: prontos[k] if k in prontos else js_para_json(p) if conv else p.read_bytes()
    falta = [(k, p, tipo, conv) for k, p, tipo, conv in lista if velhos.get(k) != novos[k]]
    feito = {k: v for k, v in velhos.items() if k in novos}
    # sem registro desses: o que já está no storage com o mesmo conteúdo não sobe de novo
    if falta:
        md5 = no_storage(url, cab, [k for k, *_ in falta if k not in velhos])
        iguais = {k for k, p, _, conv in falta if k not in velhos and md5.get(k) == hashlib.md5(corpo(k, p, conv)).hexdigest()}
        feito.update({k: novos[k] for k in iguais})
        falta = [f for f in falta if f[0] not in iguais]
        if iguais:
            print(f'{len(iguais)} já estavam no storage iguais (só o registro faltava)', flush=True)
    trava, subiu = threading.Lock(), [0]

    def um(f):
        k, p, tipo, conv = f
        enviar(url, cab, k, corpo(k, p, conv), tipo)
        with trava:   # grava o progresso de tempos em tempos: envio interrompido continua de onde parou
            feito[k] = novos[k]
            subiu[0] += 1
            n = subiu[0]
            if n % 50 == 0:
                print(f'... {n} de {len(falta)}', flush=True)
            if n % 200 == 0:
                req('POST', f'{url}/storage/v1/object/catalogo/modelos/_hash.json', cab, dict(feito), extra={'x-upsert': 'true'})

    with ThreadPoolExecutor(paralelo) as ex:
        list(ex.map(um, falta))
    # as figuras são geradas à parte (figuras.mjs): as que não estão neste PC continuam no registro
    novos = {**{k: v for k, v in velhos.items() if k.startswith('figuras/')}, **novos}
    req('POST', f'{url}/storage/v1/object/catalogo/modelos/_hash.json', cab, novos, extra={'x-upsert': 'true'})
    print(f'{subiu[0]} de {len(lista)} arquivo(s) enviados')


if __name__ == '__main__':
    main()
