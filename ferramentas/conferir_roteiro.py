"""Portão do ROTEIRO e da DECUPAGEM (Bruno, 20/12: "acabe com os erros repetidos"). Só texto e tempos, sem browser: roda em < 1 s.
Uso (de qualquer pasta):  python ferramentas/conferir_roteiro.py NN        sai com código 1 se houver ERRO
Lê: projeto/epNN.cfg.js (TXT, T, PAL, OFF, END, títulos e modais do extras), projeto/epNN.ep.json (sfx, aceitos), projeto/audio/nsNN.json,
    roteiros/epNN-*.md (fatos:), projeto/epNN.tomadas.json (ferramentas/decupagem.py), projeto/pipeline/fatos.json, info-validada/.
Checagens (cada uma nasceu de erro repetido; canal/portoes.md):
  a. MODAL COM NÚMERO NÃO FALADO: número de lab/val/titulo/frase/tag/ate (e dos títulos) que a fala da tomada não diz (EP60 T1 "30 CM").
     Exceção: derivado: 'motivo' no item da modal.
  b. PALAVRA DA MODAL NÃO ESTÁ NA FALA (at: na(i,'x')); MODAL COM NÚMERO NO INÍCIO DA TOMADA (at: ini(i) com número: entra antes da palavra).
  c. termo em CAIXA ALTA fora de nomes-ptbr/info-validada = AVISO; termo de _nao-usar.md = ERRO.
  d. VOZ ANTES DO FIM DA ABERTURA: 1ª palavra < OFF + 0,10 s.
  e. ritmo: palavras/s da fala fora de 1,8–3,6 = AVISO; > 2,5 s sem fala no fim da tomada = AVISO "TOMADA PARADA NO FIM".
  e2. DURAÇÃO FORA DE 60–75 s: duração da voz (mp3; sem ffprobe, END do cfg) fora de 60–75 s = ERRO (Bruno, 20/12); fala > 24 palavras = AVISO.
  f. NÚMERO SEM FATO: número falado que não está em nenhum fato do "fatos:" do roteiro (nem declarado em derivados da tomada).
  g. DECUPAGEM INCOMPLETA: epNN.tomadas.json com acoes (ou sem_acao), quem, camera.tipo; item pego com a mão.
  h. SOM SEM CAUSA DECLARADA: todo sfx (menos ambiente em loop) cai numa tomada que o lista em sons[{id, causa}].
Exceção só declarada: "aceitos" do epNN.ep.json ([de, até, "começo da mensagem", "motivo"]; de/até em s do vídeo ou null).
"""
import sys, os, re, json, glob, unicodedata, subprocess

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PROJ = os.path.join(RAIZ, 'projeto')
FPS = 30

# ---------------------------------------------------------------- números por extenso (pt-BR)
def sa(s):   # sem acento, minúsculo
    return ''.join(c for c in unicodedata.normalize('NFKD', s.lower()) if not unicodedata.combining(c))

UNI = dict(zero=0, um=1, uma=1, dois=2, duas=2, tres=3, quatro=4, cinco=5, seis=6, sete=7, oito=8, nove=9, dez=10, onze=11, doze=12,
           treze=13, catorze=14, quatorze=14, quinze=15, dezesseis=16, dezessete=17, dezoito=18, dezenove=19, vinte=20, trinta=30,
           quarenta=40, cinquenta=50, sessenta=60, setenta=70, oitenta=80, noventa=90, cem=100, cento=100, duzentos=200, duzentas=200,
           trezentos=300, trezentas=300, quatrocentos=400, quatrocentas=400, quinhentos=500, quinhentas=500, seiscentos=600,
           seiscentas=600, setecentos=700, setecentas=700, oitocentos=800, oitocentas=800, novecentos=900, novecentas=900)
MULT = dict(mil=1000, milhao=10**6, milhoes=10**6)
ORD = dict(primeiro=1, primeira=1, segundo=2, segunda=2, terceiro=3, terceira=3, quarto=4, quarta=4, quinto=5, quinta=5, sexto=6, sexta=6,
           setimo=7, setima=7, oitavo=8, oitava=8, nono=9, nona=9, decimo=10, decima=10)
FRAC = dict(meio=2, meia=2, terco=3, tercos=3, quarto=4, quartos=4, quinto=5, quintos=5, decimo=10, decimos=10)
POS_ORD = {'dia', 'dias', 'nivel', 'niveis', 'vez', 'andar', 'lugar', 'mes', 'semana', 'ano', 'ponto', 'fala', 'episodio'}
UNID = {'so', 'ponto', 'pontos', 'quilo', 'quilos', 'kg', 'grama', 'gramas', 'metro', 'metros', 'centimetro', 'centimetros', 'cm', 'dia', 'dias',
        'hora', 'horas', 'minuto', 'minutos', 'segundo', 'segundos', 'vez', 'vezes', 'nivel', 'xp', 'quadrado', 'quadrados', 'litro', 'litros',
        'semana', 'semanas', 'mes', 'meses', 'ano', 'anos', 'unidade', 'unidades', 'por', 'porcento', 'graus', 'grau'}
