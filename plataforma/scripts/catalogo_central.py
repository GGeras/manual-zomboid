#!/usr/bin/env python3
"""Catálogo ↔ Central (Supabase). Só biblioteca padrão.

Uso (na raiz do repo):
  python plataforma/scripts/catalogo_central.py --previas      # sobe projeto/out/catalogo/*.mp4 (bucket privado 'catalogo')
      antes de trocar, a prévia que estava no ar vai para anteriores/<id>_v<N>_<hash>.<ext> (só a última; a mais velha é apagada).
      Assim a Central mostra atual × anterior lado a lado e o bucket não cresce: no máximo 2 prévias por item.
  python plataforma/scripts/catalogo_central.py --conferir     # confere se todas as prévias do projeto estão na Central, na versão atual e sozinhas
  python plataforma/scripts/catalogo_central.py --consertar    # troca as prévias "ANTES | DEPOIS" num quadro só (render final antigo) por prévia
      atual sozinha + anterior sozinha em anteriores/ (a Central mostra as duas com Atual × Anterior)
  python plataforma/scripts/catalogo_central.py --pendencias   # anotações abertas por etapa (para o Claude corrigir em lote)
  python plataforma/scripts/catalogo_central.py --resolver ID [ID...]   # marca as correções desses itens como feitas
  python plataforma/scripts/catalogo_central.py --nichos       # baixa os nichos/usos dos cenários (Central > Mapas) para canal/cenarios-nichos.json e .md
      Rode antes de escolher o cenário de um vídeo novo (ferramentas/cenario_para.py lê esse arquivo).
  python plataforma/scripts/catalogo_central.py --ajustes3d    # anotações abertas de móvel 3D -> projeto/catalogo/ajustes3d.json
      lido por projeto/pipeline/pz/moveis3d.py na próxima geração (formato errado/esticada = testa todos os formatos;
      "tipo=cama2 h=0,6" na anotação trava formato e medida). Depois: moveis3d.py --familia todas e sandbox_modelos.py.
  python plataforma/scripts/catalogo_central.py --vozes       # vínculo voz ↔ personagem marcado na Central (anotação "[Voz] voz.<id>" no
      personagem) -> canal/vozes.json (campo personagens) e resolve essas anotações. Depois: catalogo.py --gerar e PR.

Precisa de SUPABASE_SECRET_KEY no ambiente ou em .env na raiz (fora do git: .gitignore).
SUPABASE_URL é opcional (padrão: projeto da Central).
"""
import os, re, sys, json, shutil, subprocess, time, urllib.request, urllib.parse
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
OUT = RAIZ / 'projeto' / 'out' / 'catalogo'
TIPOS = {'.mp4': 'video/mp4', '.png': 'image/png', '.jpg': 'image/jpeg', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg'}


def env():
    f = RAIZ / '.env'
    if not f.exists():   # pasta de trabalho separada (git worktree): vale o .env da pasta principal do mesmo repo
        r = subprocess.run(['git', 'rev-parse', '--path-format=absolute', '--git-common-dir'], cwd=RAIZ, capture_output=True, text=True)
        if r.returncode == 0:
            f = Path(r.stdout.strip()).parent / '.env'
    if f.exists():
        for l in f.read_text(encoding='utf-8').splitlines():
            if '=' in l and not l.lstrip().startswith('#'):
                k, v = l.split('=', 1)
                os.environ.setdefault(k.strip(), v.strip().strip('"'))
    url = os.environ.get('SUPABASE_URL', 'https://tephnuzsuoamhfukeqsi.supabase.co').rstrip('/')
    chave = os.environ.get('SUPABASE_SECRET_KEY') or os.environ.get('SUPABASE_SERVICE_ROLE_KEY')
    if not chave:
        sys.exit('faltou SUPABASE_SECRET_KEY (ambiente ou .env na raiz do repo)')
    cab = {'apikey': chave}
    if chave.startswith('eyJ'):
        cab['Authorization'] = f'Bearer {chave}'
    return url, cab


def req(metodo, url, cab, corpo=None, tipo='application/json', extra=None):
    dados = corpo if isinstance(corpo, (bytes, type(None))) else json.dumps(corpo).encode()
    r = urllib.request.Request(url, method=metodo, data=dados, headers={**cab, 'Content-Type': tipo, **(extra or {})})
    with urllib.request.urlopen(r, timeout=120) as resp:
        txt = resp.read().decode('utf-8', 'replace')
        return json.loads(txt) if txt.strip().startswith(('[', '{')) else txt


def listar_solo(url, cab):
    """Arquivos de solo/ no storage, em páginas de 1000 (o storage corta em 1000 por pedido)."""
    out, off = [], 0
    while True:
        lote = req('POST', f'{url}/storage/v1/object/list/catalogo', cab, {'prefix': 'solo', 'limit': 1000, 'offset': off})
        out += lote
        if len(lote) < 1000:
            return out
        off += 1000


def itens_banco(url, cab):
    """Todos os itens do banco (o Supabase devolve no máximo 1000 linhas por pedido)."""
    out, n = {}, 0
    while True:
        lote = req('GET', f'{url}/rest/v1/catalogo_itens?select=id,hash,versao,previa_path,previa_hash&order=id&limit=1000&offset={n}', cab)
        out.update({i['id']: i for i in lote}); n += len(lote)
        if len(lote) < 1000:
            return out


def existe(url, cab, chave):
    """o objeto chave (ex.: solo/acao.lean.mp4) está no bucket 'catalogo'?"""
    pasta, _, nome = chave.rpartition('/')
    try:
        lst = req('POST', f'{url}/storage/v1/object/list/catalogo', cab, {'prefix': pasta, 'search': nome, 'limit': 5})
    except Exception:
        return False
    return any(o.get('name') == nome for o in lst)


def solo(url, cab, id_, item):
    """Prévia antiga do render final (catalogo_mudancas.py até 07/12): previa_path era um quadro só com ANTES | DEPOIS e a
    versão sozinha ficava em solo/<id>.<ext>. Devolve essa chave, ou None se a prévia no ar já é sozinha."""
    velho = item.get('previa_path')
    if not velho:
        return None
    k = f'solo/{id_}{Path(velho).suffix}'
    return k if existe(url, cab, k) else None


def guardar_anterior(url, cab, id_, item, fonte=None):
    """Copia a prévia no ar para anteriores/ antes de ser trocada (sempre a versão SOZINHA: se a prévia no ar é um
    ANTES | DEPOIS antigo, copia o solo/<id>). Falhar aqui nunca impede a prévia nova de subir."""
    velho, hv = item.get('previa_path'), item.get('previa_hash')
    if not velho or not hv:
        return
    velho = fonte or solo(url, cab, id_, item) or velho
    try:
        # (o Supabase recusa '~' em nome de arquivo: InvalidKey)
        # versão da prévia velha: a das anotações feitas nela; senão a do banco, se o hash ainda é o mesmo
        r = req('GET', f'{url}/rest/v1/catalogo_revisoes?item_id=eq.{urllib.parse.quote(id_)}&hash=eq.{urllib.parse.quote(hv)}&select=versao&limit=1', cab)
        v = r[0]['versao'] if r else (item.get('versao') if item.get('hash') == hv else 0)
        destino = f'anteriores/{id_}_v{v or 0}_{hv}{Path(velho).suffix}'
        lst = req('POST', f'{url}/storage/v1/object/list/catalogo', cab, {'prefix': 'anteriores', 'search': id_ + '_v', 'limit': 20})
        antigos = [f"anteriores/{o['name']}" for o in lst if o.get('name', '').startswith(id_ + '_v')]
        if antigos:
            req('DELETE', f'{url}/storage/v1/object/catalogo', cab, {'prefixes': antigos})
        req('POST', f'{url}/storage/v1/object/copy', cab, {'bucketId': 'catalogo', 'sourceKey': velho, 'destinationKey': destino})
    except Exception as ex:
        print(f'  (anterior de {id_} não guardada: {ex.__class__.__name__} {getattr(ex, "read", lambda: b"")()[:200]!r})')


def previas():
    url, cab = env()
    man = json.loads((OUT / 'previas.json').read_text(encoding='utf-8')) if (OUT / 'previas.json').exists() else {}
    no_banco = itens_banco(url, cab)
    ref_p = OUT / 'refeitas.json'   # ids refeitos com --refazer sem mudar o hash do item (previas_catalogo.py): sobem mesmo assim
    refeitas = set(json.loads(ref_p.read_text(encoding='utf-8'))) if ref_p.exists() else set()
    sys.path.insert(0, str(RAIZ / 'projeto' / 'pipeline')); from progresso import Progresso
    pend = [i for i, h in man.items() if no_banco.get(i) and (no_banco[i]['previa_hash'] != h or i in refeitas) and any((OUT / (i + e)).exists() for e in TIPOS)]
    pr = Progresso(len(pend), 'subindo')   # barra: enviadas/total, erro, faltam, tempo, previsão
    n = 0
    for id_, h in sorted(man.items()):
        arq = next((OUT / (id_ + e) for e in TIPOS if (OUT / (id_ + e)).exists()), None)
        item = no_banco.get(id_)
        if not arq or not item:
            pr.log('pulado (sem arquivo ou item fora do banco): ' + id_)
            continue
        if item['previa_hash'] == h and id_ not in refeitas:
            continue
        # caminho novo a cada versão (<id>-<hash>.<ext>): sobrescrever o mesmo caminho fazia o cache servir a prévia velha como "atual"
        # data do render no caminho (<id>-<hash>-AAAAMMDDHHMM.<ext>, 15/12): referência para conflito de versão de motor/script;
        # também deixa o caminho novo a cada render (o cache não serve a prévia velha)
        pr.inicia(id_)
        caminho = f'{id_}-{h}-' + time.strftime('%Y%m%d%H%M', time.localtime(arq.stat().st_mtime)) + arq.suffix
        guardar_anterior(url, cab, id_, item)
        meta = arq.with_suffix('.json')   # mapa de cenário: conversão pixel -> mundo (mapa_catalogo.mjs)
        mapa = {'mapa': json.loads(meta.read_text(encoding='utf-8'))} if meta.exists() else {}
        req('POST', f'{url}/storage/v1/object/catalogo/{urllib.parse.quote(caminho)}', cab, arq.read_bytes(),
            TIPOS[arq.suffix], {'x-upsert': 'true'})
        luz = {}   # luz do ambiente (10/12): versões noite / sol baixo do mapa (mapa_catalogo.mjs), ao lado da principal (= sol alto)
        for l in ('noite', 'solBaixo'):
            v = arq.with_name(f'{id_}@{l}{arq.suffix}')
            if mapa and v.exists():
                cl = caminho.replace(arq.suffix, f'@{l}{arq.suffix}')
                req('POST', f'{url}/storage/v1/object/catalogo/{urllib.parse.quote(cl)}', cab, v.read_bytes(), TIPOS[arq.suffix], {'x-upsert': 'true'})
                luz[l] = cl
        if luz: mapa['mapa']['luz'] = luz
        req('PATCH', f'{url}/rest/v1/catalogo_itens?id=eq.{urllib.parse.quote(id_)}', cab,
            {'previa_path': caminho, 'previa_hash': h, **mapa}, extra={'Prefer': 'return=minimal'})
        velho = item.get('previa_path')
        if velho and velho != caminho:   # a velha já foi copiada para anteriores/; não deixa lixo no bucket (nem o solo/ do ANTES | DEPOIS antigo)
            try:
                req('DELETE', f'{url}/storage/v1/object/catalogo', cab, {'prefixes': [velho, f'solo/{id_}{arq.suffix}'] + [velho.replace(arq.suffix, f'@{l}{arq.suffix}') for l in ('noite', 'solBaixo')]})
            except Exception as ex:
                print(f'  (prévia velha {velho} não apagada: {ex.__class__.__name__})')
        n += 1; pr.ok(id_)
        refeitas.discard(id_)
        print('subiu', caminho)
    if ref_p.exists() or refeitas:
        ref_p.write_text(json.dumps(sorted(refeitas)), encoding='utf-8')
    pr.fim()
    print(f'{n} prévia(s) enviada(s)')


def conferir():
    """Todas as prévias do projeto estão na Central? Compara catalogo.json (hash do código) e previas.json (hash da prévia
    renderizada neste PC) com o banco. Sai com erro se faltar algo."""
    url, cab = env()
    import importlib.util
    cat = json.loads((RAIZ / 'projeto' / 'catalogo' / 'catalogo.json').read_text(encoding='utf-8'))['itens']
    man = json.loads((OUT / 'previas.json').read_text(encoding='utf-8')) if (OUT / 'previas.json').exists() else {}
    sp = importlib.util.spec_from_file_location('previas_catalogo', RAIZ / 'projeto' / 'pipeline' / 'previas_catalogo.py')
    prev = importlib.util.module_from_spec(sp)
    try:
        sp.loader.exec_module(prev)
        tem_previa = lambda i: bool(prev.modo(i))
    except Exception:   # sem o módulo: vale o que o previas.json conhece
        tem_previa = lambda i: i['id'] in man
    banco = itens_banco(url, cab)
    combinadas = {o['name'].rsplit('.', 1)[0] for o in listar_solo(url, cab)}
    grupos = {k: [] for k in ('fora do banco', 'sem prévia na Central', 'prévia de versão antiga na Central (código mudou)',
                              'renderizada neste PC e não enviada (--previas)', 'falta render (catalogo.bat)', 'ANTES | DEPOIS num quadro só (--consertar)')}
    for i in cat:
        if not tem_previa(i):
            continue
        id_, b = i['id'], banco.get(i['id'])
        if not b:
            grupos['fora do banco'].append(id_)
            continue
        if id_ in combinadas:
            grupos['ANTES | DEPOIS num quadro só (--consertar)'].append(id_)
        if not b.get('previa_path'):
            grupos['sem prévia na Central'].append(id_)
        elif b.get('previa_hash') != i['hash']:
            grupos['prévia de versão antiga na Central (código mudou)'].append(id_)
        else:
            continue
        if man.get(id_) == i['hash']:
            grupos['renderizada neste PC e não enviada (--previas)'].append(id_)
        else:
            grupos['falta render (catalogo.bat)'].append(id_)
    total = sum(1 for i in cat if tem_previa(i))
    ruins = {x for k, v in grupos.items() for x in v}
    print(f'{total} item(ns) com prévia no projeto · {total - len(ruins)} em dia na Central · {len(ruins)} com pendência')
    for k, v in grupos.items():
        if v:
            print(f'\n## {k}: {len(v)}')
            print('  ' + ' '.join(sorted(v)))
    falta = sorted(set(grupos['falta render (catalogo.bat)']))
    if falta:
        print('\nRenderizar:  ferramentas\\catalogo.bat ' + ' '.join(falta))
    if ruins:
        print('Enviar:      python plataforma/scripts/catalogo_central.py --previas')
    if grupos['ANTES | DEPOIS num quadro só (--consertar)']:
        print('Separar:     python plataforma/scripts/catalogo_central.py --consertar')
    sys.exit(1 if ruins else 0)


def baixar(url, cab, chave, dst):
    r = urllib.request.Request(f'{url}/storage/v1/object/catalogo/{urllib.parse.quote(chave)}', headers=cab)
    with urllib.request.urlopen(r, timeout=120) as resp:
        dst.write_bytes(resp.read())


def consertar():
    """Prévias antigas do render final (ANTES | DEPOIS num quadro só) → prévia atual sozinha (a do solo/) + a anterior sozinha
    em anteriores/ (recortada da metade ANTES do quadro, se ela existia e ainda não há anterior guardada)."""
    url, cab = env()
    banco = itens_banco(url, cab)
    tmp = OUT / 'consertar'
    tmp.mkdir(parents=True, exist_ok=True)
    n = 0
    for o in listar_solo(url, cab):
        nome = o.get('name', '')
        id_, ext = nome.rsplit('.', 1)[0], '.' + nome.rsplit('.', 1)[-1]
        b = banco.get(id_)
        if not b or not b.get('previa_path') or not b.get('previa_hash'):
            continue
        junto, hv = b['previa_path'], b['previa_hash']
        try:
            if junto.startswith('solo/') or Path(junto).suffix != ext:
                continue
            # 1) a metade ANTES vira a anterior (só se ainda não há anterior guardada e se não era o painel vazio "não existia")
            ja = [x for x in req('POST', f'{url}/storage/v1/object/list/catalogo', cab, {'prefix': 'anteriores', 'search': id_ + '_v', 'limit': 5})
                  if x.get('name', '').startswith(id_ + '_v')]
            if not ja:
                q = tmp / ('junto' + ext)
                baixar(url, cab, junto, q)
                a = tmp / ('antes' + ext)
                corte = 'crop=360:640:0:48'
                saida = ['-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'] if ext == '.mp4' else ['-frames:v', '1', '-q:v', '3']
                r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(q), '-vf', corte, *saida, str(a)], capture_output=True, text=True)
                vazio = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(q), '-vf', corte + ',signalstats,metadata=print:key=lavfi.signalstats.YMAX', '-frames:v', '1', '-f', 'null', '-'],
                                       capture_output=True, text=True)
                ymax = [float(l.split('=')[1]) for l in vazio.stderr.splitlines() + vazio.stdout.splitlines() if 'YMAX=' in l]
                if r.returncode == 0 and a.exists() and not (ymax and ymax[0] < 40):   # painel "não existia" é liso e escuro
                    v = max((b.get('versao') or 1) - 1, 0)
                    req('POST', f'{url}/storage/v1/object/catalogo/{urllib.parse.quote(f"anteriores/{id_}_v{v}_antes{ext}")}', cab, a.read_bytes(),
                        TIPOS[ext], {'x-upsert': 'true'})
            # 2) a prévia sozinha (solo/) vira a prévia atual, em caminho novo (o cache não serve a velha)
            novo = f'{id_}-{hv}-s{ext}'
            req('POST', f'{url}/storage/v1/object/copy', cab, {'bucketId': 'catalogo', 'sourceKey': nome if '/' in nome else f'solo/{nome}', 'destinationKey': novo})
            req('PATCH', f'{url}/rest/v1/catalogo_itens?id=eq.{urllib.parse.quote(id_)}', cab, {'previa_path': novo}, extra={'Prefer': 'return=minimal'})
            req('DELETE', f'{url}/storage/v1/object/catalogo', cab, {'prefixes': [junto, f'solo/{nome}']})
            n += 1
            print('separado:', id_)
        except Exception as ex:
            print(f'ERRO em {id_}: {ex.__class__.__name__} {getattr(ex, "read", lambda: b"")()[:200]!r}')
    shutil.rmtree(tmp, ignore_errors=True)
    print(f'{n} prévia(s) separada(s)')


