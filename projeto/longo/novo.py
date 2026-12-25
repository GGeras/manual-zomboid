#!/usr/bin/env python3
"""Cria um vídeo longo novo a partir do modelo (longo-modelo.*): python longo/novo.py <id> ["Título"]
Não sobrescreve nada. Depois: trocar as falas, as tomadas e o manifesto e rodar ferramentas\\longo.bat <id>."""
import json, os, re, sys
from comum import PROJETO

vid = sys.argv[1] if len(sys.argv) > 1 else ''
if not re.fullmatch(r'[a-z0-9][a-z0-9-]*', vid) or vid == 'modelo':
    sys.exit('uso: python longo/novo.py <id> ["Título"]   (id em minúsculas, letras/números/hífen; ex.: agua)')
titulo = sys.argv[2] if len(sys.argv) > 2 else vid
os.chdir(PROJETO)
ler = lambda f: open(f, encoding='utf-8').read()
troca = lambda f: ler(f).replace('longo-modelo', f'longo-{vid}')
novos = {
    f'longo-{vid}.html': troca('longo-modelo.html').replace('modelo de vídeo longo 16:9', f'{titulo} (vídeo longo 16:9)'),
    f'longo-{vid}.js': troca('longo-modelo.js').replace("id: 'modelo'", f"id: '{vid}'").replace(
        '// VÍDEO LONGO — MODELO (3 tomadas, 1 modal, ~15 s). Serve de prova do caminho e de ponto de partida: python longo/novo.py <id>.', f'// VÍDEO LONGO 16:9 — "{titulo}".'),
    f'longo-{vid}.cfg.js': ler('longo-modelo.cfg.js'),
    f'longo-{vid}.json': json.dumps({'titulo': titulo, 'nome_saida': f'longo-{vid}'}, ensure_ascii=False, indent=2) + '\n',
    f'longo-{vid}.caps.json': ler('longo-modelo.caps.json'),
    f'longo-{vid}.som.json': ler('longo-modelo.som.json'),
    f'audio/longo-{vid}/falas.json': ler('audio/longo-modelo/falas.json'),
}
existe = [f for f in novos if os.path.exists(f)]
if existe:
    sys.exit('longo: já existe, nada foi criado: ' + ', '.join(existe))
for f, txt in novos.items():
    os.makedirs(os.path.dirname(f) or '.', exist_ok=True)
    open(f, 'w', encoding='utf-8', newline='\n').write(txt)
    print('criado projeto/' + f)
print(f'\nAgora: roteiro em roteiros/longo-{vid}.md, falas em projeto/audio/longo-{vid}/falas.json (uma por tomada), tomadas em projeto/longo-{vid}.js.\nTestar: ferramentas\\longo.bat {vid}')
