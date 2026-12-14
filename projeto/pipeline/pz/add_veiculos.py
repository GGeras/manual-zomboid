#!/usr/bin/env python3
"""add_veiculos.py — veículos ORIGINAIS do jogo, montados pelo script do jogo (regra 14 + regra 3.2: nada à mão).

Uso (de projeto/):  python pipeline/pz/add_veiculos.py ["<...>/ProjectZomboid/media"]   [--listar]

Lê media/scripts/generated/vehicles (vehicle, template vehicle com herança `template!`, model) e, para cada malha-base
citada por um script (carros, táxi, picapes, vans, ambulância, step van, SUV, off-road, carro de corrida, reboques,
queimados *_Burnt e batidos SMASH/CRASH), grava:
  assets/pz/veiculos/<chave>.js     malha em metros, no espaço do veículo do jogo (LFS): {mesh: {<chave>: {pos, nrm, uv, idx, ext}}, tex: {}}
  assets/pz/veiculos/skins/*.png    skins do script (LFS): <skin>.png = RGB do shell com alpha 255 (o shader do jogo usa o RGB
                                    que fica sob o alpha 0); <skin>_a.png = o alpha (onde é 0 entra a pintura, vehicle_multiuv.frag);
                                    <lights>.png = textureLights (faróis/lanternas acesos)
  assets/pz/veiculos/_index.js      dados do script por chave (não-LFS, pequeno): nome PT-BR, ids, escala, rodas, skins, norandom, h
Tamanho real: malha × escala do model (0.008/0.01/0.4) × escala do veículo (1.82/1.4...) + offset × escala do veículo
(VehicleScript.Loaded multiplica offset, wheel.offset e wheel.radius pelo modelScale). A malha nasce com a frente em -z: gira 180° em y
(sem espelho, o texto das skins fica legível) para a frente ir para +z, onde ficam as rodas `front = true` do script. Rodas = malha do jogo Vehicles_Wheel (media/models/Vehicles_Wheel.txt) no offset de cada
`wheel` do script que tem pneu (`template = Tire` ou `Tire/part/Tire<roda>`), × escala do veículo (UI3DScene.initWheelModel).
Queimados não têm pneu no script: sem rodas.
Chão: base do pneu mais baixo (ou da malha, sem rodas) em y = 0. Frente do veículo = +z (o pz.js gira para +x)."""
import sys, os, re, json, glob, hashlib, shutil
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
import convert, pzmesh_txt
from fbxbin import fbx_bin

HERE = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(PROJ, 'assets', 'pz', 'veiculos'); SKINS = os.path.join(OUT, 'skins')
MEDIA_PADRAO = 'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media'
# as 7 malhas que já estavam no catálogo mantêm o id (veiculo.car_normal etc.); as demais: car_<nome da malha>
ANTIGAS = {'Vehicles_CarNormal': 'car_normal', 'Vehicles_PickUpTruck': 'car_pickup', 'Vehicles_CarTaxi': 'car_taxi',
           'Vehicles_LuxuryCar': 'car_luxury', 'Vehicles_ModernCar': 'car_modern', 'Vehicles_ModernCar02': 'car_modern2',
           'Vehicles_SportsCar': 'car_sports'}


# ---------------------------------------------------------------- leitor de script (mantém chaves repetidas: template = X várias vezes)
def ler_blocos(txt):
    txt = re.sub(r'/\*.*?\*/', '', txt, flags=re.S); txt = re.sub(r'//[^\n]*', '', txt)
    raiz = {'tipo': '', 'nome': '', 'kv': [], 'filhos': []}; pilha = [raiz]; buf = ''
    for ch in txt:
        if ch == '{':
            cab = buf.strip().split(None, 1); buf = ''
            b = {'tipo': cab[0] if cab else '', 'nome': cab[1].strip() if len(cab) > 1 else '', 'kv': [], 'filhos': []}
            pilha[-1]['filhos'].append(b); pilha.append(b)
        elif ch in '},\n':
            s = buf.strip(); buf = ''
            if '=' in s:
                k, v = s.split('=', 1); pilha[-1]['kv'].append((k.strip(), v.strip()))
            elif s and ch != '\n':
                pass
            elif s:   # cabeçalho de bloco numa linha e '{' na seguinte
                buf = s + ' '
            if ch == '}' and len(pilha) > 1: pilha.pop()
        else:
            buf += ch
    return raiz


def todos(b, tipo):
    for f in b['filhos']:
        if f['tipo'] == 'module': yield from todos(f, tipo)
        elif f['tipo'] == tipo: yield f


