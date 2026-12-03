// Prévia de um item do catálogo (fase 2): por enquanto, animações do jogo (animacao.s_* no sobrevivente, animacao.z_* no zumbi).
// Contrato do render.mjs: window.__duration + window.__seek(t). shot.mjs espera window.__done.
import { setCam, frame, draw, pose, light, S, Z, PZ } from './engine.js';

const id = new URLSearchParams(location.search).get('id') || 'animacao.s_idle';
const [cat, nome] = id.split('.');
if (cat !== 'animacao' || !/^[sz]_/.test(nome)) throw new Error('catalogo: prévia ainda não suportada para ' + id);
if (!PZ.CLIPS.includes(nome)) throw new Error('catalogo: animação ausente: ' + nome);

const n = PZ.clipLen(nome), zumbi = nome.startsWith('z_');
const FR = Math.min(Math.max(n - 1, 30), 180);            // um ciclo (mín. 1 s, máx. 6 s)
window.__duration = FR / 30;

function render(t) {
  const f = Math.min(FR - 1, Math.round(t * 30));
  frame(f); light('day');
  const h = zumbi ? Z[0] : S;
  if (zumbi) S.g.visible = false; else { S.bat.visible = false; if (S.hammer) S.hammer.visible = false; }
  pose(h, { x: 0, z: 0, ry: .6, clip: [nome, f, true] });
  setCam(0, 0, 4.2, 1.0, { still: true });
  draw();
}
window.__seek = t => render(t);
render(0);
window.__done = true; window.__pronto();
