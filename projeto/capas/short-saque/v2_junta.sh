# junta os quadros compostos e o som
ffmpeg -v error -y -framerate 30 -i /tmp/short2/o/%05d.jpg -i /tmp/short2/a.wav -c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -shortest /tmp/short2/short.mp4
