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
  Grupo 7 (21/12, canal/portoes.md §7; critério em canal/regras-de-cena.md). Sem tomadas.json (EP ≤ 59), lê a ficha do roteiro em memória (decupagem.py).
  i. SÍMBOLO SEM SENTIDO (T17): × entre rótulos; número × número sem ser fator (com "= c" errado ou sem "="); "a op b = c" falso;
     "a → b = c" com c ≠ b; "a > b" falso; "=" com rótulo dos dois lados (sem número); "RÓTULO N = M XP" (N ≠ M);
     "N XP = ×4" (valor = multiplicador), também entre células da modal.
     TÍTULO REPETE A MODAL (T17): número do título igual a número de modal da mesma tomada (exceção só em "aceitos", ex.: gancho T0).
  j. FALA SEM MODAL (T2): fala com número ou item de nomes-ptbr (que está em itens.tsv) sem modal (cfg ou modais) nem sem_modal.
  k. NÍVEL A DEMAIS (T6): > 2 tomadas com modal A no vídeo; > 1 modal A/B na mesma fala. Modal sem nivel = DECUPAGEM INCOMPLETA.
  l. REAÇÃO FALTANDO (P14): fala/título com "não" sem s_emoteno/s_emotethumbsdown; "não sei" sem shrug/undecided; "calma/cuidado/atenção"
     sem s_emotestop; dor/ferida sem emote de dor; última fala (chamada final) sem aceno (s_emotewavehi/bye; só EP ≤ 66). Só com o personagem em `quem`.
  m. AÇÃO REPETIDA (P15): o mesmo clipe principal (1ª ação que não é gesto) em 3+ tomadas seguidas.
  n. JANELA DE HORA (L18): última hora − 1ª > 4 h sem `passagem`; dia ↔ noite ida e volta (sempre). Noite = pôr do sol da estação − 1,1 h.
  o. FONTE MUDOU DE ESTADO (N7): a mesma fonte, no mesmo cenário, muda de acesa/apagada entre tomadas sem acende/apaga.
     NOITE SEM FONTE DECLARADA (L9): tomada noturna com o personagem e sem fonte acesa em `fontes`.
  p. TRANSIÇÃO SEM MOTIVO (G4): entra_de/transicao vazio (T1 em diante) ou `corte` sem motivo.
     TRANSIÇÃO COM LUGAR ERRADO (G4): "do X ao Y" / "volta ao Y" cita lugar diferente do da tomada anterior (X) ou da tomada (Y); ficha e roteiro.
  q. IDENTIDADE REPETIDA (D7): hora + fonte + canto da T0 iguais aos do último roteiro do mesmo nicho; IDENTIDADE INCOMPLETA: sem `estacao:`.
  r. AMBIENTE FORA DA HORA (S3): grilo/coruja/vento noturno fora da noite, pássaros à noite (crepúsculo ± 0,5 h aceita os dois); buraco > 0,3 s
     sem ambiente entre a 1ª e a última tomada.
  s. SOM CRUZA O CORTE (S4): fim audível do sfx (-45 dB) > fim da tomada + 0,1 s (salvo "livre"); SOM SEM VARIANTE: o mesmo arquivo 3× seguidas
     na família quando o jogo (media/sound) ou assets/sfx tem variante. Com sfxDaCena, os sons de ação vêm de out/<vídeo>/sons.json.
  t. PALAVRA DA FICHA NÃO ESTÁ NA FALA (T16): `ficha.palavra` fora da fala da tomada.
  22/12 (auditoria das marcas * de canal/regras-de-cena.md):
  v. NOME DA FALA FORA DA FICHA (D6): item de nomes-ptbr citado na fala sem estar em objetos/mão (nome do catálogo) nem na modal da T
     (texto do cfg ou da ficha, ou ícone do item numa célula).
  w. MODAL ESTÁTICA (T8): bloco de modal A/B (nível pela ficha; bloco de nível C fica fora) com ≥ 2 elementos que entram todos na mesma palavra.
  x. FECHO (G6, parte do texto): fim da última palavra (som da voz no mp3; sem ffmpeg, PAL) a < 1 s do fim do vídeo, ou depois dele.
  22/12 (explicação com exemplo visual, só EP >= 61; a parte da ficha roda também no decupagem.py, antes do cfg):
  y. FALA SEM EXEMPLO / EXEMPLO FORA DA FALA / EXEMPLO SEM LASTRO / EXEMPLO SÓ NA MODAL (D17); IDEIA DEMAIS NA TOMADA (D18);
     TERMO SEM EXPLICAÇÃO (D19); RECAPITULAÇÃO AUSENTE / LONGA / COM DADO NOVO / SEM O GANCHO (D20); COMPARAÇÃO SEM DOIS LADOS (T19).
  z. EXEMPLO FORA DA MODAL (T19: parte com onde "modal" sem peça que entre na mesma palavra no cfg); NÚMERO PARADO (T20: exemplo "numero" sem
     contador de/ate, ou contador que parte de número que a voz não disse).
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
                if last == 1000 and j < len(tk) and UNI.get(tk[j], 0) >= 100: continue   # "mil duzentos e setenta e cinco" = 1275
                # "quinhentos e vinte e cinco", "vinte e um", "mil e quinhentos" (nunca "um e três" = dois números)
                if j + 1 < len(tk) and tk[j] == 'e' and tk[j + 1] in UNI and last >= 20 and last % 10 == 0 and UNI[tk[j + 1]] < last: j += 1; continue
                break
            v = tot + cur; nxt = tk[j] if j < len(tk) else ''
            if nxt == 'virgula' and j + 1 < len(tk) and tk[j + 1] in UNI:   # "sete vírgula dois" = 7,2; "vírgula zero cinco" = ,05
                k, zeros = j + 1, ''
                while k < len(tk) and tk[k] == 'zero': zeros += '0'; k += 1
                d = 0
                if k < len(tk) and tk[k] in UNI:
                    d = UNI[tk[k]]; k += 1
                    if d >= 20 and d % 10 == 0 and k + 1 < len(tk) and tk[k] == 'e' and 0 < UNI.get(tk[k + 1], 0) < 10: d += UNI[tk[k + 1]]; k += 2
                out.append(float(f'{v}.{zeros}{d}')); i = k; continue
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
    """Texto que aparece na tela: sem as tags (o número de um estilo não é número da modal, EP63)."""
    t = _texto_js(v)
    return re.sub(r'<[^>]+>', '', t) if t else t

def _texto_js(v):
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

CHAVES_TXT = ('lab', 'val', 'rot', 'titulo', 'frase', 'tag', 'txt', 'texto', 'a', 'b')

def ler_cfg(nn):
    p = os.path.join(PROJ, f'ep{nn}.cfg.js'); src = open(p, encoding='utf-8').read()
    src = re.sub(r"Q\.traco\(\s*(?:'[^']*'|null)\s*,\s*'([^']*)'\s*,\s*(-?)(\d+)\s*(?:,\s*'[^']*'\s*)?\)", lambda m: f"'TRAÇO {m[1]} {'−' if m[2] else '+'}{m[3]}'", src)   # T22: o kit pinta e põe o sinal
    msk = _mascara(src)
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
    # 22/12 (MODAL ESTÁTICA, NOME DA FALA FORA DA FICHA): ícone das células (const NOME = 'Item_x') e o bloco de cada item
    # (Q.bloco(k, cabeçalho, linhas) ou o atalho b(k, ...) do episódio: início, fim e a "{" do cabeçalho)
    CONST = dict(re.findall(r'\b([A-Z][A-Z0-9_]*)\s*=\s*\'([^\']*)\'', src))
    BLOCOS = []
    for mb in re.finditer(r'\b(?:Q\.)?(?:bloco|b)\(\s*\d+\s*,\s*', msk):
        d = 1
        for e in range(mb.end(), len(msk)):
            d += {'(': 1, ')': -1}.get(msk[e], 0)
            if d == 0: break
        BLOCOS.append((mb.start(), e, mb.end() if msk[mb.end():mb.end() + 1] == '{' else None))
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
            nv = kv.get('n'); nv = (texto_js(nv) if nv and nv[0] in '\'"`' else CONST.get(nv)) if nv else None
            bl = next(((p0, cab) for p0, p1, cab in reversed(BLOCOS) if p0 < a < p1), (None, None))
            de = float(kv['de']) if re.fullmatch(r'-?[\d.]+', kv.get('de', '')) else None   # partida do contador (T20)
            modais.append(dict(i=i, txt=txt, at=at, linha=linha, derivado=texto_js(kv['derivado']) if 'derivado' in kv else None, fonte='modal', de=de,
                               s=texto_js(kv['s']) if 's' in kv else None, n=nv, bloco=bl[0], cab=bl[1] == a))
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

# ---------------------------------------------------------------- grupo 7 (21/12): ajudas
# sol pela estação do cabeçalho (regras-de-cena V4: nasce, põe); noite = pôr − 1,1 h (L9) ou antes do nascer
SOL = {'verão': (5.2, 19.8), 'primavera': (6.5, 18.5), 'outono': (6.5, 18.5), 'inverno': (7.8, 17.2)}
def estacao_cab(fm):
    e = sa(re.sub(r'[<(;:,].*$', '', fm.get('estacao', '')).strip())
    return {'verao': 'verão', 'primavera': 'primavera', 'outono': 'outono', 'inverno': 'inverno'}.get(e, '')
def eh_noite(h, est, folga=0.0):   # folga > 0 alarga a noite (crepúsculo conta), < 0 estreita
    if h is None: return False
    nasce, poe = SOL.get(est or 'verão', SOL['verão']); h = h % 24
    return h >= poe - 1.1 - folga or h < nasce + folga

NUM_RE = r'(\d+(?:[.,]\d+)?|[½¼¾⅓⅔⅕])'
FATOR_RE = re.compile(r'[×x]\s*\d|\d\s*[×x](?![\w])|\bvezes\b', re.I)
def _v(s):
    if s in SIMB: return SIMB[s]
    return float(s.replace(',', '.'))
