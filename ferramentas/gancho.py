"""Gancho, convite e abertura (Bruno, 25/12; canal/roteiro.md §2 e §3b). Vale do EP67 em diante.
Uso: python ferramentas/gancho.py NN     (só o roteiro, sem cfg; o conferir_roteiro.py e o decupagem.py chamam as mesmas funções)
O que barra:
  GANCHO …     T0 longo, genérico, sem palavra do tema, sem os 5 candidatos comparados, tipo repetido do vídeo anterior
  CONVITE …    falta o "Segue o Manual", mais de um, cedo ou tarde demais, sem motivo; "manda pra"/"salva" na fala (vai na legenda)
  RESUMO SEM ORDEM   "Resumindo:" sem verbo no imperativo
  NOTA LATERAL FALTANDO  tomada sem nota de 1 a 2 linhas (EP ≤ 76: 2 a 4) com fato validado (T16; roda no decupagem.py)
  TEXTO FORA DO TEMPO   palavras demais ou de menos para 62 a 75 s de voz
  ABERTURA …   vídeo com abertura, OFF alto ou voz que demora a entrar"""
import glob, os, re, sys, unicodedata
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESDE, ATE = 67, 90
NOTA_CURTA = 77  # daqui em diante a nota lateral tem no máximo 2 linhas
FORTE = 70  # Klistro 27/12: os 3 primeiros segundos estavam fracos. 1ª frase curta e algo muda na imagem
FRASE_FORTE = 8
TIPOS = ('perda', 'contradicao', 'erro', 'misterio', 'comparacao')
RITMO = 2.5   # palavras por segundo com as pausas, medido nos EP60 a EP65 (2,33 a 2,71)
PALAVRAS = (155, 184)
GENERICO = ['voce sabia', 'fala galera', 'fala pessoal', 'nesse video', 'neste video', 'no video de hoje', 'hoje eu vou', 'hoje vou', 'fica ate o final', 'assista ate',
            'essa dica', 'esta dica', 'dica incrivel', 'voce nao vai acreditar', 'ninguem te conta', 'ninguem te contou', '5 coisas', 'cinco coisas', '5 regras', 'cinco regras', '5 erros', 'cinco erros']
VAZIAS = set('como para pela pelo voce seus suas esse essa este esta isso quando onde porque qual quais mais menos cada todo toda entre sobre depois antes ainda muito project zomboid jogo'.split())
sa = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s or '') if unicodedata.category(c) != 'Mn').lower()
pal = lambda s: re.findall(r'[\wÀ-ÿ]+', s or '')
raiz = lambda s: {w[:5] for w in re.findall(r'[a-z]{4,}', sa(s)) if w not in VAZIAS}
IMPERATIVO = re.compile(r'\b(nao )?(faca|deixe|guarde|use|plante|ponha|coloque|solte|alimente|tire|leve|cozinhe|colha|regue|mantenha|escolha|evite|espere|separe|corte|seque|limpe|troque|vista|carregue|feche|abra|cuide|confira|durma|coma|beba|lute|fuja|leia|treine|comece|junte|largue|marque|proteja|semeie|mate|cace|pesque|procure|va|tenha|fique|sirva|misture|pegue|prefira)\b')
CONVITE = re.compile(r'\b(segue|siga)\s+o\s+manual\b')

def vale(nn): n = int(re.sub(r'\D', '', str(nn)) or 0); return DESDE <= n < ATE
def roteiro(nn): return (sorted(glob.glob(os.path.join(RAIZ, 'roteiros', f'ep{int(nn):02d}-*.md'))) or [None])[0]
def ler(md):
    t = open(md, encoding='utf-8').read(); m = re.match(r'---\r?\n(.*?)\r?\n---', t, re.S)
    return dict(re.findall(r'^(\w+):[ \t]*(.*?)\r?$', m[1], re.M)) if m else {}, t

