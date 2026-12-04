// Prévia de um item do catálogo (pipeline/previas_catalogo.py):
//   animacao.s_* / animacao.z_*  -> vídeo em loop (sobrevivente / zumbi 0)
//   personagem.sobrevivente      -> imagem do SOBREVIVENTE parado (s_idle)
//   zumbi.NN                     -> imagem do zumbi NN (Z[NN] = PZ.ZUMBIS[NN]) parado (z_idle)
// Contrato do render.mjs: window.__duration + window.__seek(t). shot.mjs espera window.__done.
import { setCam, frame, draw, pose, light, S, Z, PZ } from './engine.js';

const id = new URLSearchParams(location.search).get('id') || 'animacao.s_idle';
const [cat, nome] = id.split('.');

let h, clip, FR, zumbi;
if (cat === 'animacao' && /^[sz]_/.test(nome)) { clip = nome; zumbi = nome.startsWith('z_'); h = zumbi ? Z[0] : S; FR = Math.min(Math.max(PZ.clipLen(nome) - 1, 30), 180); }
else if (cat === 'personagem' && nome === 'sobrevivente') { clip = 's_idle'; zumbi = false; h = S; FR = 1; }
else if (cat === 'zumbi' && /^\d+$/.test(nome) && Z[+nome]) { clip = 'z_idle'; zumbi = true; h = Z[+nome]; FR = 1; }
else throw new Error('catalogo: prévia ainda não suportada para ' + id);
if (!PZ.CLIPS.includes(clip)) throw new Error('catalogo: animação ausente: ' + clip);
window.__duration = FR / 30;

function render(t) {
  const f = Math.min(FR - 1, Math.round(t * 30));
  frame(f); light('day');
  if (zumbi) S.g.visible = false; else { S.bat.visible = false; if (S.hammer) S.hammer.visible = false; }
  pose(h, { x: 0, z: 0, ry: .6, clip: [clip, f, true] });
  setCam(0, 0, 4.2, 1.0, { still: true });
  draw();
}
window.__seek = t => render(t);
render(0);
window.__done = true; window.__pronto();