def simbolos(txt):
    """Problemas de símbolo (T17) num texto de modal ou título; lista de frases curtas."""
    out, s = [], ' '.join((txt or '').split())
    OPS = {'×': lambda a, b: a * b, '÷': lambda a, b: a / b if b else None, '+': lambda a, b: a + b, '-': lambda a, b: a - b, '−': lambda a, b: a - b}
    U = r'(?:\s*%|\s+[^\W\d_]{1,12})?'   # unidade opcional depois do número (XP, kg, DIAS, %)
    for m in re.finditer(r'([^\W\d_]{2,})\.?\s+×\s+([^\W\d_]{2,})', s):
        out.append(f'"× entre rótulos ({m.group(1)} × {m.group(2)}): comparar = dois cartões ou "vs"')
    for m in re.finditer(NUM_RE + U + r'\s+×\s+' + NUM_RE + U + r'(\s*=\s*' + NUM_RE + ')?', s):
        a, b = _v(m.group(1)), _v(m.group(2))
        if m.group(3):
            if abs(a * b - _v(m.group(4))) > 1e-6 * max(1, abs(a * b)): out.append(f'"{m.group(0)}": {fmt(a)} × {fmt(b)} ≠ {m.group(4)}')
        else: out.append(f'"{m.group(0)}": × entre números que não é fator (fator cola no número: ×4, 2×; comparar = dois cartões ou "vs")')
    for m in re.finditer(NUM_RE + U + r'\s*([÷+\-−])\s*' + NUM_RE + U + r'\s*=\s*' + NUM_RE, s):
        r = OPS[m.group(2)](_v(m.group(1)), _v(m.group(3)))
        if r is not None and abs(r - _v(m.group(4))) > 1e-6 * max(1, abs(r)): out.append(f'"{m.group(0)}": a conta dá {fmt(r)}')
    for m in re.finditer(NUM_RE + U + r'\s*→\s*' + NUM_RE + U + r'\s*=\s*' + NUM_RE, s):
        if abs(_v(m.group(2)) - _v(m.group(3))) > 1e-6: out.append(f'"{m.group(0)}": "a → b = c" com c ≠ b')
    for m in re.finditer(NUM_RE + U + r'\s*>\s*' + NUM_RE, s):
        if _v(m.group(1)) <= _v(m.group(2)): out.append(f'"{m.group(0)}": comparação falsa')
    # rótulo + número = outra grandeza ("PESCA 3 = 525 XP"): o nível não é igual à XP; consequência = "→" ou duas linhas
    for m in re.finditer(r'([^\W\d_]{2,})\s+' + NUM_RE + r'\s*=\s*' + NUM_RE + r'\s*([^\W\d_]{1,12}|%)', s):
        if abs(_v(m.group(2)) - _v(m.group(3))) > 1e-6: out.append(f'"{m.group(0)}": "=" entre "{m.group(1)} {m.group(2)}" e {m.group(3)} {m.group(4)} (grandezas diferentes: consequência = "→" ou duas linhas)')
    # valor = multiplicador ("60 XP = ×4")
    for m in re.finditer(NUM_RE + r'\s*([^\W\d_]{1,12}|%)\s*=\s*(?:[×x]\s*' + NUM_RE + r'|' + NUM_RE + r'\s*[×x])(?![\w])', s):
        out.append(f'"{m.group(0)}": "=" liga um valor a um multiplicador (valor → valor; o fator vai num selo à parte)')
    for seg in re.split(r'[·|;\n]', s):
        if '=' not in seg: continue
        partes = seg.split('=')
        for a, b in zip(partes, partes[1:]):
            tem_n = lambda x: re.search(r'[\d½¼¾⅓⅔⅕×]', x)
            if re.search(r'[^\W\d_]', a) and re.search(r'[^\W\d_]', b) and not tem_n(a) and not tem_n(b):
                out.append(f'"{seg.strip()}": "=" entre rótulos não é igualdade (consequência = "→" ou duas linhas)')
    return out

def itens_ptbr():
    """Nomes de item: os de nomes-ptbr.md que também são nome_ptbr de item em referencias/dados-do-jogo/itens.tsv (sem acento, minúsculo)."""
    tsv = os.path.join(RAIZ, 'referencias', 'dados-do-jogo', 'itens.tsv'); md = os.path.join(RAIZ, 'info-validada', 'nomes-ptbr.md')
    if not (os.path.exists(tsv) and os.path.exists(md)): return []
    itens = set()
    for ln in open(tsv, encoding='utf-8'):
        c = ln.rstrip('\n').split('\t')
        if len(c) > 1 and c[0] != 'id': itens.add(sa(c[1]).strip())
    nomes = set()
    for ln in open(md, encoding='utf-8'):
        if not ln.startswith('|'): continue
        cel = [x.strip() for x in ln.strip().strip('|').split('|')]
        for n in re.split(r'\s+·\s+', cel[0] if cel else ''):
            n = sa(re.sub(r'\*', '', n)).strip()
            if len(n) >= 4 and n in itens: nomes.add(n)
    return sorted(nomes, key=len, reverse=True)

def nomes_de_icone():
    """Ícone (Item_x) e id (Base.X) → nomes pt-BR do item (itens.tsv, sem acento): a célula com o ícone mostra o item (D6)."""
    tsv = os.path.join(RAIZ, 'referencias', 'dados-do-jogo', 'itens.tsv'); out = {}
    if not os.path.exists(tsv): return out
    for ln in open(tsv, encoding='utf-8'):
        c = ln.rstrip('\n').split('\t')
        if len(c) > 6 and c[0] != 'id':
            for k in (c[0], c[6]):
                if k: out.setdefault(k.lower(), set()).add(sa(c[1]).strip())
    return out

_CAT = None
def nome_no_catalogo(ids):
    """id do catálogo (objeto.x) → nome pt-BR sem acento ("Objeto do jogo: Boia" → "boia"); só os ids pedidos."""
    global _CAT
    if _CAT is None:
        p = os.path.join(PROJ, 'catalogo', 'catalogo.json'); _CAT = {}
        try:
            for e in json.load(open(p, encoding='utf-8')).get('itens', []):
                if isinstance(e, dict) and e.get('id'): _CAT[e['id']] = e.get('nome') or ''
        except (OSError, ValueError): pass
    return {i: sa(re.sub(r'^[^:]*:\s*', '', _CAT.get(i, ''))) for i in ids}

def cita(nome, texto):   # o nome (sem acento) aparece no texto como palavra, com plural
    return bool(re.search(r'\b' + re.escape(nome) + r'(e?s)?\b', ' ' + re.sub(r'[^a-z0-9 ]', ' ', sa(texto or '')) + ' '))

def fim_voz(mp3):   # fim do último som da voz (silencedetect -40 dB): s dentro do mp3; None sem ffmpeg
    try:
        r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', mp3, '-af', 'silencedetect=n=-40dB:d=0.15', '-f', 'null', '-'],
                           capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=60).stderr
    except (OSError, subprocess.TimeoutExpired): return None
    d = re.search(r'Duration: (\d+):(\d+):([\d.]+)', r)
    if not d: return None
    dur = int(d.group(1)) * 3600 + int(d.group(2)) * 60 + float(d.group(3))
    ss, se = re.findall(r'silence_start: (-?[\d.]+)', r), re.findall(r'silence_end: ([\d.]+)', r)
    if ss and (len(ss) > len(se) or abs(float(se[-1]) - dur) < .06): return float(ss[-1])   # silêncio até o fim: a voz acabou onde ele começa
    return dur

ACAO_CLIPE = None
GESTO_CL = re.compile(r'emote|thumbs|wave|shrug|nod|clap|salute|pain|wipe')
def clipes(acao):   # ação da ficha → clipes do jogo ("animacao.s_x", chave de acao-clipe.json, "jogo:x")
    global ACAO_CLIPE
    a = str(acao or '').strip()
    if a.startswith('animacao.'): return [a.split('.', 1)[1].lower()]
    if ACAO_CLIPE is None:
        p = os.path.join(RAIZ, 'referencias', 'dados-do-jogo', 'acao-clipe.json')
        ACAO_CLIPE = json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}
    if a in ACAO_CLIPE and isinstance(ACAO_CLIPE[a], dict): return [c.lower() for c in ACAO_CLIPE[a].get('clipes') or []] or [a.lower()]
    return [re.sub(r'^jogo:', '', a).lower()]

REACOES = [   # (padrão na fala/título sem acento, clipes aceitos, o que a fala pede) — tabela "Reações do jogo (P14)"
    (r'\bnao sei\b|\bsera que\b|\bduvida\b', {'s_emoteshrug', 's_emoteundecided'}, 'dúvida ("não sei")'),
    # "não" como veredito: abre a frase ou o título, ou corrige depois da vírgula ("X, não Y": 3ª revisão do EP60, T4 "cai, não onde você está");
    # "não" no meio da oração ("que não morde") é contraste e não pede gesto (21/12)
    (r'\b(ini|tit|vg)\s+nao\b', {'s_emoteno', 's_emotethumbsdown'}, 'negação ("não" como veredito: abre a frase, o título ou vem depois da vírgula)'),
    (r'\bcalma\b|\bcuidado\b|\batencao\b', {'s_emotestop'}, 'alerta ("calma/cuidado")'),
    (r'\bdor\b|\bdores\b|\bferid|\bmachuc', {'s_painarm', 's_emotepainleftarm', 's_emotewipeleftarm', 's_emotewipebrow'}, 'dor ou ferida'),
]
ACENO = {'s_emotewavehi', 's_emotewavebye'}

def lugar_de(t, ant):   # cenário da tomada: id cenario.x do lugar; sem id, o da tomada anterior
    m = re.search(r'cenario\.[\w-]+', str(t.get('lugar') or ''))
    return m.group(0) if m else ant

def estados_fonte(f):   # (início, fim) da fonte na tomada: acende = apagada → acesa; apaga = acesa → apagada
    if f.get('acende') not in (None, False, ''): return False, True
    if f.get('apaga') not in (None, False, ''): return True, False
    a = f.get('acesa'); return a, a

JOGO_SOM = [r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media/sound', r'D:/SteamLibrary/steamapps/common/ProjectZomboid/media/sound']
def nomes_de_som():   # nomes (sem extensão) em assets/sfx e no media/sound do jogo
    nomes = {os.path.splitext(os.path.basename(p))[0] for p in glob.glob(os.path.join(PROJ, 'assets', 'sfx', '**', '*.*'), recursive=True)}
    for d in [os.environ.get('PZ_JOGO_SOM', '')] + JOGO_SOM:
        if d and os.path.isdir(d): nomes |= {os.path.splitext(f)[0] for f in os.listdir(d)}; break
    return nomes
familia = lambda n: re.sub(r'_?\d+$', '', n).lower()

_DUR = {}
def fim_audivel(nome):   # s do fim audível do arquivo do sfx (silencedetect -45 dB); None sem arquivo ou sem ffmpeg
    if nome in _DUR: return _DUR[nome]
    hits = sorted([p for p in glob.glob(os.path.join(PROJ, 'assets', 'sfx', '**', '*.*'), recursive=True)
                   if os.path.splitext(os.path.basename(p))[0].lower() == nome.lower()], key=lambda p: p.endswith('.ogg'))
    v = None
    if hits:
        try:
            r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', hits[0], '-af', 'silencedetect=n=-45dB:d=0.08', '-f', 'null', '-'],
                               capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=30).stderr
            d = re.search(r'Duration: (\d+):(\d+):([\d.]+)', r); dur = int(d.group(1)) * 3600 + int(d.group(2)) * 60 + float(d.group(3)) if d else None
            ss, se = re.findall(r'silence_start: (-?[\d.]+)', r), re.findall(r'silence_end: ([\d.]+)', r)
            fecha_no_fim = ss and (len(ss) > len(se) or (dur and abs(float(se[-1]) - dur) < .06))
            v = float(ss[-1]) if dur and fecha_no_fim else dur   # silêncio até o fim do arquivo = o som acabou onde ele começa
        except (OSError, subprocess.TimeoutExpired): v = None
    _DUR[nome] = v; return v

# ---------------------------------------------------------------- portão
# ---------------------------------------------------------------- 22/12: explicação com exemplo visual (regras-de-cena D17–D20, T19, T20)
EP_DIDATICA = 61   # vale daqui em diante; episódio anterior não tem o campo "exemplo"
def tem_didatica(nn): return int(re.sub(r'\D', '', str(nn)) or 0) >= EP_DIDATICA
# tipo do exemplo → mínimo e máximo de partes
EXEMPLOS = {'causa': (2, 4), 'certo-errado': (2, 2), 'antes-depois': (2, 2), 'numero': (1, 3), 'termo': (1, 3), 'passo': (1, 4), 'mostra': (1, 3), 'recap': (2, 3)}
COMPARA = re.compile(r'\b(dobro|triplo|metade|vezes (?:mais|menos|maior|menor)|em vez de|(?:mais|menos|maior|menor|melhor|pior)(?: \w+){0,2} (?:do )?que)\b')
VAZIAS = COMUNS | set('''voce esta este isto isso aquilo entao porque ainda sobre entre depois quase nunca sempre coisa jogo personagem resumindo resto manda
quer faz fazer vira ficar pode poder precisa cada muito'''.split())

