# Depois do pos.py: o cartão do sorteio (16,2 s em diante) sai do render sem o filtro de cinema (o brilho do look lavava o texto). Saída: out/sorteio-previa.mp4
import subprocess, sys
r = '-rascunho' if '--rascunho' in sys.argv else ''
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'out/sorteio{r}-cinema.mp4', '-i', f'out/sorteio{r}-120fps.mp4', '-i', 'out/sorteio-sfx.wav', '-filter_complex',
  "[1:v]fps=30[b];[0:v][b]overlay=enable='gte(t,16.2)':eof_action=repeat[v]", '-map', '[v]', '-map', '2:a', '-c:v', 'libx264', '-crf', '23', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
  '-movflags', '+faststart', '-t', '21.5', f'out/sorteio{"-previa" if r else "-final"}.mp4'], check=True)
