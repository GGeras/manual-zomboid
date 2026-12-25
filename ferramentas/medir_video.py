"""Confere brilho e volume de um vídeo pronto contra o padrão (canal/video3d-pontos.json: brilho; canal/padrao-audio.md).

Uso: python ferramentas/medir_video.py <video.mp4> [--ignorar-fim 4]
  --ignorar-fim N: segundos do fim fora da conta (preto final + logo). Padrão 0.
     python ferramentas/medir_video.py --ep NN [video.mp4] [--3d]     PORTÃO DO VÍDEO (21/12; o revisar.py NN --video chama; ver portao() abaixo)
Mede o brilho médio (Y, 0–255) a cada 0,5 s e o volume (integrado, janela de 3 s, pico).
Trecho quase preto (Y < 20) conta como preto proposital (fade/corte) e não é cobrado.
Clarão (relâmpago) acima do máximo é aceito se durar até 0,5 s.
"""
import re
import subprocess
import sys

BRILHO_MEDIA = (55, 85)     # média do vídeo inteiro
BRILHO_JANELA = (35, 140)   # cada 0,5 s
PRETO = 20
LUFS = (-17.0, -15.0)
LUFS_3S = (-24.0, -12.0)    # janela de 3 s (fora de silêncio proposital)
PICO = -1.5


def brilho(video):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', video, '-vf', 'fps=2,signalstats,metadata=print:key=lavfi.signalstats.YAVG',
                          '-f', 'null', '-'], capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    return [float(v) for v in re.findall(r'YAVG=([\d.]+)', out)]


def volume(video):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', video, '-af', 'ebur128=peak=true:framelog=verbose', '-f', 'null', '-'],
                         capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    curto = [(float(t), float(s)) for t, s in re.findall(r't:\s*([\d.]+).*?S:\s*(-?[\d.]+)', out)]
    i = re.search(r'I:\s*(-?[\d.]+) LUFS', out.split('Summary:')[-1])
    p = re.search(r'Peak:\s*(-?[\d.]+|-inf) dBFS', out.split('Summary:')[-1])
    return float(i.group(1)), (float(p.group(1)) if p and p.group(1) != '-inf' else None), curto


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    video = sys.argv[1]
    fim = float(sys.argv[sys.argv.index('--ignorar-fim') + 1]) if '--ignorar-fim' in sys.argv else 0.0
    erros = []

    ys = brilho(video)
    dur = len(ys) / 2
    ys = ys[:max(1, int((dur - fim) * 2))]
    uteis = [y for y in ys if y >= PRETO]
    media = sum(uteis) / max(1, len(uteis))
    print(f'Brilho: média {media:.0f} (padrão {BRILHO_MEDIA[0]}–{BRILHO_MEDIA[1]}), janelas {min(uteis):.0f}–{max(uteis):.0f}')
    if not BRILHO_MEDIA[0] <= media <= BRILHO_MEDIA[1]:
        erros.append(f'brilho médio {media:.0f} fora de {BRILHO_MEDIA}')
    run = 0
    for k, y in enumerate(ys + [0]):
        t = k / 2
        if PRETO <= y < BRILHO_JANELA[0]:
            erros.append(f'{int(t // 60):02d}:{t % 60:04.1f} escuro demais (Y {y:.0f})')
        run = run + 1 if y > BRILHO_JANELA[1] else 0
        if run == 2:
            erros.append(f'{int(t // 60):02d}:{t % 60:04.1f} claro demais por mais de 0,5 s (Y {y:.0f})')

    i, pico, curto = volume(video)
    print(f'Volume: {i:.1f} LUFS (padrão {LUFS[0]} a {LUFS[1]}), pico {pico} dBFS (máx {PICO})')
    if not LUFS[0] <= i <= LUFS[1]:
        erros.append(f'volume {i:.1f} LUFS fora de {LUFS}')
    if pico is not None and pico > PICO:
        erros.append(f'pico {pico} acima de {PICO}')
    limite = dur - fim
    altos = [t for t, s in curto if t <= limite and s > LUFS_3S[1]]
    baixos = [t for t, s in curto if 3 <= t <= limite and -70 < s < LUFS_3S[0]]
    if altos:
        erros.append(f'{len(altos)} momento(s) alto demais (3 s > {LUFS_3S[1]} LUFS), o primeiro em {altos[0]:.1f} s')
    if baixos:
        erros.append(f'{len(baixos)} momento(s) baixo demais (3 s < {LUFS_3S[0]} LUFS), o primeiro em {baixos[0]:.1f} s')

    print('OK' if not erros else 'FORA DO PADRÃO:\n- ' + '\n- '.join(erros[:20]))
    sys.exit(1 if erros else 0)