def do_roteiro(nn, falas, cab, texto, cab_anterior=None):
    """[(tomada ou None, mensagem)] a partir das falas, do cabeçalho e do texto do roteiro."""
    out = []; E = lambda i, m: out.append((i, m)); f0 = (falas[0] if falas else '') or ''
    if not f0: return [(None, 'GANCHO AUSENTE: sem fala na T0')]
    frases = [x for x in re.split(r'(?<=[.?!])\s+', f0.strip()) if x]
    if len(pal(frases[0])) > 12: E(0, f'GANCHO LONGO: 1ª frase com {len(pal(frases[0]))} palavras (máx 12: tem de ser entendida em 3 s)')
    if len(pal(f0)) > 20: E(0, f'GANCHO LONGO: T0 com {len(pal(f0))} palavras (máx 20)')
    if int(re.sub(r'\D', '', str(nn)) or 0) >= FORTE and FRASE_FORTE < len(pal(frases[0])) <= 12:
        E(0, f'GANCHO FRACO: 1ª frase com {len(pal(frases[0]))} palavras (máx {FRASE_FORTE}: inteira nos 3 primeiros segundos)')
    for g in GENERICO:
        if re.search(r'\b' + re.escape(g) + r'\b', sa(f0)): E(0, f'GANCHO GENÉRICO: "{g}" serve para qualquer vídeo (dizer o item, a ação e a perda deste)')
    if not raiz(frases[0]) & raiz(cab.get('tema', '')): E(0, f'GANCHO GENÉRICO: a 1ª frase não traz nenhuma palavra do tema ("{cab.get("tema", "")}")')
    tipo = sa(cab.get('gancho_tipo', '')).strip()
    if tipo not in TIPOS: E(None, f'GANCHO SEM TIPO: gancho_tipo "{tipo}" no cabeçalho ({", ".join(TIPOS)})')
    elif cab_anterior and sa(cab_anterior.get('gancho_tipo', '')).strip() == tipo: E(None, f'GANCHO REPETIDO: o vídeo anterior também abre com "{tipo}" (alternar)')
    m = re.search(r'^## Ganchos testados\s*$(.*?)(?=^## |\Z)', texto, re.M | re.S)
    linhas = [l for l in (m[1] if m else '').splitlines() if re.match(r'\|\s*\d+\s*\|', l)]
    if len(linhas) < 5: E(None, f'GANCHO SEM TESTE: "## Ganchos testados" com {len(linhas)} candidatos (mín. 5, com nota; roteiro.md §2)')
    for k in ('serie', 'proximo'):
        if len(cab.get(k, '').strip()) < 3: E(None, f'CONVITE SEM MOTIVO: falta "{k}:" no cabeçalho (o que a pessoa ganha seguindo)')
    n = sum(len(pal(f)) for f in falas)
    if len(falas) > 5 and not PALAVRAS[0] <= n <= PALAVRAS[1]: E(None, f'TEXTO FORA DO TEMPO: {n} palavras, ~{n / RITMO:.0f} s (entre {PALAVRAS[0]} e {PALAVRAS[1]}: voz de 62 a 75 s)')
    # convite: um só, depois da virada e antes de a maioria sair
    onde = [i for i, f in enumerate(falas) if CONVITE.search(sa(f))]; tot = sum(len(pal(f)) for f in falas) or 1
    if not onde: E(None, 'CONVITE AUSENTE: nenhuma fala diz "Segue o Manual" com o motivo')
    elif len(onde) > 1: E(onde[1], f'CONVITE REPETIDO: em T{", T".join(map(str, onde))} (um só por vídeo)')
    else:
        i = onde[0]; p = sum(len(pal(f)) for f in falas[:i]) / tot
        if not .5 <= p <= .85: E(i, f'CONVITE FORA DO PONTO: a {p:.0%} do texto (entre 50% e 85%: logo depois da virada, antes do resumo)')
        fr = next(x for x in re.split(r'(?<=[.?!])\s+', falas[i]) if CONVITE.search(sa(x)))
        if not 6 <= len(pal(fr)) <= 14: E(i, f'CONVITE SEM MOTIVO: "{fr}" ({len(pal(fr))} palavras; de 6 a 14, com o que vem no próximo)')
    for i, f in enumerate(falas):   # regra prática no imperativo (roteiro.md §3)
        m = re.search(r'resumindo:?\s*(.*)', sa(f), re.S)
        if m and not IMPERATIVO.search(m[1]): E(i, 'RESUMO SEM ORDEM: "Resumindo:" sem verbo no imperativo (faça, deixe, guarde, plante…)')
    for i, f in enumerate(falas):
        x = re.search(r'\b(manda|mande|envia|envie|salva|salve|compartilha|compartilhe|curte|curta|deixa o like|inscreva|se inscreve)\b(?=\s+(?:pra|para|pro|esse|este|o video|o canal|se\b|no canal|ai\b)|[.!]|$)', sa(f))
        if x: E(i, f'PEDIDO DEMAIS NA FALA: "{x[0]}" (na voz, só o convite; envio e salvamento vão na legenda de cada rede)')
    return out

