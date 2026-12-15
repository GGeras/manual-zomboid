#!/usr/bin/env python3
"""add_marcas.py — ferimento, curativo, sangue e dano no corpo ORIGINAIS do jogo (regra 14) para o catálogo, como marca pintada no corpo.
No jogo são clothingItems só de textura (media/clothing/clothingItems/Wound_*, Bandage_*, ZedDmg_*.xml: m_BaseTextures/textureChoices em
media/textures/BodyDmg, no mesmo mapa de UV do corpo) e as máscaras de sangue por parte do corpo (media/textures/BloodTextures) e de
esconder o corpo sob a roupa (media/textures/Body/Masks). Nada é redesenhado: o PNG do jogo entra como está (data URI).

Grupos (um lote cada, assets/pz/marcas/<grupo>.js = {mesh, tex}, o mesmo formato do PZ.addModelos):
  ferimento  Wound_<parte>_<Bite|Scratch|Laceration>_<Male|Female> (60 xml) + as texturas de coxa, canela e pé que o jogo traz sem clothingItem
  curativo   Bandage_<parte> e Bandage_<parte>_Blood (34 xml); o da cabeça é malha (models_X/Static/Clothes/M|F_HeadBandage.x, osso Bip01_Head)
  zeddmg     ZedDmg_* (74 xml; item com várias m_BaseTextures = variantes, o jogo sorteia uma)
  sangue     BloodMask<parte> (18) × BloodOverlay (sangue) e × GrimeOverlay (sujeira) + BloodOverlayWeapon/Mask (arma: só a textura)
  mascara    Body/Masks (15): regiões do corpo que a roupa de malha esconde
Índice: assets/pz/marcas/_index.js = { id: { g, nome, tipo, parte, parteNome, camada, tex|mascara|sobrepor|malha, arq, item } } + ALIAS (nome do
clothingItem do jogo -> id). Nomes PT-BR só de lua/shared/Translate/PTBR (IG_UI.json); sem tradução no jogo = nome do arquivo do jogo.
"parte" dos ZedDmg é medida: a máscara BloodMask do jogo que mais cobre a textura. Quem usa: projeto/extra/marcas.js (aplicarMarca).

Uso (de projeto/): python -X utf8 pipeline/pz/add_marcas.py "<...>/ProjectZomboid/media" [--listar] [--so grupo,grupo] [--refazer]
Só acrescenta o que falta; --refazer refaz os grupos pedidos; --listar não grava."""
import os, re, sys, json, base64
sys.path.insert(0, os.path.dirname(__file__))
HERE = os.path.dirname(os.path.abspath(__file__)); DIR = os.path.join(HERE, '..', '..', 'assets', 'pz', 'marcas')
MEDIA_PADRAO = 'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media'
GRUPOS = ['ferimento', 'curativo', 'zeddmg', 'sangue', 'mascara']
# parte do corpo: slug do id -> chave do nome em Translate/PTBR/IG_UI.json (IGUI_health_*)
PARTE = {'abdomen': 'Lower_Torso', 'torax': 'Upper_Torso', 'virilha': 'Groin', 'cabeca': 'Head', 'pescoco': 'Neck', 'costas': 'Back',
         'mao_e': 'Left_Hand', 'mao_d': 'Right_Hand', 'antebraco_e': 'Left_Forearm', 'antebraco_d': 'Right_Forearm', 'braco_e': 'Left_Upper_Arm', 'braco_d': 'Right_Upper_Arm',
         'coxa_e': 'Left_Thigh', 'coxa_d': 'Right_Thigh', 'canela_e': 'Left_Shin', 'canela_d': 'Right_Shin', 'pe_e': 'Left_Foot', 'pe_d': 'Right_Foot'}
