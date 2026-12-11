#!/usr/bin/env python3
"""Sobe malhas, sprites e skins do jogo para a Sandbox da Central (regra 14). Só biblioteca padrão.

  python plataforma/scripts/sandbox_modelos.py            # sobe o que mudou
  python plataforma/scripts/sandbox_modelos.py --simular  # só lista

Bucket privado 'catalogo', pasta modelos/:
  itens/<Cat>.json          <- projeto/assets/pz/itens/<Cat>.js      (objetos: malha + textura)
  itens/_models.json        <- as malhas de models.js que o catálogo coloca numa cena (campo "cena")
  tiles/meta.json + moveis3d.json + <n>.png <- projeto/assets/tiles/ (móveis: modelo em caixas com a textura do jogo)
  veiculos/_index.json, <car>.json, skins/<s>.png <- projeto/assets/pz/veiculos/ (+ roda.png do tex.js)
  figuras/v3/<id>.json, anim/<esqueleto>/<clipe>.json         <- projeto/out/figuras/ (animais, zumbis, personagem; gerar antes: node pipeline/figuras.mjs)
Pula o que já está no ar com o mesmo hash (modelos/_hash.json).
Precisa de SUPABASE_SECRET_KEY (igual ao catalogo_central.py).
"""
import base64
import hashlib
import json
import math
import re
import sys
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


def arquivos():
    """(caminho no bucket, arquivo local, tipo, converter?)"""
    for p in sorted((ASSETS / 'pz' / 'itens').glob('*.js')):
        if not p.name.startswith('_'):
            yield f'itens/{p.stem}.json', p, 'application/json', True
    yield 'itens/_models.json', ASSETS / 'pz' / 'models.js', 'application/json', models_json
    yield 'tiles/meta.json', ASSETS / 'tiles' / 'meta.js', 'application/json', True
    yield 'tiles/moveis3d.json', ASSETS / 'tiles' / 'moveis3d.json', 'application/json', False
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


def main():
    simular = '--simular' in sys.argv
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
    subiu = 0
    feito = dict(velhos)   # grava o progresso de tempos em tempos: upload interrompido continua de onde parou
    for k, p, tipo, conv in lista:
        if velhos.get(k) == novos[k]:
            continue
        corpo = prontos[k] if k in prontos else js_para_json(p) if conv else p.read_bytes()
        req('POST', f'{url}/storage/v1/object/catalogo/modelos/{k}', cab, corpo, tipo=tipo,
            extra={'x-upsert': 'true', 'cache-control': 'max-age=3600'})
        subiu += 1
        feito[k] = novos[k]
        if subiu % 50 == 0:
            print(f'... {subiu}', flush=True)
        if subiu % 200 == 0:
            req('POST', f'{url}/storage/v1/object/catalogo/modelos/_hash.json', cab, feito, extra={'x-upsert': 'true'})
    req('POST', f'{url}/storage/v1/object/catalogo/modelos/_hash.json', cab, novos, extra={'x-upsert': 'true'})
    print(f'{subiu} de {len(lista)} arquivo(s) enviados')


if __name__ == '__main__':
    main()