def pendencias():
    """O que fazer, por etapa: anotadas (corrigir o código), sem render (rodar catalogo.bat + --previas), para conferir (Jose olha)."""
    url, cab = env()
    notas = req('GET', f'{url}/rest/v1/catalogo_notas?estado=neq.resolvida&select=item_id,versao,nota,tempo,autor_nome,estado&order=item_id,criado_em', cab)
    if not notas:
        print('Nenhuma anotação aberta.')
        return
    for estado, titulo in (('anotada', 'CORRIGIR NO CÓDIGO'), ('sem render', 'FALTA RENDER (catalogo.bat e --previas)'),
                           ('para conferir', 'PARA O JOSE CONFERIR NA CENTRAL')):
        lista = [n for n in notas if n['estado'] == estado]
        if not lista:
            continue
        print(f'\n## {titulo}: {len(lista)} anotação(ões) em {len({n["item_id"] for n in lista})} item(ns)')
        for n in lista:
            t = f" [{n['tempo']}s]" if n['tempo'] is not None else ''
            print(f"- {n['item_id']} (v{n['versao']}){t} — {n['autor_nome']}: {n['nota']}")


def resolver(ids):
    url, cab = env()
    lista = ','.join('"%s"' % i for i in ids)
    req('PATCH', f'{url}/rest/v1/catalogo_revisoes?decisao=eq.corrigir&resolvida=eq.false&item_id=in.({urllib.parse.quote(lista, safe=",")})',
        cab, {'resolvida': True}, extra={'Prefer': 'return=minimal'})
    print('marcadas como feitas:', ', '.join(ids))


