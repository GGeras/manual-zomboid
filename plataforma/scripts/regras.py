#!/usr/bin/env python3
"""Mapa das regras e processos do projeto (aba Regras da Central). Só biblioteca padrão.

  python plataforma/scripts/regras.py              # gera plataforma/app/public/regras.json (o build da Central roda sozinho)
  python plataforma/scripts/regras.py --resumo     # só imprime o custo em tokens e os sinais

Lê da main: regras do repo (CLAUDE.md, README.md, COLABORACAO.md), canal/, canal/processo/, projeto/README.md,
plataforma/*.md e as ferramentas (docstring dos .py, comentário dos .bat). Para cada doc: seções, tokens (estimativa),
quando o Claude lê (sempre / por vídeo / sob demanda / ninguém cita), ligações e sinais (caro, repetida, manual, ruído).
O hash de cada seção é o mesmo que o regras_central.py usa para saber se a nota do Jose já foi atendida.
"""
import hashlib
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
SAIDA = RAIZ / 'plataforma' / 'app' / 'public' / 'regras.json'
ESCOPOS = RAIZ / 'plataforma' / 'escopo-regras.json'    # em que jogo/formato cada regra vale
SEMPRE = ['CLAUDE.md', 'README.md', 'COLABORACAO.md']   # CLAUDE.md: "Ler este arquivo, README.md e COLABORACAO.md antes de trabalhar"
CHARS_POR_TOKEN = 3.6                                     # português com markdown, estimativa
CARO = 2500                                               # tokens: doc lido sempre/por vídeo acima disso pesa em toda sessão
MANUAL = re.compile(r'\b(à mão|manual(mente)?|conferir|confere|perguntar ao jose|pedir ao jose|olhar|checar|copiar|colar)\b', re.I)
POR_EP = re.compile(r'(ep\d{2}|passagem-ep|-\d{2}-\d{2}|\d{4}\.bat$)', re.I)

GRUPOS = [  # (grupo, teste do caminho)
    ('Regras do repo', lambda p: '/' not in p),
    ('Processo de vídeo', lambda p: p.startswith('canal/processo/')),
    ('Canal', lambda p: p.startswith('canal/')),
    ('Pipeline de vídeo', lambda p: p.startswith('projeto/')),
    ('Central', lambda p: p.startswith('plataforma/') and p.endswith('.md')),
    ('Ferramentas', lambda p: True),
]


def tokens(t):
    return round(len(t) / CHARS_POR_TOKEN)


def hash_texto(t):
    return hashlib.sha1(t.strip().encode('utf-8')).hexdigest()[:10]


def slug(t):
    t = re.sub(r'[^\w\s-]', '', t.lower(), flags=re.U)
    return re.sub(r'\s+', '-', t.strip())[:60] or 'inicio'


def secoes(texto):
    """Quebra nos títulos ## (o # do topo é o título do doc). Seção antes do 1º ## = 'início'."""
    out, atual, linhas = [], ('Início', 'inicio'), []
    vistos = set()
    for l in texto.splitlines():
        m = re.match(r'^(##+)\s+(.*)', l)
        if m and len(m.group(1)) == 2:
            out.append((atual, '\n'.join(linhas)))
            s = slug(m.group(2))
            while s in vistos:
                s += '-'
            vistos.add(s)
            atual, linhas = (m.group(2).strip(), s), []
        else:
            linhas.append(l)
    out.append((atual, '\n'.join(linhas)))
    return [(t, s, x) for (t, s), x in out if x.strip()]


def docs():
    fs = [RAIZ / n for n in ('CLAUDE.md', 'README.md', 'COLABORACAO.md', 'CHANGELOG.md')]
    fs += sorted((RAIZ / 'canal').rglob('*.md'))
    fs += [RAIZ / 'projeto' / 'README.md'] + sorted((RAIZ / 'plataforma').glob('*.md'))
    return [f for f in fs if f.exists()]