SIMB = {'½': .5, '¼': .25, '¾': .75, '⅓': 1 / 3, '⅔': 2 / 3, '⅕': .2}
PAL_NUM = dict(metade=.5, dobro=2, triplo=3, quadruplo=4, dobra=2, dobram=2, dobrar=2, triplica=3, triplicam=3, quadruplica=4)   # só no modo livre

def _digitos(t):
    out = []
    for m in re.finditer(r'(?<![\w.,/])(\d+)/(\d+)(?![\d.,])', t):   # 1/10 = 0,1
        if int(m.group(2)): out.append(int(m.group(1)) / int(m.group(2)))
    t = re.sub(r'(?<![\w.,/])\d+/\d+(?![\d.,])', ' ', t)
    for m in re.finditer(r'(?<![^\W\d_])(?<![\d.,])(\d{1,3}(?:\.\d{3})+|\d+(?:,\d+)?|\d+\.\d+)', t):
        s = m.group(1)
        if re.fullmatch(r'\d{1,3}(?:\.\d{3})+', s): v = float(s.replace('.', ''))
        else: v = float(s.replace(',', '.'))
        out.append(v)
    for ch, v in SIMB.items(): out += [v] * t.count(ch)
    return out

def numeros(texto, estrito=False, fala=False):
    """Números de um texto (dígitos, ½ ¼, 1/10, e por extenso). fala=True: também "cada/por X" = 1 e "dobro/triplica" (o que a voz implica). estrito=True: "um/uma" só conta como 1 antes de unidade/"só" ou em composto
    (para não tratar artigo como número); ordinal só antes de dia/nível/vez. Devolve lista de float (com repetições)."""
    out = _digitos(texto)
    tk = re.findall(r'[a-z]+', re.sub(r'\bpor cento\b', 'porcento', sa(texto).replace('-', ' ')))
    perto = lambda i: any(x in POS_ORD for x in tk[i + 1:i + 5])
    i = 0
    while i < len(tk):
        w = tk[i]
        if w in UNI or w in MULT:
            tot, cur, last, comp, j = 0, 0, None, 0, i
            while j < len(tk):
                x = tk[j]
                if x in MULT: cur = (cur or 1) * MULT[x]; tot += cur; cur = 0; last = MULT[x]
                elif x in UNI and comp == 0 or (x in UNI and last is not None and UNI[x] < last): cur += UNI[x]; last = UNI[x]
                else: break
                comp += 1; j += 1
                if j < len(tk) and tk[j] in MULT: continue
                # "quinhentos e vinte e cinco", "vinte e um", "mil e quinhentos" (nunca "um e três" = dois números)
                if j + 1 < len(tk) and tk[j] == 'e' and tk[j + 1] in UNI and last >= 20 and last % 10 == 0 and UNI[tk[j + 1]] < last: j += 1; continue
                break
            v = tot + cur; nxt = tk[j] if j < len(tk) else ''
            if nxt in FRAC and nxt not in ('meio', 'meia') and 0 < v < 10 and not perto(j):   # "um quarto", "dois terços"
                out.append(v / FRAC[nxt]); i = j + 1; continue
            if nxt in ('quilo', 'quilos', 'kg') and j + 2 < len(tk) and tk[j + 1] == 'e' and tk[j + 2] in UNI and UNI[tk[j + 2]] >= 100:   # "um quilo e quatrocentos" = 1,4
                g, k = 0, j + 2
                while k < len(tk) and (tk[k] in UNI or (tk[k] == 'e' and k + 1 < len(tk) and tk[k + 1] in UNI)): g += UNI.get(tk[k], 0); k += 1
                out.append(v + g / 1000); i = k; continue
            if nxt == 'e' and j + 1 < len(tk) and tk[j + 1] in ('meio', 'meia'): out.append(v + .5); i = j + 2; continue   # "dois e meio"
            artigo = comp == 1 and w in ('um', 'uma')
            if not (estrito and artigo and nxt not in UNID): out.append(float(v))
            if nxt == 'da' and j + 1 < len(tk) and tk[j + 1] in ('tarde', 'noite') and 1 <= v <= 11: out.append(v + 12.0)   # "seis da tarde" = 18h
            i = j; continue
        if w in PAL_NUM and fala and not estrito: out.append(float(PAL_NUM[w]))   # dobro/metade: relação, não número a provar
        elif w == 'meio' and i + 1 < len(tk) and tk[i + 1] == 'dia': out.append(12.0)
        elif w == 'meia' and i + 1 < len(tk) and tk[i + 1] == 'noite': out += [0.0, 24.0]
        elif w in ORD and perto(i): out.append(float(ORD[w]))                 # "primeiro dia", "nível... terceiro"; "Primeiro, o básico" não
        elif fala and not estrito and (w == 'cada' or w == 'por' and i + 1 < len(tk) and tk[i + 1] not in ('cento', 'isso', 'que', 'causa', 'favor', 'exemplo', 'meio', 'fim')):
            out.append(1.0)   # "dois por centímetro" = 1 cm; "a cada hora" = 1 hora
        i += 1
    return out

