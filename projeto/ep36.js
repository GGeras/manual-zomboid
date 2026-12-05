// EP 36 — Armadilhas (B42.22) — RASCUNHO v1 (05/12): tomadas simples (personagem + lugar fixo aprovado), sem modelos novos. Elementos do tema entram como ícone/chip no cfg.
import { THREE, PZ, pose, S, light, puff, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { horta, casaDentro, luzInterior, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;
S.g.traverse(o => { o.renderOrder = 2; });
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); };
const p01 = (lf, len) => lf / Math.max(len, 1);
const SY = .62;
const H = horta(260, -260), A = (i, j) => H.at(i, j);
const limpa = () => { clima('', 0); clarao(0); };
const fora = () => { limpa(); light('day'); tileLuz(new THREE.Color(1.14, 1.14, 1.14)); clima('sol', 1); H.C.show(); H.mato(false).planta('*', 'ok'); };
const noite = () => { limpa(); light('dark'); tileLuz(new THREE.Color(.55, .6, .8)); H.C.show(); H.mato(false).planta('*', 'ok'); };
const junto = nome => { const c = H.canteiro(nome); return { x: c.x + .35, z: c.z + .75, ry: Math.PI }; };
// cada tomada: personagem junto ao canteiro (lugar da horta, EP28); armadilha só como chip/ícone até o modelo ser conferido
const tomada = (nome, anim, noturna, z0 = 9, z1 = 7.6) => (lf, f, len, c) => { (noturna ? noite : fora)(); const p = junto(nome);
  clip(anim, lf, { x: p.x + .3, z: p.z + .2, ry: .8 }); camOn(c, p.x, p.z - .2, lerp(z0, z1, easeOut(p01(lf, len))), SY); };
const TOMADAS = [
  tomada('repolho', 's_walk', false), tomada('repolho', 's_idle', false), tomada('repolho', 's_idle', false),
  tomada('tomate', 's_idle', true), tomada('tomate', 's_idle', false), tomada('tomate', 's_idle', false),
  tomada('repolho', 's_forage', false), tomada('tomate', 's_idle', true), tomada('tomate', 's_idle', false)
];
window.EP.abertura = aberturaZumbi;
run(TOMADAS);