def nichos():
    """Cenário → nichos/usos marcados pelo Jose na Central. Grava canal/cenarios-nichos.json (lido por ferramentas/cenario_para.py) e .md (gerado)."""
    url, cab = env()
    linhas = req('GET', f'{url}/rest/v1/cenario_nichos?select=item_id,nichos&order=item_id', cab)
    mapa = {r['item_id'].removeprefix('cenario.'): sorted(r['nichos']) for r in linhas if r['nichos']}
    canal = RAIZ / 'canal'
    (canal / 'cenarios-nichos.json').write_text(json.dumps(mapa, ensure_ascii=False, indent=1, sort_keys=True) + '\n', encoding='utf-8')
    por = {}
    for c, ns in mapa.items():
        for n in ns:
            por.setdefault(n, []).append(c)
    md = ['# Cenários por nicho/uso', '',
          'GERADO por `python plataforma/scripts/catalogo_central.py --nichos` a partir da Central (Mapas). Não editar à mão: o Jose muda na Central.',
          'Regra (CLAUDE.md 12): vídeo novo usa o cenário do nicho; sem cenário adaptado, lugar mais próximo ou novo com malha do jogo, registrado (não para o vídeo).', '',
          '| nicho/uso | cenários |', '|---|---|']
    md += [f'| {n} | {", ".join(f"`{c}`" for c in sorted(cs))} |' for n, cs in sorted(por.items())]
    (canal / 'cenarios-nichos.md').write_text('\n'.join(md) + '\n', encoding='utf-8')
    print(f'{len(mapa)} cenário(s), {len(por)} nicho(s) -> canal/cenarios-nichos.json e .md')