def tem(v, lista): return any(abs(v - x) < 1e-6 for x in lista)
def fmt(v): return (f'{v:.2f}'.rstrip('0').rstrip('.') if v != int(v) else str(int(v))).replace('.', ',')

# ---------------------------------------------------------------- leitura do cfg (JS) sem browser
def _strings(src):   # pula strings JS: devolve lista de (ini, fim) das strings
    out, i, n = [], 0, len(src)
    while i < n:
        c = src[i]
        if c in '\'"`':
            j = i + 1
            while j < n and src[j] != c:
                j += 2 if src[j] == '\\' else 1
            out.append((i, j + 1)); i = j + 1
        elif src.startswith('//', i):
            j = src.find('\n', i); i = n if j < 0 else j
        else: i += 1
    return out

def _mascara(src):   # troca o conteúdo de strings e comentários por espaço (posições mantidas) para contar chaves/vírgulas
    m = list(src)
    for a, b in _strings(src):
        for k in range(a + 1, b - 1): m[k] = ' '
    out = ''.join(m)
    return re.sub(r'//[^\n]*', lambda x: ' ' * len(x.group()), out)

def _partes(src, msk):   # divide em vírgulas de nível 0
    out, d, a = [], 0, 0
    for k, c in enumerate(msk):
        if c in '([{': d += 1
        elif c in ')]}': d -= 1
        elif c == ',' and d == 0: out.append(src[a:k]); a = k + 1
    out.append(src[a:]); return [p.strip() for p in out if p.strip()]

def texto_js(v):
    v = v.strip()
    if len(v) >= 2 and v[0] in '\'"' and v[-1] == v[0]:
        try: return json.loads('"' + v[1:-1].replace('\\\'', '\'').replace('"', '\\"') + '"') if v[0] == '\'' else json.loads(v)
        except ValueError: return v[1:-1]
    if len(v) >= 2 and v[0] == '`' and v[-1] == '`':
        return re.sub(r'<[^>]+>', '', re.sub(r'\$\{[^}]*\}', '', v[1:-1]))
    return None

def analisa_at(expr):
    expr = (expr or '').strip()
    m = re.match(r'(?:Q\.)?na\(\s*(\d+)\s*,\s*([\'"`])(.*?)\2\s*\)\s*(.*)$', expr)
    if m: return dict(tipo='na', i=int(m.group(1)), palavra=m.group(3), resto=m.group(4).strip())
    m = re.match(r'ini\(\s*(\d+)\s*\)\s*(.*)$', expr)
    if m: return dict(tipo='ini', i=int(m.group(1)), resto=m.group(2).strip())
    m = re.match(r'(?:Q\.)?fr\(\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)\s*(.*)$', expr)
    if m: return dict(tipo='ini' if not m.group(2) or float(m.group(2)) < .08 else 'fr', i=int(m.group(1)), k=float(m.group(2) or 0), resto=m.group(3).strip())
    m = re.match(r'fim\(\s*(\d+)\s*\)', expr)
    if m: return dict(tipo='fim', i=int(m.group(1)) + 1)
    return dict(tipo='outro', expr=expr)

CHAVES_TXT = ('lab', 'val', 'titulo', 'frase', 'tag', 'txt', 'texto', 'a', 'b')

