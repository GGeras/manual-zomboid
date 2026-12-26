"""Decupagem legível por máquina (Bruno, 20/12): lê as fichas "### T<n>" de roteiros/epNN-*.md (seção "## Decupagem", canal/roteiro.md §8)
e gera projeto/epNN.tomadas.json, que o kit (projeto/tomada.js) e os portões leem (ferramentas/conferir_roteiro.py).
Uso:  python ferramentas/decupagem.py NN               gera/atualiza; o que já foi preenchido à mão no json FICA (só campo vazio é completado)
      python ferramentas/decupagem.py NN --refazer     refaz tudo da ficha (perde o que foi escrito à mão no json)
      python ferramentas/decupagem.py NN --saida ARQ   grava em ARQ (teste; o projeto/epNN.tomadas.json não muda)
Fonte por tomada (21/12): o bloco ```tomada (JSON, logo abaixo da tabela) MANDA: suas chaves vencem a tabela e o json antigo. Sem bloco, a
tabela é lida como antes. Chaves: T, fala, lugar, hora [ini, fim], acoes [{acao, de?, palavra?, alvo, pega {item, mao}, larga {item, mao, onde}}],
sem_acao, maos_inicio {R, L}, quem, bicho_acao, costas, camera {tipo, excecao, texto}, modais [{palavra, numeros, nivel A|B|C}], sem_modal,
objetos [{id, onde, dentro?, estado?}] (tabela: lista de ids), fontes [{id, acesa, apagada?, acende?, apaga?}] (L7, L16, N7), ficha {palavra, item}
(T16), primeiro_plano (C11), passagem (L18: salto de hora), sons [{id, causa, k?}], entra_de, transicao {tipo, motivo} (G4), fato {ids, conta},
derivados, exemplo {tipo, partes [{palavra, onde, ve, id?}]} ou "nenhum: motivo" (D17) e termos [{termo, explica, mostra}] (D19), só do bloco;
do EP61 em diante o gerador já confere os dois (e D18, D20) e lista "ERRO didática". No topo do json: estacao (cabeçalho `estacao:` do roteiro; padrão verão).
O que a ficha não diz fica vazio e sai na lista "faltando" (completar no bloco: é o que o Bruno aprova junto com a ficha).
Mão "R" = mão primária do jogo (setPrimaryHandItem); conferir quando a ficha não diz a mão.
"""
import sys, os, re, json, glob

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PROJ = os.path.join(RAIZ, 'projeto')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from conferir_roteiro import numeros, ler_cfg, sa, didatica, tem_didatica, eh_clara, clareza, acoes_reacoes

ID = re.compile(r'`((?:animal|animacao|cenario|objeto|movel|veiculo|som|efeito|clima|vegetacao|camera|acao|personagem|modelo|textura|zumbi|jogo)[.:][\w.:-]+)`')
GESTO = re.compile(r'emote|thumbs|wave|shrug|nod|clap|salute')
PARADO = re.compile(r'\.s_(idle|sit|fishingidle|lean)')
NADA = re.compile(r'^\s*(nenhum|nenhuma|vazia|vazio|sem [a-zçãõé ]+)\s*(:|$)', re.I)

def fichas(md):
    """[(nome, título, linhas da tabela {campo: (decisão, motivo)}, bloco ```tomada (dict) ou None, erro do bloco ou '')], texto, cabeçalho."""
    t = open(md, encoding='utf-8').read()
    m = re.search(r'^## Decupagem\s*$(.*?)(?=^## |\Z)', t, re.M | re.S)
    corpo = m.group(1) if m else t
    out = []
    for nome, titulo, bloco in re.findall(r'^### (T\d+)\b([^\n]*)\n(.*?)(?=^###? |\Z)', corpo, re.M | re.S):
        lin = {}
        for ln in bloco.split('\n'):
            c = [x.strip() for x in re.split(r'(?<!\\)\|', ln.strip())[1:-1]]
            if len(c) >= 2 and c[0].lower() not in ('campo', '') and not set(c[0]) <= set('-: '): lin[c[0].lower()] = (c[1], c[2] if len(c) > 2 else '')
        js, err = None, ''
        mb = re.search(r'^```tomada\s*\n(.*?)^```', bloco, re.M | re.S)
        if mb:
            try: js = json.loads(mb.group(1))
            except ValueError as x: err = f'bloco tomada ilegível ({x})'
            if js is not None and not isinstance(js, dict): js, err = None, 'bloco tomada não é um objeto JSON'
        out.append((nome, titulo.strip(' ·'), lin, js, err))
    return out, t

