"""Regressão por tomada (Bruno, 20/12: "toda vez que ajusta algo, estraga algo junto"). Garante que um ajuste mexe SÓ nas tomadas pedidas.
Uso, na pasta projeto/:
  python ../ferramentas/regressao.py NN antes                  guarda 3 quadros de cada tomada ANTES de mexer (out/Video NN/regressao/antes)
  python ../ferramentas/regressao.py NN depois T5 T9           depois do ajuste: compara com o "antes"; T5 e T9 são as tomadas que PODEM mudar
  python ../ferramentas/regressao.py NN folha [pasta]          junta os quadros numa folha por tomada (para os revisores lerem) e a folha
                                                               dos cortes (último quadro de Tn ao lado do 1º de Tn+1): folha_cortes.jpg
Quadros por tomada (pipeline/quadros_tomadas.mjs): 1º (+2 quadros), meio e último (−2), para o corte aparecer na comparação.
Reprova (código 1) se uma tomada fora da lista mudou. Mudou = diferença média > 2,5 (0..255) em algum dos 3 quadros. Saída em
out/Video NN/regressao/relatorio.txt e a folha antes × depois de cada tomada mudada (o que o Claude e o Bruno olham).
Troca de voz muda TODAS as tomadas: nesse caso não usar a regressão, e sim os portões (revisar.py) + revisores.
"""
import sys, os, json, subprocess, shutil
import numpy as np
from PIL import Image, ImageDraw
nn, modo, *pode = sys.argv[1:]
AQUI = os.path.dirname(os.path.abspath(__file__)); os.chdir(os.path.join(os.path.dirname(AQUI), 'projeto'))
man = json.load(open(f'ep{nn}.ep.json', encoding='utf-8')); BASE = f'out/Video {nn} - {man["nome"]}/regressao'

def captura(p):
    shutil.rmtree(p, ignore_errors=True); subprocess.run(['node', 'pipeline/quadros_tomadas.mjs', nn, p, '360'], check=True)

def quadros(tem, t):   # chaves da tomada na ordem do tempo (ini/meio/fim; capturas antigas: 20/50/85)
    return sorted([k for k in tem if k.split('_')[0] == t], key=lambda k: tem[k])

def rotulo(im, txt, W):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, W, 22], fill=(0, 0, 0)); d.text((4, 4), txt, fill=(255, 230, 0)); return im

# 21/12 (4ª revisão do EP60): o kicker (vermelho, mono 30 px) quase some na redução para 270 px e o revisor leu "sem kicker" num quadro que tinha.
# Redução com LANCZOS e, no rótulo, o que o DOM diz do quadro (tela.json do quadros_tomadas.mjs): "kicker ok" ou "SEM KICKER" (com título à vista)
def tela_de(p):
    try: return json.load(open(f'{p}/tela.json', encoding='utf-8'))
    except (OSError, ValueError): return {}
def marca(T, k):
    x = T.get(k)
    if not x or not x.get('tit'): return ''
    return ' · kicker ok' if x.get('kicker') else ' · SEM KICKER'
def abre(p, k, W, H): return Image.open(f'{p}/{k}.png').convert('RGB').resize((W, H), Image.LANCZOS)