def ferramentas():
    """Scripts: docstring do .py / comentário do .bat (o que o Claude roda)."""
    out = []
    for f in sorted([*(RAIZ / 'ferramentas').glob('*.py'), *(RAIZ / 'ferramentas').glob('*.bat'),
                     *(RAIZ / 'plataforma' / 'scripts').glob('*.py'), *(RAIZ / 'projeto' / 'pipeline').glob('*.py')]):
        if f.name.startswith('test_'):
            continue
        t = f.read_text(encoding='utf-8', errors='replace')
        if f.suffix == '.py':
            m = re.search(r'^(?:#![^\n]*\n)?(?:#[^\n]*\n)*\s*(?:r?"""(.*?)"""|r?\'\'\'(.*?)\'\'\')', t, re.S)
            doc = (m.group(1) or m.group(2)).strip() if m else ''
        else:
            doc = '\n'.join(re.sub(r'^(@?rem|::)\s?', '', l, flags=re.I) for l in t.splitlines()[:12] if re.match(r'^(@?rem|::)', l, re.I)).strip()
        out.append((f.relative_to(RAIZ).as_posix(), doc, t))
    return out


def escopo_de(ident, mapa):
    """Doc ou seção (doc#slug): exato > prefixo (termina em / ou *) mais longo > doc > padrão."""
    if ident in mapa['regras']:
        return mapa['regras'][ident]
    doc = ident.split('#')[0]
    if doc in mapa['regras']:
        return mapa['regras'][doc]
    pref = [k for k in mapa['regras'] if k.endswith(('/', '*')) and doc.startswith(k.rstrip('*'))]
    return mapa['regras'][max(pref, key=len)] if pref else mapa['padrao']