def cabecalho(texto):   # front matter do roteiro (chave: valor)
    mm = re.match(r'---\n(.*?)\n---', texto, re.S)
    return dict(re.findall(r'^(\w+):\s*(.*)$', mm.group(1), re.M)) if mm else {}

ESTACOES = {'verao': 'verão', 'primavera': 'primavera', 'outono': 'outono', 'inverno': 'inverno'}
def estacao(cab):   # estação do cabeçalho (regras-de-cena V4); '' se vazio ou fora da lista
    e = sa(re.sub(r'[<(;:,].*$', '', cab.get('estacao', '')).strip())
    return ESTACOES.get(e, '')

def horas(txt):
    hs = []
    for h, mi in re.findall(r'(\d{1,2})\s*h(?:\s*(\d{1,2}))?', txt):
        hs.append(round(int(h) + (int(mi) / 60 if mi else 0), 2))
    return [hs[0], hs[-1]] if hs else []

CAM = ['alto', 'de cima', 'aberto', 'aberta', 'plano médio', 'médio', 'perto', 'fechado', 'fecha', 'close', 'de lado', 'lateral', 'de frente',
       'por trás', 'ombro', 'desce', 'sobe', 'gira', 'segue', 'aproxima', 'abre']

def camera(txt):
    s = txt.lower(); achou = sorted({k for k in CAM if k in s}, key=lambda k: s.find(k))
    exc = ''
    if re.search(r'\bR11\b|vista do alto|de cima', txt): exc = 'vista do alto (R11): ' + txt
    return {'tipo': '-'.join(achou), 'excecao': exc, 'texto': txt}

def sfx_nome(cid, sfx):   # som.agricultura_e_pesca_watersplash_ogg -> waterSplash (nome do sfx do ep.json)
    base = re.sub(r'_(ogg|wav|mp3)$', '', cid.split('.', 1)[-1]).replace('_', '').lower()
    for n in sorted(sfx, key=len, reverse=True):
        if base.endswith(n.replace('_', '').lower()): return n
    return cid