# sufixo da textura em textures/BodyDmg (malebody01_bites_<sufixo>) -> parte
TEX_PARTE = {'abdomen': 'abdomen', 'chest': 'torax', 'groin': 'virilha', 'head': 'cabeca', 'neck': 'pescoco', 'left_hand': 'mao_e', 'right_hand': 'mao_d',
             'lower_left_arm': 'antebraco_e', 'lower_right_arm': 'antebraco_d', 'upper_left_arm': 'braco_e', 'upper_right_arm': 'braco_d',
             'left_thigh': 'coxa_e', 'right_thigh': 'coxa_d', 'left_calf': 'canela_e', 'right_calf': 'canela_d', 'left_foot': 'pe_e', 'right_foot': 'pe_d'}
# BloodTextures/BloodMask<sufixo>.png -> parte
MASK_PARTE = {'Back': 'costas', 'Chest': 'torax', 'Stomach': 'abdomen', 'Groin': 'virilha', 'Head': 'cabeca', 'Neck': 'pescoco', 'HandL': 'mao_e', 'HandR': 'mao_d',
              'LArmL': 'antebraco_e', 'LArmR': 'antebraco_d', 'UArmL': 'braco_e', 'UArmR': 'braco_d', 'ULegL': 'coxa_e', 'ULegR': 'coxa_d',
              'LLegL': 'canela_e', 'LLegR': 'canela_d', 'FootL': 'pe_e', 'FootR': 'pe_d'}
# tipo do ferimento: pasta da textura -> (slug, chave IGUI_health_*); no jogo (EN) Bite, Scratch e Laceration (= IGUI_health_Cut)
TIPO = {'bites': ('mordida', 'Bite'), 'scratches': ('arranhao', 'Scratch'), 'lacerations': ('laceracao', 'Cut')}

_ler = lambda p: json.loads(open(p, encoding='utf8').read().split('export default', 1)[1].split(';\nexport const ALIAS', 1)[0].rsplit(';', 1)[0]) if os.path.exists(p) else None


def uri(p): return 'data:image/png;base64,' + base64.b64encode(open(p, 'rb').read()).decode()


def achar(pasta, nome):
    """arquivo da pasta sem diferenciar maiúsculas (o xml escreve tudo minúsculo) -> nome real."""
    alvo = nome.lower() + '.png'
    return next((f for f in os.listdir(pasta) if f.lower() == alvo), None)


class Lotes:
    def __init__(s, media, refazer, so):
        s.media, s.refazer, s.so = media, refazer, so; s.tex = {}; s.mesh = {}; s.idx = {}; s.alias = {}; s.novos = []; s.falhas = []
        for g in GRUPOS:
            d = None if (refazer and g in so) else _ler(os.path.join(DIR, g + '.js')); s.tex[g] = (d or {}).get('tex', {}); s.mesh[g] = (d or {}).get('mesh', {})
        I = _ler(os.path.join(DIR, '_index.js')) or {}
        s.idx = {k: v for k, v in I.items() if not (refazer and v['g'] in so)}
        p = os.path.join(DIR, '_index.js')
        if os.path.exists(p) and 'export const ALIAS = ' in open(p, encoding='utf8').read():
            A = json.loads(open(p, encoding='utf8').read().split('export const ALIAS = ', 1)[1].rsplit(';', 1)[0]); s.alias = {k: v for k, v in A.items() if v in s.idx}
        s.T = {}
        for f in ('IG_UI.json',):
            try: s.T.update(json.load(open(os.path.join(media, 'lua', 'shared', 'Translate', 'PTBR', f), encoding='utf-8-sig')))
            except Exception as e: print('aviso: sem tradução', f, e)

    def t(s, chave): return s.T.get(chave)
    def parte_nome(s, p): return s.t('IGUI_health_' + PARTE[p]) if p in PARTE else None

    def textura(s, g, sub, nome):
        """põe textures/<sub>/<nome>.png no lote g; devolve (chave, caminho relativo do jogo) ou None."""
        pasta = os.path.join(s.media, 'textures', *sub.split('/')); f = achar(pasta, nome)
        if not f: return None
        k = (sub + '/' + f[:-4]).lower()
        if k not in s.tex[g]: s.tex[g][k] = uri(os.path.join(pasta, f))
        return k, 'textures/' + sub + '/' + f

    def poe(s, id_, e, itens=()):
        for it in itens: s.alias[it] = id_
        if id_ in s.idx: return
        s.idx[id_] = e; s.novos.append(id_)

    def salva(s):
        os.makedirs(DIR, exist_ok=True)
        for g in GRUPOS:
            if not s.tex[g] and not s.mesh[g]: continue
            open(os.path.join(DIR, g + '.js'), 'w', encoding='utf8', newline='\n').write(
                '// gerado por pipeline/pz/add_marcas.py — texturas e malhas ORIGINAIS do jogo (não editar à mão)\nexport default ' + json.dumps({'mesh': s.mesh[g], 'tex': s.tex[g]}, ensure_ascii=False, separators=(',', ':')) + ';\n')
        I = dict(sorted(s.idx.items())); A = dict(sorted(s.alias.items()))
        open(os.path.join(DIR, '_index.js'), 'w', encoding='utf8', newline='\n').write(
            '// gerado por pipeline/pz/add_marcas.py — índice das marcas do corpo (ferimento, curativo, zeddmg, sangue, mascara); não editar à mão\nexport default ' +
            '{\n' + ',\n'.join(json.dumps(k, ensure_ascii=False) + ':' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) for k, v in I.items()) + '\n};\nexport const ALIAS = ' + json.dumps(A, ensure_ascii=False, separators=(',', ':')) + ';\n')


