#!/usr/bin/env python3
"""Acabamento de cinema (curta "Perdido na mata", Bruno 13/12): vídeo de 120 fps -> 24 fps com motion blur de obturador 216°
(média de 3 de cada 5 quadros; no quadro que tem corte de plano, só os quadros do plano novo — sem fantasma entre planos),
mais cor de cinema (sombras frias, altas quentes, preto levantado, médios preservados no rosto), halation (halo quente nas luzes),
aberração de lente leve, vinheta suave e grão de filme por quadro.

Uso (na pasta projeto/):  python pipeline/cinema.py entrada_120fps.mp4 saida.mp4 --cortes 0,3.8,7.3 [--seg 0.2]
  --cortes: início de cada plano em s (= T do cfg); o corte no vídeo cai em T + seg (ep-core: T + 0,2 s, quadro 30 fps − 3).
"""
import sys, subprocess, json, numpy as np

# v2 (Bruno 13/12): curva de celular depois da vinheta — o vídeo ficava escuro demais no telefone (brilho médio 30–55).
GRADE = ("split=2[base][hl];[hl]curves=master='0/0 0.6/0 1/1',gblur=sigma=26,colorchannelmixer=rr=1:gg=0.6:bb=0.42[halo];"
         "[base][halo]blend=all_mode=screen:all_opacity=0.35,"
         "curves=master='0/0.03 0.2/0.22 0.5/0.58 0.8/0.88 1/0.98',"
         "colorbalance=rs=-0.04:bs=0.05:rm=0.01:bm=-0.01:rh=0.05:gh=0.02:bh=-0.03,"
         "eq=saturation=0.86:contrast=1.04,rgbashift=rh=-2:bh=2,vignette=angle=0.32,curves=master='0/0 0.07/0.15 0.22/0.40 0.5/0.69 0.75/0.87 1/0.98',eq=saturation=1.08,noise=alls=6:allf=t+u,unsharp=5:5:0.35,format=yuv420p")

def main():
    a = sys.argv[1:]; src, out = a[0], a[1]
    T = [float(x) for x in a[a.index('--cortes') + 1].split(',')]
    cut120 = {4 * (round((t + .3) * 30) - 3) for t in T[1:]}   # quadro do corte a 120 fps
    info = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,nb_frames', '-of', 'json', src]))['streams'][0]
    W, H = info['width'], info['height']; N = W * H * 3
    dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '24', '-i', '-', '-i', src,
                            '-filter_complex', f'[0:v]{GRADE}[v]', '-map', '[v]', '-map', '1:a', '-c:v', 'libx264', '-preset', 'slow', '-b:v', '16M', '-maxrate', '20M', '-bufsize', '32M', '-tune', 'grain',
                            '-c:a', 'aac', '-b:a', '256k', '-shortest', out], stdin=subprocess.PIPE)
    i, g, n = 0, [], 0
    while True:
        b = dec.stdout.read(N)
        if len(b) < N: break
        k = i % 5
        if k < 3:
            if i in cut120 and k > 0: g = []          # corte no meio do obturador: começa de novo no plano novo
            g.append(np.frombuffer(b, np.uint8).astype(np.uint16))
        if k == 2:
            enc.stdin.write((sum(g) // len(g)).astype(np.uint8).tobytes()); g = []; n += 1
        i += 1
    enc.stdin.close(); enc.wait(); dec.wait()
    print(f'ok: {out} ({n} quadros a 24 fps, de {i} a 120 fps; cortes sem fantasma: {len(cut120)})')

if __name__ == '__main__':
    main()
