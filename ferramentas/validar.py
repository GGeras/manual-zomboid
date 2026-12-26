#!/usr/bin/env python3
"""Confere o repositório antes de cada commit e gera projeto/pipeline/fatos.json a partir de info-validada/.

Uso (na raiz do repo):
  python ferramentas/validar.py           confere tudo (erro se o fatos.json estiver desatualizado)
  python ferramentas/validar.py --gerar   regera o fatos.json a partir das tabelas de info-validada/ e confere
  python ferramentas/validar.py --ep NN   mostra item por item do catálogo não aprovado no EPNN (sem --ep: resumo por episódio)
  Com --gerar (previa.bat/final.bat) os avisos de roteiro e catálogo saem só como contagem por episódio; -v ou --ep NN mostram tudo.
"""
import os, re, sys, json, unicodedata, subprocess

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(RAIZ)
JSON = 'projeto/pipeline/fatos.json'
STATUS = ['rascunho', 'validado', 'aprovado', 'final', 'publicado']
BUILD_OK = re.compile(r'(B?42(\.(2\d|19/B42\.2\d)[\d.]*)?)(\s*\+.*)?|42\.19/B42\.2\d')   # B42, B42.20+, 42.20+ (B42.19 = rascunho)
LFS_EXT = {'.png', '.jpg', '.jpeg', '.gif', '.webp', '.wav', '.ogg', '.mp3', '.pdf', '.onnx', '.x', '.fbx', '.glb', '.psd', '.ttf', '.otf', '.woff', '.woff2'}
PROIBIDO = {'.mp4', '.mov', '.mkv', '.avi', '.zip', '.rar', '.7z'}
TEXTO = ('info-validada', 'roteiros', 'rascunho', 'canal', 'referencias', 'videos')
erros, avisos = [], []

def tabelas(path):
    """Linhas das tabelas markdown: devolve listas de células, com o cabeçalho de cada tabela."""
    head, out = None, []
    for ln in open(path, encoding='utf-8'):
        ln = ln.rstrip('\n')
        if not ln.startswith('|'): head = None; continue
        cells = [c.strip().replace('\\|', '|') for c in re.split(r'(?<!\\)\|', ln.strip())[1:-1]]
        if head is None: head = [c.lower() for c in cells]; continue
        if set(''.join(cells)) <= set('-: '): continue
        out.append(dict(zip(head, cells)))
    return out

def ler_validados():
    fatos, nao = {}, {}
    for f in sorted(os.listdir('info-validada')):
        if not f.endswith('.md'): continue
        p = f'info-validada/{f}'
        for row in tabelas(p):
            if f == '_nao-usar.md':
                nao[row['id']] = row.get('o que não dizer', '')
                continue
            if 'id' not in row or 'fato' not in row: continue
            i = row['id']
            if i in fatos: erros.append(f'{p}: id repetido "{i}"')
            if not row.get('fonte'): erros.append(f'{p}: "{i}" sem fonte')
            if not BUILD_OK.fullmatch(row.get('build', '')): erros.append(f'{p}: "{i}" build "{row.get("build")}" não é B42.20+ (mova para rascunho/)')
            fatos[i] = {'texto': row['fato'], 'build': row['build'], 'fonte': row['fonte'],
                        'eps': [e.strip() for e in row.get('usado em', '').split(',') if e.strip()]}
    return fatos, nao

def ids_rascunho():
    ids = set()
    for base, _, files in os.walk('rascunho'):
        for f in files:
            if f.endswith('.md'): ids |= {r['id'] for r in tabelas(os.path.join(base, f)) if 'id' in r}
    return ids

def frontmatter(p):
    t = open(p, encoding='utf-8').read()
    m = re.match(r'---\n(.*?)\n---', t, re.S)
    return dict(re.findall(r'^(\w+):\s*(.*)$', m.group(1), re.M)) if m else None

fatos, nao = ler_validados()
rasc = ids_rascunho()
for i in sorted(set(fatos) & rasc): avisos.append(f'"{i}" está em info-validada E em rascunho: apague de um dos dois')

# fatos.json gerado
novo = {'_ajuda': 'GERADO por ferramentas/validar.py a partir de info-validada/*.md. NÃO edite à mão. Todo roteiro lista em epNN.ep.json -> "fatos" só ids daqui.',
        'fatos': dict(sorted(fatos.items())), 'nao_usar': nao}