def ler_cfg(nn):
    p = os.path.join(PROJ, f'ep{nn}.cfg.js'); src = open(p, encoding='utf-8').read(); msk = _mascara(src)
    def js(nome, padrao=None):   # valor numérico ou lista (com listas dentro) de "nome: ..." no cfg
        m = re.search(r'\b' + nome + r':\s*', msk)
        if not m: return padrao
        a = m.end()
        if msk[a] != '[':
            mm = re.match(r'[\d.]+', src[a:]); return float(mm.group()) if mm else padrao
        d = 0
        for e in range(a, len(msk)):
            d += {'[': 1, ']': -1}.get(msk[e], 0)
            if d == 0: break
        try: return json.loads(src[a:e + 1])
        except ValueError: return padrao
    m = re.search(r'const TXT\s*=\s*\[', src)
    TXT = []
    if m:
        k = m.end() - 1; d = 0
        for e in range(k, len(msk)):
            d += {'[': 1, ']': -1}.get(msk[e], 0)
            if d == 0: break
        TXT = [texto_js(x) for x in _partes(src[k + 1:e], msk[k + 1:e])]
    EP = dict(OFF=js('OFF', .3), T=js('T', []), END=js('END', 0), PAL=js('PAL'), pausas=js('pausas', []), cauda=js('cauda', 24))
    # objetos mais internos com "at:" (itens de modal) + chamadas posicionais
    modais, nao = [], []
    pilha, filho = [], []
    for k, c in enumerate(msk):
        if c == '{': pilha.append(k); filho.append(False)
        elif c == '}' and pilha:
            a = pilha.pop(); tinha = filho.pop()
            if filho: filho[-1] = True
            if tinha: continue
            corpo, cm = src[a + 1:k], msk[a + 1:k]
            if not re.search(r'(?:^|,)\s*at\s*:', cm): continue
            kv = {}
            for parte in _partes(corpo, cm):
                mm = re.match(r'\s*(\w+)\s*:\s*(.*)$', parte, re.S)
                if mm: kv[mm.group(1)] = mm.group(2).strip()
            linha = src.count('\n', 0, a) + 1
            ctx = re.findall(r'\b(?:b|tira|bloco|ficha|fila|caixa|receita|img)\(\s*(\d+)\s*,', msk[max(0, a - 400):a])
            at = analisa_at(kv.get('at')); i = at.get('i', int(ctx[-1]) if ctx else None)
            txt = {ch: texto_js(kv[ch]) for ch in CHAVES_TXT if ch in kv and texto_js(kv[ch]) is not None}
            if 'ate' in kv and re.fullmatch(r'-?[\d.]+', kv['ate']): txt['ate'] = kv['ate']
            if 'v' in kv and re.fullmatch(r'-?[\d.]+', kv['v']): txt['v'] = kv['v']
            if not txt and not any(x in kv for x in ('n', 's')): continue   # cena (scenes) ou objeto sem texto
            if i is None: nao.append(f'linha {linha}: modal sem tomada ({kv.get("at")})'); continue
            modais.append(dict(i=i, txt=txt, at=at, linha=linha, derivado=texto_js(kv['derivado']) if 'derivado' in kv else None, fonte='modal'))
    for mm in re.finditer(r'Q\.(linha|selo|dias)\(', msk):
        a = mm.end(); d = 1
        for e in range(a, len(msk)):
            d += {'(': 1, ')': -1}.get(msk[e], 0)
            if d == 0: break
        args = _partes(src[a:e], msk[a:e]); linha = src.count('\n', 0, a) + 1
        if len(args) < 3 or not args[0].isdigit(): nao.append(f'linha {linha}: Q.{mm.group(1)} não lido'); continue
        t = texto_js(args[1]); at = analisa_at(args[2])
        modais.append(dict(i=int(args[0]), txt={'texto': t} if t else {}, at=at, linha=linha, derivado=None, fonte='Q.' + mm.group(1)))
    for mm in re.finditer(r'Q\.conta\(', msk):
        a = mm.end(); d = 1
        for e in range(a, len(msk)):
            d += {'(': 1, ')': -1}.get(msk[e], 0)
            if d == 0: break
        args = _partes(src[a:e], msk[a:e]); at = analisa_at(args[1] if len(args) > 1 else ''); linha = src.count('\n', 0, a) + 1
        if at.get('i') is None or len(args) < 4: nao.append(f'linha {linha}: Q.conta não lido'); continue
        modais.append(dict(i=at['i'], txt={'ate': args[3]}, at=at, linha=linha, derivado=None, fonte='Q.conta'))
    # títulos
    titulos = []
    mt = re.search(r'titles:\s*\[', msk)
    if mt:
        a = mt.end() - 1; d = 0
        for e in range(a, len(msk)):
            d += {'[': 1, ']': -1}.get(msk[e], 0)
            if d == 0: break
        for mo in re.finditer(r'\{', msk[a:e]):
            s0 = a + mo.start(); s1 = msk.find('}', s0)
            kv = {}
            for parte in _partes(src[s0 + 1:s1], msk[s0 + 1:s1]):
                mm = re.match(r'\s*(\w+)\s*:\s*(.*)$', parte, re.S)
                if mm: kv[mm.group(1)] = mm.group(2).strip()
            if 'i' in kv and kv['i'].isdigit():
                titulos.append(dict(i=int(kv['i']), txt={c: texto_js(kv[c]) for c in ('a', 'b') if c in kv and texto_js(kv[c])},
                                    linha=src.count('\n', 0, s0) + 1, derivado=texto_js(kv['derivado']) if 'derivado' in kv else None, fonte='título'))
    for mm in re.finditer(r'\b(?:Q|H\.modal)\.(\w+)\(', msk):
        if mm.group(1) not in ('bloco', 'ficha', 'fila', 'linha', 'selo', 'dias', 'conta', 'esconde', 'caixa', 'receita', 'img', 'nid', 'fr', 'num'):
            nao.append(f'linha {src.count(chr(10), 0, mm.start()) + 1}: Q.{mm.group(1)} não conferido')
    return TXT, EP, modais, titulos, nao

