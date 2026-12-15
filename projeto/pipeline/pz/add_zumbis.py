#!/usr/bin/env python3
"""add_zumbis.py — zumbis vestidos pelos TRAJES do jogo (frente zumbis-trajes, regra 14: malha + textura originais).
Fonte: media/clothing/clothing.xml (outfits masculinos e femininos: m_items com probability, itemGUID e subItems) +
media/fileGuidTable.xml (guid -> clothingItems/<Item>.xml) + media/clothing/clothingItems/<Item>.xml (m_MaleModel/m_FemaleModel,
m_Static, m_AttachBone, m_Masks, m_MasksFolder, textureChoices, m_BaseTextures, m_AllowRandomTint/Hue, m_HatCategory) +
scripts/generated/items (ClothingItem -> BodyLocation) + lua/shared/NPCs/BodyLocations.lua (ordem de desenho) +
hairStyles/hairStyles.xml (cabelo alternativo sob chapéu).
Grava em assets/pz/zumbis/ (pasta própria da frente):
  _trajes.js         export default { <Traje>_<M|F>: { nome, sexo, top, calca, pecas: [{item, malha, textura, mascaras, ...}] } }
                     + export const ITENS (ficha de cada clothingItem usado), MASCARAS, CABELOS, FALTAM
  malhas/<chave>.js  malha do jogo ({mesh, tex:{}} do PZ.addModelos), com pele (Skinned) ou parada + frame (Static); uma por arquivo, sob demanda
  tex/<chave>.png    textura do jogo (cópia do arquivo de media/textures)
Peça que já existe em assets/pz/models.js / tex.js (lista.json) é reaproveitada pela chave de lá, sem cópia.
O Roupa.js (add_roupas.py) guarda as roupas SOLTAS (sem pele, centradas no chão): não veste; aqui a mesma malha sai com pele.
Só acrescenta o que falta (malha e textura já gravadas não são refeitas); --refazer refaz tudo. O _trajes.js é sempre regravado.
Uso (de projeto/): python -X utf8 pipeline/pz/add_zumbis.py "<...>/ProjectZomboid/media" [--listar] [--so Police Fireman ...] [--refazer]
  --listar  não grava nada: mostra os trajes, quantos montam completos e o que falta
  --so      só as malhas/texturas desses trajes (nome do jogo, sem _M/_F); o _trajes.js sai inteiro do mesmo jeito"""
import os, re, sys, json, shutil
import xml.etree.ElementTree as ET
sys.path.insert(0, os.path.dirname(__file__))
HERE = os.path.dirname(os.path.abspath(__file__)); PZ = os.path.join(HERE, '..', '..', 'assets', 'pz'); DIR = os.path.join(PZ, 'zumbis')
MEDIA_PADRAO = 'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media'
# CharacterMask$Part do jar (zombie/core/skinnedmodel/model/CharacterMask$Part.<clinit>): número do m_Masks -> parte; Torso e Pelvis são grupos
PARTES = {0: 'Head', 1: 'Torso', 2: 'Pelvis', 3: 'LeftArm', 4: 'LeftHand', 5: 'RightArm', 6: 'RightHand', 7: 'LeftLeg', 8: 'LeftFoot', 9: 'RightLeg',
          10: 'RightFoot', 11: 'Dress', 12: 'Chest', 13: 'Waist', 14: 'Belt', 15: 'Crotch'}
GRUPO = {'Torso': ['Chest', 'Waist'], 'Pelvis': ['Belt', 'Crotch']}
chave = lambda s: re.sub(r'[^a-z0-9]+', '_', s.lower()).strip('_')
txt = lambda e, t: (e.findtext(t) or '').strip()
norm = lambda p: p.strip().replace('\\', '/')


def le_xml(p):
    return ET.fromstring(open(p, encoding='utf-8-sig', errors='ignore').read())