def carregar_scripts(media):
    VEH, TPL, MOD = {}, {}, {}
    for p in sorted(glob.glob(os.path.join(media, 'scripts', 'generated', 'vehicles', '**', '*.txt'), recursive=True)):
        r = ler_blocos(open(p, encoding='utf-8', errors='replace').read()); arq = os.path.relpath(p, media).replace('\\', '/')
        for b in todos(r, 'vehicle'): b['arq'] = arq; VEH[b['nome']] = b
        for b in todos(r, 'template'):
            if b['nome'].startswith('vehicle '): TPL[b['nome'].split(None, 1)[1]] = b
        for b in todos(r, 'model'): b['arq'] = arq; MOD[b['nome']] = dict(b['kv'])
    return VEH, TPL, MOD


def resolver(b, TPL, prof=0):
    """props, model (bloco sem nome), skins, wheels, templates incluídos — com a herança template! (o script do jogo acumula as skins)."""
    r = {'props': {}, 'model': {}, 'skins': [], 'wheels': {}, 'inclui': set()}
    base = dict(b['kv']).get('template!')
    if base and base in TPL and prof < 8:
        r = resolver(TPL[base], TPL, prof + 1)
    for k, v in b['kv']:
        if k == 'template': r['inclui'].add(v)
        elif k != 'template!': r['props'][k] = v
    for f in b['filhos']:
        if f['tipo'] == 'model' and not f['nome']: r['model'] = dict(r['model'], **dict(f['kv']))
        elif f['tipo'] == 'skin':
            t = dict(f['kv']).get('texture')
            if t: r['skins'].append(t)
        elif f['tipo'] == 'wheel': r['wheels'][f['nome']] = dict(f['kv'])
    return r


vec = lambda s: [float(x) for x in s.split()]


# ---------------------------------------------------------------- malhas
def ler_malha(media, mesh):
    """mesh do model script ('vehicles/Vehicles_Van') -> (P, N, UV) no eixo do jogo (Y para cima), unidades do arquivo."""
    p = os.path.join(media, 'models_X', mesh.replace('\\', '/') + '.fbx')
    if open(p, 'rb').read(18) == b'Kaydara FBX Binary':
        d = fbx_bin(p, up_z='auto', real=True, bruto=True)
    else:
        d = convert.fbx(p, bruto=True)
    return d['pos'], d['nrm'], d['uv'], d.get('uv2')


def indexar(P, N, UV, dp=4, UV2=None):
    """sem índice -> com índice (vértices iguais juntos): o arquivo fica ~3× menor. UV2 (13/12): 2º canal, entra na chave e sai junto"""
    chave = np.concatenate([np.round(P, dp), np.round(N, 3), np.round(UV, 4)] + ([np.round(UV2, 4)] if UV2 is not None else []), 1)
    _, primeiro, inv = np.unique(chave, axis=0, return_index=True, return_inverse=True)
    ordem = np.argsort(primeiro); novo = np.empty_like(ordem); novo[ordem] = np.arange(len(ordem))
    sel = primeiro[ordem]
    return P[sel], N[sel], UV[sel], novo[inv.reshape(-1)], (UV2[sel] if UV2 is not None else None)


def r(a, dp):
    return [round(float(x), dp) for x in np.asarray(a).flatten()]


def textura(media, nome):
    """'Vehicles/vehicle_vanshell' -> caminho do PNG (o jogo não diferencia maiúsculas)"""
    p = os.path.join(media, 'textures', nome.replace('\\', '/') + '.png')
    if os.path.exists(p): return p
    pasta, base = os.path.split(p)
    for f in os.listdir(pasta):
        if f.lower() == base.lower(): return os.path.join(pasta, f)
    return None


