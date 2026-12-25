"""REVISÃO SÓ DO QUE MUDOU (Bruno, 22/12: a revisão levava 10 min mesmo para ajustar uma tomada; canal/portoes.md §8). Usado pelo revisar.py.

A impressão digital de cada quadro (projeto/impressao.js, calculada na passada dos sons) diz quais tomadas mudaram de imagem ou movimento, venha a
mudança do episódio, do kit ou do motor. Portão com o mesmo script e as mesmas fichas: nada mudou = resultado guardado; mudou até 60% do vídeo =
mede só essas tomadas (PZ_FAIXAS) e junta com o resultado guardado das outras; senão, mede tudo.
PZ_REVISAR_COMPLETA=1 (o final.bat liga) mede tudo e roda o teste 0,8.
"""
import re, json, hashlib
FAIXA_OK = ('quadro', 'saltos', 'tela', 'cena', 'luz')   # portões que sabem medir só um trecho
# achado que compara tomadas entre si: se um deles sobrou de tomada que não mudou, o portão mede tudo (a causa pode estar na que mudou)
CRUZA = re.compile(r'PLANO REPETIDO|DOIS LUGARES|ROUPA TROCOU|NO CORTE|ordem das horas|ESTADO MUDOU|ROSTO PARADO|MODAL PULOU|NOITE CLARA')
LINHA = re.compile(r'^(?:ERRO|ACEITO|AVISO|MEDIR)\s+(\d+[.,]?\d*)')

def le(arq):
    """impressao.json -> {cortes, dur, tk: um sha por tomada, img} | None"""
    try: d = json.load(open(arq, encoding='utf-8'))
    except (OSError, ValueError): return None
    c = d['cortes'] or [0]; k = 30 / d['fps']; tk = [hashlib.sha1() for _ in c]; n = 0
    for i, q in enumerate(d['quadros']):
        while n + 1 < len(c) and i * k >= c[n + 1]: n += 1
        tk[n].update(q.encode())
    return dict(cortes=c, dur=d['dur'], tk=[h.hexdigest()[:12] for h in tk], img=d.get('imagens', ''))

def tempo(l):
    m = LINHA.match(l); return float(m.group(1).replace(',', '.')) if m else None
def tomada(imp, t):
    n = 0
    for j, x in enumerate(imp['cortes']):
        if t * 30 >= x - 2: n = j
    return n

def decide(p, guardado, script, imp):
    """guardado = resultado anterior do portão; devolve ('igual', None) | ('parte', (faixas, tomadas, linhas velhas)) | ('tudo', motivo)"""
    c = guardado
    if not imp or not c or not c.get('imp'): return 'tudo', 'sem revisão anterior'
    if c.get('script') != script: return 'tudo', 'portão ou ficha mudou'
    a = c['imp']
    if a['cortes'] != imp['cortes'] or a['img'] != imp['img'] or abs(a['dur'] - imp['dur']) > .001: return 'tudo', 'tempos ou imagens mudaram'
    mud = [i for i, (x, y) in enumerate(zip(a['tk'], imp['tk'])) if x != y]
    if not mud: return 'igual', None
    lim = imp['cortes'] + [round(imp['dur'] * 30)]; fx = [(max(0, lim[i] / 30 - .35), lim[i + 1] / 30 + .35) for i in mud]   # 0,35 s de cada lado: o corte compara com a vizinha
    if p not in FAIXA_OK: return 'tudo', 'portão mede o mapa inteiro'
    if sum(b - x for x, b in fx) > .6 * imp['dur']: return 'tudo', 'mais de 60% do vídeo mudou'
    velho = [l for l in c.get('texto', '').splitlines() if tempo(l) is not None and tomada(imp, tempo(l)) not in mud]
    if any(l.startswith('ERRO') and CRUZA.search(l) for l in velho): return 'tudo', 'há achado que compara tomadas'
    return 'parte', (fx, mud, velho)

def junta(imp, texto, mud, velho, quando):
    novo = [l for l in texto.splitlines() if tempo(l) is None or tomada(imp, tempo(l)) in mud]
    return '\n'.join(novo + [f'--- tomadas que não mudaram (medidas em {quando}) ---'] + velho)