def acha(base, rel, exts):
    """arquivo do jogo sem depender de maiúsculas (o XML escreve em minúsculas; a pasta não)."""
    for e in exts:
        p = os.path.join(base, rel + e)
        if os.path.exists(p): return p
    return None


def guids(media):
    t = open(os.path.join(media, 'fileGuidTable.xml'), encoding='utf-8-sig', errors='ignore').read()
    return {g.strip(): os.path.splitext(os.path.basename(norm(p)))[0] for p, g in re.findall(r'<path>([^<]+)</path>\s*<guid>([^<]+)</guid>', t)}


def ordem_locais(media):
    """BodyLocations.lua: os locais são declarados na ordem de desenho. ItemBodyLocation.SHORT_SLEEVE_SHIRT <-> base:shortsleeveshirt."""
    t = open(os.path.join(media, 'lua', 'shared', 'NPCs', 'BodyLocations.lua'), encoding='utf8', errors='ignore').read()
    return {n.replace('_', '').lower(): i for i, n in enumerate(re.findall(r'getOrCreateLocation\(ItemBodyLocation\.(\w+)\)', t))}


def locais_dos_itens(media):
    """ClothingItem -> BodyLocation (scripts/generated/items)."""
    out = {}; pasta = os.path.join(media, 'scripts', 'generated', 'items')
    for f in os.listdir(pasta):
        t = open(os.path.join(pasta, f), encoding='utf8', errors='ignore').read()
        if 'ClothingItem' not in t: continue
        for b in re.findall(r'\bitem\s+\w+\s*\{(.*?)\n\s*\}', t, re.S):
            c = re.search(r'ClothingItem\s*=\s*([\w]+)', b); l = re.search(r'BodyLocation\s*=\s*(?:\w+:)?(\w+)', b)
            if c and l: out.setdefault(c.group(1), l.group(1).replace('_', '').lower())
    return out


def cabelos(media):
    """hairStyles.xml: estilo -> {modelo, alternativas por categoria de chapéu}."""
    r = le_xml(os.path.join(media, 'hairStyles', 'hairStyles.xml')); out = {'M': {}, 'F': {}}
    for sx, tag in (('M', 'male'), ('F', 'female')):
        for e in r.findall(tag):
            out[sx][txt(e, 'name')] = {'modelo': norm(txt(e, 'model')), 'alt': {a.get('category'): a.get('style') for a in e.findall('alternate')}}
    return out


def le_item(media, nome):
    p = os.path.join(media, 'clothing', 'clothingItems', nome + '.xml')
    if not os.path.exists(p): return None
    e = le_xml(p); V = lambda t: txt(e, t)
    # o XML escreve o modelo de 3 jeitos: skinned\\clothes\\bob_jacket | x:skinned/clothes/bob_apron | media/models_X/Skinned/Clothes/Bob_AmmoStrap.X
    m = lambda t: (lambda v: '' if v.lower() == 'null' else re.sub(r'\.(x|fbx)$', '', re.sub(r'^(x:|media/models_x/)', '', norm(v), flags=re.I), flags=re.I))(V(t))
    return {'mM': m('m_MaleModel'), 'mF': m('m_FemaleModel'), 'est': V('m_Static').lower() == 'true', 'osso': V('m_AttachBone'),
            'masc': [int(x.text) for x in e.findall('m_Masks') if (x.text or '').strip().isdigit()], 'pasta': norm(V('m_MasksFolder')),
            'tex': [norm(x.text) for x in e.findall('textureChoices') if (x.text or '').strip()],
            'base': [norm(x.text) for x in e.findall('m_BaseTextures') if (x.text or '').strip()],
            'tint': V('m_AllowRandomTint').lower() == 'true', 'hue': V('m_AllowRandomHue').lower() == 'true', 'chapeu': V('m_HatCategory'),
            'decal': V('m_DecalGroup')}