def custo_tracos():   # nome (sem acento) → custos possíveis; tracos.md é gerado do jogo: custo positivo gasta pontos ("−" na tela), negativo devolve ("+")
    out = {}
    for ln in open(os.path.join(RAIZ, 'referencias', 'dados-do-jogo', 'tracos.md'), encoding='utf-8'):
        c = [x.strip() for x in ln.strip().strip('|').split('|')]
        if len(c) > 3 and c[1].startswith('base:') and not c[3] and re.fullmatch(r'-?\d+', c[2]): out.setdefault(sa(c[0]), set()).add(int(c[2]))
    return out

def tracos_sem_pontos(modais):   # T22 (Bruno 24/12): traço citado na modal leva os pontos ao lado, com o sinal e o valor do jogo
    custo, out = custo_tracos(), []
    for m in modais:
        txt = sa(' '.join(str(v) for k, v in m['txt'].items() if k not in ('ate', 'v')))
        if not (str(m.get('n') or '').startswith('trait_') or re.search(r'\btracos?\b', txt)): continue
        nome = next((n for n in sorted(custo, key=len, reverse=True) if re.search(r'(?<!\w)' + re.escape(n) + r'(?!\w)', txt)), None)
        if not nome: continue
        certo = [f"{'−' if c > 0 else '+'}{abs(c)}" for c in sorted(custo[nome]) if c]; mm = re.search(re.escape(nome) + r'\s*([-−+])\s*(\d+)', txt)
        if certo and (not mm or ('+' if mm[1] == '+' else '−') + mm[2] not in certo): out.append((m['i'], f'TRAÇO SEM PONTOS: "{nome}" sem {" ou ".join(certo)} ao lado (cfg linha {m["linha"]}): usar Q.traco(icone, nome, pontos); − vermelho custa, + verde devolve (T22)'))
    return out

def termos_do_jogo():
    """Termos que quem não joga não conhece: habilidades, moodles, traços e profissões de nomes-ptbr.md (com a grafia do jogo)."""
    p = os.path.join(RAIZ, 'info-validada', 'nomes-ptbr.md'); out, liga, moodle = set(), False, False
    if not os.path.exists(p): return out
    for ln in open(p, encoding='utf-8'):
        if ln.startswith('## '): liga = bool(re.search(r'habilidade|moodle|tra[çc]os|cria[çc][ãa]o de personagem', ln, re.I)); moodle = 'oodle' in ln; continue
        if not liga or not ln.startswith('|') or set(ln.strip()) <= set('|-: '): continue
        c = [x.strip() for x in ln.strip().strip('|').split('|')]
        for n in re.split(r'\s*[·;]\s*', c[1] if moodle and len(c) > 1 else c[0]):
            n = re.sub(r'\*|\(.*?\)', '', n).strip()
            if len(n) >= 4 and n[0].isupper(): out.add(n)
    return out

def termos_na_fala(fala, nomes):
    """Termos do jogo ditos na fala: nome com a maiúscula do jogo fora do começo da frase, e XP, moodle e traço."""
    out = [n for n in ('XP', 'moodle', 'traço') if re.search(r'\b' + n + r's?\b', fala, 0 if n == 'XP' else re.I)]
    for n in nomes:
        for m in re.finditer(r'(?<!\w)' + re.escape(n) + r'(?!\w)', fala):
            if re.search(r'[^\s.?!:"“]\s*$', fala[:m.start()]): out.append(n); break
    return [n for n in out if not any(n != o and n in o for o in out)]   # "Dor" dentro de "Dor Intensa"

def _ids_fato(t):
    f = t.get('fato')
    f = f.get('ids') if isinstance(f, dict) else f
    return [x.strip() for x in (re.split(r'[,;]', f) if isinstance(f, str) else f or []) if str(x).strip()]

def _na_cena(t):   # nomes do que está à vista na tomada, pela ficha
    out = {o.get('id') if isinstance(o, dict) else o for o in t.get('objetos') or []} | set(t.get('quem') or []) | {t.get('bicho_acao')}
    out |= {v for k, v in (t.get('maos_inicio') or {}).items() if k in ('R', 'L')}
    for a in t.get('acoes') or []:
        if isinstance(a, dict): out |= {(a.get('pega') or {}).get('item'), str(a.get('alvo') or '').split('@')[0]}
    return {str(x) for x in out if x}

# 22/12 (Bruno): explicação para quem nunca jogou (canal/roteiro.md §6b; regras-de-cena D21)
EP_CLARA = 62
com_S = lambda t: not t.get('quem') or 'S' in t.get('quem')
def acoes_reacoes(TD, TXT, tit_de=lambda i: '', loop=False):   # loop (EP ≥ 67): o fecho volta ao 1º quadro, sem aceno   # também no decupagem.py (25/12): pega antes de montar
    """REAÇÃO FALTANDO (P14) e AÇÃO REPETIDA (P15), só com as fichas: [(tomada, mensagem)]"""
    out = []; E = lambda i, m: out.append((i, m)); N = len(TD)
    princ = []
    for i in range(N):
        t = TD[i]; cl = [c for a in t.get('acoes') or [] if isinstance(a, dict) for c in clipes(a.get('acao'))]
        nrm = lambda x: re.sub(r'[^a-z0-9 ]', ' ', re.sub(r',', ' vg ', re.sub(r'[.!?;:]', ' ini ', sa(x or ''))))
        texto = ' ini ' + nrm(TXT[i]) + ' tit ' + nrm(tit_de(i)) + ' '
        if t and com_S(t):
            resto = texto
            for pad, ok, nome in REACOES:
                if re.search(pad, resto):
                    if not set(cl) & ok: E(i, f'REAÇÃO FALTANDO: a fala/título pede {nome} e a tomada não tem {" ou ".join(sorted(ok))} em acoes')
                    resto = re.sub(pad, ' ', resto)
            if i == N - 1 and not loop and not set(cl) & ACENO and not any(c.startswith('s_attack') for c in cl):   # fecho em luta (Bruno 24/12, EP63): quem está lutando não para para acenar
                E(i, f'REAÇÃO FALTANDO: última fala (chamada final) sem aceno de despedida ({" ou ".join(sorted(ACENO))}) em acoes')
        p = next((a.get('acao') for a in t.get('acoes') or [] if isinstance(a, dict) and not GESTO_CL.search(' '.join(clipes(a.get('acao'))))), None)
        princ.append((clipes(p)[0] if p else None) if not t.get('sem_acao') else None)
    for i in range(2, N):
        if princ[i] and princ[i] == princ[i - 1] == princ[i - 2]:
            E(i, f'AÇÃO REPETIDA: {princ[i]} é o clipe principal da T{i - 2}, T{i - 1} e T{i} (máx 2 tomadas seguidas)')
    return out

def eh_clara(nn): return int(re.sub(r'\D', '', str(nn)) or 0) >= EP_CLARA
VAGAS = re.compile(r'\b(coisas?|neg[oó]cio|já era|a conta|cobra(?:m)?)\b', re.I)

def clareza(TXT):
    out = []
    for i, f in enumerate(TXT):
        f = f or ''
        for m in VAGAS.finditer(f): out.append((i, f'PALAVRA VAGA: "{m.group(0)}" (dizer o nome: o que é, onde, quanto)'))
        for fr in re.split(r'(?<=[.?!])\s+', f):
            n = len(re.findall(r'[\wÀ-ÿ]+', fr))
            if n > 16: out.append((i, f'FRASE LONGA: {n} palavras (máx 16; duas ideias = duas frases): "{fr}"'))
    return out