# ---------------------------------------------------------------- tempos (iguais ao build.py / ep-core.js)
def tempos(EP):
    OFF, T = EP['OFF'], EP['T']
    F = [round((t + OFF) * FPS) for t in T]; C = lambda i: F[i] - 3
    DUR = (round((EP['END'] + OFF) * FPS) + EP.get('cauda', 24)) / FPS
    fim = lambda i: (C(i + 1) if i + 1 < len(F) else round(DUR * FPS))
    return F, C, DUR, fim

def quando(t, F, C, DUR):   # build.py when()
    if isinstance(t, (int, float)): return float(t)
    i = t['c'] if 'c' in t else t['f']; base = C(i) if 'c' in t else F[i]
    L = ((C(i + 1) if i + 1 < len(F) else round(DUR * FPS)) - C(i)) if 'k' in t else 0
    return (base + t.get('k', 0) * L) / FPS + t.get('dt', 0)

def inicio_voz(mp3):   # 1º som da voz (silencedetect): s dentro do mp3; None sem ffmpeg
    try:
        r = subprocess.run(['ffmpeg', '-hide_banner', '-t', '4', '-i', mp3, '-af', 'silencedetect=n=-40dB:d=0.05', '-f', 'null', '-'],
                           capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=30).stderr
    except (OSError, subprocess.TimeoutExpired): return None
    s = re.findall(r'silence_start: (-?[\d.]+)', r); e = re.findall(r'silence_end: ([\d.]+)', r)
    if s and float(s[0]) <= .02 and e: return float(e[0])
    return 0.0 if r else None

def duracao_audio(mp3):   # duração do áudio (ffprobe); None sem ffprobe
    try:
        r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3], capture_output=True, text=True, timeout=30).stdout.strip()
        return float(r) if r else None
    except (OSError, ValueError, subprocess.TimeoutExpired): return None

# ---------------------------------------------------------------- vocabulário validado
def vocab():
    v = set()
    for f in glob.glob(os.path.join(RAIZ, 'info-validada', '*.md')):
        if os.path.basename(f) == '_nao-usar.md': continue
        v |= set(re.findall(r'[a-z]+', sa(open(f, encoding='utf-8').read())))
    return v

def proibidos():
    p = os.path.join(RAIZ, 'info-validada', '_nao-usar.md'); out = []
    if not os.path.exists(p): return out
    for ln in open(p, encoding='utf-8'):
        if ln.startswith('|') and '"' in ln:
            cel = [c.strip() for c in ln.strip().strip('|').split('|')]
            if len(cel) >= 2:
                for q in re.findall(r'"([^"]{3,})"', cel[1]):
                    if not re.search(r'\d', q) or len(q) > 6: out.append((cel[0], q))
    return out

COMUNS = set('''de da do das dos e o a os as um uma uns umas em no na nos nas por para pra com sem que se ou mas mais menos ja so nao sim ate
como quando onde quem qual muito pouco cada todo toda todos todas outro outra mesmo mesma seu sua vale vira da dar ganha perde ganhou valia
deu ver pede tem ter sao vai fica pronto pronta novo nova maior menor longe perto antes depois agora hoje dia dias hora horas xp cm kg vezes
vez nivel niveis ponto pontos regra sim tipo bom ruim errado certo assim aqui isso esse essa este esta'''.split())