def slug(s):
    return re.sub(r'[^a-z0-9_]', '_', s.lower())


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    media = (args[0] if args else MEDIA_PADRAO).rstrip('/\\')
    VEH, TPL, MOD = carregar_scripts(media)
    PT = json.load(open(os.path.join(media, 'lua', 'shared', 'Translate', 'PTBR', 'IG_UI.json'), encoding='utf-8'))
    zona = set(re.findall(r'Base\.(\w+)', open(os.path.join(media, 'lua', 'shared', 'VehicleZoneDefinition.lua'), encoding='utf-8', errors='replace').read()))
    nome_pt = lambda i: PT.get('IGUI_VehicleName' + i)

    # roda do jogo (models_vehicles.txt: model Vehicles_Wheel { mesh = Vehicles_Wheel, texture = Vehicles/vehicle_wheel })
    W = pzmesh_txt.ler(os.path.join(media, 'models', MOD['Vehicles_Wheel']['mesh'] + '.txt'))
    wraio = max(abs(v[1]) for v in W['pos'])   # raio da malha da roda (eixo X)

    malhas, fora = {}, []
    for vid, b in sorted(VEH.items()):
        R = resolver(b, TPL); arq = R['model'].get('file'); ms = MOD.get(arq or '', {}); mesh = ms.get('mesh')
        if not mesh:
            fora.append((vid, 'sem malha no script')); continue
        if '|' in mesh:   # ModernCarWithDoors_Martin / SportsCarWithDoors: malhas de teste com portas separadas
            fora.append((vid, 'malha de teste com portas (%s)%s' % (mesh, '' if vid in zona else '; não aparece em VehicleZoneDefinition.lua'))); continue
        base = mesh.split('/')[-1]
        tipo = 'queimado' if re.search('burnt', base, re.I) else 'batido' if re.search('SMASH|CRASH', base) else 'base'
        k = ANTIGAS.get(base) or 'car_' + slug(re.sub(r'^vehicles?_', '', base, flags=re.I))
        e = malhas.setdefault(k, {'mesh': mesh, 'tipo': tipo, 'ids': [], 'skins': {}, 'scripts': []})
        e['ids'].append(vid); e['scripts'].append((vid, R, ms))
        sh = ms.get('shader', '')
        proprias = [dict(f['kv']).get('texture') for f in b['filhos'] if f['tipo'] == 'skin']
        for s in R['skins']:
            sn = s.split('/')[-1]
            if sn not in e['skins']:
                e['skins'][sn] = {'tex': s, 'n': 1 if 'norandom' in sh else 0, 'l': (R['props'].get('textureLights') or '').split('/')[-1], 'ids': []}
            if s in proprias or not e['skins'][sn]['ids']: e['skins'][sn]['ids'].append(vid)

    if '--listar' in sys.argv:
        for k, e in sorted(malhas.items()): print(f"{k:34s} {e['tipo']:8s} {e['mesh']:44s} skins {len(e['skins']):2d} ids {','.join(e['ids'][:4])}")
        for f in fora: print('FORA', *f)
        return

    os.makedirs(SKINS, exist_ok=True)
    # uv da roda como no arquivo (origem no topo): a textura do pz.js é flipY = false. Com 1 - v a calota (vehicle_wheel.png) caía no
    # cinza-escuro e a roda saía toda preta (revisão 09/12).
    idx = {'roda': {'pos': r(W['pos'], 5), 'nrm': r(W['nrm'], 4), 'uv': r(W['uv'], 5), 'idx': [i for t in W['tri'] for i in t],
                    'tex': MOD['Vehicles_Wheel']['texture'].split('/')[-1], 'raio': round(wraio, 5)},
           'fora': [list(f) for f in fora], 'veiculos': {}}
    copiados = {}

    def png(nome_tex, tipo):
        """copia a textura do jogo para skins/; tipo 'rgb' (alpha 255), 'a' (só o alpha) ou 'l' (como está)"""
        if not nome_tex: return None
        p = textura(media, nome_tex)
        if not p: return None
        b = nome_tex.split('/')[-1].lower(); dst = b + ('_a' if tipo == 'a' else '') + '.png'
        if dst not in copiados:
            im = Image.open(p)
            if tipo == 'rgb': im.convert('RGBA').convert('RGB').save(os.path.join(SKINS, dst), optimize=True)
            elif tipo == 'a': im.convert('RGBA').getchannel('A').save(os.path.join(SKINS, dst), optimize=True)
            else: shutil.copyfile(p, os.path.join(SKINS, dst))
            copiados[dst] = hashlib.md5(open(os.path.join(SKINS, dst), 'rb').read()).hexdigest()[:10]
        return dst[:-4]

    # ferrugem e dano (13/12): texturas do template dos carros (textureRust / textureDamage1Shell / textureDamage2Shell), no 2º canal de UV
    idx['dano'] = {'ferrugem': png('Vehicles/Veh_Rust', 'l'), 'dano1': png('Vehicles/Veh_Damage1', 'l'), 'dano2': png('Vehicles/Veh_Damage2', 'l')}

    for k, e in sorted(malhas.items()):
        # script de referência: o primeiro que aparece no mapa (senão o primeiro), para escala/offset/rodas
        vid, R, ms = next((s for s in e['scripts'] if s[0] in zona), e['scripts'][0])
        s = float(R['model'].get('scale', 1)); m = float(ms.get('scale', 1)); off = np.array(vec(R['model'].get('offset', '0 0 0'))) * s
        invx = str(ms.get('invertX', 'false')).lower() == 'true'
        P, N, UV, UV2 = ler_malha(media, e['mesh'])
        sx = (-1 if invx else 1)   # sem espelho (só invertX): com o espelho do UI3DScene o texto das skins saía invertido (12, POLICE, Advertise Here) — conferido na prévia 08/12
        # a malha do jogo nasce com a frente em -z (caixas de roda da carroceria em -z das rodas da frente do script, engate do reboque em -z):
        # gira 180° em y para a frente ir para +z, onde o script põe as rodas `front = true` e o engate. Revisão 09/12: antes só os reboques
        # giravam e as rodas dos carros saíam fora das caixas de roda (conferido em 88 veículos: 76 encaixam melhor, 11 iguais).
        # Queimados (sem pneu no script) ficam como estavam: aprovados na Central, nada para encaixar.
        pneu = any(R['wheels'].get(wn) and ('Tire' in R['inclui'] or 'Tire/part/Tire' + wn in R['inclui']) for wn in ('FrontLeft', 'FrontRight', 'RearLeft', 'RearRight'))
        if pneu or any(t in e['mesh'].lower() for t in ('trailer', 'horsebox')):
            P = P * [-1, 1, -1]; N = N * [-1, 1, -1]
        P = P * [sx * s * m, s * m, s * m] + off; N = N * [sx, 1, 1]
        if sx < 0:   # espelhar troca a ordem dos vértices do triângulo (face da frente continua para fora)
            o = np.arange(len(P)).reshape(-1, 3)[:, [0, 2, 1]].flatten(); P, N, UV = P[o], N[o], UV[o]; UV2 = UV2[o] if UV2 is not None else None
        rodas = []   # pneu = parte Tire<roda> do script: `template = Tire` (as 4) ou `template = Tire/part/TireFrontLeft` (reboque de 2 rodas)
        for wn in ('FrontLeft', 'FrontRight', 'RearLeft', 'RearRight'):
            w = R['wheels'].get(wn)
            if w and ('Tire' in R['inclui'] or 'Tire/part/Tire' + wn in R['inclui']): rodas.append(np.array(vec(w['offset'])) * s + off)   # CarController.<init>: roda = offset da roda + offset do modelo (ambos × escala)
        chao = min(w[1] for w in rodas) - wraio * s if rodas else P[:, 1].min()
        P[:, 1] -= chao
        Pi, Ni, Ui, I, U2 = indexar(P, N, UV, UV2=UV2)
        ext = P.max(0) - P.min(0)
        mesh_js = {'pos': r(Pi, 4), 'nrm': r(Ni, 3), 'uv': r(Ui, 4), 'idx': [int(x) for x in I], 'tex': None, 'frame': None, 'ext': r(ext, 4)}
        if U2 is not None: mesh_js['uv2'] = r(U2, 4)   # 13/12: 2º canal (ferrugem e dano do jogo: pz.js vehicle(..., {ferrugem, dano}))
        txt = json.dumps({'mesh': {k: mesh_js}, 'tex': {}}, separators=(',', ':'))
        open(os.path.join(OUT, k + '.js'), 'w', encoding='utf-8', newline='\n').write('export default ' + txt + ';\n')
        skins = []
        for sn, sk in e['skins'].items():
            rgb = png(sk['tex'], 'rgb')
            if not rgb: print('  sem textura:', sk['tex']); continue
            a = png(sk['tex'], 'a') if not sk['n'] else None
            l = png('Vehicles/' + sk['l'], 'l') if sk['l'] else None
            hs = hashlib.md5(''.join(copiados.get(x + '.png', '') for x in (rgb, a, l) if x).encode()).hexdigest()[:10]
            skins.append({'s': rgb, 'a': a, 'l': l, 'n': sk['n'], 'id': sk['ids'][0], 'nome': nome_pt(sk['ids'][0]) or nome_pt(vid) or sk['ids'][0], 'h': hs})
        ids_mapa = [i for i in e['ids'] if i in zona]
        dados = {'nome': nome_pt(ids_mapa[0] if ids_mapa else vid) or vid, 'tipo': e['tipo'], 'ids': e['ids'], 'mapa': len(ids_mapa),
                 'malha': e['mesh'], 'escala': [m, s], 'off': r(off, 4),
                 'rodas': [r(w + [0, -chao, 0], 4) for w in rodas], 'rr': round(s, 4), 'ext': r(ext, 3), 'skins': skins}
        dados['h'] = hashlib.md5((txt + json.dumps(dados, sort_keys=True)).encode()).hexdigest()[:10]
        idx['veiculos'][k] = dados
        print(f"{k:34s} {e['tipo']:8s} tris {len(I) // 3:5d} ext {r(ext, 2)} rodas {len(rodas)} skins {len(skins)}")
    open(os.path.join(OUT, '_index.js'), 'w', encoding='utf-8', newline='\n').write(
        '// gerado por pipeline/pz/add_veiculos.py (dados do script do jogo) — não editar à mão\nexport default ' + json.dumps(idx, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print(len(idx['veiculos']), 'malhas;', len(copiados), 'PNGs;', len(fora), 'fora')


if __name__ == '__main__':
    main()