# ======================================== PORTÃO DO VÍDEO (21/12, 4ª revisão do EP60) ========================================
# Os portões de luz (luz_portoes.mjs) medem a PÁGINA; o vídeo renderizado saiu diferente (C-1: a noite das 22 h a 88–94% da tarde das 18 h 15
# no mesmo píer, e a página dava a noite escura). Este portão mede o VÍDEO (previa.mp4 ou video.mp4), depois do encode, e reprova com ERRO:
#   NOITE CLARA NO VÍDEO      o mesmo chão (superfície + casa de 4 m do mundo, pixels fora do alcance das fontes, do luz_video.json do luz_portoes)
#                             numa hora com < 70% da luz da tabela do jogo mede, no vídeo, mais que max(0,5; 1,25 × (luz_a / luz_b)^(1/2,2)) do
#                             mesmo chão na hora mais clara (noite do jogo ≈ 0,15 do dia → ≤ 0,5 do brilho da tarde)
#   LUZ PULOU NO VÍDEO        entre dois quadros seguidos da mesma tomada (fora do corte, do clarão do corte e da abertura): ≥ 70% das células da
#                             faixa da cena (y 720–1500 de 1920, grade 8 × 6) mudam para o mesmo lado e a mediana muda > 20% por quadro de 30 fps
#   PISCA NO VÍDEO            um pedaço do quadro vai e volta (A, B, A) em 2 ou 4 quadros seguidos, várias vezes em 16 quadros: porta, objeto ou
#                             peça que troca de estado quadro sim, quadro não (EP62, porta do 01:02; amostra espaçada não vê). Só vídeo de 60 fps, fora da abertura (fogo)
#   BRILHO FORA DO PADRÃO     janela de 0,5 s (fora do preto proposital, Y < 20) abaixo de 30 ou acima de 140 por ≥ 1 s (vídeo 3D: os limites do
#                             canal/video3d-pontos.json, 35–140 e média 55–85, como ERRO; dicas: a média fora de 55–85 é AVISO)
#   ITEM DA MÃO APAGADO NO VÍDEO  à noite (tabela ≤ 0,3) o item da mão (pixels do luz_video.json) mede < 0,6 × o mesmo item de dia (≥ 0,7)
#                             e o contraste com o anel em volta é < 1,5: silhueta (P-7, L10, C3)
#   KICKER SUMIU NO VÍDEO     nos quadros em que o DOM tem o kicker à vista (kicker.json do tela.mjs), o vermelho do kicker some da caixa dele
#                             (< 30% da mediana do vídeo) por ≥ 2 quadros
# Exceção só declarada: "aceitos" do epNN.ep.json ([de, até, "começo da mensagem", "motivo"]) -> ACEITO. Saída também em inspecao/video.txt.
def portao(nn, video=None, d3=False):
    import json, os, glob
    import numpy as np
    proj = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'projeto'); os.chdir(proj)
    man = json.load(open(f'ep{nn}.ep.json', encoding='utf-8')); OUT = f'out/Video {nn} - {man["nome"]}'
    video = video or f'{OUT}/previa.mp4'
    if not os.path.exists(video): print(f'ERRO vídeo: {video} não existe'); return 1
    cfg = open(f'ep{nn}.cfg.js', encoding='utf-8').read(); m = re.search(r'\bOFF:\s*([\d.]+)', cfg); OFFS = float(m.group(1)) if m else 0.0
    ev = next((e for e in [video + '.events.json', f'raw{nn}.mp4.events.json', f'{OUT}/previa.mp4.events.json'] if os.path.exists(e)), None)
    cuts = sorted(x['frame'] for x in json.load(open(ev, encoding='utf-8')) if x.get('type') == 'cut') if ev else []
    def ler(n):
        try: return json.load(open(f'{OUT}/inspecao/{n}', encoding='utf-8'))
        except (OSError, ValueError): return None
    LV, KK = ler('luz_video.json'), ler('kicker.json')
    # os dados da página (pixels do chão e do item, caixa e quadros do kicker) só valem para o vídeo feito da mesma versão: cortes iguais
    pre = []
    for nome, d in (('luz_video.json', LV), ('kicker.json', KK)):
        if d is not None and cuts and d.get('cortes') is not None and [int(x) for x in d['cortes']] != [int(x) for x in cuts]:
            pre.append(f'ERRO   0.00s  DADOS DA PÁGINA × VÍDEO: inspecao/{nome} tem os cortes {d["cortes"]} e o vídeo {cuts}: a página mudou depois do render (rodar revisar.py NN e renderizar de novo); portões do vídeo que usam a página pulados')
    # e a página não pode ter mudado depois do render (arquivo do episódio ou do motor mais novo que o vídeo)
    ARQ = [f'ep{nn}.js', f'ep{nn}.cfg.js', f'ep{nn}.tomadas.json', f'ep{nn}.html', 'tomada.js', 'engine.js', 'ep3d.js', 'ep-core.js', 'cenarios.js', 'animacoes.js', 'cena.js', 'pz.js', 'luzmapa.js', 'luz.js', 'empunhar.js']
    novos = [a for a in ARQ if os.path.exists(a) and os.path.getmtime(a) > os.path.getmtime(video) + 1]
    if novos and (LV is not None or KK is not None) and not pre:
        pre.append(f'ERRO   0.00s  DADOS DA PÁGINA × VÍDEO: {", ".join(novos)} mudou depois do render de {os.path.basename(video)}: os pixels da página (luz_video.json, kicker.json) não são os do vídeo (renderizar de novo; o build faz na ordem certa); portões do vídeo que usam a página pulados')
    if pre: LV, KK = None, None
    pr = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', video], capture_output=True, text=True).stdout.strip().strip(',').splitlines()[0]
    a, b = (pr.split('/') + ['1'])[:2]; fps = float(a) / float(b or 1)
    W, H = 360, 640; FR = W * H * 3; sc = W / 540
    # quadros que o NOITE CLARA usa: o mais perto de cada amostra
    AM = (LV or {}).get('amostras', []); MA = (LV or {}).get('mao', []); quer = {int(round(x['t'] * fps)): None for x in AM + MA}
    KB = {}   # tomada -> (caixa no vídeo, quadros de vídeo esperados)
    if KK:
        for k, v in KK.get('tomadas', {}).items():
            if v.get('red') or not v.get('q'): continue
            r = v['r']; bx = [max(0, int(r[0] * W / 1080) - 1), max(0, int(r[1] * H / 1920) - 1), min(W, int(r[2] * W / 1080) + 2), min(H, int(r[3] * H / 1920) + 2)]
            q = sorted(v['q']); KB[int(k)] = (bx, int(np.ceil(q[0] / 30 * fps)), int(q[-1] / 30 * fps))
    y0b, y1b = int(720 / 1920 * H), int(1500 / 1920 * H)
    proc = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', video, '-vf', f'scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    cel, red, k = [], {}, 0
    ant, vai = [], []   # PISCA NO VÍDEO: os 5 últimos quadros a 180 × 320 e, por quadro, os blocos de 10 × 10 que foram e voltaram
    bl = lambda x: x.reshape(32, 10, 18, 10).mean(axis=(1, 3))
    while True:
        buf = proc.stdout.read(FR)
        if len(buf) < FR: break
        fr = np.frombuffer(buf, np.uint8).reshape(H, W, 3).astype(np.float32)
        Y = .2126 * fr[..., 0] + .7152 * fr[..., 1] + .0722 * fr[..., 2]
        band = Y[y0b:y1b]; hh, ww = band.shape[0] // 8 * 8, W // 6 * 6
        cel.append(band[:hh, :ww].reshape(8, hh // 8, 6, ww // 6).mean(axis=(1, 3)).ravel())
        ant = (ant + [Y.reshape(320, 2, 180, 2).mean(axis=(1, 3))])[-5:]
        m = np.zeros((32, 18), bool)
        for p2 in (1, 2):
            if len(ant) > 2 * p2:
                d1 = bl(np.abs(ant[-1] - ant[-1 - p2])); m |= (d1 > 11) & (bl(np.abs(ant[-1] - ant[-1 - 2 * p2])) < .35 * d1)
        vai.append(m)
        if k in quer: quer[k] = Y
        for t, (bx, q0, q1) in KB.items():
            if q0 <= k <= q1:
                c = fr[bx[1]:bx[3], bx[0]:bx[2]]
                red[k] = (t, int(((c[..., 0] > 140) & (c[..., 0] - c[..., 1] > 80) & (c[..., 0] - c[..., 2] > 60)).sum()))
        k += 1
    proc.wait(); n = k; dur = n / fps; achados = []
    add = lambda t, msg: achados.append((t, msg))
    fim_util = dur - (3.0 if os.path.basename(video).startswith('video') else 0.0)   # final: o cartão do logo no fim fica fora
    # ---- NOITE CLARA NO VÍDEO
    def med(Y, pts):
        v = [float(Y[min(H - 2, max(1, int(round(y * sc)))) - 1:min(H - 2, max(1, int(round(y * sc)))) + 2,
                     min(W - 2, max(1, int(round(x * sc)))) - 1:min(W - 2, max(1, int(round(x * sc)))) + 2].mean()) for x, y in pts]
        return float(np.median(v)) if v else None
    S = []
    for x in AM:
        Y = quer.get(int(round(x['t'] * fps)))
        if Y is None: continue
        S.append(dict(x, v={kk: med(Y, pts) for kk, pts in x['px'].items()}))
    vistos = set()
    for A in S:
        pior = None
        for B in S:
            if B['i'] == A['i'] or not (A['amb'] < .7 * B['amb']) or abs(A['hora'] - B['hora']) < .5: continue
            lim = min(.85, max(.5, 1.25 * (A['amb'] / max(1e-3, B['amb'])) ** (1 / 2.2)))
            for kk, va in A['v'].items():
                vb = B['v'].get(kk)
                if va is None or vb is None or vb < 12: continue
                if va > lim * vb and va - lim * vb > 3 and (not pior or va / vb > pior[0]): pior = (va / vb, kk, va, vb, B, lim)
        if pior and (A['i'], pior[4]['i']) not in vistos:
            vistos.add((A['i'], pior[4]['i'])); r, kk, va, vb, B, lim = pior
            hh = lambda h: f'{int(h)} h {round(h % 1 * 60):02d}'
            add(A['t'], f'NOITE CLARA NO VÍDEO: {kk} na T{A["i"]} às {hh(A["hora"])} (luz {str(round(A["amb"], 2)).replace(".", ",")} na tabela do jogo) mede {va:.0f} no vídeo e na T{B["i"]} às {hh(B["hora"])} (luz {str(round(B["amb"], 2)).replace(".", ",")}) mede {vb:.0f}: {r * 100:.0f}% (máx {lim * 100:.0f}%; noite do jogo ≈ 0,15 do dia: fora do raio da fonte, a noite fica ≤ metade do mesmo chão de dia)')
    # ---- ITEM DA MÃO APAGADO NO VÍDEO (4ª revisão do EP60 P-7: à noite o robalo na mão virou silhueta preta; a página dava o peixe claro)
    MV = []
    for x in MA:
        Y = quer.get(int(round(x['t'] * fps)))
        if Y is None: continue
        MV.append(dict(x, v={nm: (med(Y, d['i']), med(Y, d['b'])) for nm, d in x['itens'].items() if len(d['i']) >= 30 and len(d['b']) >= 30}))
    vistos2 = set()
    for a in MV:
        if a['amb'] > .3: continue
        for nm, (yi, yb) in a['v'].items():
            dia = [b['v'][nm][0] for b in MV if b['amb'] >= .7 and nm in b['v'] and b['v'][nm][0] is not None]
            if yi is None or yb is None or not dia or (a['i'], nm) in vistos2: continue
            yd = max(dia); ct = (max(yi, yb) + 5) / (min(yi, yb) + 5)
            if yi < .6 * yd and ct < 1.5:
                vistos2.add((a['i'], nm))
                add(a['t'], f'ITEM DA MÃO APAGADO NO VÍDEO: {nm} na T{a["i"]} mede {yi:.0f} no vídeo (de dia {yd:.0f}; mín 60%) e o fundo em volta {yb:.0f} (contraste {ct:.2f}, mín 1,5): à noite o item vira silhueta — no raio da fonte, de flanco para a câmera, ou luz de recorte nele'.replace(f'{ct:.2f}', f'{ct:.2f}'.replace('.', ',')))
    # ---- PISCA NO VÍDEO
    V = np.array(vai); i = int((OFFS + .2) * fps) if fps > 45 else n; trecho = []   # só 60 fps (a falha é do meio quadro); [início, fim, bloco]
    while i < min(n, int(fim_util * fps)):
        c = V[i:i + 16].sum(axis=0)
        if c.max() >= 8:
            y, x = np.unravel_index(c.argmax(), c.shape)
            if trecho and i - trecho[-1][1] <= 16: trecho[-1][1] = i + 16
            else: trecho.append([i, i + 16, (int(x) * 60 + 30, int(y) * 60 + 30)])
            i += 16
        else: i += 4
    for q0, q1, (x, y) in trecho:
        add(q0 / fps, f'PISCA NO VÍDEO: de {q0 / fps:.1f} a {min(n, q1) / fps:.1f} s um pedaço do quadro perto de x {x}, y {y} (em 1080 × 1920) vai e volta entre quadros seguidos (porta, objeto ou peça trocando de estado; olhar 6 quadros em sequência)')
    # ---- LUZ PULOU NO VÍDEO
    C = np.array(cel) + 1.0; thr = 1.2 ** (30 / fps) - 1; perto = lambda kk: any(c - 1 <= kk * 30 / fps <= c + 7 for c in cuts)
    for kk in range(1, n):
        t = kk / fps
        if t < OFFS + .6 or t > fim_util or perto(kk) or perto(kk - 1): continue
        r = C[kk] / C[kk - 1]; d = r - 1; md = float(np.median(d))
        if abs(md) > thr and (np.sign(d) == np.sign(md)).mean() >= .7 and (np.abs(d) > thr / 2).mean() >= .7:
            add(t, f'LUZ PULOU NO VÍDEO: a cena muda {md * 100:+.0f}% de brilho de um quadro para o outro sem corte ({int(fps)} fps; máx {thr * 100:.0f}% por quadro; acende/apaga só em rampa de 3–10 quadros de 30 fps)')
    # ---- BRILHO FORA DO PADRÃO (janela de 0,5 s, YAVG do signalstats, como o medir_video.py)
    ys = brilho(video); ys = ys[:max(1, int(fim_util * 2))]; uteis = [y for y in ys if y >= PRETO]
    lo, hi = (BRILHO_JANELA if d3 else (30, BRILHO_JANELA[1]))
    run = []
    for j, y in enumerate(ys + [PRETO]):
        if j / 2 > OFFS + .5 and PRETO <= y and (y < lo or y > hi): run.append((j / 2, y)); continue
        if len(run) >= 2: add(run[0][0], f'BRILHO FORA DO PADRÃO: {"escuro" if run[0][1] < lo else "claro"} demais de {run[0][0]:.1f} a {run[-1][0] + .5:.1f} s (Y {min(v for _, v in run):.0f}–{max(v for _, v in run):.0f}; janela de 0,5 s entre {lo} e {hi}; canal/video3d-pontos.json, ponto brilho)')
        run = []
    media = sum(uteis) / max(1, len(uteis)); info = [f'INFO: {os.path.basename(video)} {n} quadros a {fps:g} fps, {len(cuts)} cortes; brilho médio {media:.0f} (padrão {BRILHO_MEDIA[0]}–{BRILHO_MEDIA[1]})']
    if not BRILHO_MEDIA[0] <= media <= BRILHO_MEDIA[1]:
        if d3: add(0, f'BRILHO FORA DO PADRÃO: média {media:.0f} do vídeo fora de {BRILHO_MEDIA[0]}–{BRILHO_MEDIA[1]}')
        else: info.append(f'AVISO: brilho médio {media:.0f} fora de {BRILHO_MEDIA[0]}–{BRILHO_MEDIA[1]} (limite do vídeo 3D; nas dicas só avisa)')
    # ---- KICKER SUMIU NO VÍDEO
    if red:
        ref = float(np.median([v for _, v in red.values()])); lim = max(3, .3 * ref); seq = []
        for kk in sorted(red) + [None]:
            if kk is not None and red[kk][1] < lim and (not seq or kk == seq[-1] + 1): seq.append(kk); continue
            if len(seq) >= 2: add(seq[0] / fps, f'KICKER SUMIU NO VÍDEO: T{red[seq[0]][0]} de {seq[0] / fps:.2f} a {(seq[-1] + 1) / fps:.2f} s o kicker não aparece no vídeo ({red[seq[0]][1]} px vermelhos na caixa dele × mediana {ref:.0f}) e a página tem o kicker à vista (T12)')
            seq = [kk] if kk is not None and red[kk][1] < lim else []
    if not AM: info.append('INFO: sem inspecao/luz_video.json (o luz_portoes.mjs grava no revisar.py): NOITE CLARA NO VÍDEO pulado')
    else: info.append(f'INFO: {len(S)} amostra(s) de chão por hora medidas no vídeo')
    if red: info.append(f'INFO: kicker conferido em {len(red)} quadro(s) do vídeo (mediana {float(np.median([v for _, v in red.values()])):.0f} px vermelhos na caixa)')
    if not KB: info.append('INFO: sem inspecao/kicker.json (o tela.mjs grava no revisar.py): KICKER SUMIU NO VÍDEO pulado')
    ACE = man.get('aceitos') or []; L = []
    for t, msg in sorted(achados):
        ac = next((x for x in ACE if (x[0] is None or t >= x[0] - .05) and (x[1] is None or t <= x[1] + .05) and msg.startswith(x[2])), None)
        L.append(f'{"ACEITO" if ac else "ERRO"} {t:6.2f}s  {msg}' + (f'  [aceito: {ac[3]}]' if ac else ''))
    L = pre + L; nE = sum(1 for x in L if x.startswith('ERRO'))
    txt = f'VÍDEO — episódio {nn} ({man["nome"]})\n' + '\n'.join(info) + '\n\n' + ('\n'.join(L) or 'Nenhum problema no vídeo.') + f'\n{nE} erro(s)\n'
    try: os.makedirs(f'{OUT}/inspecao', exist_ok=True); open(f'{OUT}/inspecao/video.txt', 'w', encoding='utf-8').write(txt)
    except OSError: pass
    print(txt); return 1 if nE else 0


if __name__ == '__main__':
    if '--ep' in sys.argv:
        i = sys.argv.index('--ep'); rest = [x for x in sys.argv[i + 2:] if not x.startswith('--')]
        sys.exit(portao(sys.argv[i + 1], rest[0] if rest else None, '--3d' in sys.argv))
    main()
