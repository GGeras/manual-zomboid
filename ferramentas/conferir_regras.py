#!/usr/bin/env python3
"""Portão das REGRAS: confere as tabelas de canal/longo/*.md (ID | Regra | Como se mede | Quem confere | Origem).
ERRO: ID repetido, coluna vazia, "portão:" apontando para script que não existe, "revisor:" sem agente.
Uso: python ferramentas/conferir_regras.py [pasta]"""
import pathlib, re, sys
RAIZ = pathlib.Path(__file__).resolve().parent.parent
pasta = RAIZ / (sys.argv[1] if len(sys.argv) > 1 else 'canal/longo')
vistos, erros, total = {}, [], 0
for doc in sorted(pasta.glob('*.md')):
    for n, linha in enumerate(doc.read_text(encoding='utf-8').splitlines(), 1):
        m = re.match(r'\|\s*(L[A-Z]\d+[a-z]?)\s*\|', linha)
        if not m:
            continue
        total += 1
        onde, col = f'{doc.name}:{n} {m[1]}', [c.strip() for c in re.split(r'(?<!\\)\|', linha.strip())[1:-1]]
        if m[1] in vistos:
            erros.append(f'{onde}: ID repetido (já em {vistos[m[1]]})')
        vistos[m[1]] = onde
        if len(col) != 5 or not all(col):
            erros.append(f'{onde}: a regra precisa das 5 colunas preenchidas')
            continue
        for script in re.findall(r'([\w./-]+\.(?:py|mjs))', col[3]):
            if not any((RAIZ / p / script).exists() for p in ('.', 'ferramentas', 'projeto', 'projeto/pipeline', 'projeto/longo')):
                erros.append(f'{onde}: portão "{script}" não existe')
        for rev in re.findall(r'revisor-[\w-]+', col[3]):
            if not (RAIZ / '.claude/agents' / f'{rev}.md').exists():
                erros.append(f'{onde}: revisor "{rev}" não existe')
for e in erros:
    print('ERRO', e)
print(f'{total} regras em {pasta.relative_to(RAIZ)} · {len(erros)} erro(s)')
sys.exit(1 if erros else 0)