atual = json.load(open(JSON, encoding='utf-8')) if os.path.exists(JSON) else None
if '--gerar' in sys.argv:
    json.dump(novo, open(JSON, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(f'gerado: {JSON} ({len(fatos)} fatos, {len(nao)} proibidos)')
elif atual != novo: erros.append(f'{JSON} desatualizado: rode  python ferramentas/validar.py --gerar')

# decupagem (canal/modelo-roteiro.md): EP53 em diante, roteiro ainda não finalizado. Só aviso, nunca erro
CAB_DECUPAGEM = ['luz', 'acao', 'destaque', 'variacoes', 'tomadas']
CAMPOS = ['fala', 'lugar', 'luz', 'roupa', 'mão', 'animação', 'animais', 'objetos', 'chão', 'câmera', 'transição', 'duração', 'som', 'modal', 'fato']
ID_CATALOGO = re.compile(r'`((?:animal|animacao|cenario|objeto|movel|veiculo|som|efeito|clima|vegetacao|camera|acao|personagem|modelo|textura|zumbi)\.[a-z0-9_]+)`')

def ids_catalogo():
    try:
        j = json.load(open('projeto/catalogo/catalogo.json', encoding='utf-8'))
    except (OSError, ValueError): return None
    itens = j.get('itens', j) if isinstance(j, dict) else j
    return set(itens) if isinstance(itens, dict) else {i['id'] for i in itens if isinstance(i, dict) and 'id' in i}

def decupagem(f, fm, n, catalogo):
    p = f'roteiros/{f}'
    t = open(p, encoding='utf-8').read()
    falta = [c for c in CAB_DECUPAGEM if not fm.get(c)]
    if falta: avisos.append(f'{p}: cabeçalho sem {", ".join(falta)} (canal/modelo-roteiro.md)')
    blocos = re.findall(r'^### (T\d+)\b[^\n]*\n(.*?)(?=^##|\Z)', t, re.M | re.S)
    if not blocos: avisos.append(f'{p}: sem decupagem (uma ficha "### T<n>" por fala, canal/modelo-roteiro.md)')
    for nome, corpo in blocos:
        linhas = {}
        for ln in corpo.split('\n'):
            c = [x.strip() for x in ln.strip().split('|')[1:-1]]
            if len(c) >= 2: linhas[c[0].lower()] = c[1:]
        vazios = [k for k in CAMPOS if len(linhas.get(k, [])) < 2 or any(v in ('', '-', '—') for v in linhas[k][:2])]
        if vazios: avisos.append(f'{p}: {nome} sem decisão ou motivo em {", ".join(vazios)}')
    ep = f'projeto/ep{n}.ep.json'
    if blocos and os.path.exists(ep):
        falas = [x for x in str(json.load(open(ep, encoding='utf-8')).get('roteiro', '')).split('\n') if x.strip()]
        if falas and len(falas) != len(blocos): avisos.append(f'{p}: {len(blocos)} tomada(s) para {len(falas)} fala(s) de {ep}')
    if catalogo:
        fora = sorted(set(ID_CATALOGO.findall(t)) - catalogo)
        if fora: avisos.append(f'{p}: ID fora do catálogo: {", ".join(fora)} (no jogo = "jogo:<nome>"; falta no jogo = "perguntar:")')
    if any('perguntar:' in c for _, c in blocos): avisos.append(f'{p}: tomada com "perguntar:" sem resposta')
    if os.path.exists(f'projeto/ep{n}.js') and not fm.get('tomadas', '').startswith('aprovadas'):
        avisos.append(f'{p}: cena montada (projeto/ep{n}.js) sem as tomadas aprovadas (tomadas: aprovadas DD/MM (quem))')

# roteiros
sys.path.insert(0, os.path.join(RAIZ, 'ferramentas'))
CATALOGO = ids_catalogo()
for f in sorted(os.listdir('roteiros')):
    if not f.endswith('.md'): continue
    fm = frontmatter(f'roteiros/{f}')
    if not fm: erros.append(f'roteiros/{f}: sem cabeçalho (--- ep/tema/responsavel/status/fatos ---)'); continue
    st = fm.get('status', '')
    if st not in STATUS: erros.append(f'roteiros/{f}: status "{st}" inválido ({", ".join(STATUS)})')
    if not fm.get('responsavel'): erros.append(f'roteiros/{f}: falta "responsavel"')
    # nicho/uso do vídeo × cenário adaptado (CLAUDE.md 12): só aviso. Sem cenário para o nicho = lugar mais próximo ou novo, registrado (não para)
    try:
        import cenario_para
        nichos_ep = [x.strip() for x in fm.get('nicho', '').strip('[]').split(',') if x.strip()]
        m_ep = re.match(r'\d+', str(fm.get('ep', '')))
        if not nichos_ep and m_ep and int(m_ep.group()) >= 40 and st in ('rascunho', 'validado', 'aprovado'):
            avisos.append(f'roteiros/{f}: falta "nicho:" no cabeçalho (ex.: nicho: Forja e metal) — define o cenário do vídeo (canal/cenarios-nichos.md)')
        for n in nichos_ep:
            if not cenario_para.cenarios_do_nicho(n):
                avisos.append(f'roteiros/{f}: SEM CENÁRIO ADAPTADO ao nicho "{n}" — usar o lugar mais próximo ou montar com malha do jogo e registrar (CLAUDE.md 12; ele marca na Central > Mapas)')
    except Exception as ex:
        avisos.append(f'nicho do roteiro indisponível ({ex.__class__.__name__})')
    m_n = re.match(r'\d+', str(fm.get('ep', '')))
    if m_n and int(m_n.group()) >= 53 and st in ('rascunho', 'validado', 'aprovado'): decupagem(f, fm, int(m_n.group()), CATALOGO)
    ids = [x.strip() for x in fm.get('fatos', '').strip('[]').split(',') if x.strip()]
    falta = [x for x in ids if x not in fatos]
    if falta and st in ('validado', 'aprovado'): erros.append(f'roteiros/{f} ({st}): fatos fora de info-validada: {falta}')
    elif falta and st in ('final', 'publicado'): avisos.append(f'roteiros/{f} ({st}): usa fatos antigos/rascunho {falta} (ok se já publicado; revalidar antes de reusar)')

# registro de revisões (26/12): do EP69 em diante, ajuste pedido tem destino, para não voltar no próximo vídeo
DESTINOS = ('portão', 'armadilha', 'kit', 'motor', 'regra', 'reforço', 'revisor', 'pontual')
for n, ln in enumerate(open('canal/revisoes-registro.md', encoding='utf-8'), 1):
    c = [x.strip() for x in re.split(r'(?<!\\)\|', ln.strip())[1:-1]]
    m = re.fullmatch(r'(?:EP)?(\d+)', c[0]) if len(c) >= 5 else None
    if m and int(m[1]) >= 69 and not c[3].lower().lstrip('*').startswith(DESTINOS):
        erros.append(f'canal/revisoes-registro.md:{n}: EP{m[1]} com decisão "{c[3]}": começar por {", ".join(DESTINOS)} (portoes.md §3b)')

# nomes e arquivos
def nome_ok(n):
    if n in ('README.md',) or n.startswith('_'): n = n.lstrip('_')
    return n == 'README.md' or (n == unicodedata.normalize('NFKD', n).encode('ascii', 'ignore').decode() and re.fullmatch(r'[a-z0-9][a-z0-9.-]*', n))
for base in TEXTO:
    for d, dirs, files in os.walk(base):
        for n in dirs + files:
            if not nome_ok(n): erros.append(f'nome fora do padrão: {os.path.join(d, n)} (minúsculas, sem acento/espaço, hífen)')
try:   # o que o .gitignore deixa de fora (renders, logs) não vai para o repo: não conferir
    IGNORADOS = set(subprocess.run(['git', 'ls-files', '-oi', '--exclude-standard', '-z'], capture_output=True, check=True).stdout.decode('utf-8', 'replace').split('\0'))
except (OSError, subprocess.CalledProcessError): IGNORADOS = set()
for d, dirs, files in os.walk('.'):
    # .claude/worktrees: cópias de trabalho de outras sessões (não são deste checkout; os renders delas travavam o commit na pasta principal)
    dirs[:] = [x for x in dirs if x not in ('.git', 'node_modules', '__pycache__', '.next', '.open-next', '.wrangler') and not (x == 'worktrees' and os.path.basename(d) == '.claude')]
    for n in files:
        p = os.path.join(d, n)
        if os.path.relpath(p).replace(os.sep, '/') in IGNORADOS: continue
        ext = os.path.splitext(n)[1].lower(); sz = os.path.getsize(p)
        if ext in PROIBIDO: erros.append(f'{p}: vídeo/zip não vai no repo (Drive + videos/LINKS.md)')
        elif sz > 50 * 2**20 and ext not in LFS_EXT: erros.append(f'{p}: {sz >> 20} MB fora do LFS')

# catálogo: item usado por episódio e não aprovado na Central (só aviso; nunca erro)
sys.path.insert(0, os.path.join(RAIZ, 'ferramentas'))
try:
    import catalogo_aviso
    avisos += catalogo_aviso.avisos(catalogo_aviso.ep_arg(sys.argv[1:]))
except Exception as ex:
    avisos.append(f'status do catálogo indisponível ({ex.__class__.__name__})')

def _ep_do_aviso(a):   # 'roteiros/ep57-…' → EP57, 'catálogo EP60:' → EP60, curta/teaser → o nome do roteiro; geral → None
    m = re.match(r'roteiros/(?:ep(\d+)-|([\w-]+)\.md)', a) or re.match(r'catálogo EP(\w+):', a)
    return None if not m else ('EP' + m.group(1)) if m.group(1) else m.group(m.lastindex)
if '--gerar' in sys.argv and '--ep' not in sys.argv and '-v' not in sys.argv:   # 20/12: o .bat mostrava ~60 avisos de outros episódios
    from collections import Counter
    cont = Counter(k for k in map(_ep_do_aviso, avisos) if k)
    for a in avisos:
        if not _ep_do_aviso(a): print('AVISO:', a)
    if cont: print(f'AVISO: {sum(cont.values())} aviso(s) de roteiro/catálogo por episódio (detalhe: validar.py --ep NN ou -v): '
                   + ' · '.join(f'{k} {v}' for k, v in sorted(cont.items(), key=lambda kv: (not kv[0][2:].isdigit(), kv[0][2:].zfill(4) if kv[0][2:].isdigit() else kv[0]))))
else:
    for a in avisos: print('AVISO:', a)
for e in erros: print('ERRO:', e)
print(f'{len(fatos)} fatos validados · {len(rasc)} em rascunho · {len(erros)} erro(s) · {len(avisos)} aviso(s)')
sys.exit(1 if erros else 0)
