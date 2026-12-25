#!/usr/bin/env python3
"""Acabamento de cinema (skill cinema-3d; nasceu no curta "Perdido na mata", Bruno 13/12).
Vídeo renderizado a 120 fps -> 24, 30 ou 60 fps com desfoque de movimento de obturador ~216° (média dos primeiros quadros de cada grupo;
no grupo que tem corte de plano, só os quadros do plano novo: sem fantasma entre planos), mais um LOOK de cor com nome.

Uso (na pasta projeto/):  python pipeline/cinema.py entrada_120fps.mp4 saida.mp4 --cortes 0,3.8,7.3 [--fps 24] [--look chuva-fria]
  --cortes: início de cada plano em s (= T do plano); o corte no vídeo cai em T + 0,2 s (ep-core: quadro 30 fps − 3).
  --look:   um dos LOOKS abaixo (padrão chuva-fria).  python pipeline/cinema.py --looks  lista os looks.
  --efeitos plano.json: efeitos por tempo do plano ("efeitos", rev. 15 do curta Ferro-velho), aplicados quadro a quadro antes do look:
     {"tipo": "tom", "de", "ate", "rgb": [r, g, b], "sat", "rampa"}  cor de um ato (ganho por canal e saturação, entra e sai em "rampa" s);
     {"tipo": "tremor", "golpes": true | "t": [...], "forca"}       a imagem treme 0,25 s em cada golpe (acao.golpes; o último de cada zumbi 1,6x).
  --plano:  epNN.plano.json — LOOK POR PLANO (Bruno 13/12, Helicóptero v12: "aplique diferentes filtros, trabalhe a ideia em cada take"):
            cada plano pode ter "look"; sem ele vale o look do plano anterior (o primeiro: --look). O look troca no corte (t + 0,2 s);
            num plano com "funde": N (transição sem corte) o look anterior se funde no novo nos N quadros (30 fps) da transição.
Todos os looks terminam com a curva de celular (o brilho fica dentro do padrão: canal/video3d-pontos.json, ponto Brilho);
conferir o resultado com  python ../ferramentas/medir_video.py saida.mp4.
"""
import sys, subprocess, json, numpy as np

import os
_LOOKS = json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'cinema', 'looks.json'), encoding='utf-8'))
CELULAR = "curves=master='%s'" % _LOOKS['celular']   # v2 (Bruno 13/12): levanta sombras e meios-tons, preto puro

# cada look (cinema/looks.json, 13/12 — fonte única com a Sandbox e o catálogo filtro.<id>): halo (halation nas luzes), base (curva de contraste),
# cor (colorbalance), sat, contraste, aberração (px), vinheta, grão, extra
LOOKS = _LOOKS['looks']

def grade(nome, tag=''):
    L = LOOKS[nome]; f = []
    if L['halo']:
        f.append(f"split=2[base{tag}][hl{tag}];[hl{tag}]curves=master='0/0 0.6/0 1/1',gblur=sigma=26,colorchannelmixer=rr=1:gg=0.6:bb=0.42[halo{tag}];"
                 f"[base{tag}][halo{tag}]blend=all_mode=screen:all_opacity={L['halo']}")
    if L['base']: f.append(f"curves=master='{L['base']}'")
    if L['cor']: f.append(f"colorbalance={L['cor']}")
    if L['sat'] != 1 or L['contraste'] != 1: f.append(f"eq=saturation={L['sat']}:contrast={L['contraste']}")
    if L.get('extra'): f.append(L['extra'])
    if L['aberracao']: f.append(f"rgbashift=rh=-{L['aberracao']}:bh={L['aberracao']}")
    if L['vinheta']: f.append(f"vignette=angle={L['vinheta']}")
    f += [CELULAR, "eq=saturation=1.08", f"noise=alls={L['grao']}:allf=t+u", "unsharp=5:5:0.35", "format=yuv420p"]
    return ','.join(f)