def tomada(i, nome, titulo, lin, fala, sfx):
    g = lambda k: lin.get(k, ('', ''))[0]
    d = {'T': i, 'titulo': titulo, 'fala': fala}
    d['lugar'] = re.sub(r'[`*]', '', g('lugar'))
    d['hora'] = horas(g('luz'))
    d['luz'] = re.sub(r'[`*]', '', g('luz'))
    anim = [x for x in ID.findall(g('animação')) if x.startswith('animacao')]
    maos = [x for x in ID.findall(g('mão')) if not x.startswith('animacao')]
    # gesto/reação do jogo é de frente para a câmera (qualidade-de-take 3): alvo = camera; parado/sentado não tem alvo
    d['acoes'] = [{'acao': a, 'alvo': 'camera' if GESTO.search(a) else ('-' if PARADO.search(a) else ''), 'pega': {}, 'larga': {}} for a in anim]
    d['sem_acao'] = g('animação') if not anim and NADA.match(g('animação') or 'x') else ''
    d['maos_inicio'] = {'R': maos[0] if maos else '', 'L': ''}
    if NADA.match(g('mão') or 'x') or g('mão').lower().startswith('vazia'): d['maos_inicio'] = {'R': '', 'L': '', 'nota': g('mão')}
    for k in range(1, len(maos)):
        if not d['acoes']: break
        a = d['acoes'][min(k, len(d['acoes']) - 1)]
        a['pega'] = {'item': maos[k], 'mao': 'R'}; a['larga'] = {'item': maos[k - 1], 'onde': ''}
    bichos = [x for x in ID.findall(g('animais')) if x.startswith('animal')]
    d['quem'] = (['S'] if 'personagem.' in g('roupa') or anim else []) + bichos
    d['bicho_acao'] = bichos[0] if len(bichos) == 1 else None
    d['costas'] = bool(re.search(r'de costas', g('câmera') + g('animação'), re.I))
    d['camera'] = camera(g('câmera'))
    d['objetos'] = ID.findall(g('objetos'))
    # modais: "texto" em "palavra"
    mo = g('modal'); d['modais'] = []
    if mo and not NADA.match(mo):
        for q, p in re.findall(r'"([^"]+)"[^"]{0,40}?\bem\s+"([^"]+)"', mo):
            d['modais'].append({'palavra': p, 'numeros': sorted({f'{v:g}' for v in numeros(q)}), 'texto': q})
        if not d['modais']: d['modais'] = [{'palavra': '', 'numeros': sorted({f'{v:g}' for v in numeros(mo)}), 'texto': mo}]
    d['sem_modal'] = mo if NADA.match(mo or 'x') else ''
    # sons: `som.x`* na/no/ao/em <causa>
    so = g('som'); d['sons'] = []
    for cid, causa in re.findall(r'`(som\.[\w]+)`\*?\s*([^;`]*)', so):
        d['sons'].append({'id': sfx_nome(cid, sfx), 'causa': re.sub(r'^(na|no|ao|em|nos|nas|quando)\s+', '', causa.strip(' ,.')).strip()})
    d['entra_de'] = g('transição')
    fa = g('fato'); d['fato'] = {'ids': [x.strip() for x in re.split(r'[,;]', re.sub(r'[`*]', '', fa)) if re.fullmatch(r'[a-z0-9-]+', x.strip())],
                                 'conta': lin.get('fato', ('', ''))[1]}
    d['derivados'] = []
    # 21/12: chaves novas do bloco, lidas da tabela quando a ficha não tem bloco (o bloco, se houver, vence: ver com_bloco)
    nv = re.match(r'\s*\**\s*([ABC])\b', mo or '')               # "A · `Q.bloco` …", "B · …", "A secundário · …"
    fic = bool(re.search(r'Q\.(receita|ficha)\b', mo or ''))
    for m in d['modais']:
        m['nivel'] = nv.group(1) if nv else ''
        if fic: m['ficha'] = True
    if fic: d['ficha'] = {'palavra': (d['modais'][0]['palavra'] if d['modais'] else ''), 'item': '', 'texto': re.sub(r'[`*]', '', mo)}
    tr, trm = g('transição'), lin.get('transição', ('', ''))[1]
    tipo = re.match(r'\s*(mistura|passagem|deslocamento|giro|corte)\b', tr.lower())
    d['transicao'] = {'tipo': tipo.group(1) if tipo else '', 'motivo': ' · '.join(x for x in (re.sub(r'^\s*\w+\s*[:(]?\s*', '', tr).strip(' )') if tipo else tr, trm) if x)}
    salto = re.search(r'salto de (hora|tempo)|passagem de tempo|passa o tempo|dias? depois|dia seguinte|semanas? depois|lapso|virou a esta|o tempo corre|amanheceu|anoiteceu',
                      ' '.join((tr, trm, g('luz'))), re.I)
    d['passagem'] = salto.group(0) if salto else None
    d['fontes'] = fontes_da_tabela(g('luz') + ' · ' + lin.get('luz', ('', ''))[1], g('objetos'))
    return d

# fonte de luz do jogo citada na ficha (L7, N7): palavra ou id → nome único (o mesmo lampião citado por id ou por palavra)
FONTE_PAL = [(r'lampi[aã]o|lantern', 'lampiao'), (r'\bvelas?\b|candle|luz_vela', 'vela'), (r'fogueira|campfire|luz_fogueira', 'fogueira'),
             (r'lareira|fireplace', 'lareira'), (r'\btocha|torch', 'tocha'), (r'lanterna\b|flashlight', 'lanterna'),
             (r'\bfar[oó]is\b|\bfarol\b|headlight', 'farol'), (r'lumin[aá]ria|l[aâ]mpada|abajur|\bposte\b', 'luminaria')]
def fontes_da_tabela(luz, objetos):
    """Fontes da tabela: na linha luz, citada = acesa (salvo "apagad"); em objetos, só com estado escrito. "acende"/"apaga" = evento declarado."""
    out = {}
    for txt, na_luz in ((luz, True), (objetos, False)):
        for cl in re.split(r'[;·]|\bdepois\b', txt or ''):
            for pad, nome in FONTE_PAL:
                if not re.search(pad, cl, re.I): continue
                f = out.setdefault(nome, {'id': nome})
                if re.search(r'\bacende', cl, re.I): f['acende'] = 'ficha'
                if re.search(r'\bapaga\b|\bapagou\b', cl, re.I): f['apaga'] = 'ficha'
                if re.search(r'apagad', cl, re.I): f.setdefault('acesa', False)
                elif re.search(r'\bacesa?\b|\bacesos?\b', cl, re.I) or (na_luz and 'acende' not in f): f.setdefault('acesa', True)
    return [f for f in out.values() if 'acesa' in f or 'acende' in f or 'apaga' in f]