def xml_tex(media, f):
    """clothingItem -> (lista de texturas bodydmg sem pasta, m_MaleModel, m_FemaleModel, m_AttachBone)."""
    t = open(os.path.join(media, 'clothing', 'clothingItems', f), encoding='utf-8-sig', errors='ignore').read()
    tx = [c.strip().replace('\\', '/').split('/')[-1] for c in re.findall(r'<(?:m_BaseTextures|textureChoices)>([^<]+)<', t)]
    g = lambda tag: (re.search(r'<%s>([^<]*)<' % tag, t) or [None, ''])[1].strip().replace('\\', '/')
    return tx, g('m_MaleModel'), g('m_FemaleModel'), g('m_AttachBone')


def ferimento(L, itens):
    pasta = os.path.join(L.media, 'textures', 'BodyDmg'); usados = {}
    for f in itens:   # texturas que algum Wound_*.xml usa -> nome do item
        for tx in xml_tex(L.media, f)[0]: usados[tx.lower()] = f[:-4]
    for f in sorted(os.listdir(pasta)):
        m = re.match(r'(?i)malebody01_(bites|scratches|lacerations)_(\w+)\.png$', f)
        if not m: continue
        tp, suf = m.group(1).lower(), m.group(2).lower(); p = TEX_PARTE.get(suf)
        if not p: L.falhas.append((f, 'parte do corpo desconhecida')); continue
        slug, chave = TIPO[tp]; id_ = 'ferimento.%s_%s' % (slug, p); tex = {}; arq = {}; item = {}
        for sx, pre in (('M', 'malebody01'), ('F', 'femalebody01')):
            r = L.textura('ferimento', 'BodyDmg', '%s_%s_%s' % (pre, tp, suf))
            if not r: L.falhas.append((id_, 'sem textura ' + pre)); continue
            tex[sx] = [r[0]]; arq[sx] = r[1]; it = usados.get(r[0].split('/')[-1])
            if it: item[sx] = it
        nt, npt = L.t('IGUI_health_' + chave), L.parte_nome(p)
        e = {'g': 'ferimento', 'nome': '%s: %s' % (nt, npt) if nt and npt else f[:-4], 'tipo': slug, 'parte': p, 'parteNome': npt, 'camada': 'sob', 'tex': tex, 'arq': arq}
        if item: e['item'] = item
        else: e['semItem'] = True   # o jogo traz a textura mas nenhum clothingItem a usa (coxa, canela, pé)
        L.poe(id_, e, item.values())