def didatica(TD, TXT):
    """Portões da ficha (D17–D20, T19), sem cfg: [(tomada ou None, mensagem)]. TD = tomadas (tomadas.json ou ficha), TXT = falas."""
    out, N = [], min(len(TD), len(TXT)); E = lambda i, m: out.append((i, m))
    if not N: return out
    pos = lambda i, w: sa(TXT[i] or '').find(sa(w)) if w else -1
    recap = next((i for i in range(N - 1, 0, -1) if sa(TXT[i] or '').strip().startswith('resumindo')), None)
    ex = [t.get('exemplo') if isinstance(t.get('exemplo'), (dict, str)) else None for t in TD[:N]]
    # D17: exemplo da fala, com as partes nas palavras
    sem, na_cena, com = [], 0, 0
    for i in range(N):
        e, t = ex[i], TD[i]
        if isinstance(e, str) and re.match(r'\s*nenhum\s*:\s*\S', e, re.I): sem.append(i); continue
        if not isinstance(e, dict) or not e: E(i, f'FALA SEM EXEMPLO: falta "exemplo" {{tipo, partes: [{{palavra, onde, ve}}]}} no bloco tomada (ou "nenhum: motivo"); fala: "{TXT[i]}"'); continue
        tipo, partes = e.get('tipo'), [p for p in e.get('partes') or [] if isinstance(p, dict)]
        if tipo not in EXEMPLOS: E(i, f'FALA SEM EXEMPLO: tipo "{tipo}" não existe ({", ".join(EXEMPLOS)})'); continue
        a, b = EXEMPLOS[tipo]; com += 1
        if not a <= len(partes) <= b: E(i, f'FALA SEM EXEMPLO: "{tipo}" pede {a if a == b else f"{a} a {b}"} parte(s), a ficha tem {len(partes)}')
        ant = -1
        for p in partes:
            w, onde = str(p.get('palavra') or ''), p.get('onde')
            k = pos(i, w)
            if k < 0: E(i, f'EXEMPLO FORA DA FALA: a palavra "{w}" não está na fala "{TXT[i]}"')
            elif sa(TXT[i]).find(sa(w), ant + 1) < 0: E(i, f'EXEMPLO FORA DA FALA: "{w}" vem antes da parte anterior ou na mesma palavra (cada parte numa palavra, na ordem da voz)')
            else: ant = sa(TXT[i]).find(sa(w), ant + 1)
            if not str(p.get('ve') or '').strip(): E(i, f'EXEMPLO SEM LASTRO: a parte "{w}" não diz o que se vê ("ve")')
            if onde == 'animacao':
                if not t.get('acoes'): E(i, f'EXEMPLO SEM LASTRO: "{w}" na animação e a tomada não tem acoes')
            elif onde == 'modal':
                if not t.get('modais') and not t.get('ficha'): E(i, f'EXEMPLO SEM LASTRO: "{w}" na modal e a tomada não tem modais nem ficha')
            elif onde == 'cena':
                if p.get('id') not in ('lugar', 'hora') and str(p.get('id') or '') not in _na_cena(t):
                    E(i, f'EXEMPLO SEM LASTRO: "{w}" na cena com id "{p.get("id") or ""}" fora de objetos/quem/mãos da tomada (ou "lugar"/"hora")')
            else: E(i, f'EXEMPLO SEM LASTRO: "onde" da parte "{w}" é "{onde}" (cena, animacao ou modal)')
        na_cena += any(p.get('onde') in ('cena', 'animacao') for p in partes)
        if tipo == 'numero' and not numeros(TXT[i], fala=True): E(i, f'FALA SEM EXEMPLO: tipo "numero" numa fala sem número ("{TXT[i]}")')
    if len(sem) > 2: E(sem[2], f'FALA SEM EXEMPLO: {len(sem)} tomadas com "nenhum: motivo" (T{", T".join(map(str, sem))}); máx 2 por vídeo')
    if com and na_cena * 2 < com: E(None, f'EXEMPLO SÓ NA MODAL: {na_cena} de {com} exemplos têm parte na cena ou na animação (mín. metade: a cena explica, a modal completa)')
    # T19: fala que compara mostra os dois lados
    for i in range(N):
        m = COMPARA.search(sa(TXT[i] or ''))
        if m and isinstance(ex[i], dict) and len(ex[i].get('partes') or []) < 2:
            E(i, f'COMPARAÇÃO SEM DOIS LADOS: a fala compara ("{m.group(0)}") e o exemplo tem 1 parte só (os dois lados à vista: certo-errado, antes-depois ou duas partes)')
    # D18: uma ideia nova por tomada (gancho e recapitulação fora)
    vistos = set()
    for i in range(N):
        novos = [x for x in dict.fromkeys(_ids_fato(TD[i])) if x not in vistos]; vistos |= set(novos)
        if i and i != recap and len(novos) > 1: E(i, f'IDEIA DEMAIS NA TOMADA: {len(novos)} fatos novos ({", ".join(novos)}); máx 1 por fala (dividir em duas tomadas ou cortar)')
    # D19: termo do jogo explicado até 2 tomadas depois da 1ª vez, com o objeto ou o ícone à vista
    nomes, dito, dec = termos_do_jogo(), {}, {}
    for i in range(N):
        for n in termos_na_fala(TXT[i] or '', nomes): dito.setdefault(n, i)
        for d in TD[i].get('termos') or []:
            if not isinstance(d, dict): continue
            n, x, mo = str(d.get('termo') or ''), str(d.get('explica') or ''), str(d.get('mostra') or ''); dec.setdefault(sa(n).rstrip('s'), i)
            if pos(i, n) < 0: E(i, f'TERMO SEM EXPLICAÇÃO: "{n}" declarado em termos e não está na fala')
            if len(x.split()) < 3 or pos(i, x) < 0: E(i, f'TERMO SEM EXPLICAÇÃO: "explica" de "{n}" tem de ser um trecho da fala com 3 palavras ou mais (veio "{x}")')
            if mo == 'modal':
                if not TD[i].get('modais') and not TD[i].get('ficha'): E(i, f'TERMO SEM EXPLICAÇÃO: "{n}" mostrado na modal e a tomada não tem modal')
            elif mo not in _na_cena(TD[i]): E(i, f'TERMO SEM EXPLICAÇÃO: "mostra" de "{n}" é "{mo}", fora de objetos/quem/mãos da tomada (ou "modal")')
    for n, i in dito.items():
        k = dec.get(sa(n).rstrip('s'))
        if k is None: E(i, f'TERMO SEM EXPLICAÇÃO: "{n}" é dito na T{i} e nenhuma tomada o explica (termos: [{{termo, explica, mostra}}])')
        elif k > i + 2: E(i, f'TERMO SEM EXPLICAÇÃO: "{n}" é dito na T{i} e só é explicado na T{k} (máx 2 tomadas depois)')
    # D20: recapitulação curta que paga o gancho
    if recap is None or recap < N - 2: E(None if recap is None else recap, 'RECAPITULAÇÃO AUSENTE: uma das 2 últimas falas começa com "Resumindo:"')
    else:
        f = TXT[recap]; pal = len(re.findall(r'[\wÀ-ÿ]+', f))
        if pal > 18: E(recap, f'RECAPITULAÇÃO LONGA: {pal} palavras (máx 18)')
        antes = [v for j in range(recap) for v in numeros(TXT[j] or '', fala=True)]
        nn_ = sorted({fmt(v) for v in numeros(f, estrito=True) if not tem(v, antes)})
        fn = [x for x in _ids_fato(TD[recap]) if x not in {y for j in range(recap) for y in _ids_fato(TD[j])}]
        if nn_ or fn: E(recap, 'RECAPITULAÇÃO COM DADO NOVO: ' + ' e '.join(x for x in (nn_ and 'número ' + ', '.join(nn_), fn and 'fato ' + ', '.join(fn)) if x) + ' que nenhuma fala anterior trouxe')
        chave = lambda x: {w.rstrip('s') for w in re.findall(r'[a-z]{4,}', sa(x or '')) if w not in VAZIAS and w not in UNI}
        if not (chave(f) & chave(TXT[0])) and not (set(numeros(f, estrito=True)) & set(numeros(TXT[0] or '', estrito=True))):
            E(recap, f'RECAPITULAÇÃO SEM O GANCHO: nenhuma palavra-chave nem número do gancho ("{TXT[0]}") volta em "{f}"')
        if isinstance(ex[recap], dict) and ex[recap].get('tipo') != 'recap': E(recap, 'RECAPITULAÇÃO AUSENTE: a fala "Resumindo:" leva exemplo do tipo "recap" (2 ou 3 partes; Q.bloco com lista)')
    return out

def didatica_tela(TD, TXT, modais):
    """Portões do cfg (T19, T20): o exemplo declarado na modal existe nela, na mesma palavra; número que anda."""
    out, N = [], min(len(TD), len(TXT))
    for i in range(N):
        e = TD[i].get('exemplo')
        if not isinstance(e, dict): continue
        M = [m for m in modais if m['i'] == i]; ats = [sa(m['at'].get('palavra') or '') for m in M if (m.get('at') or {}).get('tipo') == 'na']
        P = [p for p in e.get('partes') or [] if isinstance(p, dict) and p.get('onde') == 'modal' and p.get('palavra')]
        for p in P:
            w = sa(str(p['palavra']))
            if not any(a and (w in a or a in w) for a in ats):
                out.append((i, f'EXEMPLO FORA DA MODAL: "{p["palavra"]}" ({p.get("ve")}) está na ficha e nenhuma peça da modal entra nessa palavra (cfg: at: na({i}, \'{p["palavra"]}\'))'))
        if e.get('tipo') == 'numero' and P:
            C = [m for m in M if 'ate' in m['txt']]
            if not C: out.append((i, 'NÚMERO PARADO: exemplo "numero" na modal sem contador (Q.bloco com { conta: [{ de, ate, un, at }] } ou célula com de/ate)'))
            ditos = [0.0] + [v for t in TXT[:i + 1] for v in numeros(t or '', fala=True)]
            for m in C:
                if m.get('de') is not None and not tem(m['de'], ditos): out.append((i, f'NÚMERO PARADO: o contador parte de {fmt(m["de"])}, que a voz não disse (cfg linha {m["linha"]}): partir de 0 ou do valor já dito'))
    return out

