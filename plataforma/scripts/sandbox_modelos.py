#!/usr/bin/env python3
"""Sobe as malhas dos objetos do jogo para a Sandbox da Central. Só biblioteca padrão.

  python plataforma/scripts/sandbox_modelos.py            # sobe o que mudou
  python plataforma/scripts/sandbox_modelos.py --simular  # só lista

Lê projeto/assets/pz/itens/<Cat>.js (malha + textura do jogo, regra 14) e grava no bucket privado
'catalogo' em modelos/itens/<Cat>.json. A Central baixa o arquivo da categoria quando o item entra na cena.
Pula o arquivo cujo hash já está no ar (modelos/itens/_hash.json).
Precisa de SUPABASE_SECRET_KEY (igual ao catalogo_central.py).
"""
import hashlib
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from catalogo_central import RAIZ, env, req  # noqa: E402

PASTA = RAIZ / 'projeto' / 'assets' / 'pz' / 'itens'
PREFIXO = 'export default '


def como_json(f: Path) -> bytes:
    t = f.read_text(encoding='utf-8').strip()
    if not t.startswith(PREFIXO):
        raise SystemExit(f'{f.name}: formato inesperado (falta "{PREFIXO}")')
    t = t[len(PREFIXO):].rstrip(';')
    json.loads(t)  # confere
    return t.encode('utf-8')


def main():
    simular = '--simular' in sys.argv
    arquivos = sorted(p for p in PASTA.glob('*.js') if not p.name.startswith('_'))
    novos = {p.stem: hashlib.sha1(p.read_bytes()).hexdigest()[:12] for p in arquivos}
    if simular:
        for k, h in novos.items():
            print(f'{k}  {h}')
        print(f'{len(novos)} arquivo(s)')
        return
    url, cab = env()
    try:
        velhos = req('GET', f'{url}/storage/v1/object/catalogo/modelos/itens/_hash.json', cab)
        velhos = velhos if isinstance(velhos, dict) else {}
    except Exception:
        velhos = {}
    subiu = 0
    for p in arquivos:
        if velhos.get(p.stem) == novos[p.stem]:
            continue
        req('POST', f'{url}/storage/v1/object/catalogo/modelos/itens/{p.stem}.json', cab, como_json(p),
            extra={'x-upsert': 'true', 'cache-control': 'max-age=3600'})
        subiu += 1
        print(f'subiu {p.stem}')
    req('POST', f'{url}/storage/v1/object/catalogo/modelos/itens/_hash.json', cab, novos, extra={'x-upsert': 'true'})
    print(f'{subiu} de {len(arquivos)} arquivo(s) enviados')


if __name__ == '__main__':
    main()
