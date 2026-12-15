#!/usr/bin/env python3
"""add_cabelos.py — TODOS os cabelos e barbas ORIGINAIS do jogo (regra 14) que ainda faltam no catálogo.
Fonte: media/models_X/Skinned/Hair/{Bob,M,Kate,F}_Hair_*.x e Skinned/Beards/Bob_Beard_*.x (malha com pele, presa ao osso
Bip01_Head, igual às de assets/pz/models.js), media/hairStyles/hairStyles.xml e beardStyles.xml (estilo -> malha, textura,
nível) e lua/shared/Translate/PTBR/IG_UI.json (IGUI_Hair_<estilo> / IGUI_Beard_<estilo> = nome PT-BR do jogo).

Saída (arquivos só desta frente):
  assets/pz/itens/Cabelo.js  = {mesh: {<chave>: malha com pele}, tex: {<textura>: png do jogo}}  -> PZ.addModelos()
  assets/pz/cabelos.js       = índice {estilos: {M, F}, barbas, malhas, texturas}  (estilo -> malha / sexo / nome PT-BR)

Chaves (mesmo padrão das que já existem em models.js, que o humanPZ lê como `${sexo}_hair_${o.hair}`):
  Bob_Hair_X.x  -> M_hair_x        Kate_Hair_X.x -> F_hair_x        Bob_Beard_X.x -> M_beard_x
  M_Hair_X.x    -> M_hair_m_x      F_Hair_X.x    -> F_hair_f_x      (só quando a malha é DIFERENTE da Bob_/Kate_ de mesmo
                                                                     nome; igual = fica só o apelido no índice, campo `igual`)
Malha que já está em models.js não é refeita (só entra no índice, lote 'models'). Só acrescenta o que falta.

Uso (de projeto/): python -X utf8 pipeline/pz/add_cabelos.py ["<...>/ProjectZomboid/media"] [--listar] [--so chave,chave] [--refazer]
  --listar   só mostra estilos e arquivos do jogo e o que falta (não converte nem grava)
  --so       converte só essas chaves (ex.: --so M_hair_fabian,M_beard_long)
  --refazer  refaz as malhas do lote Cabelo.js (as de models.js nunca)"""
import os, sys, re, json, base64, hashlib
sys.path.insert(0, os.path.dirname(__file__)); import convert
HERE = os.path.dirname(os.path.abspath(__file__)); PZ = os.path.join(HERE, '..', '..', 'assets', 'pz')
LOTE = os.path.join(PZ, 'itens', 'Cabelo.js'); INDICE = os.path.join(PZ, 'cabelos.js')
MEDIA_PADRAO = 'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media'
_ler = lambda p: json.loads(open(p, encoding='utf8').read().split('export default', 1)[1].rsplit(';', 1)[0]) if os.path.exists(p) else None
PREF = {'bob': ('M', 'M_hair_'), 'kate': ('F', 'F_hair_'), 'm': ('M', 'M_hair_m_'), 'f': ('F', 'F_hair_f_')}
GEMEO = {'m': 'bob', 'f': 'kate'}


def chave_de(base):
    """nome do arquivo (sem .x, qualquer caixa) -> (chave, sexo, tipo) ou None se não é cabelo/barba."""
    m = re.match(r'^(bob|kate|m|f)_hair_(\w+)$', base, re.I)
    if m: s, p = PREF[m.group(1).lower()]; return p + m.group(2).lower(), s, 'cabelo'
    m = re.match(r'^bob_beard_(\w+)$', base, re.I)
    return ('M_beard_' + m.group(1).lower(), 'M', 'barba') if m else None


def assinatura(d):
    """malha (ou lista de partes) -> hash da geometria com pele, para saber se M_/F_ é a mesma malha da Bob_/Kate_."""
    P = d if isinstance(d, list) else [d]
    r = lambda a, n: [round(x, n) for x in a or []]
    return hashlib.md5(json.dumps([[r(q['pos'], 3), r(q.get('uv'), 3), q['idx'], q.get('bones'), q.get('si'), r(q.get('sw'), 2)] for q in P]).encode()).hexdigest()[:12]


def estilos_xml(p, tags):
    t = open(p, encoding='utf-8-sig').read(); out = []
    for tag, b in re.findall(r'<(%s)>(.*?)</\1>' % '|'.join(tags), t, re.S):
        g = lambda k: ((re.search(r'<%s>(.*?)</%s>' % (k, k), b) or [0, ''])[1]).strip()
        out.append({'tag': tag, 'estilo': g('name'), 'model': re.split(r'[\\/]', g('model'))[-1].lower(), 'tex': g('texture'), 'nivel': int(g('level') or 0),
                    'naoEscolhe': g('noChoose') == 'true', 'preso': g('attachedHair') == 'true', 'apara': re.findall(r'<trimChoices>(.*?)</trimChoices>', b)})
    return out