# anotações que mudam o móvel 3D (catalogo-tags.ts: etiqueta "Forma 3D" e os erros comuns dela e o de textura esticada)
ERROS_3D = ('formato 3d errado', 'peça pela metade', 'textura esticada')


def ler_ajuste3d(nota):
    """'[Forma 3D] Formato 3D errado tipo=cama2 h=0,6' -> {'todos': True, 'tipo': 'cama2', 'medidas': {'h': 0.6}}; nada a fazer -> {}."""
    t = nota.lower()
    aj = {}
    if t.startswith('[forma 3d]') or any(e in t for e in ERROS_3D):
        aj['todos'] = True
    if m := re.search(r'\btipo\s*=\s*(\w+)', t):
        aj['tipo'] = m.group(1)
    med = {k: float(v.replace(',', '.')) for k, v in re.findall(r'\b([a-z]{1,3})\s*=\s*(-?\d+(?:[.,]\d+)?)\b', t)}
    if med:
        aj['medidas'] = med
    return aj


def ajustes3d():
    """Anotações abertas de móveis (movel.<sprite>) -> projeto/catalogo/ajustes3d.json {sprite: {todos?, tipo?, medidas?}}."""
    url, cab = env()
    notas = req('GET', f'{url}/rest/v1/catalogo_notas?estado=neq.resolvida&item_id=like.movel.*&select=item_id,nota&order=criado_em', cab)
    out = {}
    for n in notas:
        aj = ler_ajuste3d(n['nota'] or '')
        if aj:
            a = out.setdefault(n['item_id'].removeprefix('movel.'), {})
            a.update({k: v for k, v in aj.items() if k != 'medidas'})
            a.setdefault('medidas', {}).update(aj.get('medidas', {}))
            if not a['medidas']:
                del a['medidas']
    (RAIZ / 'projeto' / 'catalogo' / 'ajustes3d.json').write_text(json.dumps(out, ensure_ascii=False, indent=1, sort_keys=True) + '\n', encoding='utf-8')
    print(f'{len(out)} móvel(is) com ajuste 3D -> projeto/catalogo/ajustes3d.json')