def le_trajes(media):
    r = le_xml(os.path.join(media, 'clothing', 'clothing.xml')); out = []
    for sx, tag in (('M', 'm_MaleOutfits'), ('F', 'm_FemaleOutfits')):
        for o in r.findall(tag):
            its = []
            for it in o.findall('m_items'):
                p = txt(it, 'probability')
                its.append({'guid': txt(it, 'itemGUID'), 'p': float(p) if p else 1.0, 'sub': [txt(s, 'itemGUID') for s in it.findall('subItems')]})
            out.append({'nome': txt(o, 'm_Name'), 'sexo': sx, 'top': txt(o, 'm_Top').lower() == 'true', 'calca': txt(o, 'm_Pants').lower() == 'true', 'itens': its})
    return out


class Saida:
    """malhas e texturas da frente; reaproveita o que o models.js/tex.js já têm (lista.json)."""
    def __init__(self, media, gravar, refazer):
        self.media, self.gravar, self.refazer = media, gravar, refazer
        L = json.load(open(os.path.join(HERE, 'lista.json'), encoding='utf8'))
        self.mesh_base = {(v[0] if isinstance(v, list) else v).lower().rsplit('.', 1)[0]: k for k, v in L['mesh'].items()}
        self.tex_base = {}
        for k, v in L['tex'].items():
            v = norm(v).lower(); i = v.find('textures/')
            if i >= 0: self.tex_base.setdefault(v[i + 9:].rsplit('.', 1)[0], k)
        self.mesh = {}; self.tex = {}; self.falta_malha = {}; self.falta_tex = {}; self.novas = [0, 0]; self.fila_m = {}; self.fila_t = {}; self.sem_pele = set()

    def malha(self, rel, est):
        """caminho do XML (skinned/clothes/bob_jacket) -> chave no PZ.MODELS; None se o arquivo não existe/não converte."""
        rl = rel.lower()
        if rl in self.mesh: return self.mesh[rl]
        if rl in self.mesh_base and not est: self.mesh[rl] = self.mesh_base[rl]; return self.mesh[rl]   # parada do models.js pode ter outro frame: refaz
        p = acha(os.path.join(self.media, 'models_X'), rel, ('.x', '.X', '.fbx', '.FBX'))
        if not p: self.falta_malha[rl] = 'arquivo não existe em models_X'; self.mesh[rl] = None; return None
        if p.lower().endswith('.fbx') and not est: self.falta_malha[rl] = 'malha com pele só em .fbx (o leitor fbxbin não lê pele)'; self.mesh[rl] = None; return None
        k = 'zt_' + chave(rl.split('/', 1)[1] if '/' in rl else rl) + ('_e' if est else '')
        self.mesh[rl] = k; self.fila_m[k] = (p, est); return k

    def textura(self, rel):
        rl = rel.lower()
        if rl in self.tex: return self.tex[rl]
        if rl in self.tex_base: self.tex[rl] = self.tex_base[rl]; return self.tex[rl]
        p = acha(os.path.join(self.media, 'textures'), rel, ('.png', '.PNG'))
        if not p: self.falta_tex[rl] = 'arquivo não existe em textures'; self.tex[rl] = None; return None
        k = 'zt_' + chave(rl); self.tex[rl] = k; self.fila_t[k] = p; return k

    def grava(self, usar_m, usar_t):
        import convert
        from lote3d import ler_fbx
        os.makedirs(os.path.join(DIR, 'malhas'), exist_ok=True); os.makedirs(os.path.join(DIR, 'tex'), exist_ok=True); ruins = {}
        for k, (p, est) in sorted(self.fila_m.items()):
            if k not in usar_m: continue
            dst = os.path.join(DIR, 'malhas', k + '.js')
            if os.path.exists(dst) and not self.refazer:
                if not est and '"bones"' not in open(dst, encoding='utf8').read(): self.sem_pele.add(k)
                continue
            try:
                if p.lower().endswith('.fbx'):
                    d = ler_fbx(p); d = {'pos': [round(v, 4) for v in d['pos']], 'uv': [round(v, 4) for v in d['uv']], 'nrm': [round(v, 3) for v in d['nrm']],
                                          'idx': d['idx'] if isinstance(d.get('idx'), list) else list(range(len(d['pos']) // 3)), 'frame': None, 'tex': None}
                else:
                    d = convert.mesh(p, static=est)
                if not est and any('bones' not in q for q in (d if isinstance(d, list) else [d])):
                    # m_Static=false mas o arquivo não tem SkinWeights (orelhas, flecha de brincadeira, braçal): entra parada, presa no m_AttachBone do item
                    d = convert.mesh(p, static=True); self.sem_pele.add(k)
                if isinstance(d, list) and (est or k in self.sem_pele): raise ValueError('malha parada em %d partes' % len(d))
                for q in (d if isinstance(d, list) else [d]):
                    if 'nrm' in q: q['nrm'] = [round(v, 3) for v in q['nrm']]
                open(dst, 'w', encoding='utf8', newline='').write('export default ' + json.dumps({'mesh': {k: d}, 'tex': {}}, separators=(',', ':')) + ';\n'); self.novas[0] += 1
            except Exception as e:
                ruins[k] = str(e)[:80]
        for k, p in sorted(self.fila_t.items()):
            if k not in usar_t: continue
            dst = os.path.join(DIR, 'tex', k + '.png')
            if os.path.exists(dst) and not self.refazer: continue
            shutil.copyfile(p, dst); self.novas[1] += 1
        return ruins


def monta(media, so=None, gravar=True, refazer=False):
    G = guids(media); ORD = ordem_locais(media); LOC = locais_dos_itens(media); S = Saida(media, gravar, refazer)
    TR = le_trajes(media); ITENS = {}; sem_xml = {}; sem_guid = {}
    def item(g, sexo, traje):
        n = G.get(g)
        if not n: sem_guid.setdefault(g, traje); return None
        if n not in ITENS:
            it = le_item(media, n)
            if not it: sem_xml.setdefault(n, traje); ITENS[n] = None; return None
            loc = LOC.get(n, ''); it['loc'] = loc; it['ordem'] = ORD.get(loc, -1)
            ITENS[n] = it
        return n if ITENS[n] else None
    for t in TR:
        for e in t['itens']:
            e['item'] = item(e['guid'], t['sexo'], t['nome']); e['alt'] = [x for x in (item(g, t['sexo'], t['nome']) for g in e['sub']) if x]
    # máscaras: pasta do item (m_MasksFolder) ou a do corpo (textures/Body/Masks); a parte que a pasta não tem cai na do corpo
    MASC = {}
    def mascara(pasta, parte):
        for f in ([pasta] if pasta else []) + ['media/textures/Body/Masks']:
            rel = f.split('textures/', 1)[1] + '/' + parte if 'textures/' in f else None
            if rel and acha(os.path.join(media, 'textures'), rel, ('.png',)):
                k = S.textura(rel); MASC[k] = rel; return k
        return None
    # ficha de cada item: chaves de malha/textura por sexo
    FICHA = {}
    for n, it in ITENS.items():
        if not it: continue
        f = {'loc': it['loc'], 'ordem': it['ordem']}
        for sx, c in (('M', 'mM'), ('F', 'mF')):
            f[c] = S.malha(it[c], it['est']) if it[c] else None
            if it[c] and not f[c]: f.setdefault('falta', []).append('malha ' + sx + ': ' + it[c])
        f['tex'] = [S.textura(x) for x in it['tex']]; f['base'] = [S.textura(x) for x in it['base']]
        for x, k in list(zip(it['tex'], f['tex'])) + list(zip(it['base'], f['base'])):
            if not k: f.setdefault('falta', []).append('textura: ' + x)
        f['tex'] = [k for k in f['tex'] if k]; f['base'] = [k for k in f['base'] if k]
        if it['est']: f['est'] = True; f['osso'] = it['osso']
        partes = []
        for m in it['masc']:
            for p in GRUPO.get(PARTES.get(m, ''), [PARTES.get(m)]):
                if p and p not in partes: partes.append(p)
        f['masc'] = [k for k in (mascara(it['pasta'], p) for p in partes) if k]
        if it['tint']: f['tint'] = True
        if it['hue']: f['hue'] = True
        if it['chapeu']: f['chapeu'] = it['chapeu']
        if it['decal']: f['decal'] = it['decal']
        # tipo: malha (tem modelo) | pintura (só textura sobre o corpo, m_BaseTextures) | vazio (sem modelo e sem textura: item lógico, ex.: cinto)
        f['tipo'] = 'malha' if (it['mM'] or it['mF']) else 'pintura' if (it['base'] or it['tex']) else 'vazio'
        FICHA[n] = f
    # trajes
    OUT = {}; usar_m, usar_t = set(), set(MASC)
    def completo_item(n, sx):
        f = FICHA[n]
        if f['tipo'] == 'vazio': return True
        if f['tipo'] == 'malha': return bool(f['mM' if sx == 'M' else 'mF']) and bool(f['tex'])
        return bool(f['base'] or f['tex'])
    for t in TR:
        pecas = []; ok = True
        for e in t['itens']:
            nomes = ([e['item']] if e['item'] else []) + e['alt']
            if not e['item'] and not e['alt']: ok = False; pecas.append({'item': None, 'falta': 'guid sem clothingItem: ' + e['guid']}); continue
            n = nomes[0]; f = FICHA[n]; sx = t['sexo']; pc = {'item': n}
            if e['p'] != 1.0: pc['prob'] = e['p']
            if f['tipo'] == 'malha': pc['malha'] = f['mM' if sx == 'M' else 'mF']; pc['textura'] = f['tex'][0] if f['tex'] else None
            elif f['tipo'] == 'pintura': pc['malha'] = None; pc['textura'] = (f['base'] or f['tex'])[0] if (f['base'] or f['tex']) else None
            else: pc['malha'] = None; pc['textura'] = None
            if f['masc']: pc['mascaras'] = f['masc']
            if len(nomes) > 1: pc['alt'] = nomes[1:]
            if not e['item']: pc['semPrincipal'] = True   # o guid principal não tem clothingItem: só as alternativas entram no sorteio
            for x in nomes:
                if not completo_item(x, sx): ok = False; pc.setdefault('falta', []).append(x)
                if so is None or t['nome'] in so:
                    fx = FICHA[x]; k = fx['mM' if sx == 'M' else 'mF']
                    if k: usar_m.add(k)
                    usar_t.update(fx['tex']); usar_t.update(fx['base'])
            pecas.append(pc)
        OUT[t['nome'] + '_' + t['sexo']] = {'nome': t['nome'], 'sexo': t['sexo'], 'top': t['top'], 'calca': t['calca'], 'completo': ok, 'pecas': pecas}
    ruins = S.grava(usar_m, usar_t) if gravar else {}
    for n, f in FICHA.items():   # malha sem pele de item não estático: parada no m_AttachBone; sem osso no XML não há onde prender
        sp = [f[c] for c in ('mM', 'mF') if f[c] in S.sem_pele]
        if sp and ITENS[n]['osso']: f['semPele'] = sp; f['osso'] = ITENS[n]['osso']
        elif sp:
            for k in sp: ruins[k] = 'malha sem pele e item sem m_AttachBone'
    if ruins:   # malha que não converteu: o traje deixa de ser completo
        for n, f in FICHA.items():
            for c in ('mM', 'mF'):
                if f[c] in ruins: f.setdefault('falta', []).append('malha não converteu (%s): %s' % (ruins[f[c]], f[c])); f[c] = None
        for k, t in OUT.items():
            for pc in t['pecas']:
                for x in [pc['item']] + pc.get('alt', []):
                    if x and not completo_item(x, t['sexo']):
                        t['completo'] = False
                        if x not in pc.get('falta', []): pc.setdefault('falta', []).append(x)
                if pc.get('malha') in ruins: pc['malha'] = None
    CAB = cabelos(media)
    FALTAM = {'itens': {n: f['falta'] for n, f in sorted(FICHA.items()) if f.get('falta')}, 'sem_xml': sem_xml, 'guid_sem_arquivo': sem_guid,
              'malhas': dict(S.falta_malha, **ruins), 'texturas': S.falta_tex}
    return OUT, FICHA, MASC, CAB, FALTAM, S


def resumo(OUT, FICHA, FALTAM, S):
    nM = sum(1 for t in OUT.values() if t['sexo'] == 'M'); nF = len(OUT) - nM; comp = [k for k, t in OUT.items() if t['completo']]
    print('trajes: %d (M %d, F %d) | completos: %d | com falta: %d' % (len(OUT), nM, nF, len(comp), len(OUT) - len(comp)))
    tipos = {}
    for f in FICHA.values(): tipos[f['tipo']] = tipos.get(f['tipo'], 0) + 1
    print('clothingItems usados pelos trajes: %d %s' % (len(FICHA), tipos))
    print('malhas: %d novas na frente + %d do models.js | texturas: %d novas + %d do tex.js' % (
        len(S.fila_m), len({v for v in S.mesh.values() if v and not v.startswith('zt_')}), len(S.fila_t), len({v for v in S.tex.values() if v and not v.startswith('zt_')})))
    for k, t in sorted(OUT.items()):
        if not t['completo']:
            print('  FALTA %-34s %s' % (k, '; '.join(sorted({x for pc in t['pecas'] for x in (pc.get('falta') if isinstance(pc.get('falta'), list) else [pc.get('falta')]) if x}))))
    for n, f in FALTAM['itens'].items(): print('  ITEM  %-34s %s' % (n, '; '.join(f)))
    for n, t in FALTAM['sem_xml'].items(): print('  SEM XML %-32s (traje %s)' % (n, t))
    for n, t in FALTAM['guid_sem_arquivo'].items(): print('  GUID fora da fileGuidTable %s (traje %s)' % (n, t))


if __name__ == '__main__':
    a = sys.argv[1:]; pos = []; so = None; i = 0
    while i < len(a):
        if a[i] == '--so': so = set(); i += 1
        elif a[i].startswith('--'): i += 1
        elif so is not None: so.add(a[i]); i += 1
        else: pos.append(a[i]); i += 1
    media = (pos[0] if pos else MEDIA_PADRAO).rstrip('/\\'); listar = '--listar' in a
    OUT, FICHA, MASC, CAB, FALTAM, S = monta(media, so, gravar=not listar, refazer='--refazer' in a)
    resumo(OUT, FICHA, FALTAM, S)
    if listar: sys.exit()
    J = lambda o: json.dumps(o, separators=(',', ':'), ensure_ascii=False)
    os.makedirs(DIR, exist_ok=True)
    open(os.path.join(DIR, '_trajes.js'), 'w', encoding='utf8', newline='').write(
        '// gerado por pipeline/pz/add_zumbis.py (não editar à mão). Fonte: media/clothing/clothing.xml + clothingItems + fileGuidTable.xml\n'
        'export default ' + J(OUT) + ';\n'
        'export const ITENS = ' + J(FICHA) + ';\n'
        'export const MASCARAS = ' + J(sorted(MASC)) + ';\n'
        'export const CABELOS = ' + J(CAB) + ';\n'
        'export const FALTAM = ' + J(FALTAM) + ';\n')
    print('gravado: _trajes.js %d KB | malhas novas %d | texturas novas %d' % (os.path.getsize(os.path.join(DIR, '_trajes.js')) // 1024, S.novas[0], S.novas[1]))