def grafo(trechos):
    """trechos = [(ini, fim, look, (look_antes, dur) | None)] em s do vídeo de saída -> filter_complex que dá [v]."""
    if len(trechos) == 1: return f'[0:v]{grade(trechos[0][2])}[v]'
    n = len(trechos) + sum(1 for t in trechos if t[3]); g = [f"[0:v]split={n}" + ''.join(f'[s{i}]' for i in range(n))]; k = 0; saidas = []
    for i, (a, b, look, fu) in enumerate(trechos):
        corta = lambda x, y: f"trim=start={x:.4f}:end={y:.4f},setpts=PTS-STARTPTS" if y else f"trim=start={x:.4f},setpts=PTS-STARTPTS"
        if not fu:
            g.append(f"[s{k}]{corta(a, b)},{grade(look, f'_{i}')}[t{i}]"); k += 1; saidas.append(f'[t{i}]'); continue
        ant, d = fu; d = min(d, (b - a) if b else d)
        g.append(f"[s{k}]{corta(a, b)},{grade(look, f'_{i}')},split=2[n{i}a][n{i}b]"); k += 1
        g.append(f"[s{k}]{corta(a, a + d)},{grade(ant, f'_{i}x')}[x{i}]"); k += 1
        g.append(f"[n{i}a]trim=end={d:.4f},setpts=PTS-STARTPTS[y{i}]")
        g.append(f"[x{i}][y{i}]blend=all_expr='A*(1-min(T/{d:.4f},1))+B*min(T/{d:.4f},1)',format=yuv420p[f{i}]")
        g.append(f"[n{i}b]trim=start={d:.4f},setpts=PTS-STARTPTS[r{i}]"); saidas += [f'[f{i}]', f'[r{i}]']
    g.append(''.join(saidas) + f"concat=n={len(saidas)}:v=1:a=0[v]")
    return ';'.join(g)

def trechos_do_plano(plano, look0):
    P = json.load(open(plano, encoding='utf-8')); pl = P['planos']; out = []; atual = P.get('look', look0)
    for i, p in enumerate(pl):
        novo = p.get('look', atual); ini = 0 if i == 0 else 4 * (round((p['t'] + .3) * 30) - 3) / 120 - .02;   # o quadro de saída que já começa no plano novo (obturador) leva o look novo
        fu = (atual, p['funde'] / 30) if p.get('funde') and novo != atual and i else None
        if out and novo == out[-1][2] and not fu: atual = novo; continue
        if out: out[-1][1] = ini
        out.append([ini, None, novo, fu]); atual = novo
    for t in out: assert t[2] in LOOKS, f"look desconhecido no plano: {t[2]}"
    return [tuple(t) for t in out]

GRADE = grade('chuva-fria')

