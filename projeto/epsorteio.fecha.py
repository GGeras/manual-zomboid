# Depois do render: junta o vídeo SEM o filtro de cinema (o filtro lavava a noite e os textos) com a trilha atual.
# Uso: python epsorteio.fecha.py [--rascunho] -> out/sorteio-previa.mp4 (ou out/sorteio-final.mp4)
import subprocess, sys
r = '-rascunho' if '--rascunho' in sys.argv else ''
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'out/sorteio{r}-120fps.mp4', '-i', 'out/sorteio-sfx.wav', '-map', '0:v', '-map', '1:a', '-vf', 'fps=30', '-c:v', 'libx264', '-crf', '22', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', '22.5', f'out/sorteio{"-previa" if r else "-final"}.mp4'], check=True)