def main(nn, td=None):
    """td = tomadas em memória (decupagem.py, 27/12): modo CEDO, só o que não precisa de cena, voz nem tempos. Sem cfg, a fala vem das fichas."""
    cedo = td is not None
    tem_cfg = os.path.exists(os.path.join(PROJ, f'ep{nn}.cfg.js'))
    if cedo and not tem_cfg:
        TXT, modais, titulos, nao = [str(t.get('fala') or '') for t in td], [], [], []
        EP = dict(OFF=.1, T=[], END=0, PAL=None, pausas=[], cauda=24)
    else: TXT, EP, modais, titulos, nao = ler_cfg(nn)
    mj = os.path.join(PROJ, f'ep{nn}.ep.json')
    man = json.load(open(mj, encoding='utf-8')) if os.path.exists(mj) or not cedo else {}
    ns = os.path.join(PROJ, 'audio', f'ns{nn}.json'); VOZ = json.load(open(ns, encoding='utf-8')) if os.path.exists(ns) else TXT
    rot = sorted(glob.glob(os.path.join(RAIZ, 'roteiros', f'ep{int(nn):02d}-*.md')) + glob.glob(os.path.join(RAIZ, 'roteiros', f'ep{nn}-*.md')))
    fm = {}
    if rot:
        mm = re.match(r'---\n(.*?)\n---', open(rot[0], encoding='utf-8').read(), re.S)
        if mm: fm = dict(re.findall(r'^(\w+):\s*(.*)$', mm.group(1), re.M))
    ids_fatos = [x.strip() for x in fm.get('fatos', '').strip('[]').split(',') if x.strip()] or man.get('fatos', [])
    FJ = json.load(open(os.path.join(PROJ, 'pipeline', 'fatos.json'), encoding='utf-8'))['fatos']
    tj = os.environ.get('PZ_TOMADAS') or os.path.join(PROJ, f'ep{nn}.tomadas.json'); TOM = json.load(open(tj, encoding='utf-8')) if os.path.exists(tj) else None
    if isinstance(TOM, dict): TOM = TOM.get('tomadas', [])
    if cedo: TOM = td
    F, C, DUR, fim = tempos(EP); N = len(TXT)
    ini_s = lambda i: C(i) / FPS if i < len(F) else 0
    erros, avisos = [], []
    E = lambda i, msg: erros.append((ini_s(i) if i is not None and i < len(F) else None, f'T{i} · {msg}' if i is not None else msg))
    A = lambda i, msg: avisos.append(f'T{i} · {msg}' if i is not None else msg)

    if len(VOZ) != N: E(None, f'FALAS DIFERENTES: cfg TXT tem {N}, audio/ns{nn}.json tem {len(VOZ)}')
    for i in range(min(N, len(VOZ))):
        if (TXT[i] or '').strip() != (VOZ[i] or '').strip(): A(i, f'TXT do cfg ≠ fala da voz (ns{nn}.json): "{TXT[i]}" × "{VOZ[i]}"')
    for x in nao: A(None, f'MODAL NÃO LIDA pelo portão (conferir à mão): {x}')

    if int(re.sub(r'\D', '', str(nn)) or 0) >= 64:   # traço sem pontos: só texto do cfg
        for i, msg in tracos_sem_pontos(modais): E(i, msg)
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
    vo = os.path.join(PROJ, man.get('vo', f'audio/n{nn}.mp3')); iv = inicio_voz(vo) if os.path.exists(vo) and not cedo else None
    pal0 = EP['T'][0] + EP['PAL'][0][0] if EP.get('PAL') and EP['PAL'][0] else None
    prim = iv if iv is not None else pal0
    # 21/12: a voz pode começar no fim exato da abertura (OFF); erro é falar POR CIMA dela (antes do OFF, folga de 1 quadro)
    if prim is not None and EP['OFF'] and prim + EP['OFF'] < EP['OFF'] - 1 / FPS:
        E(0, f'VOZ ANTES DO FIM DA ABERTURA: 1ª palavra em {prim + EP["OFF"]:.2f} s, abertura até {EP["OFF"]:.2f} s '
             f'(mp3 {"?" if iv is None else f"{iv:.2f}"} s, PAL {"?" if pal0 is None else f"{pal0:.2f}"} s; precisa de ≥ {EP["OFF"]:.2f} s: silêncio no começo do mp3 ou OFF maior)')

    # gancho, convite e vídeo sem abertura (Bruno 25/12; EP ≥ 67; ferramentas/gancho.py)
    import gancho
    if cedo:
        for i, msg in gancho.conferir(nn, TXT[:N]): E(i, msg)
    elif gancho.vale(nn):
        ld = lambda x: open(os.path.join(PROJ, f'ep{nn}{x}'), encoding='utf-8').read() if os.path.exists(os.path.join(PROJ, f'ep{nn}{x}')) else ''
        for i, msg in gancho.conferir(nn, TXT[:N]) + gancho.da_montagem(nn, ld('.js'), ld('.cfg.js'), prim): E(i, msg)

    # e: ritmo
    PAL = EP.get('PAL') or []
    for i in range(min(N, len(F))):
        dur = (fim(i) - C(i)) / FPS; pal = len(re.findall(r'[\wÀ-ÿ]+', TXT[i]))
        if PAL and i < len(PAL) and PAL[i]:
            ult = re.findall(r"[\wÀ-ÿ]+", TXT[i])[-1]
            sobra = dur - (EP['T'][i] - C(i) / FPS + EP['OFF'] + PAL[i][-1] + max(.25, .07 * len(ult)))
            if sobra > 2.5: A(i, f'TOMADA PARADA NO FIM: {sobra:.1f} s sem fala depois de "{ult}" (tomada de {dur:.1f} s)')
        pps = pal / max(.5, dur)   # texto ÷ duração da tomada (com a pausa depois da fala)
        # 21/12 (3ª revisão do EP60: T0 1,7 e T2 1,6 passaram como aviso e a sobra faltou nas pausas da virada): fora de 1,8–3,6 = ERRO (S8)
        teto = 3.2 if eh_clara(nn) else 3.6
        if not 1.8 <= pps <= teto: E(i, f'RITMO FORA DE 1,8–{str(teto).replace(".", ",")}: {pps:.1f} palavras/s ({pal} palavras em {dur:.1f} s de tomada; {"lento, tomada longa para a fala: encurtar a espera e dar a sobra às pausas que faltam" if pps < 1.8 else "rápido demais: tomada mais longa ou fala mais curta"})')

    # e1: explicação clara (EP ≥ 62): sem pausa longa, palavra vaga ou frase longa
    if eh_clara(nn):
        for i, p in enumerate([] if cedo else man.get('pausas', [])[:-1]):
            if p > 1.2: E(i, f'PAUSA LONGA: {fmt(p)} s depois da fala (máx 1,2 s entre degraus, 0,8 s dentro; sobrou tempo = falta explicação)')
        for i, msg in clareza(TXT[:N]): E(i, msg)

    # e2: duração da voz 60–75 s (Bruno, 20/12; canal/regras-de-cena.md (c)) e fala longa (> 24 palavras)
    dv, fonte = duracao_audio(vo) if os.path.exists(vo) else None, 'mp3'
    if dv is None and EP.get('END'): dv, fonte = float(EP['END']), 'END do cfg'
    dmin = 60   # vídeo pronto sempre acima de 1 min (recompensa do TikTok; Klistro 31/12)
    if not cedo and dv is not None and not dmin <= dv <= 75:
        E(None, f'DURAÇÃO FORA DE {dmin}–75 s: voz com {dv:.1f} s ({fonte}; {"falta bloco" if dv < dmin else "cortar uma dica inteira antes da voz"})')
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
    elif not cedo:   # no modo cedo o decupagem.py já lista os campos que faltam
        if len(TOM) != N: E(None, f'DECUPAGEM INCOMPLETA: {len(TOM)} tomada(s) no tomadas.json para {N} fala(s)')
        for i, t in enumerate(TOM[:N]):
            falta = []
            if not t.get('acoes') and not t.get('sem_acao'): falta.append('acoes (ou "sem_acao": motivo)')
            if not t.get('quem'): falta.append('quem')
            if not (t.get('camera') or {}).get('tipo'): falta.append('camera.tipo')
            for a in t.get('acoes', []):
                if (a.get('pega') or {}).get('item') and not (a.get('pega') or {}).get('mao'): falta.append(f'mão do item pego ({a["pega"]["item"]})')
            for m in t.get('modais', []):   # 21/12: nível A/B/C (T6) é chave do bloco tomada
                if isinstance(m, dict) and not m.get('nivel') and not m.get('ficha'): falta.append(f'nivel (A/B/C) da modal "{m.get("palavra") or m.get("texto", "")}"')
            if falta: E(i, 'DECUPAGEM INCOMPLETA: falta ' + ', '.join(falta))

    # h: sons × causa. Com sfxDaCena (kit), os sons de ação saem da cena no quadro do evento (sons_cena.mjs) e a causa visível
    # é conferida no inspect (SOM SEM CAUSA NO QUADRO): aqui só os de ambiente do ep.json contam
    CFG = open(os.path.join(PROJ, f'ep{nn}.cfg.js'), encoding='utf-8').read() if tem_cfg else ''
    CENA = cedo or bool(man.get('sfxDaCena')) or bool(re.search(r'sfxDaCena\s*:\s*true', CFG))   # cedo: som se mede na cena
    usados = {}
    for e in [] if cedo else man.get('sfx', []):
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

    # ------------------------------------------------ grupo 7 (21/12): texto e ficha, sem render (canal/portoes.md §7)
    infos = []
    TD = TOM
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    if TD is None:   # EP sem tomadas.json (≤ 59): a ficha do roteiro, em memória (nada é gravado)
        try:
            import decupagem
            TD = decupagem.tomadas_do_roteiro(nn)[0]
            if TD: infos.append(f'sem ep{nn}.tomadas.json: os portões i–t leem a tabela das fichas do roteiro (em memória)')
        except Exception as x: TD = []; infos.append(f'ficha do roteiro não lida ({x}): portões da ficha pulados')
    if TD and len(TD) != N:   # ficha fora de ordem com as falas: comparar por índice daria achado falso
        infos.append(f'{len(TD)} tomadas na ficha para {N} falas: portões i–t da ficha pulados (só os do cfg e do ep.json rodam)'); TD = []
    TD = [t if isinstance(t, dict) else {} for t in (TD or [])][:N] + [{}] * max(0, N - len(TD or []))
    est = estacao_cab(fm)
    hora0 = lambda t: (t.get('hora') or [None])[0] if isinstance(t.get('hora'), list) else t.get('hora')
    hora1 = lambda t: (t.get('hora') or [None])[-1] if isinstance(t.get('hora'), list) else t.get('hora')
    tit_de = lambda i: ' '.join(v for m in titulos if m['i'] == i for v in m['txt'].values() if isinstance(v, str))

    # y, z: explicação com exemplo visual (D17–D20, T19, T20), EP >= 61
    if tem_didatica(nn):
        if any(TD):
            for i, msg in didatica(TD, TXT) + (didatica_tela(TD, TXT, modais) if tem_cfg else []): E(i, msg)   # a tela só existe com o cfg
        else: E(None, 'FALA SEM EXEMPLO: sem ficha legível para conferir D17–D20, T19 e T20')

    # i: SÍMBOLO SEM SENTIDO (T17), no texto de modal e título
    for m in modais + titulos:
        if m['i'] >= N: continue
        for k, v in m['txt'].items():
            if not isinstance(v, str): continue
            for p in simbolos(v): E(m['i'], f'SÍMBOLO SEM SENTIDO: {p} ({m["fonte"]} {k}, cfg linha {m["linha"]})')
    # i2: a modal lida em sequência (células e símbolos na ordem do cfg): "60 XP = ×4" (valor = multiplicador) entre células
    for i in range(N):
        seq = [m for m in modais if m['i'] == i and m['fonte'] == 'modal']
        for a, op, b in zip(seq, seq[1:], seq[2:]):
            if (op.get('s') or '').strip() != '=' or op['txt']: continue
            va, vb = str(a['txt'].get('val') or ''), str(b['txt'].get('val') or '')
            if re.search(NUM_RE + r'\s*[^\W\d_]+', va) and not FATOR_RE.search(va) and FATOR_RE.search(vb):
                E(i, f'SÍMBOLO SEM SENTIDO: "{va} = {vb}": "=" liga um valor a um multiplicador (valor → valor com o fator num selo à parte; cfg linha {op["linha"]})')

    # i3: TÍTULO REPETE A MODAL (T17): número do título igual a número de modal da mesma tomada (o título conclui, a modal mostra o número)
    for i in range(N):
        nt = {fmt(_v(x)) for v in (m['txt'].get(c) for m in titulos if m['i'] == i for c in ('a', 'b')) if v for x in re.findall(NUM_RE, v)}
        nm = {fmt(_v(x)) for m in modais if m['i'] == i for v in m['txt'].values() if isinstance(v, str) for x in re.findall(NUM_RE, v)}
        rep = sorted(nt & nm)
        if rep: E(i, f'TÍTULO REPETE A MODAL: número {", ".join(rep)} no título e na modal da mesma tomada ("{tit_de(i)}"); o título conclui sem repetir o número '
                     f'(exceção só declarada em "aceitos", ex.: gancho da T0)')

    # j: FALA SEM MODAL (T2)
    ITENS = itens_ptbr()
    for i in range(N):
        t = TD[i]; s = ' ' + re.sub(r'[^a-z0-9 ]', ' ', sa(TXT[i] or '')) + ' '
        nums = sorted(set(numeros(TXT[i] or '', estrito=True)))
        nomes = [n for n in ITENS if re.search(r'\b' + re.escape(n) + r'(e?s)?\b', s)]
        tem_modal = any(m['i'] == i for m in modais) or bool(t.get('modais')) or bool(t.get('sem_modal')) or bool(t.get('ficha'))
        if (nums or nomes) and not tem_modal:
            E(i, 'FALA SEM MODAL: a fala tem ' + ' e '.join(x for x in (nums and 'número ' + ', '.join(map(fmt, nums)), nomes and 'item ' + ', '.join(nomes)) if x)
                 + f' e a tomada não tem modal nem "sem modal: motivo" na ficha ("{TXT[i]}")')

    # k: NÍVEL A DEMAIS (T6): ≤ 2 tomadas com A no vídeo; ≤ 1 modal A/B por fala (entradas da mesma modal = mesmo nível ou mesmo "bloco")
    comA = [i for i in range(N) if any(isinstance(m, dict) and str(m.get('nivel', '')).upper().startswith('A') for m in TD[i].get('modais') or [])]
    for i in comA[2:]: E(i, f'NÍVEL A DEMAIS: {len(comA)} tomadas com modal de nível A (T{", T".join(map(str, comA))}); máx 2 por vídeo')
    for i in range(N):
        g = {(str(m.get('nivel', '')).upper()[:1], m.get('bloco') or m.get('id') or '') for m in TD[i].get('modais') or []
             if isinstance(m, dict) and str(m.get('nivel', '')).upper()[:1] in ('A', 'B')}
        if len(g) > 1: E(i, f'NÍVEL A DEMAIS: {len(g)} modais A/B na mesma fala ({", ".join(sorted(x[0] + (":" + x[1] if x[1] else "") for x in g))}); máx 1 por fala')

    # l: REAÇÃO FALTANDO (P14) e m: AÇÃO REPETIDA (P15)
    import gancho
    for i, msg in acoes_reacoes(TD, TXT, tit_de, gancho.vale(nn)): E(i, msg)

    # n: JANELA DE HORA (L18) e dia ↔ noite ida e volta
    hs = [(i, hora0(TD[i]), hora1(TD[i])) for i in range(N) if hora0(TD[i]) is not None]; novo_dia = set()
    if not hs: infos.append('sem hora nas tomadas: JANELA DE HORA, NOITE SEM FONTE e AMBIENTE FORA DA HORA pulados')
    else:
        base, ant, absh = 0.0, None, []
        for i, h0, h1 in hs:
            a0 = h0 + base
            while ant is not None and a0 < ant - .01: base += 24; a0 += 24; novo_dia.add(i)   # a hora só avança (L3): voltar = outro dia
            a1 = h1 + base
            while a1 < a0 - .01: a1 += 24                                     # 22 h → 2 h dentro da tomada
            absh.append((i, a0, a1)); ant = a1
        # 21/12 (EP60: 17 h → 22 h 21 passou com "passagem" declarada): a janela total ≤ 4 h vale SEMPRE; "passagem" só libera o salto de hora
        # entre duas tomadas (corte com o tempo andando) dentro dessas 4 h, nunca o total
        for i, a0, a1 in absh:
            if a1 - absh[0][1] > 4 + 1e-6:
                E(i, f'JANELA DE HORA: {fmt(round(absh[0][1] % 24, 2))} h na T{absh[0][0]} → {fmt(round(a1 % 24, 2))} h na T{i} = {fmt(round(a1 - absh[0][1], 1))} h '
                     f'(máx 4 h da 1ª à última tomada, mesmo com "passagem": ela só libera o salto entre tomadas dentro das 4 h)'); break
        # cabeçalho × fichas: "luz: ... (17 h → 20 h 30)" tem de ser a hora da 1ª e da última tomada (± 15 min)
        mh = re.search(r'(\d{1,2})\s*h(?:\s*(\d{2}))?\s*(?:→|->)\s*(\d{1,2})\s*h(?:\s*(\d{2}))?', fm.get('luz', ''))
        if mh:
            c0, c1 = int(mh[1]) + int(mh[2] or 0) / 60, int(mh[3]) + int(mh[4] or 0) / 60
            t0, t1 = absh[0][1] % 24, absh[-1][2] % 24
            dif = lambda a, b: min(abs(a - b), 24 - abs(a - b))
            if dif(c0, t0) > .25 + 1e-6 or dif(c1, t1) > .25 + 1e-6:
                E(absh[-1][0], f'JANELA DE HORA: o cabeçalho diz "{mh[0]}" e as tomadas vão de {fmt(round(t0, 2))} h (T{absh[0][0]}) a {fmt(round(t1, 2))} h '
                               f'(T{absh[-1][0]}) (± 15 min: cabeçalho e fichas com a mesma janela)')
        fl = [(i, eh_noite(h0, est)) for i, h0, _ in hs]; troca = [fl[k][0] for k in range(1, len(fl)) if fl[k][1] != fl[k - 1][1]]
        if len(troca) >= 2:
            E(troca[1], f'JANELA DE HORA: dia ↔ noite ida e volta (T{troca[0]} {"anoitece" if fl[[x[0] for x in fl].index(troca[0])][1] else "amanhece"}, '
                        f'T{troca[1]} volta); uma janela de hora por vídeo, nunca ida e volta')

    # o: FONTE MUDOU DE ESTADO (N7) e NOITE SEM FONTE DECLARADA (L9)
    estado, lug = {}, None
    for i in range(N):
        t = TD[i]; lug = lugar_de(t, lug)
        for f in t.get('fontes') or []:
            if not isinstance(f, dict) or not f.get('id'): continue
            ini, fim_ = estados_fonte(f); k = (lug, f['id'])
            pulo = i in novo_dia or TD[i].get('passagem')   # salto de hora declarado ou outro dia: a fonte pode ter mudado fora de cena
            if k in estado and ini is not None and estado[k][1] is not None and ini != estado[k][1] and not pulo:
                E(i, f'FONTE MUDOU DE ESTADO: {f["id"]} {"acesa" if estado[k][1] else "apagada"} no fim da T{estado[k][0]} e {"acesa" if ini else "apagada"} '
                     f'no começo da T{i} ({lug or "mesmo lugar"}) sem acende/apaga declarado')
            if fim_ is not None: estado[k] = (i, fim_)
        h0, h1 = hora0(t), hora1(t)
        if t and com_S(t) and (eh_noite(h0, est) or eh_noite(h1, est)):
            acesas = [f.get('id') for f in t.get('fontes') or [] if isinstance(f, dict) and True in estados_fonte(f)]
            if not acesas:
                E(i, f'NOITE SEM FONTE DECLARADA: {fmt(h0)} h ({est or "verão"}: noite a partir de {fmt(round(SOL[est or "verão"][1] - 1.1, 2))} h) e a ficha '
                     f'não declara fonte acesa em "fontes" (lampião, vela, fogueira a ≤ 3 m do assunto)')

    # p: TRANSIÇÃO SEM MOTIVO (G4)
    for i in range(1, N):
        t = TD[i]
        if not t: continue
        ed = str(t.get('entra_de') or '').strip(); tr = t.get('transicao')
        trt, trm = (tr.get('tipo', ''), tr.get('motivo', '')) if isinstance(tr, dict) else (str(tr or ''), '')
        if not ed and not trt and not trm: E(i, 'TRANSIÇÃO SEM MOTIVO: entra_de/transição vazio na ficha'); continue
        corte = re.match(r'\s*corte\b', ed, re.I) or trt.lower() == 'corte'
        resto = re.sub(r'^\s*corte\b', '', ed, flags=re.I) if re.match(r'\s*corte\b', ed, re.I) else ''
        if corte and len(re.findall(r'[^\W\d_]', resto + ' ' + trm)) < 3:
            E(i, f'TRANSIÇÃO SEM MOTIVO: "corte" sem motivo (muda lugar, tempo, assunto ou enquadramento: escrever qual)')

    # p2: TRANSIÇÃO COM LUGAR ERRADO: "do X ao Y" / "volta ao Y" na transição cita lugar que não é o da tomada anterior (X) ou da tomada (Y).
    # Lê a ficha usada (tomadas.json) e a do roteiro (a fonte da decupagem); lugar = palavra que aparece no "lugar" de alguma tomada.
    fichas = [('ficha', TD)]
    if TOM is not None:
        try:
            import decupagem
            fr_ = decupagem.tomadas_do_roteiro(nn)[0]
            if fr_ and len(fr_) == N: fichas.append(('roteiro', [t if isinstance(t, dict) else {} for t in fr_]))
        except Exception: pass
    for qual, TT in fichas:
        pal = lambda t: set(re.findall(r'[a-z]{4,}', sa(str(t.get('lugar') or ''))))
        LUG = set().union(*[pal(t) for t in TT if t]) - {'ponto', 'ponta', 'borda', 'beira', 'perto', 'junto', 'canto', 'lado', 'aberto', 'atras', 'frente', 'noite'}
        raiz = lambda w: w[:5]
        for i in range(1, N):
            t, a = TT[i], TT[i - 1]
            if not t or not a: continue
            tr = t.get('transicao'); txt = ' '.join([str(t.get('entra_de') or '')] + ([str(tr.get('motivo') or '')] if isinstance(tr, dict) else [str(tr or '')]))
            tx = sa(txt); ra, rt = {raiz(w) for w in pal(a)}, {raiz(w) for w in pal(t)}
            errados = []
            for m in re.finditer(r'\bd(?:o|a|e|os|as)\s+([a-z]{4,})\s+(?:ao|a|para|pra|ate)\s+(?:o\s+|a\s+)?([a-z]{4,})', tx):
                x, y = m.group(1), m.group(2)
                if x in LUG and raiz(x) not in ra: errados.append(f'"{m.group(0)}": a T{i - 1} é em "{a.get("lugar")}"')
                if y in LUG and raiz(y) not in rt: errados.append(f'"{m.group(0)}": a T{i} é em "{t.get("lugar")}"')
            for m in re.finditer(r'\bvolta\s+(?:ao|a|para|pra)\s+(?:o\s+|a\s+)?([a-z]{4,})', tx):
                if m.group(1) in LUG and raiz(m.group(1)) not in rt: errados.append(f'"{m.group(0)}": a T{i} é em "{t.get("lugar")}"')
            for e in dict.fromkeys(errados): E(i, f'TRANSIÇÃO COM LUGAR ERRADO ({qual}): {e}')

    # q: IDENTIDADE (D7): estação no cabeçalho; hora + fonte + canto ≠ último roteiro do mesmo nicho
    if not est: E(None, f'IDENTIDADE INCOMPLETA: cabeçalho do roteiro sem "estacao:" válido (verão | outono | inverno | primavera; lido: "{fm.get("estacao", "")}")')
    nicho = sa(fm.get('nicho', '')).strip()
    def ident(tt, e):   # (hora da T0, fontes acesas na T0, canto da T0)
        t0 = next((t for t in tt if isinstance(t, dict) and t), {})
        lu = sa(str(t0.get('lugar') or '')); cen = re.search(r'cenario\.[\w-]+', lu); pt = re.search(r'ponto \d+|:[\w-]+', lu)
        fo = sorted(f.get('id') for f in t0.get('fontes') or [] if isinstance(f, dict) and True in estados_fonte(f))
        return hora0(t0), fo, ((cen.group(0) if cen else '') + ' ' + (pt.group(0) if pt else '')).strip()
    if nicho and rot:
        ant_md = []
        for p in glob.glob(os.path.join(RAIZ, 'roteiros', 'ep*-*.md')):
            mm = re.match(r'ep(\d+)-', os.path.basename(p))
            if not mm or int(mm.group(1)) >= int(nn): continue
            cab = re.match(r'---\n(.*?)\n---', open(p, encoding='utf-8').read(), re.S)
            cab = dict(re.findall(r'^(\w+):\s*(.*)$', cab.group(1), re.M)) if cab else {}
            if sa(cab.get('nicho', '')).strip() == nicho: ant_md.append((int(mm.group(1)), p, cab))
        if ant_md:
            na, pa, ca = max(ant_md)
            ja = os.path.join(PROJ, f'ep{na}.tomadas.json')
            try:
                ta = json.load(open(ja, encoding='utf-8')) if os.path.exists(ja) else None
                ta = (ta.get('tomadas', []) if isinstance(ta, dict) else ta) if ta is not None else __import__('decupagem').tomadas_do_roteiro(str(na), pa)[0]
            except Exception: ta = []
            (h, fo, ca_), (ha, foa, caa) = ident(TD, est), ident(ta or [], estacao_cab(ca))
            if h is not None and ha is not None and abs(h - ha) < 1 and fo == foa and ca_ and ca_ == caa:
                E(0, f'IDENTIDADE REPETIDA: T0 às {fmt(h)} h, fonte {", ".join(fo) or "sol"}, canto {ca_} = os do EP{na} ({os.path.basename(pa)}), '
                     f'último do nicho "{fm.get("nicho")}": mudar hora, fonte ou canto')
        else: infos.append(f'IDENTIDADE: nenhum roteiro anterior do nicho "{fm.get("nicho")}"')

    # r: AMBIENTE FORA DA HORA (S3): ambiente × hora da tomada; buraco > 0,3 s sem ambiente
    tom_de = lambda t: max([k for k in range(min(N, len(F))) if C(k) / FPS <= t + 1e-6] or [0])
    NOITE_AMB, DIA_AMB = re.compile(r'cricket|owl|windynight', re.I), re.compile(r'daybird|daywoods|windyday', re.I)
    amb = []
    for e in [] if cedo else man.get('sfx', []):
        o = e[3] if len(e) > 3 and isinstance(e[3], dict) else {}
        if not ('ate' in o or str(e[0]).lower().startswith('ambient') or o.get('ambiente') or NOITE_AMB.search(str(e[0]))): continue
        try: t0 = quando(e[1], F, C, DUR); t1 = quando(o['ate'], F, C, DUR) if 'ate' in o else t0 + (fim_audivel(str(e[0])) or 1.0)
        except (KeyError, IndexError, TypeError): continue
        amb.append((t0, t1, str(e[0]), 'ate' in o or not NOITE_AMB.search(str(e[0])) or str(e[0]).lower().startswith('ambient')))
        if not hs: continue
        for k in range(min(N, len(F))):
            a, b = C(k) / FPS, fim(k) / FPS
            if min(b, t1 - .3) <= max(a, t0 + .3): continue   # sem sobreposição (descontado o fade)
            h = hora0(TD[k])
            if h is None: continue
            if NOITE_AMB.search(e[0]) and not eh_noite(h, est, .5):
                E(k, f'AMBIENTE FORA DA HORA: {e[0]} (noite) na T{k} às {fmt(h)} h, de dia ({est or "verão"}: noite a partir de {fmt(round(SOL[est or "verão"][1] - 1.1, 2))} h)')
            elif DIA_AMB.search(e[0]) and eh_noite(h, est, -.5):
                E(k, f'AMBIENTE FORA DA HORA: {e[0]} (dia) na T{k} às {fmt(h)} h, à noite')
    laco = sorted((a, b) for a, b, _, at in amb if at)
    if not cedo and N and len(F) >= N:
        ini_v, fim_v, cur = C(0) / FPS, fim(N - 1) / FPS, C(0) / FPS
        if not laco: E(None, 'AMBIENTE FORA DA HORA: nenhuma trilha de ambiente (cama "ate" no ep.json) no vídeo')
        for a, b in laco + [(fim_v, fim_v)]:
            if a - cur > .3 and cur < fim_v - .3:
                E(tom_de(cur), f'AMBIENTE FORA DA HORA: buraco de {a - cur:.1f} s sem ambiente ({cur:.2f}–{min(a, fim_v):.2f} s)')
            cur = max(cur, b)

    # s: SOM CRUZA O CORTE e SOM SEM VARIANTE (S4)
    SC = [int(x) for x in re.findall(r'\{ at: (\d+)', CFG)][1:]
    cortes_cena = sorted(C(k) / FPS for k in SC if k < len(F))   # trava do build.py: corta o sfx na troca de CENA (scenes), não de tomada
    sons = []; velho = False
    for e in [] if cedo else man.get('sfx', []):
        o = e[3] if len(e) > 3 and isinstance(e[3], dict) else {}
        if 'ate' in o or str(e[0]).lower().startswith('ambient') or o.get('ambiente'): continue
        if CENA: continue
        try: sons.append((quando(e[1], F, C, DUR), str(e[0]), o))
        except (KeyError, IndexError, TypeError): pass
    if CENA and not cedo:
        sj = glob.glob(os.path.join(PROJ, 'out', f'Video {nn} - *', 'sons.json'))
        fontes_js = [os.path.join(PROJ, x) for x in (f'ep{nn}.js', f'ep{nn}.cfg.js', 'tomada.js')]
        velho = sj and max((os.path.getmtime(x) for x in fontes_js if os.path.exists(x)), default=0) > os.path.getmtime(sj[0])
        if not sj: infos.append(f'sfxDaCena sem out/Video {nn} - */sons.json: SOM CRUZA O CORTE e SOM SEM VARIANTE dos sons de ação pulados (node pipeline/sons_cena.mjs {nn})')
        else:
            if velho: infos.append(f'sons.json mais velho que o ep{nn}.js/tomada.js: sons de ação conferidos da última lista (node pipeline/sons_cena.mjs {nn} atualiza)')
            for s in json.load(open(sj[0], encoding='utf-8')):
                try: sons.append((float(s['t']), str(s['id']), dict(s.get('o') or {})))
                except (KeyError, TypeError, ValueError): pass
    sons.sort()
    for t, nome, o in sons:
        if o.get('livre'): continue
        d = fim_audivel(nome)
        if d is None: continue
        if 'trim' in o: d = min(d, o['trim'][1]) - o['trim'][0]
        fim_s = t + d
        nxt = min([c for c in cortes_cena if c > t + .05] or [DUR])
        fim_s = min(fim_s, nxt + .12)
        k = tom_de(t); ft = fim(k) / FPS
        # lista de sons mais velha que o cfg (voz trocada): o tempo é da voz antiga, só avisa (EP65: 7 erros falsos)
        if fim_s > ft + .1: (A if CENA and velho else E)(k, f'SOM CRUZA O CORTE: {nome} em {t:.2f} s soa até {fim_s:.2f} s, {fim_s - ft:.2f} s depois do fim da T{k} ({ft:.2f} s); '
                                  f'tirar, adiantar, "trim" ou "livre": true com motivo' + (f' (lista velha: node pipeline/sons_cena.mjs {nn})' if CENA and velho else ''))
    NOMES = nomes_de_som(); fam = {}
    for t, nome, o in sons: fam.setdefault(familia(nome), []).append((t, nome))
    for f, ev in fam.items():
        var = sorted(n for n in NOMES if familia(n) == f)
        if len(set(n.lower() for n in var)) < 2: continue
        k = 0
        while k + 2 < len(ev):
            perto = lambda a, b: ev[b][0] - ev[a][0] <= 3.0   # "seguidas": ≤ 3 s entre uma e a próxima (o ouvido nota a repetição)
            if ev[k][1] == ev[k + 1][1] == ev[k + 2][1] and perto(k, k + 1) and perto(k + 1, k + 2):
                j = k + 2
                while j + 1 < len(ev) and ev[j + 1][1] == ev[k][1] and perto(j, j + 1): j += 1
                E(tom_de(ev[k + 2][0]), f'SOM SEM VARIANTE: {ev[k][1]} {j - k + 1}× seguidas ({ev[k][0]:.2f}–{ev[j][0]:.2f} s); o jogo tem {", ".join(var[:6])}: alternar')
                k = j + 1
            else: k += 1

    # t: PALAVRA DA FICHA NÃO ESTÁ NA FALA (T16)
    for i in range(N):
        fi = TD[i].get('ficha')
        if isinstance(fi, dict) and fi.get('palavra') and sa(fi['palavra']) not in sa(TXT[i] or ''):
            E(i, f'PALAVRA DA FICHA NÃO ESTÁ NA FALA: "{fi["palavra"]}" (ficha lateral só na tomada da fala que a cita); fala: "{TXT[i]}"')

    # v: NOME DA FALA FORA DA FICHA (D6, 22/12): item de nomes-ptbr citado na fala tem de estar em `objetos` (ou na mão) ou na modal da mesma T
    # (texto da modal do cfg ou da ficha, ou o ícone do item numa célula). Fala reescrita = cena remapeada
    ICO = nomes_de_icone()
    for i in range(N):
        t = TD[i]
        if not t: continue
        nomes = [n for n in ITENS if cita(n, TXT[i])]
        if not nomes: continue
        oids = [o.get('id') if isinstance(o, dict) else o for o in t.get('objetos') or []]
        oids += [str(v) for v in (t.get('maos_inicio') or {}).values() if v]
        oids += [str((a.get('pega') or {}).get('item')) for a in t.get('acoes') or [] if isinstance(a, dict) and (a.get('pega') or {}).get('item')]
        fi = t.get('ficha') if isinstance(t.get('ficha'), dict) else {}
        if fi.get('item'): oids.append(str(fi['item']))
        cat = nome_no_catalogo([o for o in oids if o])
        txt_mod = ' · '.join([v for m in modais if m['i'] == i for v in m['txt'].values() if isinstance(v, str)]
                             + [str(m.get('texto') or '') for m in t.get('modais') or [] if isinstance(m, dict)])
        ico = set().union(*[ICO.get(str(m.get('n') or '').lower(), set()) for m in modais if m['i'] == i] or [set()])
        for n in nomes:
            if any(cita(n, x) or cita(n, re.sub(r'[._-]', ' ', o or '')) for o, x in cat.items()) or cita(n, txt_mod) or any(cita(n, x) for x in ico): continue
            E(i, f'NOME DA FALA FORA DA FICHA: "{n}" está na fala e não está em objetos (nem na mão) nem na modal da T{i} '
                 f'(pôr o item do catálogo em objetos ou na modal; fala: "{TXT[i]}")')

    # w: MODAL ESTÁTICA (T8, 22/12): bloco de modal A/B com ≥ 2 elementos que entram todos na mesma palavra (ou todos no início da tomada)
    chave_at = lambda at: ('na:' + sa(at['palavra'])) if at.get('tipo') == 'na' else (f'fr:{at.get("k")}' if at.get('tipo') == 'fr' else at.get('tipo') + (':' + at.get('expr', '') if at.get('tipo') == 'outro' else ''))
    for i in range(N):
        niv = [m for m in TD[i].get('modais') or [] if isinstance(m, dict) and not m.get('ficha') and str(m.get('nivel', '')).upper()[:1] in 'ABC' and m.get('nivel')]
        if not any(str(m['nivel']).upper()[:1] in 'AB' for m in niv): continue
        for bl in sorted({m['bloco'] for m in modais if m['i'] == i and m.get('bloco') is not None}):
            el = [m for m in modais if m['i'] == i and m.get('bloco') == bl and not m.get('cab') and not (m.get('s') and not m['txt'])]
            if len(el) < 2: continue
            pals = {sa(m['at']['palavra']) for m in modais if m['i'] == i and m.get('bloco') == bl and m['at'].get('tipo') == 'na'}
            casa = [m for m in niv if m.get('palavra') and any(sa(m['palavra']) in p or p in sa(m['palavra']) for p in pals)]
            if casa and all(str(m['nivel']).upper()[:1] == 'C' for m in casa): continue   # bloco de nível C: pode entrar de uma vez
            ch = {chave_at(m['at']) for m in el}
            if len(ch) == 1:
                cab = next((m for m in modais if m.get('bloco') == bl and m.get('cab')), {})
                onde = ch.pop(); onde = f'na palavra "{onde[3:]}"' if onde.startswith('na:') else 'no início da tomada' if onde == 'ini' else f'em {onde}'
                E(i, f'MODAL ESTÁTICA: os {len(el)} elementos da modal "{(cab.get("txt") or {}).get("titulo") or "?"}" (cfg linha {el[0]["linha"]}) entram todos {onde}; '
                     f'modal A/B entra elemento por elemento, cada um na palavra que a voz diz (at: na({i}, \'<palavra>\'))')

    # x: FECHO SEM SUBIR (G6, 22/12; a subida da câmera é do saltos.mjs): o último plano fica ≥ 1 s depois da última palavra (fim do som da voz no mp3;
    # sem ffmpeg, PAL + duração estimada da palavra) e o vídeo nunca acaba no meio dela
    if N and len(F) >= N and EP.get('T'):
        fv = fim_voz(vo) if os.path.exists(vo) else None; ult = (re.findall(r'[\wÀ-ÿ]+', TXT[N - 1] or '') or [''])[-1]
        if fv is not None: ff, fonte_f = fv + EP['OFF'], f'som da voz no {os.path.basename(vo)}'
        elif PAL and len(PAL) >= N and PAL[N - 1]: ff, fonte_f = EP['T'][N - 1] + EP['OFF'] + PAL[N - 1][-1] + max(.25, .07 * len(ult)), 'PAL + duração estimada'
        else: ff = None; infos.append('FECHO SEM SUBIR: sem mp3 (ffmpeg) nem PAL da última fala: fim da última palavra não medido')
        if ff is not None and DUR - ff < 1 - 1e-6:
            E(N - 1, f'FECHO SEM SUBIR: a última palavra ("{ult}") acaba em {ff:.2f} s ({fonte_f}) e o vídeo em {DUR:.2f} s: o último plano fica '
                     f'{DUR - ff:.2f} s com a fala de fecho (mín 1 s; {"o vídeo corta a palavra: " if DUR < ff else ""}END/cauda maiores no cfg)')

    # u: TABELA × DECUPAGEM, T INEXISTENTE e CABEÇALHO VELHO (21/12, 3ª revisão do EP60 R-2: a tabela da T5 dizia "vara deitada na areia" com a
    # vara na mão no bloco; a T7 "mão vazia" com o robalo e s_lootlow no bloco; a T10 citava "T14"; cabeçalho "rascunho", "espera o seu ok",
    # "12 tomadas (T0–T11)" com 11). A tabela da ficha e a decupagem usada (tomadas.json) dizem o mesmo (canal/roteiro.md, item 7)
    if rot and TOM is not None:
        try:
            import decupagem
            FCH, MDT = decupagem.fichas(rot[0])
        except Exception as x: FCH, MDT = [], ''; infos.append(f'tabela das fichas não lida ({x}): TABELA × DECUPAGEM pulado')
        IDS = lambda s: set(re.findall(r'`?((?:objeto|animacao)\.[\w.-]+)`?', s or ''))
        for i, (nome, tit, lin, js, err) in enumerate(FCH[:N]):
            t = TD[i] if i < len(TD) else {}
            if not t: continue
            todo = ' '.join(f'{k} {v[0]} {v[1]}' for k, v in lin.items()) + ' ' + tit
            for n in sorted({int(x) for x in re.findall(r'\bT(\d+)\b', todo)}):
                if n >= N: E(i, f'T INEXISTENTE: a ficha da {nome} cita "T{n}" e o vídeo tem T0–T{N - 1} (corrigir a referência na tabela)')
            anim_t = {x for x in IDS(lin.get('animação', lin.get('animacao', ('', '')))[0]) if x.startswith('animacao.') and not x.startswith('animacao.z_')}   # clipe de zumbi não entra em acoes
            anim_b = {str(a.get('acao') or '') for a in t.get('acoes') or [] if isinstance(a, dict) and str(a.get('acao') or '').startswith('animacao.')}
            if anim_t and anim_b and anim_t != anim_b:
                E(i, f'TABELA × DECUPAGEM: animação da tabela {", ".join(sorted(anim_t))} × acoes da decupagem {", ".join(sorted(anim_b))} (alinhar a tabela ao ep{nn}.tomadas.json)')
            mt = lin.get('mão', lin.get('mao', ('', '')))[0]
            if mt:
                mi = t.get('maos_inicio') or {}; na_mao = {str(v) for v in mi.values() if v} | {str((a.get('pega') or {}).get('item')) for a in t.get('acoes') or [] if isinstance(a, dict) and (a.get('pega') or {}).get('item')}
                ids_t = {x for x in IDS(mt) if x.startswith('objeto.')}
                if re.match(r'\s*vazi[ao]', mt, re.I) and na_mao:
                    E(i, f'TABELA × DECUPAGEM: a tabela diz mão "{mt[:40]}" e a decupagem tem {", ".join(sorted(na_mao))} na mão (maos_inicio/pega)')
                elif ids_t:
                    from sequencia import mesmo   # objeto.x e Base.X são o mesmo item
                    so_b = {x for x in (str(v) for v in mi.values() if v) if not any(x == y or mesmo(x, y) for y in ids_t)}
                    so_t = {x for x in ids_t if not any(x == y or mesmo(x, y) for y in na_mao)}
                    if so_b or so_t: E(i, 'TABELA × DECUPAGEM: mão da tabela × decupagem — ' + '; '.join(x for x in (so_b and 'na mão só na decupagem: ' + ', '.join(sorted(so_b)), so_t and 'na mão só na tabela: ' + ', '.join(sorted(so_t))) if x))
            md_mod = lin.get('modal', ('', ''))[0]
            # 21/12 (4ª revisão do EP60 R-2): "=" na modal da tabela ("SEM BÔNUS = DEZENAS") e título da tabela × titles do cfg
            for q in re.findall(r'"([^"]+)"|“([^”]+)”', md_mod or ''):
                q = q[0] or q[1]
                for a_, b_ in re.findall(r'([^\s=]+)\s*=\s*([^\s=]+)', re.sub(r'\(título:[^)]*\)', '', q)):
                    if not (re.match(r'^[\d.,×x*¼½¾%+-]+$', a_) and re.match(r'^[\d.,×x*¼½¾%+-]+$', b_)):
                        E(i, f'SÍMBOLO SEM SENTIDO: "=" na modal da tabela da {nome} ("{a_} = {b_}"): "=" só entre números de uma conta; rótulo → valor usa "→" ou o valor no selo (T17)')
                for tt in re.findall(r'\(título:\s*([^)]*)\)', q):
                    lt = [v for m in titulos if m['i'] == i for c in ('a', 'b') for v in [m['txt'].get(c)] if v]; cfg_t = ' / '.join(lt)
                    norm = lambda x: re.sub(r'[\s/·]+', ' ', x).strip().upper()
                    if cfg_t and norm(tt) not in {norm(cfg_t)} | {norm(x) for x in lt}: E(i, f'TABELA × DECUPAGEM: o título da tabela da {nome} é "{tt.strip()}" e o da tela (titles do cfg) é "{cfg_t}" (alinhar a tabela ao cfg)')
            if md_mod and t.get('modais') and tem_cfg:
                # só o texto da modal entre aspas; a palavra de entrada ("em "um quilo"") e o que vem de outra tomada ("da T0") ficam fora
                n_t = {fmt(v) for q in re.findall(r'(?<!em )(?<!na palavra )"([^"]+)"(?! da T\d)|(?<!em )“([^”]+)”(?! da T\d)', md_mod) for v in numeros(q[0] or q[1])}
                n_b = {fmt(v) for m in t.get('modais') or [] if isinstance(m, dict) for v in [float(x) for x in m.get('numeros') or [] if re.match(r'^[\d.]+$', str(x))] + numeros(str(m.get('texto') or ''))}
                n_b |= {fmt(v) for m in modais if m['i'] == i for k, w in m['txt'].items() if k not in ('ate', 'v') for v in numeros(w)}
                fora = sorted(n_t - n_b)
                if fora: E(i, f'TABELA × DECUPAGEM: a modal da tabela tem {", ".join(fora)} e a modal da decupagem/tela não ("{md_mod[:60]}")')
        # seções vivas do roteiro (fora do histórico: revisões, cortes, decisões, dúvidas, trocas, versões) não citam T fora do vídeo nem
        # deixam "perguntar:" (21/12, 4ª revisão do EP60 R-2: "Precisa do ok do Jose" com TV e T12–T13 e um "perguntar:" de som de TV)
        try: RTX = open(rot[0], encoding='utf-8').read()
        except OSError: RTX = ''
        HIST = re.compile(r'revis|corte|decis|d[úu]vida|troca|hist[óo]ric|vers[ãa]o|passagem|decupagem', re.I)
        for sec in re.split(r'(?m)^(?=## )', RTX):
            cab = sec.splitlines()[0] if sec.startswith('## ') else ''
            if not cab or HIST.search(cab): continue
            for n in sorted({int(x) for x in re.findall(r'\bT(\d+)\b', sec)}):
                if n >= N: E(None, f'T INEXISTENTE: a seção "{cab[3:].strip()[:40]}" cita "T{n}" e o vídeo tem T0–T{N - 1} (numeração antiga: corrigir ou mover para o histórico em versoes/)')
            if re.search(r'perguntar\s*:', sec, re.I): E(None, f'CABEÇALHO VELHO: "perguntar:" na seção "{cab[3:].strip()[:40]}" fora do histórico (decisão do Claude, CLAUDE.md regra 5: decidir e registrar)')
        if MDT:
            if re.search(r'^tomadas:\s*aprovad', MDT, re.M | re.I) and re.search(r'^status:\s*rascunho\s*$', MDT, re.M | re.I):
                E(None, 'CABEÇALHO VELHO: "tomadas: aprovadas" com "status: rascunho" (aprovada a decupagem, o roteiro é no mínimo validado)')
            if re.search(r'espera o seu ok|aguarda (o )?ok|espera (o )?ok', MDT, re.I):
                E(None, 'CABEÇALHO VELHO: o roteiro ainda diz que "espera o seu ok" (sem parada para aprovação, CLAUDE.md regra 5): tirar a frase')
            for qt, a, b in re.findall(r'(\d+)\s+tomadas\s*\(T(\d+)\s*[–-]\s*T(\d+)\)', MDT):
                if int(qt) != N or int(b) != N - 1: E(None, f'CABEÇALHO VELHO: o roteiro diz "{qt} tomadas (T{a}–T{b})" e o vídeo tem {N} (T0–T{N - 1})')

    # peça que já deu retrabalho e inventário do cenário (26/12; EP ≥ 69; ferramentas/armadilhas.py)
    import armadilhas
    if nn.isdigit():
        ae, aa = armadilhas.conferir(nn)
        for msg in ae: E(None, msg)
        for msg in aa: A(None, msg)

    # PADRÃO DE QUALIDADE (Bruno 22/12, régua = EP61; canal/padrao-de-qualidade.md): 60 quadros e sol que o cenário inteiro sente
    if not cedo and nn.isdigit() and 62 <= int(nn) < 90 and os.path.exists(f'{PROJ}/ep{nn}.js'):
        c_, j_ = (re.sub(r'(?m)//.*$', '', open(f'{PROJ}/ep{nn}{x}', encoding='utf-8').read()) if os.path.exists(f'{PROJ}/ep{nn}{x}') else '' for x in ('.cfg.js', '.js'))
        mf = re.search(r'(?m)^\s*fps:\s*(\d+)', c_)
        if mf and mf[1] != '60': E(None, f'FORA DO PADRÃO: fps {mf[1]} no cfg (o final é 60: apagar a linha)')
        if re.search(r'exterior', fm.get('luz', ''), re.I) and not re.search(r'noite|madrugada', fm.get('luz', ''), re.I) and not re.search(r'solForte:\s*true', j_):
            E(None, 'FORA DO PADRÃO: sol fraco: cena de dia em exterior sem luz({ sol: .72, solForte: true }) (V6)')

    # SEQUÊNCIA SEM LÓGICA: ação × mão × lugar × antes e depois (ferramentas/sequencia.py; ERRO do EP63 em diante)
    if any(TD): import sequencia; sequencia.no_portao(TD, nn, est, E, A)

    # CONTEXTO DO CATÁLOGO (Klistro 02/01: pouco uso do catálogo, cenário fraco, falta de lógica): só aviso (ferramentas/contexto.py)
    if int(nn) >= 78:
        import contexto; avisos.extend(contexto.avisos(nn))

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
        else:   # brief 21/12: tempo em s no começo, "— cena N" no fim (a tomada)
            m = re.match(r'T(\d+) · ', msg)
            final.append((f'{t:.2f} s · ' if t is not None else '') + msg + (f' — cena {m.group(1)}' if m else ''))
    for x in infos: print('INFO roteiro:', x)
    for a in avisos: print('AVISO roteiro:', a)
    for a in aceitos: print(a)
    for e in final: print('ERRO roteiro:', e)
    if cedo: print(f'roteiro EP{nn} (cedo, sem cena): {len(final)} erro(s), {len(avisos)} aviso(s)' + (' -> corrigir antes de montar' if final else ' -> ok')); return 1 if final else 0
    print(f'roteiro EP{nn}: {len(modais)} modais + {len(titulos)} títulos lidos, {len(final)} erro(s), {len(avisos)} aviso(s)' + (' -> REPROVADO' if final else ' -> ok'))
    return 1 if final else 0

if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    sys.exit(main(sys.argv[1]))