def filtros_take(P, fps, H):
    """Filtro por take (Bruno 19/12: cada take com o seu, feito para o ângulo; nunca apagar o ponto onde o olho está).
    Plano: "filtros": {nome: {...}} e em cada plano "filtro": {"nome": ..., campos que trocam}. Campos (todos opcionais):
      foco  [[x, y], ...] ponto do olhar na tela (0–1, de cima à esquerda), anda pelos pontos ao longo do take (rosto medido no navegador)
      raio  tamanho da área do foco (fração da altura; .28)    luz    quanto o foco sobe (.0–.35; ganho suave, sem estourar)
      vinheta  quanto as bordas LONGE do foco descem (.0–.4)   expo   ganho geral (1)
      rgb   ganho por canal [r, g, b] (cor do take)             sat    saturação (1)        sombra  levanta o preto (0–.05)
    Troca seca no corte (quadro do corte de cada plano)."""
    PL = P.get('planos', [])
    if not any('filtro' in p for p in PL): return None
    QF = lambda s: round((s + .3) * 30) - 3
    CUTS = [QF(p['t']) / 30 for p in PL] + [QF(P.get('fim', PL[-1]['t'] + 5)) / 30 + 9]
    BASE = {'foco': [[.5, .4]], 'raio': .28, 'luz': .0, 'vinheta': .0, 'expo': 1., 'rgb': [1, 1, 1], 'sat': 1., 'sombra': 0.}
    F = [{**BASE, **P.get('filtros', {}).get(p.get('filtro', {}).get('nome'), {}), **p.get('filtro', {})} for p in PL]
    cache = {}
    def grade_take(t, im):
        i = max(0, sum(1 for c in CUTS[:-1] if c <= t) - 1); f = F[i]; h, w = im.shape[:2]
        u = min(1., max(0., (t - CUTS[i]) / max(.01, CUTS[i + 1] - CUTS[i]))); u = u * u * (3 - 2 * u)
        fo = f['foco']; k = u * (len(fo) - 1); a = int(min(len(fo) - 2, k)) if len(fo) > 1 else 0
        fx, fy = (fo[0] if len(fo) == 1 else [fo[a][j] + (fo[a + 1][j] - fo[a][j]) * (k - a) for j in (0, 1)])
        if (h, w) not in cache:
            yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); cache[(h, w)] = (xx / h, yy / h)
        X, Y = cache[(h, w)]
        d = np.sqrt((X - fx * w / h) ** 2 + (Y - fy) ** 2)
        ss = lambda e0, e1, x: (lambda v: v * v * (3 - 2 * v))(np.clip((x - e0) / (e1 - e0), 0, 1))
        r = f['raio']
        g = f['expo'] * (1 + f['luz'] * (1 - ss(r * .5, r * 2.2, d))) * (1 - f['vinheta'] * ss(r * 1.5, r * 1.5 + .6, d))
        if f['sat'] != 1:
            y = im @ np.array([.299, .587, .114], np.float32); im = y[..., None] + (im - y[..., None]) * f['sat']
        im = im * g[..., None] * np.array(f['rgb'], np.float32)
        hi = 235.; im = np.where(im > hi, hi + (im - hi) * .35, im)            # joelho: o foco sobe sem estourar
        if f['sombra']: im = im + f['sombra'] * 255 * (1 - np.clip(im, 0, 255) / 255)
        return im
    return grade_take

def efeitos(plano, fps, H):
    """função (n, quadro float32) -> quadro, com os efeitos do plano; None se o plano não tem efeitos."""
    P = json.load(open(plano, encoding='utf-8')); E = [e for e in P.get('efeitos', []) if 'tipo' in e]
    FT = filtros_take(P, fps, H)
    if not E and not FT: return None
    QF = lambda s: round((s + .3) * 30) - 3                       # tempo do plano -> quadro de 30 fps (ep-core); vídeo = quadro / 30
    sm = lambda u: (lambda v: v * v * (3 - 2 * v))(min(1., max(0., u)))
    TOM = [(QF(e['de']) / 30, QF(e['ate']) / 30, np.array(e['rgb'], np.float32), e.get('sat', 1.), e.get('rampa', .5)) for e in E if e['tipo'] == 'tom']
    HITS = []
    for e in E:
        if e['tipo'] != 'tremor': continue
        if e.get('golpes'):
            HITS += [(QF(t) / 30, e.get('forca', 6) * (1.6 if n == len(g) - 1 else 1)) for g in P['acao']['golpes'] for n, t in enumerate(g)]
        HITS += [(QF(t) / 30, e.get('forca', 6)) for t in e.get('t', [])]
    px = H / 1920
    def fx(n, im):
        t = n / fps
        for a, b, rgb, sat, r in TOM:
            w = sm((t - a) / r) * (1 - sm((t - b) / r)) if a > 0 else 1 - sm((t - b) / r)
            if w <= 0: continue
            if sat != 1:
                y = im @ np.array([.299, .587, .114], np.float32); im = y[..., None] + (im - y[..., None]) * (1 + (sat - 1) * w)
            im = im * (1 + (rgb - 1) * w)
        dx = dy = 0.
        for th, F in HITS:
            d = t - th
            if 0 <= d < .25:
                A = F * px * np.exp(-d / .07); dx += A * np.cos(d * 95); dy += A * .7 * np.sin(d * 71 + 1)
        if FT: im = FT(t, im)
        dx, dy = int(round(dx)), int(round(dy))
        if dx or dy:                                               # desloca e repete a borda (sem faixa preta)
            im = np.roll(im, (dy, dx), (0, 1))
            if dx > 0: im[:, :dx] = im[:, dx:dx + 1]
            if dx < 0: im[:, dx:] = im[:, dx - 1:dx]
            if dy > 0: im[:dy] = im[dy:dy + 1]
            if dy < 0: im[dy:] = im[dy - 1:dy]
        return im
    print(f'efeitos: {len(TOM)} tons, {len(HITS)} tremores, filtro por take: {"sim" if FT else "não"}')
    return fx   # compatível com quem importava GRADE

