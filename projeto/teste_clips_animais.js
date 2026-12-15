// TESTE (15/12): clipes de animal em lote (extra/clips_animais.js). Uma célula por clipe: o bicho (malha e textura do jogo) posado no quadro f.
import * as PZ from './pz.js';
import { addClipsAnimais, CLIPS_ANIMAIS } from './extra/clips_animais.js';
const { THREE } = PZ, q = new URLSearchParams(location.search), f = +(q.get('f') || .5), lote = q.get('lote'), so = q.get('so');
const nomes = Object.keys(CLIPS_ANIMAIS).filter(n => so ? so.split(',').includes(n) : !lote || CLIPS_ANIMAIS[n][0] === lote);
await addClipsAnimais(nomes);
const W = 1080, H = 1920, cv = document.getElementById('gl'), r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); r.setSize(W, H, false);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#3a4048');
scene.add(new THREE.HemisphereLight('#ffffff', '#555555', 1.6)); const sol = new THREE.DirectionalLight('#ffffff', 1.4); sol.position.set(3, 6, 4); scene.add(sol);
const cols = nomes.length > 12 ? 4 : nomes.length > 4 ? 3 : 2, lin = Math.ceil(nomes.length / cols), C = 4;   // célula de 4 un.
const rotulo = (t, t2) => { const c = document.createElement('canvas'); c.width = 512; c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.font = 'bold 40px sans-serif'; x.textAlign = 'center'; x.fillText(t, 256, 40);
  x.font = '26px sans-serif'; x.fillStyle = '#c8d0d8'; x.fillText(t2, 256, 80); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); s.scale.set(C * .95, C * .95 * 96 / 512, 1); return s; };
nomes.forEach((n, i) => { const [, nq, arq, malha] = CLIPS_ANIMAIS[n], o = PZ.animalPZ(malha), cx = (i % cols - (cols - 1) / 2) * C, cy = -(Math.floor(i / cols) - (lin - 1) / 2) * C * 1.15;
  PZ.animalClip(o, n, f * (nq - 1), false); o.updateMatrixWorld(true);
  const m = PZ.MODELS.mesh[malha]; let a = 0; for (let k = 0; k < m.pos.length; k++) a = Math.max(a, Math.abs(m.pos[k])); const s = C * .42 / (a * 1.94);   // cabe na célula (medida da malha em repouso)
  const g = new THREE.Group(); g.add(o); g.scale.setScalar(s); g.rotation.y = -.9; g.position.set(cx, cy - C * .3, 0); scene.add(g);
  const t = rotulo(n, arq.split('/')[1] + ' · ' + nq + 'q · ' + malha); t.position.set(cx, cy - C * .47, 3); scene.add(t); });
const hw = cols * C / 2 + .3, hh = hw * H / W, cam = new THREE.OrthographicCamera(-hw, hw, hh, -hh, -50, 50); cam.position.set(0, 2.2, 10); cam.lookAt(0, 0, 0);
let k = 0; (function loop() { r.render(scene, cam); if (++k < 40) requestAnimationFrame(loop); else window.__done = true; })();   // 40 quadros: dá tempo das texturas (data URL) decodificarem
