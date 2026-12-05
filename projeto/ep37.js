// EP 37 — Costura (B42.22) — RASCUNHO v1 (05/12): tomadas simples (personagem + lugar fixo aprovado), sem modelos novos. Elementos do tema entram como ícone/chip no cfg.
import { THREE, PZ, pose, S, light, puff, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { horta, casaDentro, luzInterior, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;
S.g.traverse(o => { o.renderOrder = 2; });
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); };
const p01 = (lf, len) => lf / Math.max(len, 1);
const SY = .62;
const CASA = casaDentro(-60, 80), KC = CASA.C, K = KC.at;
const TARDE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], hora: 'tarde', frestas: true });
const limpa = () => { TARDE.off(); clima('', 0); clarao(0); };
const dentro = f => { limpa(); light('dawn'); KC.show(); TARDE.set(f); tileLuz('#b0a594'); };
const BANC = K(7.0, 1.25), PE = K(6.1, 1.45), VERB = K(7.4, .1);
const RYB = face(PE.x, PE.z, VERB.x, VERB.z), CAMB = { x: (PE.x + VERB.x) / 2, z: (PE.z + VERB.z) / 2 };
// personagem de frente para a bancada da cozinha (EP33/EP35); roupa, furo e remendo só como ícone/chip até conferir o catálogo
const tomada = (anim, z0 = 6.8, z1 = 6.2) => (lf, f, len, c) => { dentro(f); clip(anim, lf, { x: PE.x, z: PE.z, ry: RYB }); camOn(c, CAMB.x, CAMB.z, lerp(z0, z1, easeOut(p01(lf, len))), SY); };
const TOMADAS = [tomada('s_idle'), tomada('s_idle'), tomada('s_idle'), tomada('s_idle'), tomada('s_idle'), tomada('s_idle'), tomada('s_idle'), tomada('s_idle'), tomada('s_idle'), tomada('s_idle')];
window.EP.abertura = aberturaZumbi;
run(TOMADAS);