# ---------------------------------------------------------------- portão
def main(nn):
    TXT, EP, modais, titulos, nao = ler_cfg(nn)
    man = json.load(open(os.path.join(PROJ, f'ep{nn}.ep.json'), encoding='utf-8'))
    ns = os.path.join(PROJ, 'audio', f'ns{nn}.json'); VOZ = json.load(open(ns, encoding='utf-8')) if os.path.exists(ns) else TXT
    rot = sorted(glob.glob(os.path.join(RAIZ, 'roteiros', f'ep{int(nn):02d}-*.md')) + glob.glob(os.path.join(RAIZ, 'roteiros', f'ep{nn}-*.md')))
    fm = {}
    if rot:
        mm = re.match(r'---\n(.*?)\n---', open(rot[0], encoding='utf-8').read(), re.S)
        if mm: fm = dict(re.findall(r'^(\w+):\s*(.*)$', mm.group(1), re.M))
    ids_fatos = [x.strip() for x in fm.get('fatos', '').strip('[]').split(',') if x.strip()] or man.get('fatos', [])
    FJ = json.load(open(os.path.join(PROJ, 'pipeline', 'fatos.json'), encoding='utf-8'))['fatos']
    tj = os.path.join(PROJ, f'ep{nn}.tomadas.json'); TOM = json.load(open(tj, encoding='utf-8')) if os.path.exists(tj) else None
    if isinstance(TOM, dict): TOM = TOM.get('tomadas', [])
    F, C, DUR, fim = tempos(EP); N = len(TXT)
    ini_s = lambda i: C(i) / FPS if i < len(F) else 0
    erros, avisos = [], []
    E = lambda i, msg: erros.append((ini_s(i) if i is not None and i < len(F) else None, f'T{i} · {msg}' if i is not None else msg))
    A = lambda i, msg: avisos.append(f'T{i} · {msg}' if i is not None else msg)

    if len(VOZ) != N: E(None, f'FALAS DIFERENTES: cfg TXT tem {N}, audio/ns{nn}.json tem {len(VOZ)}')
    for i in range(min(N, len(VOZ))):
        if (TXT[i] or '').strip() != (VOZ[i] or '').strip(): A(i, f'TXT do cfg ≠ fala da voz (ns{nn}.json): "{TXT[i]}" × "{VOZ[i]}"')
    for x in nao: A(None, f'MODAL NÃO LIDA pelo portão (conferir à mão): {x}')

    # a + b: modais e títulos × fala
    for m in modais + titulos:
        i = m['i']
        if i >= N: E(i, f'{m["fonte"]} da linha {m["linha"]} numa tomada que não existe'); continue
        fala = TXT[i]; ditos = numeros(fala, fala=True) + numeros(VOZ[i] if i < len(VOZ) else '', fala=True)
        cont = ' · '.join(f'{v}' for k, v in m['txt'].items() if k not in ('ate', 'v'))
        nums = []
        for k, v in m['txt'].items(): nums += numeros(v) if k not in ('ate', 'v') else [float(v)]
        falta = sorted({fmt(v) for v in nums if not tem(v, ditos)})
        if falta and not m['derivado']:
            E(i, f'MODAL COM NÚMERO NÃO FALADO: {", ".join(falta)} em "{cont}" ({m["fonte"]}, cfg linha {m["linha"]}); fala: "{fala}" '
                 f'(tirar, trocar por algo que a voz diz, ou declarar derivado: \'motivo\')')
        at = m.get('at') or {}
        if at.get('tipo') == 'na':
            if at['palavra'] not in fala: E(i, f'PALAVRA DA MODAL NÃO ESTÁ NA FALA: "{at["palavra"]}" (cfg linha {m["linha"]}); fala: "{fala}"')
            elif i < len(VOZ) and sa(at['palavra']) not in sa(VOZ[i]): E(i, f'PALAVRA DA MODAL NÃO ESTÁ NA VOZ (ns{nn}.json): "{at["palavra"]}"')
        if at.get('tipo') == 'ini' and nums and not m['derivado']:
            E(i, f'MODAL COM NÚMERO NO INÍCIO DA TOMADA (entra antes da palavra): "{cont}" em {m.get("at", {}).get("resto") and "ini(" + str(i) + ") " + at["resto"] or "ini(" + str(i) + ")"} '
                 f'(cfg linha {m["linha"]}): use at: na({i}, \'<palavra do número>\')')
        if at.get('tipo') == 'outro' and nums: A(i, f'modal com número e entrada sem palavra ({at.get("expr")}), cfg linha {m["linha"]}')

    # c: termos
    V = vocab() | {w for t in TXT for w in re.findall(r'[a-z]+', sa(t or ''))}; PROI = proibidos(); estranhos = {}
    for m in modais + titulos:
        for v in m['txt'].values():
            if not isinstance(v, str): continue
            for w in re.findall(r'[^\W\d_]{3,}', v):
                s = sa(w)
                if w != w.upper(): continue
                if s in V or s in COMUNS or s.rstrip('s') in V or s[:-2] in V and s.endswith('es'): continue
                estranhos.setdefault(w, set()).add(m['i'])
    if estranhos: A(None, 'TERMO FORA DE info-validada/nomes-ptbr (conferir o nome do jogo): ' + ', '.join(f'{w} (T{",".join(map(str, sorted(t)))})' for w, t in sorted(estranhos.items())))
    for i in range(N):
        textos = [TXT[i]] + [v for m in modais + titulos if m['i'] == i for v in m['txt'].values() if isinstance(v, str)]
        for pid, q in PROI:
            if any(sa(q) in sa(t) for t in textos): E(i, f'TERMO PROIBIDO ({pid}, info-validada/_nao-usar.md): "{q}"')

    # d: voz antes do fim da abertura
    vo = os.path.join(PROJ, man.get('vo', f'audio/n{nn}.mp3')); iv = inicio_voz(vo) if os.path.exists(vo) else None
    pal0 = EP['T'][0] + EP['PAL'][0][0] if EP.get('PAL') and EP['PAL'][0] else None
    prim = iv if iv is not None else pal0
    # 21/12: a voz pode começar no fim exato da abertura (OFF); erro é falar POR CIMA dela (antes do OFF, folga de 1 quadro)
    if prim is not None and EP['OFF'] and prim + EP['OFF'] < EP['OFF'] - 1 / FPS:
        E(0, f'VOZ ANTES DO FIM DA ABERTURA: 1ª palavra em {prim + EP["OFF"]:.2f} s, abertura até {EP["OFF"]:.2f} s '
             f'(mp3 {"?" if iv is None else f"{iv:.2f}"} s, PAL {"?" if pal0 is None else f"{pal0:.2f}"} s; precisa de ≥ {EP["OFF"]:.2f} s: silêncio no começo do mp3 ou OFF maior)')

    # e: ritmo
    PAL = EP.get('PAL') or []
    for i in range(min(N, len(F))):
        dur = (fim(i) - C(i)) / FPS; pal = len(re.findall(r'[\wÀ-ÿ]+', TXT[i]))
        if PAL and i < len(PAL) and PAL[i]:
            ult = re.findall(r"[\wÀ-ÿ]+", TXT[i])[-1]
            sobra = dur - (EP['T'][i] - C(i) / FPS + EP['OFF'] + PAL[i][-1] + max(.25, .07 * len(ult)))
            if sobra > 2.5: A(i, f'TOMADA PARADA NO FIM: {sobra:.1f} s sem fala depois de "{ult}" (tomada de {dur:.1f} s)')
        pps = pal / max(.5, dur)   # texto ÷ duração da tomada (com a pausa depois da fala)
        if not 1.8 <= pps <= 3.6: A(i, f'ritmo {pps:.1f} palavras/s ({pal} palavras em {dur:.1f} s de tomada; normal 1,8–3,6: {"lento, tomada longa para a fala" if pps < 1.8 else "rápido demais"})')

    # e2: duração da voz 60–75 s (Bruno, 20/12; canal/regras-de-cena.md (c)) e fala longa (> 24 palavras)
    dv, fonte = duracao_audio(vo) if os.path.exists(vo) else None, 'mp3'
    if dv is None and EP.get('END'): dv, fonte = float(EP['END']), 'END do cfg'
    if dv is not None and not 60 <= dv <= 75:
        E(None, f'DURAÇÃO FORA DE 60–75 s: voz com {dv:.1f} s ({fonte}; {"falta bloco" if dv < 60 else "cortar uma dica inteira antes da voz"})')
    for i in range(N):
        pal = len(re.findall(r'[\wÀ-ÿ]+', TXT[i] or ''))
        if pal > 24: A(i, f'fala longa: {pal} palavras (máx 24: dividir em duas tomadas ou enxugar)')

    # f: número falado × fatos
    num_fatos = []
    for f in ids_fatos:
        if f not in FJ: E(None, f'FATO NÃO VALIDADO no cabeçalho do roteiro: {f} (não está em info-validada)'); continue
        num_fatos += numeros(FJ[f]['texto'])
    for i in range(N):
        der = []
        if TOM and i < len(TOM):
            for d in TOM[i].get('derivados', []): der += numeros(str(d.get('numero', d) if isinstance(d, dict) else d))
            conta = (TOM[i].get('fato') or {}).get('conta', '') if isinstance(TOM[i].get('fato'), dict) else ''
            der += numeros(conta)
        for v in sorted(set(numeros(TXT[i], estrito=True))):
            if tem(v, num_fatos): continue
            if tem(v, der): A(i, f'número {fmt(v)} vem de conta declarada na decupagem (fato.conta/derivados): conferir a conta')
            else: E(i, f'NÚMERO SEM FATO: {fmt(v)} na fala "{TXT[i]}" (fatos do roteiro: {", ".join(ids_fatos)}); '
                       f'se é conta, declarar em derivados da tomada no ep{nn}.tomadas.json com o motivo')

    # g: decupagem legível
    if TOM is None:
        E(None, f'DECUPAGEM INCOMPLETA: sem projeto/ep{nn}.tomadas.json (python ferramentas/decupagem.py {nn}, depois completar à mão)')
    else:
        if len(TOM) != N: E(None, f'DECUPAGEM INCOMPLETA: {len(TOM)} tomada(s) no tomadas.json para {N} fala(s)')
        for i, t in enumerate(TOM[:N]):
            falta = []
            if not t.get('acoes') and not t.get('sem_acao'): falta.append('acoes (ou "sem_acao": motivo)')
            if not t.get('quem'): falta.append('quem')
            if not (t.get('camera') or {}).get('tipo'): falta.append('camera.tipo')
            for a in t.get('acoes', []):
                if (a.get('pega') or {}).get('item') and not (a.get('pega') or {}).get('mao'): falta.append(f'mão do item pego ({a["pega"]["item"]})')
            if falta: E(i, 'DECUPAGEM INCOMPLETA: falta ' + ', '.join(falta))

    # h: sons × causa. Com sfxDaCena (kit), os sons de ação saem da cena no quadro do evento (sons_cena.mjs) e a causa visível
    # é conferida no inspect (SOM SEM CAUSA NO QUADRO): aqui só os de ambiente do ep.json contam
    CENA = bool(man.get('sfxDaCena')) or bool(re.search(r'sfxDaCena\s*:\s*true', open(os.path.join(PROJ, f'ep{nn}.cfg.js'), encoding='utf-8').read()))
    usados = {}
    for e in man.get('sfx', []):
        o = e[3] if len(e) > 3 else {}
        if CENA and not ('ate' in o or str(e[0]).startswith('ambient') or o.get('ambiente')): continue
        try: t = quando(e[1], F, C, DUR)
        except (KeyError, IndexError, TypeError): A(None, f'sfx {e[0]} com tempo ilegível ({e[1]})'); continue
        i = max([k for k in range(len(F)) if C(k) / FPS <= t + 1e-6] or [0])
        if 'ate' in o: usados.setdefault(i, []).append((e[0], t, None)); continue   # ambiente em loop: a causa é o lugar (não exige causa)
        dec = isinstance(e[1], dict) and e[1].get('c', e[1].get('f'))
        if dec is not None and dec is not False and dec != i: E(i, f'SOM FORA DA TOMADA: {e[0]} declarado na fala {dec} cai na T{i} ({t:.2f} s)')
        usados.setdefault(i, []).append((e[0], t, e[1].get('k') if isinstance(e[1], dict) else None))
        if TOM is not None and i < len(TOM):
            ss = [s for s in TOM[i].get('sons', []) if sa(str(s.get('id', ''))) == sa(e[0])]
            if not ss or not any(s.get('causa') for s in ss):
                E(i, f'SOM SEM CAUSA DECLARADA: {e[0]} em {t:.2f} s (declarar em sons[{{id, causa}}] da T{i} no ep{nn}.tomadas.json: quem ou o quê faz o som, no quadro)')
            for s in ss:
                k = e[1].get('k') if isinstance(e[1], dict) else None
                if s.get('k') is not None and k is not None and abs(float(s['k']) - k) > .06:
                    E(i, f'SOM FORA DO EVENTO: {e[0]} em k {k:.2f}, o evento ({s.get("causa")}) é em k {float(s["k"]):.2f}')
    if TOM is not None and not CENA:
        for i, t in enumerate(TOM[:N]):
            for s in t.get('sons', []):
                if s.get('id') and not any(sa(x[0]) == sa(str(s['id'])) for x in usados.get(i, [])) and not s.get('ambiente'):
                    E(i, f'SOM DECLARADO SEM SFX NA TOMADA: {s["id"]} ({s.get("causa", "")}) não toca na T{i} (ep{nn}.ep.json sfx)')

    # exceções declaradas
    ACE = man.get('aceitos', []); aceitos = []
    def aceito(t, msg):
        for a in ACE:
            if len(a) >= 4 and a[2] and a[2] in msg and (a[0] is None or t is None or a[0] - .05 <= t <= a[1] + .05): return a[3]
        return None
    final = []
    for t, msg in erros:
        mot = aceito(t, msg)
        if mot: aceitos.append(f'ACEITO ({mot}): {msg}')
        else: final.append(msg)
    for a in avisos: print('AVISO roteiro:', a)
    for a in aceitos: print(a)
    for e in final: print('ERRO roteiro:', e)
    print(f'roteiro EP{nn}: {len(modais)} modais + {len(titulos)} títulos lidos, {len(final)} erro(s), {len(avisos)} aviso(s)' + (' -> REPROVADO' if final else ' -> ok'))
    return 1 if final else 0

if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    sys.exit(main(sys.argv[1]))
