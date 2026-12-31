# junta os quadros compostos e o som (D = pasta de trabalho; FPS 30 na prévia, 60 no final)
D=${D:-/tmp/short2}
ffmpeg -v error -y -framerate ${FPS:-30} -i $D/o/%05d.jpg -i $D/a.wav -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -af "volume=2dB,alimiter=limit=0.82:level=false" -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest $D/short.mp4