def curativo(L, itens):
    import convert
    for f in itens:
        it = f[:-4]; tx, mm, fm, osso = xml_tex(L.media, f)
        m = re.match(r'(?i)malebody01_bandages_(\w+?)(_blood)?$', tx[0]) if tx else None
        p = TEX_PARTE.get(m.group(1).lower()) if m else None
        if not p: L.falhas.append((it, 'textura/parte não reconhecida')); continue
        sangue = bool(m.group(2)); id_ = 'curativo.' + p + ('_sangue' if sangue else '')
        r = L.textura('curativo', 'BodyDmg', tx[0])
        if not r: L.falhas.append((it, 'sem textura ' + tx[0])); continue
        nb, npt, ns = L.t('IGUI_health_Bandaged'), L.parte_nome(p), L.t('IGUI_GeneralDebug_Blood')
        e = {'g': 'curativo', 'nome': ('%s: %s' % (nb, npt) + (' (%s)' % ns if sangue and ns else '')) if nb and npt else it, 'tipo': 'curativo_sangue' if sangue else 'curativo',
             'parte': p, 'parteNome': npt, 'camada': 'sob', 'tex': {'M': [r[0]], 'F': [r[0]]}, 'arq': {'M': r[1], 'F': r[1]}, 'item': {'M': it, 'F': it}}
        if mm:   # curativo da cabeça: malha estática do jogo presa no osso (como chapéu)
            e['malha'] = {}; e['osso'] = osso or 'Bip01_Head'; e['arqMalha'] = {}; e.pop('camada')
            for sx, rel in (('M', mm), ('F', fm or mm)):
                rel = rel[6:] if rel.lower().startswith('media/') else rel; px = os.path.join(L.media, rel)
                if not os.path.exists(px): px = next((px + x for x in ('.x', '.X') if os.path.exists(px + x)), px)
                k = 'marca_' + os.path.splitext(os.path.basename(px))[0].lower()
                if k not in L.mesh['curativo']:
                    try: d = convert.mesh(px, static=True)
                    except Exception as ex: L.falhas.append((it, 'malha %s: %s' % (rel, ex))); continue
                    L.mesh['curativo'][k] = {'pos': d['pos'], 'nrm': d.get('nrm'), 'uv': d['uv'], 'idx': d['idx'], 'frame': d['frame']}
                e['malha'][sx] = k; e['arqMalha'][sx] = rel
        L.poe(id_, e, [it]); L.alias.setdefault(it.replace('_Blood', '_Sujo'), id_) if sangue else None


def _alfa(p):
    from PIL import Image
    import numpy as np
    return np.asarray(Image.open(p).convert('RGBA').resize((256, 256)))[..., 3].astype('float32') / 255


def zeddmg(L, itens):
    bt = os.path.join(L.media, 'textures', 'BloodTextures'); MK = None
    for f in itens:
        it = f[:-4]; id_ = 'zeddmg.' + it[7:].lower(); tx = xml_tex(L.media, f)[0]; ks = []; arqs = []
        for n in tx:
            r = L.textura('zeddmg', 'BodyDmg', n)
            if r: ks.append(r[0]); arqs.append(r[1])
            else: L.falhas.append((it, 'sem textura ' + n))
        if not ks: continue
        if id_ in L.idx: L.alias[it] = id_; continue
        if MK is None: MK = {p: _alfa(os.path.join(bt, 'BloodMask%s.png' % s)) for s, p in MASK_PARTE.items()}
        a = sum(_alfa(os.path.join(L.media, x)) for x in arqs); cob = {p: float((a * m).sum()) for p, m in MK.items()}; p = max(cob, key=cob.get) if max(cob.values()) > 0 else None
        L.poe(id_, {'g': 'zeddmg', 'nome': it, 'tipo': 'zeddmg', 'parte': p, 'parteNome': L.parte_nome(p) if p else None, 'camada': 'sobre',
                    'tex': {'M': ks, 'F': ks}, 'arq': {'M': arqs, 'F': arqs}, 'item': {'M': it, 'F': it}}, [it])


