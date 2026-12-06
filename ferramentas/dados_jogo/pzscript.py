"""Leitor dos arquivos de script do Project Zomboid (media/scripts) e das traduções.

Formato do jogo:  module Base { item Nome { Chave = valor, ... sub { ... } } }
Cada bloco vira dict: {'_tipo', '_nome', '_props' (chave -> valor), '_linhas' (linhas soltas), '_filhos' [blocos]}.
"""
import json, os, re

COMENTARIO = re.compile(r'/\*.*?\*/', re.S)


def ler_texto(p):
    with open(p, encoding='utf-8', errors='replace') as f:
        t = f.read()
    return COMENTARIO.sub('', t)


def parse(texto):
    raiz = {'_tipo': 'raiz', '_nome': '', '_props': {}, '_linhas': [], '_filhos': []}
    pilha = [raiz]
    pendente = None  # cabeçalho visto numa linha antes do '{'
    texto = re.sub(r'//[^\n]*', '', texto)
    texto = re.sub(r'([^\s{},])[ \t]*\n\s*\{', r'\1 {', texto)  # "item X\n{" -> "item X {"
    for bruta in texto.splitlines():
        linha = bruta.split('//')[0].strip() if '://' not in bruta else bruta.strip()
        if not linha:
            continue
        # pode haver "{" e "}" na mesma linha em casos raros: trata em sequência
        while linha:
            if linha.startswith('}'):
                if len(pilha) > 1:
                    pilha.pop()
                linha = linha[1:].lstrip(',').strip()
                continue
            if linha == '{':
                cab = pendente or ''
                pendente = None
                partes = cab.split(None, 1)
                b = {'_tipo': partes[0] if partes else '', '_nome': partes[1].strip() if len(partes) > 1 else '',
                     '_props': {}, '_linhas': [], '_filhos': []}
                pilha[-1]['_filhos'].append(b)
                pilha.append(b)
                break
            if linha.endswith('{'):
                pendente = linha[:-1].strip()
                linha = '{'
                continue
            # linha comum
            if pendente is not None:
                # cabeçalho sem '{' na mesma linha: a próxima linha deve ser '{'
                pilha[-1]['_linhas'].append(pendente)
                pendente = None
            if linha.endswith('}') and '{' not in linha:
                corpo, linha2 = linha[:-1], '}'
            else:
                corpo, linha2 = linha, ''
            corpo = corpo.strip().rstrip(',').strip()
            if corpo:
                if '=' in corpo and not corpo.startswith('item ') and not corpo.startswith('-'):
                    k, v = corpo.split('=', 1)
                    k, v = k.strip(), v.strip()
                    if ' ' in k and pilha[-1]['_tipo'] in ('inputs', 'outputs'):
                        pilha[-1]['_linhas'].append(corpo)
                    else:
                        pilha[-1]['_props'][k] = v
                else:
                    pilha[-1]['_linhas'].append(corpo)
            if pendente is None and not linha2:
                break
            linha = linha2
    return raiz


def blocos(raiz, tipo=None):
    """Percorre todos os blocos (exceto raiz/module), devolvendo os do tipo pedido."""
    out = []
    def anda(b, modulo):
        for f in b['_filhos']:
            if f['_tipo'] == 'module':
                anda(f, f['_nome'])
                continue
            if tipo is None or f['_tipo'] == tipo:
                f['_modulo'] = modulo
                out.append(f)
            else:
                anda(f, modulo)
    anda(raiz, '')
    return out


def ler_pasta(pasta, tipo):
    out = []
    for raiz_dir, _, arqs in os.walk(pasta):
        for a in sorted(arqs):
            if not a.endswith('.txt'):
                continue
            p = os.path.join(raiz_dir, a)
            for b in blocos(parse(ler_texto(p)), tipo):
                b['_arquivo'] = os.path.relpath(p, pasta).replace('\\', '/')
                out.append(b)
    return out


def ler_json(p):
    if not os.path.exists(p):
        return {}
    with open(p, encoding='utf-8', errors='replace') as f:
        t = f.read()
    try:
        return json.loads(t)
    except json.JSONDecodeError:
        # alguns arquivos têm vírgula sobrando
        t = re.sub(r',(\s*[}\]])', r'\1', t)
        return json.loads(t)


def num(v):
    try:
        f = float(v)
        return int(f) if f.is_integer() and 'e' not in str(v).lower() and '.' not in str(v) else f
    except (TypeError, ValueError):
        return v
