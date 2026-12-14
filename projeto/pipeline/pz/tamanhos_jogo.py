#!/usr/bin/env python3
"""tamanhos_jogo.py — tamanho de cada objeto do catálogo como o JOGO desenha no chão (regra 14), sem decidir um por um.

1) Conta do jogo (projectzomboid.jar, ItemModelRenderer.renderMain): U = malha x ModelScript.scale x InventoryItem.worldScale (sempre 1).
   Malha .fbx: vértices x 'Lcl Scaling' do nó, como o jogo lê (a panela comum, scale 0,4, e a forjada, scale 0,1375, só batem assim).
   U deixa os itens coerentes entre si, mas o jogo aumenta os pequenos (para aparecerem na vista de cima): colher e caneca saem
   proporcionalmente maiores que machado e mochila. Um fator único erra até 99%.
2) Curva única (potência) ajustada em REF, itens comuns de tamanho real conhecido (medida do mundo real, não dado do jogo):
     tamanho (maior lado, m) = a x U^b      (13/12: a = 2,0; b = 1,31; erro mediano 15% nos 31 itens)
   Recalibrar = mexer em REF e rodar de novo (a e b são refeitos). Limite: 1 cm a 3 m.

Grava plataforma/app/src/sandbox/tamanhos.json  {"itens": {malha: m}, "models": {malha: m}}: a Sandbox estica a malha (sem distorcer)
até esse maior lado. Objetos de models.js do add_worlditems.py sem model script ficam com o tamanho real anotado lá.
Uso (raiz do repo): python projeto/pipeline/pz/tamanhos_jogo.py ["<...>/ProjectZomboid/media"]   (--lista: mostra os extremos)
"""
import json, math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import numpy as np
import add_itens as A, add_worlditems as W, convert
from fbxbin import fbx_bin

HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.normpath(os.path.join(HERE, '..', '..', '..'))
# maior lado real (m) de itens comuns: só calibram a curva
REF = {'bighikingbag_ground': .70, 'hikingbag_ground': .55, 'schoolbag_ground': .42, 'duffelbag_ground': .60, 'golfbag_ground': 1.1,
       'satchel_ground': .38, 'tirepump': .6, 'cookingpotground': .32, 'mugwhite': .11, 'lighterdisposable': .08, 'woodaxe': .9,
       'fireaxe': .9, 'hammer': .33, 'sledgehammer': .9, 'spoon': .18, 'fork': .19, 'screwdriver': .2, 'pen': .14, 'toothbrush': .19,
       'alarmclock': .15, 'remotecontroller': .2, 'propanetank': .45, 'baseballbat': .85, 'crowbar': .6, 'shovel': 1.1, 'fryingpan': .45,
       'handaxe': .4, 'katana': 1.0, 'shotgun': 1.1, 'rake': 1.5, 'broom': 1.3}
LIMITE = (.01, 3.0)
SAIDA = os.path.join(REPO, 'plataforma', 'app', 'src', 'sandbox', 'tamanhos.json')
MEDIAS = [os.path.join(p, 'steamapps', 'common', 'ProjectZomboid', 'media') for p in
          ['C:/Program Files (x86)/Steam', 'D:/SteamLibrary'] + [f'{L}:/{s}' for L in 'CDEFGH' for s in ('SteamLibrary', 'Steam', 'Games/Steam')]]


def lado_nativo(media, mesh):
    """Maior lado da malha como o jogo a lê (sem os ajustes do add_itens: K, deitar, centrar)."""
    p = next((os.path.join(media, 'models_X', mesh + e) for e in ('.fbx', '.FBX', '.x', '.X') if os.path.exists(os.path.join(media, 'models_X', mesh + e))), None)
    if not p: return None
    if p.lower().endswith('.x'):
        d = convert.mesh(p, static=True); d = d if isinstance(d, dict) else d[0]; P = np.array(d['pos']).reshape(-1, 3)
    elif open(p, 'rb').read(24).startswith(b'Kaydara'):
        P = fbx_bin(p, None, 'auto', real=True, bruto=True)['pos']
    else:
        P = np.array(convert.fbx(p, None, bruto=True)['pos']).reshape(-1, 3)
    return float((P.max(0) - P.min(0)).max())


def ajustar(U):
    """a, b da curva tamanho = a x U^b (mínimos quadrados no log) e o erro mediano."""
    par = [(math.log(U[k]), math.log(v)) for k, v in REF.items() if U.get(k)]
    mx = sum(x for x, _ in par) / len(par); my = sum(y for _, y in par) / len(par)
    b = sum((x - mx) * (y - my) for x, y in par) / sum((x - mx) ** 2 for x, _ in par); a = math.exp(my - b * mx)
    err = sorted(abs(a * U[k] ** b / v - 1) for k, v in REF.items() if U.get(k))
    return a, b, err[len(err) // 2], len(par)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    media = (args[0] if args else os.environ.get('PZ_MEDIA') or next((m for m in MEDIAS if os.path.isdir(m)), '')).rstrip('/\\')
    if not os.path.isdir(media): sys.exit('media do jogo não encontrada: passe o caminho de ProjectZomboid/media')
    ler = lambda p: json.loads(open(p, encoding='utf8').read().split('export default', 1)[1].rsplit(';', 1)[0])
    idx = ler(os.path.join(REPO, 'projeto', 'assets', 'pz', 'itens', '_index.js'))
    MS = A.modelos(media); por_nome = {k.lower(): v for k, v in MS.items()}
    por_mesh = {}
    for mesh, _tx, sc in MS.values(): por_mesh.setdefault(mesh.lower().replace('\\', '/'), sc)
    itens, models, falhou = {}, {}, []
    for k in sorted(idx):
        if k not in por_nome: continue   # roupa no chão / peça sem model script: fica como está
        mesh, _tx, sc = por_nome[k]
        try: n = lado_nativo(media, mesh)
        except Exception as e: falhou.append((k, str(e)[:40])); continue
        if n: itens[k] = n * sc
    for k, it in W.ITENS.items():
        arq, metros = it[0], it[1]; sc = por_mesh.get(('worlditems/' + arq).lower())
        n = None
        if sc is not None:
            try: n = lado_nativo(media, 'WorldItems/' + arq)
            except Exception: n = None
        models[k] = n * sc if n else -metros   # negativo = já em metros (sem model script)
    a, b, erro, nref = ajustar(itens)
    curva = lambda u: round(min(max(a * u ** b, LIMITE[0]), LIMITE[1]), 3)
    itens = {k: curva(u) for k, u in itens.items()}
    models = {k: (-u if u < 0 else curva(u)) for k, u in models.items()}
    print(f'curva: tamanho = {a:.3f} x U^{b:.3f}  (erro mediano {erro:.0%} em {nref} itens de referência)')
    os.makedirs(os.path.dirname(SAIDA), exist_ok=True)
    open(SAIDA, 'w', encoding='utf8', newline='\n').write(json.dumps({'itens': itens, 'models': models}, separators=(',', ':'), sort_keys=True) + '\n')
    print(f'{len(itens)} objetos + {len(models)} de models.js -> {os.path.relpath(SAIDA, REPO)}')
    if falhou: print('  sem medida:', falhou[:20])
    if '--lista' in sys.argv:
        L = sorted(itens.items(), key=lambda x: x[1])
        print('  menores:', L[:10]); print('  maiores:', L[-10:])


if __name__ == '__main__':
    main()