def folha(p, saida, so=None):
    tem = json.load(open(f'{p}/tempos.json')); ts = sorted({k.split('_')[0] for k in tem}, key=lambda x: int(x[1:]))
    ts = [t for t in ts if not so or t in so]; W, H = 270, 480; T = tela_de(p); img = Image.new('RGB', (W * 3 * 2 + 10, H * ((len(ts) + 1) // 2)), (20, 20, 20))
    for n, t in enumerate(ts):
        for j, k in enumerate(quadros(tem, t)[:3]):
            im = rotulo(abre(p, k, W, H), f'{t} {k.split("_")[1]} {tem[k]:.2f}s' + marca(T, k), W)
            img.paste(im, ((n % 2) * (W * 3 + 10) + j * W, (n // 2) * H))
    img.save(saida, quality=92); return saida

def folha_cortes(p, saida):   # par de corte: último quadro de Tn | 1º de Tn+1 (salto de pose, item, luz, câmera, título)
    tem = json.load(open(f'{p}/tempos.json')); ts = sorted({k.split('_')[0] for k in tem}, key=lambda x: int(x[1:]))
    pares = list(zip(ts, ts[1:])); W, H = 270, 480; T = tela_de(p); COL = 3; img = Image.new('RGB', ((W * 2 + 16) * COL, H * ((len(pares) + COL - 1) // COL)), (20, 20, 20))
    for n, (a, b) in enumerate(pares):
        ka, kb = quadros(tem, a)[-1], quadros(tem, b)[0]; x0, y0 = (n % COL) * (W * 2 + 16), (n // COL) * H
        img.paste(rotulo(abre(p, ka, W, H), f'{a} fim {tem[ka]:.2f}s' + marca(T, ka), W), (x0, y0))
        img.paste(rotulo(abre(p, kb, W, H), f'{b} ini {tem[kb]:.2f}s' + marca(T, kb), W), (x0 + W, y0))
    img.save(saida, quality=92); return saida

if modo == 'antes':
    captura(f'{BASE}/antes'); print(f'ok: quadros de referência em {BASE}/antes')
elif modo == 'depois':
    if not os.path.exists(f'{BASE}/antes/tempos.json'): sys.exit('sem "antes": rode  regressao.py NN antes  ANTES de mexer')
    captura(f'{BASE}/depois'); A = json.load(open(f'{BASE}/antes/tempos.json')); D = json.load(open(f'{BASE}/depois/tempos.json'))
    ta, td = {k.split('_')[0] for k in A}, {k.split('_')[0] for k in D}
    if ta != td: sys.exit('número de tomadas mudou: regressão não se aplica (use revisar.py + revisores)')
    if sorted(A) != sorted(D): sys.exit('o "antes" foi capturado com a versão antiga (20/50/85 %): rode  regressao.py NN antes  de novo (na versão de antes do ajuste)')
    pode = {x.upper() for x in pode}; mud = {}
    for k in A:
        a = np.asarray(Image.open(f'{BASE}/antes/{k}.png').convert('L').resize((180, 320)), np.float32)
        d = np.asarray(Image.open(f'{BASE}/depois/{k}.png').convert('L').resize((180, 320)), np.float32)
        dif = float(np.abs(a - d).mean()); t = k.split('_')[0]
        if dif > 2.5: mud[t] = max(mud.get(t, 0), dif)
    fora = sorted([t for t in mud if t not in pode], key=lambda x: int(x[1:])); dentro = sorted([t for t in mud if t in pode], key=lambda x: int(x[1:]))
    nao = sorted([t for t in pode if t not in mud], key=lambda x: int(x[1:]))
    txt = (f'REGRESSÃO EP{nn}: pedidas {sorted(pode)}\n  mudaram (pedidas): {dentro}\n  pedidas que NÃO mudaram: {nao}\n'
           f'  mudaram SEM pedido: {[f"{t} ({mud[t]:.1f})" for t in fora]}\n' + ('REPROVADA: o ajuste mexeu em tomada não pedida' if fora else 'OK: só as tomadas pedidas mudaram'))
    open(f'{BASE}/relatorio.txt', 'w', encoding='utf-8').write(txt); print(txt)
    for t in fora + dentro:
        for lado in ('antes', 'depois'): folha(f'{BASE}/{lado}', f'{BASE}/{t}_{lado}.jpg', {t})
    print(f'folhas: {BASE}/<Tn>_antes.jpg × <Tn>_depois.jpg'); sys.exit(1 if fora else 0)
elif modo == 'folha':
    p = pode[0] if pode else f'{BASE}/atual'
    if not pode: captura(p)
    print('ok:', folha(p, f'{BASE}/folha.jpg'), '·', folha_cortes(p, f'{BASE}/folha_cortes.jpg'))
else: sys.exit(__doc__)