def sangue(L):
    ov = L.textura('sangue', 'BloodTextures', 'BloodOverlay'); gr = L.textura('sangue', 'BloodTextures', 'GrimeOverlay')
    ns, nd = L.t('IGUI_GeneralDebug_Blood'), L.t('IGUI_ClothingName_Dirty')
    for suf, p in MASK_PARTE.items():
        r = L.textura('sangue', 'BloodTextures', 'BloodMask' + suf)
        if not r: L.falhas.append(('BloodMask' + suf, 'sem textura')); continue
        npt = L.parte_nome(p)
        for pre, o, n, tp in (('sangue', ov, ns, 'sangue'), ('sujeira', gr, nd, 'sujeira')):
            if o: L.poe('%s.%s' % (pre, p), {'g': 'sangue', 'nome': '%s: %s' % (n, npt) if n and npt else 'BloodMask' + suf, 'tipo': tp, 'parte': p, 'parteNome': npt, 'camada': 'sobre',
                                             'mascara': r[0], 'sobrepor': o[0], 'arq': [r[1], o[1]]})
    a = L.textura('sangue', 'BloodTextures', 'BloodOverlayWeapon'); b = L.textura('sangue', 'BloodTextures', 'BloodOverlayWeaponMask')
    if a and b: L.poe('sangue.arma', {'g': 'sangue', 'nome': 'BloodOverlayWeapon', 'tipo': 'sangue_arma', 'parte': None, 'parteNome': None, 'alvo': 'arma', 'mascara': b[0], 'sobrepor': a[0], 'arq': [b[1], a[1]]})


def mascara(L):
    pasta = os.path.join(L.media, 'textures', 'Body', 'Masks')
    if not os.path.isdir(pasta): print('aviso: textures/Body/Masks não existe'); return
    for f in sorted(os.listdir(pasta)):
        if not f.lower().endswith('.png'): continue
        r = L.textura('mascara', 'Body/Masks', f[:-4])
        L.poe('mascara.' + f[:-4].lower(), {'g': 'mascara', 'nome': 'Body/Masks/' + f[:-4], 'tipo': 'mascara', 'parte': None, 'parteNome': None, 'camada': 'recorte', 'mascara': r[0], 'arq': [r[1]]})


if __name__ == '__main__':
    a = sys.argv[1:]; refazer = '--refazer' in a; listar = '--listar' in a
    so = a[a.index('--so') + 1].split(',') if '--so' in a else GRUPOS
    pos = [x for i, x in enumerate(a) if not x.startswith('--') and (i == 0 or a[i - 1] != '--so')]; media = pos[0] if pos else MEDIA_PADRAO
    ruim = [g for g in so if g not in GRUPOS]
    if ruim: sys.exit('grupo desconhecido: %s (use %s)' % (ruim, ', '.join(GRUPOS)))
    L = Lotes(media, refazer, so); X = sorted(os.listdir(os.path.join(media, 'clothing', 'clothingItems')))
    if 'ferimento' in so: ferimento(L, [f for f in X if f.startswith('Wound_')])
    if 'curativo' in so: curativo(L, [f for f in X if f.startswith('Bandage_')])
    if 'zeddmg' in so: zeddmg(L, [f for f in X if f.startswith('ZedDmg_')])
    if 'sangue' in so: sangue(L)
    if 'mascara' in so: mascara(L)
    for g in GRUPOS:
        ids = [k for k, v in L.idx.items() if v['g'] == g]
        print('%-10s %3d marcas, %3d texturas, %d malhas' % (g, len(ids), len(L.tex[g]), len(L.mesh[g])))
        if listar: [print('   ', k, '|', L.idx[k]['nome'], '|', L.idx[k].get('parte')) for k in sorted(ids)]
    print('novas:', len(L.novos), '| total:', len(L.idx), '| nomes do jogo (ALIAS):', len(L.alias))
    for k, m in L.falhas: print('FORA:', k, '—', m)
    if not listar: L.salva(); print('gravado em', os.path.normpath(DIR))