# chaves do bloco ```tomada (canal/roteiro.md §8): o bloco manda; a tabela só completa o que o bloco não traz
CHAVES_BLOCO = ('fala', 'lugar', 'hora', 'acoes', 'sem_acao', 'maos_inicio', 'quem', 'bicho_acao', 'costas', 'camera', 'modais', 'sem_modal',
                'objetos', 'fontes', 'ficha', 'notas', 'primeiro_plano', 'passagem', 'sons', 'derivados', 'entra_de', 'transicao', 'fato', 'exemplo', 'termos', 'reacoes')
def com_bloco(d, js, avisos):
    for k, v in js.items():
        if k not in CHAVES_BLOCO: avisos.append(f'T{d["T"]}: chave "{k}" do bloco tomada fora de canal/roteiro.md §8 (copiada assim mesmo)')
        if k == 'fala':
            if v and sa(v).strip() != sa(d.get('fala') or '').strip(): avisos.append(f'T{d["T"]}: fala do bloco ≠ fala do cfg: "{v}" × "{d.get("fala")}"')
            continue
        if k == 'hora' and isinstance(v, (int, float)): v = [float(v), float(v)]
        if k == 'camera' and isinstance(v, dict): v = dict(d.get('camera') or {}, **v)
        d[k] = v
    if 'objetos' in js:   # bloco: [{id, onde, dentro?, estado?}]; string vira {id}
        d['objetos'] = [o if isinstance(o, dict) else {'id': o} for o in d['objetos']]
    d['_bloco'] = sorted(js)
    return d

VAZIO = (None, '', [], {})
def faltando(d):
    f = []
    for k in ('lugar', 'hora', 'quem', 'entra_de'):
        if d.get(k) in VAZIO: f.append(k)
    if not d.get('acoes') and not d.get('sem_acao'): f.append('acoes (ou sem_acao)')
    for a in d.get('acoes', []):
        if not a.get('alvo'): f.append(f'alvo de {a["acao"]}')
        if a.get('pega', {}).get('item') and not a['pega'].get('mao'): f.append(f'mão de {a["pega"]["item"]}')
        if a.get('larga', {}).get('item') and not a['larga'].get('onde'): f.append(f'onde larga {a["larga"]["item"]}')
    if not (d.get('camera') or {}).get('tipo'): f.append('camera.tipo')
    if not d.get('modais') and not d.get('sem_modal'): f.append('modais (ou sem_modal)')
    for m in d.get('modais', []):
        if not m.get('palavra'): f.append('palavra da modal')
        if not m.get('nivel') and not m.get('ficha'): f.append(f'nivel (A/B/C) da modal "{m.get("palavra") or m.get("texto", "")}"')
    for s in d.get('sons', []):
        if not s.get('causa'): f.append(f'causa do som {s["id"]}')
    for o in d.get('fontes') or []:
        if isinstance(o, dict) and o.get('acesa') is False and not (o.get('apagada') or o.get('acende')): f.append(f'apagada: motivo da fonte {o.get("id")} (L7)')
    return f

def tomadas_do_roteiro(nn, md=None):
    """Monta as tomadas da ficha sem gravar nada: (tomadas, avisos, cabeçalho, caminho do md). Usado pelo conferir_roteiro.py em episódio sem tomadas.json."""
    md = md or (sorted(glob.glob(os.path.join(RAIZ, 'roteiros', f'ep{nn}-*.md'))) or [None])[0]
    if not md: return [], [f'sem roteiros/ep{nn}-*.md'], {}, None
    fs, texto = fichas(md); cab = cabecalho(texto)
    try: TXT = ler_cfg(nn)[0]
    except OSError: TXT = []
    try: sfx = sorted({e[0] for e in json.load(open(os.path.join(PROJ, f'ep{nn}.ep.json'), encoding='utf-8')).get('sfx', [])})
    except OSError: sfx = []
    out, avisos = [], []
    for i, (nome, tit, lin, js, err) in enumerate(fs):
        if nome != f'T{i}': avisos.append(f'ficha {i + 1} tem o título "### {nome}" (esperado T{i}): a ordem vale; corrigir o título no md')
        if err: avisos.append(f'T{i}: {err}')
        fala = TXT[i] if i < len(TXT) else (js or {}).get('fala') or lin.get('fala', ('', ''))[0]
        d = tomada(i, nome, tit, lin, fala, sfx)
        if js: d = com_bloco(d, js, avisos)
        out.append(d)
    if TXT and len(TXT) != len(out): avisos.append(f'{len(out)} fichas para {len(TXT)} falas do cfg')
    return out, avisos, cab, md

