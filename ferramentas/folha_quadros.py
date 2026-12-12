"""Folha de quadros: N quadros do vídeo numa imagem só, em tamanho pequeno (conferir o vídeo inteiro gastando pouco token).

Uso: python ferramentas/folha_quadros.py <video.mp4> [--n 12] [--saida folha.jpg]
Os quadros saem em intervalos iguais, da esquerda para a direita e de cima para baixo; os tempos são impressos no terminal.
"""
import json, os, subprocess, sys


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    video = sys.argv[1]
    n = int(sys.argv[sys.argv.index('--n') + 1]) if '--n' in sys.argv else 12
    saida = sys.argv[sys.argv.index('--saida') + 1] if '--saida' in sys.argv else os.path.splitext(video)[0] + '-folha.jpg'
    info = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', video]))
    dur = float(info['format']['duration']); w, h = info['streams'][0]['width'], info['streams'][0]['height']
    col = 6 if h > w else 4; lin = -(-n // col)
    larg = 240 if h > w else 360
    ts = [dur * i / n for i in range(n)]   # o filtro fps pega o quadro do começo de cada intervalo
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-vf', f'fps={n / dur},scale={larg}:-2,tile={col}x{lin}:padding=4', '-frames:v', '1', '-q:v', '3', saida], check=True)
    print(f'ok: {saida} ({n} quadros, {col}×{lin})')
    print('tempos: ' + '  '.join(f'{i + 1}={int(t // 60):02d}:{t % 60:04.1f}' for i, t in enumerate(ts)))


if __name__ == '__main__':
    main()