def tris(d): return sum(len(q['idx']) for q in (d if isinstance(d, list) else [d])) // 3


if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('--')]; so = None
    if '--so' in sys.argv: so = set(sys.argv[sys.argv.index('--so') + 1].split(',')); a = [x for x in a if x != sys.argv[sys.argv.index('--so') + 1]]
    media = (a[0] if a else MEDIA_PADRAO).rstrip('/\\'); listar = '--listar' in sys.argv; refazer = '--refazer' in sys.argv
    MX = os.path.join(media, 'models_X', 'Skinned')
    # ---- o que o jogo tem
    arquivos = {}; fora = []                                    # chave -> {arquivo, sexo, tipo, base}
    for pasta in ('Hair', 'Beards'):
        for f in sorted(os.listdir(os.path.join(MX, pasta))):
            if not f.lower().endswith('.x'): continue
            c = chave_de(f[:-2])
            if c: arquivos[c[0]] = {'arquivo': 'Skinned/%s/%s' % (pasta, f), 'sexo': c[1], 'tipo': c[2], 'base': f[:-2].lower()}
            else: fora.append('Skinned/%s/%s' % (pasta, f))
    por_base = {v['base']: k for k, v in arquivos.items()}
    try: tr = json.load(open(os.path.join(media, 'lua', 'shared', 'Translate', 'PTBR', 'IG_UI.json'), encoding='utf-8-sig'))
    except Exception: tr = dict(re.findall(r'"(IGUI_(?:Hair|Beard)_\w+)"\s*:\s*"(.*?)"', open(os.path.join(media, 'lua', 'shared', 'Translate', 'PTBR', 'IG_UI.json'), encoding='utf-8-sig').read()))
    hs = estilos_xml(os.path.join(media, 'hairStyles', 'hairStyles.xml'), ('male', 'female'))
    bs = estilos_xml(os.path.join(media, 'hairStyles', 'beardStyles.xml'), ('style',))
    # ---- o que o projeto já tem
    MODELS = set(re.findall(r'"([MF]_(?:hair|beard)_\w+)":\{"pos"', open(os.path.join(PZ, 'models.js'), encoding='utf8').read()))
    L = _ler(LOTE) or {'mesh': {}, 'tex': {}}; I = _ler(INDICE) or {}; MAL = I.get('malhas', {})
    if refazer: L['mesh'] = {k: v for k, v in L['mesh'].items() if so and k not in so}; MAL = {k: v for k, v in MAL.items() if (so and k not in so) or v.get('lote') == 'models'}
    falta = [k for k in arquivos if k not in MODELS and k not in MAL and (not so or k in so)]
    if listar:
        print('arquivos de cabelo/barba no jogo: %d | já em models.js: %d | no lote/índice: %d | faltam: %d' % (len(arquivos), len([k for k in arquivos if k in MODELS]), len([k for k in arquivos if k in MAL and k not in MODELS]), len(falta)))
        for e in hs + bs:
            k = por_base.get(e['model']); r = k
            while r and MAL.get(r, {}).get('igual'): r = MAL[r]['igual']          # apelido (M_/F_ igual à Bob_/Kate_) -> malha que vale
            print('  %-7s %-20s -> %-26s %-18s %s' % (e['tag'], e['estilo'], r or '(sem malha)', e['tex'], 'FALTA' if k in falta else ('(arquivo %s, malha igual)' % arquivos[k]['arquivo'].split('/')[-1] if r != k else '')))
        orfas = [e['estilo'] + ':' + e['model'] for e in hs + bs if e['model'] and e['model'] not in por_base]
        if orfas: print('ESTILO DO XML SEM ARQUIVO DE MALHA:', ', '.join(orfas))
        print('fora (não é cabelo nem barba):', ', '.join(fora)); sys.exit(0)
    # ---- converte o que falta (malha com pele, sem mexer em posição: fica presa ao osso da cabeça como as de models.js)
    cache = {}; falhas = []; novos = 0
    def malha(k):
        if k not in cache: cache[k] = convert.mesh(os.path.join(media, 'models_X', arquivos[k]['arquivo']))
        return cache[k]
    for k in falta:
        A = arquivos[k]
        try:
            d = malha(k); P = d if isinstance(d, list) else [d]
            if not all(q.get('bones') for q in P): falhas.append((k, 'malha sem pele')); continue
            info = {'arquivo': A['arquivo'], 'sexo': A['sexo'], 'tipo': A['tipo'], 'tris': tris(d), 'ossos': sorted({b for q in P for b in q['bones']})}
            pre = A['base'].split('_')[0]; g = por_base.get(GEMEO[pre] + A['base'][len(pre):]) if pre in GEMEO else None
            if g and assinatura(malha(g)) == assinatura(d): info['igual'] = g; info['lote'] = None      # mesma malha da Bob_/Kate_: só apelido
            else:
                for q in P: q.pop('tex', None)
                L['mesh'][k] = d; info['lote'] = 'Cabelo'; novos += 1
            MAL[k] = info; print('%-28s %-34s tris %5d  %s' % (k, A['arquivo'], info['tris'], ('= ' + g) if info.get('igual') else ','.join(info['ossos'])))
        except Exception as e: falhas.append((k, str(e)[:80]))
    for k in arquivos:                                           # as que já estavam em models.js entram no índice (sem refazer)
        if k in MODELS and k not in MAL: MAL[k] = {'arquivo': arquivos[k]['arquivo'], 'sexo': arquivos[k]['sexo'], 'tipo': arquivos[k]['tipo'], 'lote': 'models'}
    # ---- texturas dos estilos (as que tex.js ainda não tem)
    texjs = open(os.path.join(PZ, 'tex.js'), encoding='utf8').read(); TEXS = {}
    for e in hs + bs:
        t = e['tex'].lower()
        if not t or t in TEXS: continue
        em_tex = ('"%s":' % t) in texjs; png = os.path.join(media, 'textures', e['tex'] + '.png'); TEXS[t] = {'arquivo': 'textures/%s.png' % e['tex'], 'lote': 'tex' if em_tex else 'Cabelo'}
        if not em_tex and (t not in L['tex'] or refazer):
            if os.path.exists(png): L['tex'][t] = 'data:image/png;base64,' + base64.b64encode(open(png, 'rb').read()).decode(); print('textura', t, os.path.getsize(png), 'bytes')
            else: falhas.append((t, 'textura ausente: ' + png))
    # ---- índice: estilo do jogo -> malha (a do XML, já resolvido o apelido), textura, sexo, nome PT-BR
    def resolve(base):
        k = por_base.get(base)
        while k and MAL.get(k, {}).get('igual'): k = MAL[k]['igual']
        return k
    def entrada(e, pref):
        k = resolve(e['model']); m = MAL.get(k, {})
        d = {'malha': k if (k in MODELS or k in L['mesh']) else None, 'tex': e['tex'].lower(), 'nome': tr.get(pref + e['estilo']), 'nivel': e['nivel'], 'arquivo': arquivos[por_base[e['model']]]['arquivo'] if e['model'] in por_base else None}
        if d['malha']: d['hair'] = re.sub(r'^[MF]_(?:hair|beard)_', '', d['malha']); d['lote'] = 'models' if k in MODELS else 'Cabelo'
        if e['naoEscolhe']: d['naoEscolhe'] = True
        if e['preso']: d['preso'] = True
        if e['apara']: d['apara'] = e['apara']
        if e['model'] and not d['malha']: falhas.append((e['estilo'], 'estilo sem malha convertida: ' + e['model']))
        return d
    EST = {'M': {}, 'F': {}}
    for e in hs: EST['M' if e['tag'] == 'male' else 'F'][e['estilo']] = entrada(e, 'IGUI_Hair_')
    BAR = {e['estilo']: entrada(e, 'IGUI_Beard_') for e in bs}
    usados = {}
    for s, E in (('M', EST['M']), ('F', EST['F'])):
        for n, d in E.items():
            if d['malha']: usados.setdefault(d['malha'], []).append(s + ':' + n)
    for n, d in BAR.items():
        if d['malha']: usados.setdefault(d['malha'], []).append('barba:' + n)
    for k, m in MAL.items(): m['estilos'] = usados.get(k, [])
    I = {'fonte': 'media/hairStyles/hairStyles.xml + beardStyles.xml; models_X/Skinned/Hair e Beards; Translate/PTBR/IG_UI.json', 'estilos': EST, 'barbas': BAR, 'malhas': dict(sorted(MAL.items())), 'texturas': TEXS, 'fora': fora}
    if so and not refazer and not novos: print('nada novo')
    os.makedirs(os.path.dirname(LOTE), exist_ok=True)
    open(LOTE, 'w', encoding='utf8', newline='').write('export default ' + json.dumps(L, separators=(',', ':')) + ';\n')
    open(INDICE, 'w', encoding='utf8', newline='').write('// gerado por pipeline/pz/add_cabelos.py (não editar à mão)\nexport default ' + json.dumps(I, separators=(',', ':'), ensure_ascii=False) + ';\n')
    print('malhas novas no lote', novos, '| no lote', len(L['mesh']), '| apelidos', len([1 for m in MAL.values() if m.get('igual')]), '| em models.js', len([1 for m in MAL.values() if m.get('lote') == 'models']),
          '| estilos M', len(EST['M']), 'F', len(EST['F']), 'barbas', len(BAR), '| falhas', len(falhas))
    for k, m in falhas: print('  FALHA', k, m)
    print('fora (não é cabelo nem barba, %d): %s' % (len(fora), ', '.join(fora)))