def junta(velho, novo):   # o que foi escrito à mão (velho) vence; só completa o vazio
    if isinstance(velho, dict) and isinstance(novo, dict):
        out = dict(novo); out.update({k: junta(v, novo.get(k)) for k, v in velho.items()}); return out
    if isinstance(velho, list) and isinstance(novo, list) and len(velho) == len(novo) and all(isinstance(x, dict) for x in velho + novo):
        return [junta(a, b) for a, b in zip(velho, novo)]   # 21/12: chave nova (nivel da modal) entra em lista já escrita à mão
    return novo if velho in VAZIO else velho

def main(nn, refazer=False, saida=None):
    out, avisos, cab, md = tomadas_do_roteiro(nn)
    if not md: sys.exit(f'sem roteiros/ep{nn}-*.md')
    if not out: sys.exit(f'{md}: sem fichas "### T<n>" na seção ## Decupagem (canal/roteiro.md §8)')
    dest = saida or os.path.join(PROJ, f'ep{nn}.tomadas.json')
    velho_json = os.path.join(PROJ, f'ep{nn}.tomadas.json')
    if os.path.exists(velho_json) and not refazer:
        velho = json.load(open(velho_json, encoding='utf-8')); velho = velho.get('tomadas', velho) if isinstance(velho, dict) else velho
        junto = []
        for i, d in enumerate(out):
            j = junta(velho[i], d) if i < len(velho) else d
            for k in (velho[i].get('_bloco') or []) if i < len(velho) else []:   # saiu do bloco = sai do json (EP61: a reação apagada continuava valendo)
                if k not in d.get('_bloco', []) and k in velho[i]:
                    j.pop(k, None)
                    if k in d: j[k] = d[k]
            for k in d.get('_bloco', []): j[k] = d[k]   # o bloco manda (o json é gerado dele); a mão no json vale só onde o bloco cala
            junto.append(j)
        out = junto
    est = estacao(cab)
    if not est: avisos.append('cabeçalho sem "estacao:" (verão | outono | inverno | primavera): a luz usa verão (regras-de-cena D7, V4)')
    doc = {'_ajuda': f'Gerado de {os.path.relpath(md, RAIZ)} por ferramentas/decupagem.py {nn}; o bloco ```tomada de cada ficha manda, a tabela completa '
                     'o que ele não traz; à mão no json só o que o bloco não diz (o gerador não apaga). Lido pelo kit (tomada.js) e pelo '
                     'ferramentas/conferir_roteiro.py (portão).', 'estacao': est or 'verão', 'tomadas': out}
    json.dump(doc, open(dest, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for a in avisos: print('AVISO decupagem:', a)
    tot = 0
    for d in out:
        f = faltando(d); tot += len(f)
        if f: print(f'T{d["T"]}: falta ' + ', '.join(f))
    if eh_clara(nn):
        for i, msg in clareza([d.get('fala') or '' for d in out]): print('ERRO clareza:', f'T{i} · {msg}')
    import gancho
    for i, msg in gancho.conferir(nn, [d.get('fala') or '' for d in out]): print('ERRO gancho:', f'T{i} · {msg}' if i is not None else msg)
    if gancho.vale(nn):
        for i, msg in gancho.notas(out): print('ERRO nota:', f'T{i} · {msg}')
        for i, msg in acoes_reacoes(out, [d.get('fala') or '' for d in out]): print('ERRO ação:', f'T{i} · {msg}')
    import armadilhas
    ae, aa = armadilhas.conferir(nn)
    for msg in aa: print('AVISO armadilha:', msg)
    for msg in ae: print('ERRO armadilha:', msg)
    if tem_didatica(nn):
        for i, msg in didatica(out, [d.get('fala') or '' for d in out]): print('ERRO didática:', f'T{i} · {msg}' if i is not None else msg)
    nb = sum(1 for d in out if d.get('_bloco'))
    print(f'decupagem EP{nn}: {len(out)} tomadas ({nb} com bloco tomada) -> {os.path.relpath(dest, RAIZ) if not saida else dest} ({tot} campo(s) faltando)')

if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    a = sys.argv[1:]
    main(a[0], '--refazer' in a, a[a.index('--saida') + 1] if '--saida' in a and a.index('--saida') + 1 < len(a) else None)
