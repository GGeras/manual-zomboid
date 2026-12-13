#!/usr/bin/env python3
"""Acabamento de cinema (skill cinema-3d; nasceu no curta "Perdido na mata", Bruno 13/12).
Vídeo renderizado a 120 fps -> 24, 30 ou 60 fps com desfoque de movimento de obturador ~216° (média dos primeiros quadros de cada grupo;
no grupo que tem corte de plano, só os quadros do plano novo: sem fantasma entre planos), mais um LOOK de cor com nome.

Uso (na pasta projeto/):  python pipeline/cinema.py entrada_120fps.mp4 saida.mp4 --cortes 0,3.8,7.3 [--fps 24] [--look chuva-fria]
  --cortes: início de cada plano em s (= T do plano); o corte no vídeo cai em T + 0,2 s (ep-core: quadro 30 fps − 3).
  --look:   um dos LOOKS abaixo (padrão chuva-fria).  python pipeline/cinema.py --looks  lista os looks.
Todos os looks terminam com a curva de celular (o brilho fica dentro do padrão: canal/video3d-pontos.json, ponto Brilho);
conferir o resultado com  python ../ferramentas/medir_video.py saida.mp4.
"""
import sys, subprocess, json, numpy as np

CELULAR = "curves=master='0/0 0.07/0.15 0.22/0.40 0.5/0.69 0.75/0.87 1/0.98'"   # v2 (Bruno 13/12): levanta sombras e meios-tons, preto puro

# cada look: halo (halation nas luzes), base (curva de contraste), cor (colorbalance), sat, contraste, aberração (px), vinheta, grão, extra
LOOKS = {
    'chuva-fria': dict(desc='dia de chuva: sombras frias, altas quentes, preto levantado (o curta Perdido na mata)',
                       halo=.35, base="0/0.03 0.2/0.22 0.5/0.58 0.8/0.88 1/0.98", cor="rs=-0.04:bs=0.05:rm=0.01:bm=-0.01:rh=0.05:gh=0.02:bh=-0.03",
                       sat=.86, contraste=1.04, aberracao=2, vinheta=.32, grao=6),
    'noite':      dict(desc='noite: azul nas sombras, luzes quentes com halo forte, menos cor, vinheta forte',
                       halo=.5, base="0/0.02 0.25/0.27 0.5/0.6 0.8/0.87 1/0.97", cor="rs=-0.04:bs=0.05:rm=-0.01:bm=0.01:rh=0.05:gh=0.02:bh=-0.03",
                       sat=.8, contraste=1.06, aberracao=2, vinheta=.42, grao=7),
    'dia-quente': dict(desc='dia aberto, calor do apocalipse: tons quentes e secos, contraste mais duro',
                       halo=.22, base="0/0.02 0.25/0.28 0.5/0.61 0.8/0.88 1/1", cor="rs=0.03:bs=-0.02:rm=0.03:bm=-0.03:rh=0.03:bh=-0.04",
                       sat=.95, contraste=1.08, aberracao=1, vinheta=.28, grao=5),
    'por-do-sol': dict(desc='fim de tarde no deserto (curta Ferro-velho): sombras azuladas, luz laranja com halo, contraste de cinema',
                       halo=.3, base="0/0.02 0.22/0.21 0.5/0.52 0.8/0.85 1/0.98", cor="rs=-0.05:gs=0.0:bs=0.06:rm=0.03:bm=-0.03:rh=0.06:gh=0.02:bh=-0.05",
                       sat=1.0, contraste=1.06, aberracao=1, vinheta=.34, grao=5),
    'lembranca':  dict(desc='lembrança/flashback: pouca cor, quente, macio, preto bem levantado, grão forte',
                       halo=.45, base="0/0.08 0.25/0.3 0.5/0.56 0.8/0.84 1/0.95", cor="rs=0.04:bs=-0.04:rm=0.05:bm=-0.04:rh=0.05:bh=-0.05",
                       sat=.5, contraste=.96, aberracao=3, vinheta=.45, grao=10, extra='gblur=sigma=0.8'),
    'neutro':     dict(desc='sem cor de cinema: só a curva de celular, vinheta leve e grão (a luz da cena já faz tudo)',
                       halo=0, base=None, cor=None, sat=1, contraste=1, aberracao=0, vinheta=.25, grao=4),
}

def grade(nome):
    L = LOOKS[nome]; f = []
    if L['halo']:
        f.append("split=2[base][hl];[hl]curves=master='0/0 0.6/0 1/1',gblur=sigma=26,colorchannelmixer=rr=1:gg=0.6:bb=0.42[halo];"
                 f"[base][halo]blend=all_mode=screen:all_opacity={L['halo']}")
    if L['base']: f.append(f"curves=master='{L['base']}'")
    if L['cor']: f.append(f"colorbalance={L['cor']}")
    if L['sat'] != 1 or L['contraste'] != 1: f.append(f"eq=saturation={L['sat']}:contrast={L['contraste']}")
    if L.get('extra'): f.append(L['extra'])
    if L['aberracao']: f.append(f"rgbashift=rh=-{L['aberracao']}:bh={L['aberracao']}")
    f += [f"vignette=angle={L['vinheta']}", CELULAR, "eq=saturation=1.08", f"noise=alls={L['grao']}:allf=t+u", "unsharp=5:5:0.35", "format=yuv420p"]
    return ','.join(f)

GRADE = grade('chuva-fria')   # compatível com quem importava GRADE

def main():
    a = sys.argv[1:]
    if '--looks' in a:
        for k, v in LOOKS.items(): print(f'{k:11s} {v["desc"]}')
        return
    src, out = a[0], a[1]
    T = [float(x) for x in a[a.index('--cortes') + 1].split(',')]
    fps = int(a[a.index('--fps') + 1]) if '--fps' in a else 24
    look = a[a.index('--look') + 1] if '--look' in a else 'chuva-fria'
    ent = int(a[a.index('--entrada') + 1]) if '--entrada' in a else 120   # fps do render (rascunho a 15 fps: render a 30, 13/12)
    assert fps in (15, 24, 30, 60) and ent % fps == 0, 'fps: 15 (rascunho), 24, 30 ou 60; o render (--entrada) tem de ser múltiplo'
    assert look in LOOKS, f'look desconhecido: {look} ({", ".join(LOOKS)})'
    G = ent // fps; TOMA = max(1, round(G * .6))       # grupo de quadros de 120 fps por quadro de saída; obturador ~216°
    cut120 = {ent // 30 * (round((t + .3) * 30) - 3) for t in T[1:]}   # quadro do corte a 120 fps
    info = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,nb_frames', '-of', 'json', src]))['streams'][0]
    W, H = info['width'], info['height']; N = W * H * 3
    dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-', '-i', src,
                            '-filter_complex', f'[0:v]{grade(look)}[v]', '-map', '[v]', '-map', '1:a', '-c:v', 'libx264', '-preset', 'slow', '-b:v', '16M', '-maxrate', '20M', '-bufsize', '32M', '-tune', 'grain',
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
            enc.stdin.write((sum(g) // len(g)).astype(np.uint8).tobytes()); g = []; n += 1
        i += 1
    enc.stdin.close(); enc.wait(); dec.wait()
    print(f'ok: {out} ({n} quadros a {fps} fps, look {look}, de {i} a {ent} fps; cortes sem fantasma: {len(cut120)})')

if __name__ == '__main__':
    main()
