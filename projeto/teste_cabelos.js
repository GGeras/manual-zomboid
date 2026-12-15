// Teste visual da frente cabelos e barbas (pipeline/pz/add_cabelos.py): personagens lado a lado com os estilos pedidos.
import { setCam, frame, draw, pose, light, S, PZ, scene, THREE } from './engine.js';
import { prepararCabelos, cabelo, barba, tingir, CABELOS, BARBAS } from './extra/cabelos.js';
const q = new URLSearchParams(location.search);
const cs = (q.get('c') ?? 'M:FabianCurly,M:MohawkSpike,M:LongBraids,F:LongBraids02,F:Rachel,F:TopCurls').split(',').filter(Boolean).map(s => s.split(':'));
const bs = (q.get('b') || '').split(',').filter(Boolean), giro = +(q.get('giro') || 0) * Math.PI * 2, cor = q.get('cor') || '#6b3a22';
await prepararCabelos();
const ANTES = [...scene.children];
const itens = [...cs.map(([s, e]) => ({ s, e })), ...bs.map(b => ({ s: 'M', e: 'CrewCut', b }))], dx = .52, R2 = Math.SQRT1_2;
const hs = itens.map((it, i) => { const h = tingir(PZ.humanPZ({ sex: it.s, skin: it.s === 'M' ? 'malebody02' : 'femalebody01', layers: [['tshirt_white', '#d9d4c5'], ['clothingjeanstint', '#3d5f96'], 'brownshoes'],
    ...cabelo(it.s, it.e, cor), ...(it.b ? barba(it.b, cor) : {}), seed: 3, hd: true }, scene));
  console.log(it.s, it.e, (it.b ? BARBAS[it.b] : CABELOS[it.s][it.e]).nome, it.b || ''); return h; });
// lado a lado na horizontal da tela (a câmera olha de (1, .82, 1): direita da tela = (1, 0, -1))
const render = () => { frame(0); light('day'); S.g.visible = false; for (const c of ANTES) if (!c.isLight) c.visible = false;
  hs.forEach((h, i) => { const k = (i - (hs.length - 1) / 2) * dx; pose(h, { x: k * R2, z: -k * R2, ry: Math.PI / 4 + giro, clip: ['s_idle', 0, true] }); });
  setCam(0, 0, +(q.get('alto') || Math.max(1.4, hs.length * dx * 16 / 9 / .86)), +(q.get('cy') || 1.35), { still: true }); draw(); };
window.__duration = 1; window.__seek = render;
Promise.all(window.__TILES || []).then(() => { render(); window.__done = true; window.__pronto(); });
