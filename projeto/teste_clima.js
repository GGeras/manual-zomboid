// Teste visual da frente clima (extra/clima2.js) numa rua do cenário (cenarios.js rua), com o SOBREVIVENTE parado.
//   teste_clima.html?id=vento|chuva|tempestade|incendio|incendioVida&f=60&k=1
// Contrato: window.__duration + window.__seek(t) (render.mjs) e window.__done (shot.mjs). &plano=1 (padrão): desenha as camadas 2D (sombra de
// nuvens, céu de tempestade, clarão) por cima do canvas numa cópia, porque o shot.mjs fotografa só o canvas.
import { setCam, frame, draw, pose, light, S, PZ, flashAt } from './engine.js';
import * as CEN from './cenarios.js';
import * as CL2 from './extra/clima2.js';
const q = new URLSearchParams(location.search), id = q.get('id') || 'vento', K = q.get('k') == null ? 1 : +q.get('k'), F0 = +(q.get('f') || 60);
const LX = 500, LZ = 500, CAM = { cam: (x, z, h, y) => setCam(x, z, h, y, { still: true }) };
const est = id === 'vento' ? 'verao' : id.startsWith('incendio') ? 'verao' : 'chuva';
const L = CEN.rua(LX, LZ, est), p = L.at(0, 0), C = L.C;
// incêndio: começa no arbusto ao lado da calçada e toma o gramado e a cerca da frente da casa (ladrilhos do cenário)
const fogo = id.startsWith('incendio') ? CL2.incendio({ C, i: 3, j: -4 }, { raio: 2, passo: 14, vida: id === 'incendioVida', estagio: id === 'incendioVida' ? 14 : 26 }) : null;
const FR = id === 'incendioVida' ? 240 : 150; window.__duration = FR / 30;
function render(t) { const f = Math.min(FR - 1, Math.round(t * 30));
  frame(f); light(id.startsWith('incendio') ? 'dark' : 'day'); CEN.tileLuz(id.startsWith('incendio') ? '#8a8fa6' : '#ffffff'); C.show();
  pose(S, { x: p.x, z: p.z, ry: .6, clip: ['s_idle', f, true] }); S.bat.visible = false; if (S.hammer) S.hammer.visible = false; PZ.apoiar(S, 0);
  CEN.camOn(CAM, p.x + (fogo ? 1.5 : 0), p.z - (fogo ? 2 : 0), +(q.get('h') || 11), .5);
  if (id === 'vento') CL2.vento(f, K, { C });
  else if (id === 'chuva') { CEN.clima('chuva', .5); CL2.vento(f, K, { C }); CL2.chuva(p.x, p.z, f, K); }
  else if (id === 'tempestade') CL2.tempestade(f, { C, at: [p.x, p.z], k: K });
  else if (fogo) { fogo.update(f); const c = fogo.centro(f); if (c) flashAt(c.x, .9, c.z, '#ff9a40', Math.min(2.4, 1.2 + .15 * c.n), 9); }
  draw(); }
window.__seek = render;
await Promise.all(window.__TILES || []); await (window.__PZ_READY || Promise.resolve());
render(F0 / 30); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); render(F0 / 30);
if (q.get('plano') !== '0') await achatar();
if (window.__pronto) window.__pronto(); window.__done = true;
// junta as camadas 2D (divs com fundo/canvas e mix-blend-mode) numa cópia do canvas, só para a foto
async function achatar() { const gl = document.getElementById('gl'), c = document.createElement('canvas'); c.width = gl.width; c.height = gl.height; const x = c.getContext('2d');
  x.filter = gl.style.filter || 'none'; x.drawImage(gl, 0, 0); x.filter = 'none';
  for (const d of [...gl.parentNode.children]) { if (d === gl || d.tagName !== 'DIV' || d.id === 'shade') continue; const st = getComputedStyle(d), op = +st.opacity; if (!(op > .01)) continue;
    x.globalAlpha = op; x.globalCompositeOperation = st.mixBlendMode === 'normal' ? 'source-over' : st.mixBlendMode;
    const cv = d.querySelector('canvas'); if (cv) x.drawImage(cv, 0, 0, c.width, c.height);
    else { const m = st.backgroundImage.match(/linear-gradient\((.*)\)$/); if (m) { const cores = m[1].match(/rgba?\([^)]*\)\s*[\d.]*%?/g) || [], g = x.createLinearGradient(0, 0, 0, c.height);
        cores.forEach((s, i) => { const mm = s.match(/(rgba?\([^)]*\))\s*([\d.]+)?%?/); g.addColorStop(mm[2] != null ? +mm[2] / 100 : i / Math.max(1, cores.length - 1), mm[1]); }); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height); }
      else if (st.backgroundColor && st.backgroundColor !== 'rgba(0, 0, 0, 0)') { x.fillStyle = st.backgroundColor; x.fillRect(0, 0, c.width, c.height); } } }
  x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; gl.style.display = 'none'; c.id = 'achatado'; c.style.cssText = 'width:100%;height:100%;display:block'; gl.parentNode.insertBefore(c, gl); }