VOZ = re.compile(r'^\[voz\]\s*(voz\.[\w-]+|nenhuma)', re.I)


def aplicar_vozes(dados, pedidos):
    """pedidos: [(personagem, 'voz.x' | 'nenhuma')] na ordem em que foram feitos (o último vale). Muda dados['vozes'][*]['personagens']."""
    ids = {v['id'] for v in dados['vozes']}
    final = {}
    for pid, voz in pedidos:
        if voz == 'nenhuma' or voz.removeprefix('voz.') in ids:
            final[pid] = voz
    for pid, voz in final.items():
        for v in dados['vozes']:
            lista = [p for p in v.get('personagens', []) if p != pid]
            if voz != 'nenhuma' and v['id'] == voz.removeprefix('voz.'):
                lista.append(pid)
            v['personagens'] = sorted(lista)
    return final


def vozes():
    """Anotações abertas "[Voz] voz.<id>" dos personagens -> canal/vozes.json (personagens) e resolve essas anotações."""
    url, cab = env()
    notas = req('GET', f'{url}/rest/v1/catalogo_notas?estado=neq.resolvida&item_id=like.personagem.*&select=id,item_id,nota&order=criado_em', cab)
    pedidos, ids = [], []
    for n in notas:
        if m := VOZ.match((n['nota'] or '').strip()):
            pedidos.append((n['item_id'], m.group(1).lower()))
            ids.append(n['id'])
    if not pedidos:
        print('Nenhum pedido de voz aberto.')
        return
    arq = RAIZ / 'canal' / 'vozes.json'
    dados = json.loads(arq.read_text(encoding='utf-8'))
    final = aplicar_vozes(dados, pedidos)
    arq.write_text(json.dumps(dados, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    for pid, voz in final.items():
        print(f'{pid} -> {voz}')
    lista = ','.join('"%s"' % i for i in ids)
    req('PATCH', f'{url}/rest/v1/catalogo_revisoes?id=in.({urllib.parse.quote(lista, safe=",")})', cab, {'resolvida': True}, extra={'Prefer': 'return=minimal'})
    print(f'{len(ids)} anotação(ões) [Voz] resolvidas. Agora: python projeto/pipeline/catalogo.py --gerar, commit e PR.')


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--previas' in a:
        previas()
    elif '--conferir' in a:
        conferir()
    elif '--consertar' in a:
        consertar()
    elif '--pendencias' in a:
        pendencias()
    elif '--nichos' in a:
        nichos()
    elif '--ajustes3d' in a:
        ajustes3d()
    elif '--vozes' in a:
        vozes()
    elif '--resolver' in a:
        resolver([x for x in a if not x.startswith('--')])
    else:
        print(__doc__)