def main():
    a = sys.argv[1:]
    if '--looks' in a:
        for k, v in LOOKS.items(): print(f'{k:11s} {v["desc"]}')
        return
    src, out = a[0], a[1]
    T = [float(x) for x in a[a.index('--cortes') + 1].split(',')]
    fps = int(a[a.index('--fps') + 1]) if '--fps' in a else 24
    look = a[a.index('--look') + 1] if '--look' in a else 'chuva-fria'
    trechos = trechos_do_plano(a[a.index('--plano') + 1], look) if '--plano' in a else [(0, None, look, None)]
    ent = int(a[a.index('--entrada') + 1]) if '--entrada' in a else 120   # fps do render (rascunho a 15 fps: render a 30, 13/12)
    assert fps in (15, 24, 30, 60) and ent % fps == 0, 'fps: 15 (rascunho), 24, 30 ou 60; o render (--entrada) tem de ser múltiplo'
    assert look in LOOKS, f'look desconhecido: {look} ({", ".join(LOOKS)})'
    G = ent // fps; TOMA = max(1, round(G * .6))       # grupo de quadros de 120 fps por quadro de saída; obturador ~216°
    cut120 = {round(ent / 30 * (round((t + .3) * 30) - 3)) for t in T[1:]}   # quadro do corte a 120 fps
    info = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,nb_frames', '-of', 'json', src]))['streams'][0]
    W, H = info['width'], info['height']; N = W * H * 3
    FX = efeitos(a[a.index('--efeitos') + 1], fps, H) if '--efeitos' in a else None
    dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-', '-i', src,
                            '-filter_complex', grafo(trechos), '-map', '[v]', '-map', '1:a', '-c:v', 'libx264', '-preset', 'slow', '-b:v', '16M', '-maxrate', '20M', '-bufsize', '32M', '-tune', 'grain',
                            '-c:a', 'aac', '-b:a', '256k', '-shortest', out], stdin=subprocess.PIPE)
    i, g, n = 0, [], 0
    while True:
        b = dec.stdout.read(N)
        if len(b) < N: break
        k = i % G
        if k < TOMA:
            if i in cut120 and k > 0: g = []          # corte no meio do obturador: começa de novo no plano novo
            g.append(np.frombuffer(b, np.uint8).astype(np.uint16))
        if k == TOMA - 1:
            if FX:
                q = FX(n, (sum(g).astype(np.float32) / len(g)).reshape(H, W, 3))
                enc.stdin.write(np.clip(q + .5, 0, 255).astype(np.uint8).tobytes())
            else:
                enc.stdin.write((sum(g) // len(g)).astype(np.uint8).tobytes())
            g = []; n += 1
        i += 1
    enc.stdin.close(); enc.wait(); dec.wait()
    print(f'ok: {out} ({n} quadros a {fps} fps, looks {' > '.join(t[2] for t in trechos)}, de {i} a {ent} fps; cortes sem fantasma: {len(cut120)})')

if __name__ == '__main__':
    main()
