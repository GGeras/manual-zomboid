"""Confere brilho e volume de um vídeo pronto contra o padrão (canal/video3d-pontos.json: brilho; canal/padrao-audio.md).

Uso: python ferramentas/medir_video.py <video.mp4> [--ignorar-fim 4]
  --ignorar-fim N: segundos do fim fora da conta (preto final + logo). Padrão 0.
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


if __name__ == '__main__':
    main()
