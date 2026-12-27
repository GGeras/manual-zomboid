"""Saída e exceções do revisar.py (Klistro, 27/12: menos tempo e token na revisão; canal/portoes.md §8).

reaplica(): exceção nova em "aceitos" não refaz os portões demorados. O resultado guardado vira ACEITO aqui mesmo, com a mesma regra dos
portões (janela de tempo + começo da mensagem). Na dúvida (exceção tirada que estava em uso, tempo na beirada, portão quebrado), devolve
None e o portão mede de novo.

resumo(): o revisao.txt leva só os ERROS; aceitos e avisos viram contagem (o texto inteiro fica em revisao_completa.txt).
"""
import re
from collections import Counter

NUM = r'(\d+(?:[.,]\d+)?)'
LINHA = re.compile(rf'^(ERRO|AVISO)\s+{NUM}\s*s(?:\s+a\s+{NUM}\s*s)?\s+(?:·\s+)?(.*)$')

def erros(texto):
    """linhas que contam como erro (a mesma conta do revisar.py)"""
    return [l for l in texto.splitlines() if l.startswith('ERRO') or re.match(r'\s+[\d.]+ s · pose', l)]

def reaplica(texto, n_erros, antigos, novos):
    """(texto, erros) com as exceções de agora, ou None = medir de novo"""
    if antigos == novos: return texto, n_erros
    if n_erros != len(erros(texto)): return None   # portão que quebrou: não há o que converter
    linhas = texto.splitlines()
    for a in antigos:   # exceção tirada ou mudada que estava em uso: o nível de origem (ERRO ou AVISO) só o portão sabe
        if a not in novos and any(l.startswith('ACEITO') and f'[aceito: {a[3]}]' in l for l in linhas): return None
    mais = [a for a in novos if a not in antigos]
    for i, l in enumerate(linhas):
        m = LINHA.match(l)
        if not m: continue
        t0 = float(m.group(2).replace(',', '.')); t1 = float(m.group(3).replace(',', '.')) if m.group(3) else t0
        for de, ate, ini, motivo in mais:
            if not m.group(4).startswith(ini): continue
            folga = lambda f: (de is None or t0 >= de - f) and (ate is None or t1 <= ate + f)
            if folga(-.01) != folga(.11): return None   # a linha tem o tempo arredondado: na beirada, quem decide é o portão
            if folga(.05): linhas[i] = 'ACEITO' + l[len(m.group(1)):] + f'  [aceito: {motivo}]'; break
    texto = '\n'.join(linhas)
    return texto, len(erros(texto))

def tipo(l):
    s = re.sub(r'^(ACEITO|AVISO)\s*', '', l)
    s = re.sub(r'^\(.*?\):\s*', '', s)   # roteiro: "ACEITO (motivo): T9 · RITMO …"
    s = re.sub(rf'^{NUM}\s*s(?:\s+a\s+{NUM}\s*s)?\s+(?:·\s+)?', '', s)
    s = re.sub(r'^(roteiro:\s*)?(T\d+ · )?', '', s)
    s = s.lstrip(': ').split(':')[0].split(' — ')[0]
    return re.sub(r'\s*\(\d.*$', '', s).strip()[:60]

def resumo(cab, res, limite=60):
    """res = [(portão, erros, texto)]"""
    out = [cab]
    for p, e, t in res:
        outros = [l for l in t.splitlines() if l.startswith(('ACEITO', 'AVISO'))]
        if not e and not outros: continue
        out.append(f'\n===== {p} =====')
        if e > 0:
            er = erros(t) or [l for l in t.splitlines() if l.strip()][-20:]   # sem linha ERRO = o portão quebrou: o fim da saída diz por quê
            out += er[:limite]
            if len(er) > limite: out.append(f'... mais {len(er) - limite} erro(s) em revisao_completa.txt')
        elif e < 0: out.append(t)
        for nivel in ('ACEITO', 'AVISO'):
            c = Counter(tipo(l) for l in outros if l.startswith(nivel))
            if c: out.append(f'{nivel}: {sum(c.values())} (' + ', '.join(f'{k} ×{n}' for k, n in c.most_common()) + ')')
    return '\n'.join(out) + '\n'