def gerar():
    escopos = json.loads(ESCOPOS.read_text(encoding='utf-8'))
    textos = {f.relative_to(RAIZ).as_posix(): f.read_text(encoding='utf-8', errors='replace') for f in docs()}
    tools = ferramentas()
    todos = {**textos, **{p: t for p, _, t in tools}}
    caminhos = sorted(set(textos) | {p for p, _, _ in tools})
    # quem cita quem (caminho completo, ou nome do arquivo com extensão)
    def cita(texto, alvo):
        return alvo in texto or (alvo.count('/') and re.search(r'(?<![\w/-])' + re.escape(alvo.rsplit('/', 1)[1]) + r'\b', texto))
    refs = {p: sorted(a for a in caminhos if a != p and cita(todos[p], a)) for p in caminhos}
    citado = {a: sorted(p for p in caminhos if a in refs[p]) for a in caminhos}
    por_video = set(refs['CLAUDE.md']) - set(SEMPRE) if 'CLAUDE.md' in refs else set()

    def leitura(p):
        if p in SEMPRE:
            return 'sempre'
        if p == 'CHANGELOG.md':   # só se escreve (uma linha por entrega); ler inteiro é desperdício
            return 'registro'
        if p in por_video:
            return 'por vídeo'
        return 'sob demanda' if citado[p] else 'ninguém cita'

    # frases repetidas (itens de lista com 40+ letras) em docs diferentes
    def frases(t):
        for l in t.splitlines():
            l = re.sub(r'^\s*([-*]|\d+\.)\s+', '', l).strip()
            n = re.sub(r'[\W_]+', ' ', l.lower()).strip()
            if len(n) >= 40 and not l.startswith(('|', '#')):
                yield n, l
    onde = {}
    for p, t in textos.items():
        if p == 'CHANGELOG.md':
            continue
        for n, _ in frases(t):
            onde.setdefault(n, set()).add(p)
    repetidas = {n: sorted(ps) for n, ps in onde.items() if len(ps) > 1}

    saida = []
    for p in caminhos:
        grupo = next(g for g, f in GRUPOS if f(p))
        ler = leitura(p)
        if p in textos:
            t = textos[p]
            titulo = next((l[2:].strip() for l in t.splitlines() if l.startswith('# ')), p)
            secs = []
            for st, s, x in secoes(t):
                sin = []
                rep = sorted({q for n, _ in frases(x) for q in repetidas.get(n, []) if q != p})
                if rep:
                    sin.append({'tipo': 'repetida', 'texto': 'Mesma regra também em ' + ', '.join(rep)})
                man = len(MANUAL.findall(x))
                if man >= 2:
                    sin.append({'tipo': 'manual', 'texto': f'{man} passo(s) manuais ("conferir", "à mão", "perguntar ao Jose"…): candidato a automatizar'})
                secs.append({'id': f'{p}#{s}', 'titulo': st, 'texto': x.strip()[:6000], 'hash': hash_texto(x), 'tokens': tokens(x), 'sinais': sin})
        else:
            doc = next(d for q, d, _ in tools if q == p)
            titulo = (doc.splitlines() or [p])[0][:120] or p
            secs = [{'id': f'{p}#inicio', 'titulo': 'O que faz', 'texto': doc or '(sem descrição no arquivo)', 'hash': hash_texto(doc), 'tokens': tokens(doc), 'sinais': []}]
            t = doc
        sinais = []
        tk = tokens(textos[p]) if p in textos else tokens(t)
        if ler in ('sempre', 'por vídeo') and tk > CARO:
            sinais.append({'tipo': 'caro', 'texto': f'~{tk} tokens lidos {"em toda sessão" if ler == "sempre" else "em todo vídeo"}: resumir ou partir'})
        if ler == 'ninguém cita' and p not in SEMPRE:
            sinais.append({'tipo': 'ruido', 'texto': 'Nenhuma regra cita este arquivo: apagar, mover para versoes/ ou ligar a um processo'})
        if POR_EP.search(p.rsplit('/', 1)[-1]):
            sinais.append({'tipo': 'ruido', 'texto': 'Arquivo de um episódio só (CLAUDE.md 4.8: não criar .bat/doc por episódio): candidato a sair'})
        if p in textos and not secs:
            sinais.append({'tipo': 'ruido', 'texto': 'Doc vazio'})
        for s in secs:
            s['escopo'] = escopo_de(s['id'], escopos)
        saida.append({'id': p, 'escopo': escopo_de(p, escopos), 'titulo': titulo, 'grupo': grupo, 'leitura': ler, 'tokens': tk, 'refs': refs[p], 'citado': citado[p],
                      'sinais': sinais, 'secoes': secs, 'ferramenta': p not in textos})
    sessao = sum(d['tokens'] for d in saida if d['leitura'] == 'sempre')
    video = sessao + sum(d['tokens'] for d in saida if d['leitura'] == 'por vídeo')
    return {'gerado_de': 'main', 'custo': {'sessao': sessao, 'video': video, 'chars_por_token': CHARS_POR_TOKEN}, 'docs': saida}


def main():
    m = gerar()
    if '--resumo' in sys.argv:
        print(f"sessão ~{m['custo']['sessao']} tokens · vídeo ~{m['custo']['video']} tokens · {len(m['docs'])} docs/ferramentas")
        for d in sorted(m['docs'], key=lambda d: -d['tokens'])[:15]:
            print(f"{d['tokens']:7} {d['leitura']:13} {d['id']}")
        n = {}
        for d in m['docs']:
            for s in d['sinais'] + [x for sec in d['secoes'] for x in sec['sinais']]:
                n[s['tipo']] = n.get(s['tipo'], 0) + 1
        print('sinais:', n)
        return
    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    SAIDA.write_text(json.dumps(m, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f"regras.json: {len(m['docs'])} docs/ferramentas, sessão ~{m['custo']['sessao']} tokens, vídeo ~{m['custo']['video']} -> {SAIDA.relative_to(RAIZ)}")


if __name__ == '__main__':
    main()
