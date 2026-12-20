"""Decupagem legível por máquina (Bruno, 20/12): lê as fichas "### T<n>" de roteiros/epNN-*.md (seção "## Decupagem", canal/modelo-roteiro.md)
e gera projeto/epNN.tomadas.json, que os portões leem (ferramentas/conferir_roteiro.py: modal, número, som com causa, decupagem completa).
Uso:  python ferramentas/decupagem.py NN            gera/atualiza; o que já foi preenchido à mão no json FICA (só campo vazio é completado)
      python ferramentas/decupagem.py NN --refazer  refaz tudo da ficha (perde o que foi escrito à mão no json)
Por tomada: T, fala, lugar, hora [ini, fim], acoes [{acao, alvo, pega {item, mao}, larga {item, onde}}], maos_inicio {R, L}, quem, bicho_acao,
costas, camera {tipo, excecao, texto}, modais [{palavra, numeros}], sons [{id, causa}], entra_de, fato {ids, conta}, derivados, sem_acao.
O que a ficha não diz fica vazio e sai na lista "faltando" (completar à mão no json: é o que o Bruno aprova junto com a ficha).
Mão "R" = mão primária do jogo (setPrimaryHandItem); conferir quando a ficha não diz a mão.
"""
import sys, os, re, json, glob

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PROJ = os.path.join(RAIZ, 'projeto')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from conferir_roteiro import numeros, ler_cfg, sa

ID = re.compile(r'`((?:animal|animacao|cenario|objeto|movel|veiculo|som|efeito|clima|vegetacao|camera|acao|personagem|modelo|textura|zumbi|jogo)[.:][\w.:-]+)`')
GESTO = re.compile(r'emote|thumbs|wave|shrug|nod|clap|salute')
PARADO = re.compile(r'\.s_(idle|sit|fishingidle|lean)')
NADA = re.compile(r'^\s*(nenhum|nenhuma|vazia|vazio|sem [a-zçãõé ]+)\s*(:|$)', re.I)

def fichas(md):
    t = open(md, encoding='utf-8').read()
    m = re.search(r'^## Decupagem\s*$(.*?)(?=^## |\Z)', t, re.M | re.S)
    corpo = m.group(1) if m else t
    out = []
    for nome, titulo, bloco in re.findall(r'^### (T\d+)\b([^\n]*)\n(.*?)(?=^###? |\Z)', corpo, re.M | re.S):
        lin = {}
        for ln in bloco.split('\n'):
            c = [x.strip() for x in re.split(r'(?<!\\)\|', ln.strip())[1:-1]]
            if len(c) >= 2 and c[0].lower() not in ('campo', '') and not set(c[0]) <= set('-: '): lin[c[0].lower()] = (c[1], c[2] if len(c) > 2 else '')
        out.append((nome, titulo.strip(' ·'), lin))
    return out, t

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
    for s in d.get('sons', []):
        if not s.get('causa'): f.append(f'causa do som {s["id"]}')
    return f

def junta(velho, novo):   # o que foi escrito à mão (velho) vence; só completa o vazio
    if isinstance(velho, dict) and isinstance(novo, dict):
        out = dict(novo); out.update({k: junta(v, novo.get(k)) for k, v in velho.items()}); return out
    return novo if velho in VAZIO else velho

def main(nn, refazer=False):
    md = sorted(glob.glob(os.path.join(RAIZ, 'roteiros', f'ep{nn}-*.md')))
    if not md: sys.exit(f'sem roteiros/ep{nn}-*.md')
    fs, _ = fichas(md[0])
    if not fs: sys.exit(f'{md[0]}: sem fichas "### T<n>" na seção ## Decupagem (canal/modelo-roteiro.md)')
    try: TXT = ler_cfg(nn)[0]
    except OSError: TXT = []
    man = json.load(open(os.path.join(PROJ, f'ep{nn}.ep.json'), encoding='utf-8'))
    sfx = sorted({e[0] for e in man.get('sfx', [])})
    out, avisos = [], []
    for i, (nome, tit, lin) in enumerate(fs):
        if nome != f'T{i}': avisos.append(f'ficha {i + 1} tem o título "### {nome}" (esperado T{i}): a ordem vale; corrigir o título no md')
        fala = TXT[i] if i < len(TXT) else lin.get('fala', ('', ''))[0]
        out.append(tomada(i, nome, tit, lin, fala, sfx))
    if TXT and len(TXT) != len(out): avisos.append(f'{len(out)} fichas para {len(TXT)} falas do cfg')
    dest = os.path.join(PROJ, f'ep{nn}.tomadas.json')
    if os.path.exists(dest) and not refazer:
        velho = json.load(open(dest, encoding='utf-8')); velho = velho.get('tomadas', velho) if isinstance(velho, dict) else velho
        out = [junta(velho[i], d) if i < len(velho) else d for i, d in enumerate(out)]
    doc = {'_ajuda': f'Gerado de {os.path.relpath(md[0], RAIZ)} por ferramentas/decupagem.py {nn}; completar à mão o que falta (o gerador não '
                     'apaga o que foi escrito). Lido pelo ferramentas/conferir_roteiro.py (portão).', 'tomadas': out}
    json.dump(doc, open(dest, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for a in avisos: print('AVISO decupagem:', a)
    tot = 0
    for d in out:
        f = faltando(d); tot += len(f)
        if f: print(f'T{d["T"]}: falta ' + ', '.join(f))
    print(f'decupagem EP{nn}: {len(out)} tomadas -> {os.path.relpath(dest, RAIZ)} ({tot} campo(s) faltando)')

if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    main(sys.argv[1], '--refazer' in sys.argv)