def da_montagem(nn, js, cfg, prim=None):
    """Abertura e tempo da 1ª palavra. js e cfg = texto dos arquivos; prim = 1ª palavra em s dentro do mp3."""
    out = []; js = re.sub(r'(?m)^\s*//.*$', '', js or '')
    if re.search(r'abertura(Fogueira|Zumbi)|prepararAbertura|EP\.abertura\s*=', js): out.append((0, 'ABERTURA PROIBIDA: do EP67 em diante o vídeo começa no gancho (tirar prepararAbertura/EP.abertura)'))
    m = re.search(r'\bOFF:\s*([\d.]+)', cfg or ''); off = float(m[1]) if m else None
    if off is None or not 0 < off <= .15: out.append((0, f'ABERTURA PROIBIDA: OFF {off} no cfg (usar OFF: 0.1)'))
    if re.search(r'\bsemAbertura:\s*false', cfg or ''): out.append((0, 'ABERTURA PROIBIDA: semAbertura: false no cfg'))
    if prim is not None and off is not None and prim + off > .4: out.append((0, f'GANCHO TARDE: 1ª palavra em {prim + off:.2f} s (máx 0,4 s: cortar o silêncio do começo do mp3)'))
    return out

def notas(tomadas, fatos=None, nn=None):
    """NOTA LATERAL FALTANDO (T16, Bruno 25/12): toda tomada leva `notas` {titulo, palavra, itens: [{icone, rotulo, valor, fato}]}, 1 a 2 linhas (Klistro 27/12, EP ≥ 77; antes, 2 a 4), cada uma com
    fato de info-validada; mesma linha não volta em outra tomada. Antes de montar; na montagem quem confere é o casa.mjs (TOMADA SEM NOTA)."""
    if fatos is None:
        import json
        fatos = json.load(open(os.path.join(RAIZ, 'projeto', 'pipeline', 'fatos.json'), encoding='utf-8'))['fatos']
    lo, hi = (1, 2) if nn is None or int(re.sub(r'\D', '', str(nn)) or 0) >= NOTA_CURTA else (2, 4)
    out, vistas = [], {}; E = lambda i, m: out.append((i, 'NOTA LATERAL FALTANDO: ' + m))
    for i, t in enumerate(tomadas):
        n = t.get('notas'); it = (n or {}).get('itens') or []
        if not n: E(i, 'sem `notas` no bloco da tomada'); continue
        if not n.get('titulo') or not n.get('palavra'): E(i, 'sem título ou sem a palavra em que entra')
        elif sa(n['palavra']) not in sa(t.get('fala') or ''): E(i, f'a palavra "{n["palavra"]}" não está na fala')
        if not lo <= len(it) <= hi: E(i, f'{len(it)} linha(s) (de {lo} a {hi})')
        for x in it:
            if not x.get('rotulo') or not x.get('fato'): E(i, f'linha sem rótulo ou sem fato: {x}'); continue
            if x['fato'] not in fatos: E(i, f'fato "{x["fato"]}" fora de info-validada/')
            k = sa(f'{n.get("titulo")}|{x["rotulo"]}|{x.get("valor") or ""}')
            if k in vistas: E(i, f'linha repetida da T{vistas[k]}: {x["rotulo"]}')
            vistas.setdefault(k, i)
    return out

def visual(tomadas, nn):
    """GANCHO PARADO (D25, Klistro 27/12; EP ≥ 70): o bloco da T0 diz o que MUDA na imagem até 1,5 s: `gancho_visual: {muda, palavra}`, com a palavra na 1ª frase."""
    if int(re.sub(r'\D', '', str(nn)) or 0) < FORTE or not tomadas: return []
    t = tomadas[0]; v = t.get('gancho_visual') or {}; frase = re.split(r'(?<=[.?!])\s+', (t.get('fala') or '').strip())[0]
    if len(str(v.get('muda') or '')) < 10: return [(0, 'GANCHO PARADO: T0 sem `gancho_visual.muda` (o que muda na imagem até 1,5 s)')]
    if not v.get('palavra') or sa(v['palavra']) not in sa(frase): return [(0, f'GANCHO PARADO: a mudança entra em "{v.get("palavra")}", fora da 1ª frase')]
    return []

def conferir(nn, falas):
    md = roteiro(nn)
    if not vale(nn) or not md: return []
    cab, texto = ler(md); ant = roteiro(int(nn) - 1) if int(nn) > DESDE else None
    return do_roteiro(nn, falas, cab, texto, ler(ant)[0] if ant else None)

if __name__ == '__main__':
    nn = sys.argv[1]; md = roteiro(nn)
    if not md: sys.exit(f'sem roteiros/ep{nn}-*.md')
    falas = [m.strip() for m in re.findall(r'^\| fala \|\s*(.*?)\s*\|', ler(md)[1], re.M)]
    r = conferir(nn, falas)
    for i, m in r: print('ERRO gancho:', (f'T{i} · ' if i is not None else '') + m)
    n = sum(len(pal(f)) for f in falas); print(f'EP{nn}: {len(falas)} falas, {n} palavras, ~{n / RITMO:.0f} s de voz; {len(r)} erro(s)'); sys.exit(bool(r))
