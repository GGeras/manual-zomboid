#!/usr/bin/env python3
"""Portão do ROTEIRO do vídeo longo (canal/longo/roteiro-e-historia.md, LH): lê roteiros/longo-<tema>.md antes da voz e da cena.
ERRO: cabeçalho incompleto, fato que não existe, falas fora de sequência, menos de 8 ou mais de 12 blocos, menos de 1300 palavras.
AVISO: fala fora de 5 a 25 palavras, frase com mais de 16, bloco fora de 8 a 22 falas, abertura com mais de 5.
Uso: python ferramentas/roteiro_longo.py longo-<tema>"""
import json, pathlib, re, sys
sys.stdout.reconfigure(encoding='utf-8')
RAIZ = pathlib.Path(__file__).resolve().parent.parent
nome = sys.argv[1] if len(sys.argv) > 1 else 'longo-comida'
texto = (RAIZ / 'roteiros' / f'{nome}.md').read_text(encoding='utf-8')
erros, avisos = [], []

cab = re.match(r'---\n(.*?)\n---\n', texto, re.S)
campos = dict(re.findall(r'^(\w+):\s*(.*)$', cab[1], re.M)) if cab else {}
for c in ('ep', 'tema', 'responsavel', 'status', 'nicho', 'build', 'fatos', 'formato'):
    if not campos.get(c):
        erros.append(f'cabeçalho sem "{c}"')
base = json.loads((RAIZ / 'projeto/pipeline/fatos.json').read_text(encoding='utf-8'))['fatos']
existentes = set(base) if isinstance(base, dict) else {f['id'] for f in base}
usados = [f.strip() for f in campos.get('fatos', '').strip('[]').split(',') if f.strip()]
for f in usados:
    if f not in existentes:
        erros.append(f'fato "{f}" não existe em info-validada/ (rode validar.py --gerar)')

blocos, atual = [], None
for linha in texto.splitlines():
    if m := re.match(r'## (\d+)\.\s+(.*)', linha):
        atual = {'n': int(m[1]), 'nome': m[2], 'falas': []}
        blocos.append(atual)
    elif linha.startswith('## '):
        atual = None
    elif atual and (m := re.match(r'(\d+)\.\s+(.*)', linha)):
        atual['falas'].append((int(m[1]), m[2].strip()))

falas = [f for b in blocos for f in b['falas']]
palavras = lambda t: len(re.findall(r'[\wÀ-ÿ-]+', t))
if [n for n, _ in falas] != list(range(1, len(falas) + 1)):
    erros.append('falas fora de sequência (numerar de 1 até o fim)')
if not 8 <= len(blocos) <= 12:
    erros.append(f'{len(blocos)} blocos: o padrão é abertura + 7 a 9 capítulos + fechamento (LH6)')
total = sum(palavras(t) for _, t in falas)
if total < 1300:
    erros.append(f'{total} palavras: não chega a 10 minutos (cerca de 1.600, LH16)')
for i, b in enumerate(blocos):
    n = len(b['falas'])
    if i == 0 and n > 5:
        avisos.append(f'abertura com {n} falas (até 5, LH4)')
    if 0 < i < len(blocos) - 1 and not 8 <= n <= 22:
        avisos.append(f'bloco {b["n"]} "{b["nome"]}" com {n} falas (8 a 22, LH6)')
for n, t in falas:
    if not 5 <= palavras(t) <= 25:
        avisos.append(f'fala {n}: {palavras(t)} palavras (5 a 25, LH13)')
    for frase in re.split(r'(?<=[.!?…])\s+', t):
        if palavras(frase) > 16:
            avisos.append(f'fala {n}: frase com {palavras(frase)} palavras (até 16, LH14)')

for a in avisos:
    print('AVISO', a)
for e in erros:
    print('ERRO', e)
chars = sum(len(t) for _, t in falas)
print(f'{nome}: {len(blocos)} blocos · {len(falas)} falas · {total} palavras · {chars} caracteres para o ElevenLabs · '
      f'{len(usados)} fatos · {len(erros)} erro(s) · {len(avisos)} aviso(s)')
sys.exit(1 if erros else 0)
