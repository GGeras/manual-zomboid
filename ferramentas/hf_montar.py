#!/usr/bin/env python3
"""Teste HyperFrames: monta projeto/hf-epNN.html a partir do epNN.html, sem alterar o motor atual.
Uso (em projeto/): python ../ferramentas/hf_montar.py 33   (depois de build.py NN audio)"""
import sys, re, subprocess
ep = sys.argv[1]
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'audio/final{ep}.wav'],
                           capture_output=True, text=True, check=True).stdout)
html = open(f'ep{ep}.html', encoding='utf-8').read()
html = html.replace('<div id="main">', f'<div id="main" data-composition-id="main" data-start="0" data-width="1080" data-height="1920" data-duration="{dur:.3f}" data-fps="30">', 1)
ponte = f'''<audio id="mix" src="audio/final{ep}.wav" data-start="0" data-duration="{dur:.3f}" data-track-index="1" data-volume="1"></audio>
<script type="module">
// o HyperFrames busca o tempo numa timeline GSAP; ela repassa para o __seek do motor do canal
// síncrono: substitui a timeline do motion.js antes de o HyperFrames pegá-la (senão o 3D não anda)
let t = 0; const rel = {{ get t() {{ return t; }}, set t(v) {{ t = v; window.__seek(v); }} }};
const tl = gsap.timeline({{ paused: true }});
tl.fromTo(rel, {{ t: 0 }}, {{ t: {dur:.3f}, duration: {dur:.3f}, ease: 'none', immediateRender: false }}, 0);
window.__timelines = window.__timelines || {{}};
window.__timelines.main = tl;
window.__ready.then(() => window.__seek(tl.time()));
</script>
</body>'''
html = html.replace('</body>', ponte, 1)
open('index.html', 'w', encoding='utf-8').write(html)
print(f'index.html (EP{ep}) montado: {dur:.2f}s')
