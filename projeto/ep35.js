// EP 35 — Conservas (B42.22) — RASCUNHO v1 (04/12): cenas à mão. Lugares fixos: horta() (EP28, a colheita) e a cozinha de casaDentro() (EP33), melhorados sem trocar.
// Fatos: info-validada/conservas.md. Sem modelo 3D de pote/tampa e sem a animação de preparo (Bob_IdleMixingBowl) extraídos: potes e ingredientes entram como ícone (cfg).
// 0 colhe o repolho · 1 fresco só 2 dias · 2 ingredientes · 3 aprende (revista) · 4 quantidade por pote · 5 fechado, sem fogo · 6 cozido no fogão · 7 podre não entra · 8 abre o pote · 9 CTA
import { THREE, PZ, pose, S, light, puff, U } from './engine.js';
import { run } from './ep3d.js';
import { horta, casaDentro, luzInterior, tileLuz, camOn, clima, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut } = U;

// ---------- lugares ----------
const H = horta(260, -260), A = (i, j) => H.at(i, j);   // EP28: mesma horta, mesmas coordenadas
const CASA = casaDentro(-60, 80), KC = CASA.C, K = KC.at;   // EP33: casa completa (herança)
const TARDE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], abajur: [0, 1], hora: 'tarde', frestas: true });
S.g.traverse(o => { o.renderOrder = 2; });

// livro na mão (revista): modelo do jogo, anexo do jogo (como o EP19)
const BOOK = new THREE.Group();
{ const me = PZ.propMesh('w_bookhand', 'bookred'); me.material.side = THREE.DoubleSide;
  const M4 = new THREE.Matrix4().compose(new THREE.Vector3(.0177, .0107, .0062), new THREE.Quaternion().setFromEuler(new THREE.Euler(...[-11.7984, 87.0744, -81.8605].map(d => d * Math.PI / 180), 'XYZ')), new THREE.Vector3(1, 1, 1));
  me.applyMatrix4(M4); BOOK.add(me); }
PZ.attach(S, 'Bip01_Prop2', BOOK);

const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false; BOOK.visible = !!o.book; PZ.apoiar(S, 0); };
const andar = (pts, lf, nome = 's_walk', vel = VEL.s_walk) => { const q = rota(pts, lf / 30, vel); clip(q.fim ? 's_idle' : nome, lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const p01 = (lf, len) => lf / Math.max(len, 1);
const SY = .62;   // personagem um pouco mais alto (regra 4.3: pés acima de 1580 px)

// ---------- luz e clima ----------
const limpa = () => { TARDE.off(); BOOK.visible = false; clima('', 0); };
const fora = () => { limpa(); light('day'); tileLuz(new THREE.Color(1.14, 1.14, 1.14)); clima('sol', 1); H.C.show(); };
const dentro = f => { limpa(); light('dawn'); tileLuz('#fff6e8'); KC.show(); TARDE.set(f); };

// ---------- pontos ----------
const junto = nome => { const c = H.canteiro(nome); return { x: c.x + .35, z: c.z + .75, ry: Math.PI }; };   // agachado de frente para o canteiro (como no EP28)
const BANC = K(7.0, 1.25), FOGAO = K(8.0, 1.25), MESA = K(7.5, 1.7), ENTRADA = K(3.6, 3.6);   // cozinha: bancada (i 6–7), fogão (i 8), mesa de jantar
const N = Math.PI;   // de frente para a parede N (bancada e fogão)

const TOMADAS = [
  // 0 — gancho: colhe o repolho (o canteiro fica só a terra arada)
  (lf, f, len, c) => { fora(); const k = p01(lf, len); H.mato(false).planta('*', 'ok'); if (k > .5) H.planta('repolho', 'ok', true); const p = junto('repolho');
    clip(k < .5 ? 's_forage' : 's_idle', k < .5 ? 40 + lf : lf, p); camOn(c, p.x, p.z - .2, lerp(9.5, 8, easeOut(clamp(k * 1.3))), SY); },
  // 1 — cru, só dois dias: ele segura a colheita e a horta fica ao fundo
  (lf, f, len, c) => { fora(); H.mato(false).planta('*', 'ok').planta('repolho', 'ok', true); const p = junto('repolho');
    clip('s_idle', lf, { x: p.x + .3, z: p.z + .2, ry: .8 }); camOn(c, p.x, p.z - .2, lerp(8.5, 7.6, easeOut(p01(lf, len))), SY); },
  // 2 — cozinha: chega à bancada; um cartão por ingrediente (cfg)
  (lf, f, len, c) => { dentro(f); const q = andar([[ENTRADA.x, ENTRADA.z], [BANC.x, BANC.z]], lf, 's_walk', VEL.s_walk * .8);
    camOn(c, q.x + .2, q.z - .3, lerp(7.2, 6.4, easeOut(p01(lf, len))), SY); },
  // 3 — lê a revista em pé, de frente para a mesa (livro do jogo na mão)
  (lf, f, len, c) => { dentro(f); clip('s_read', lf * .8, { x: MESA.x, z: MESA.z, ry: .8, book: true }); camOn(c, MESA.x, MESA.z, lerp(6.4, 5.6, easeOut(p01(lf, len))), SY); },
  // 4 — a conta de cada pote: de frente para a bancada
  (lf, f, len, c) => { dentro(f); clip('s_idle', lf, { x: BANC.x, z: BANC.z, ry: N }); camOn(c, BANC.x + .2, BANC.z - .5, lerp(6.6, 6.0, easeOut(p01(lf, len))), SY); },
  // 5 — pote fechado, ainda sem fogo: ele olha o fogão apagado
  (lf, f, len, c) => { dentro(f); clip('s_idle', lf, { x: FOGAO.x, z: FOGAO.z, ry: N }); camOn(c, FOGAO.x, FOGAO.z - .4, lerp(6.4, 5.6, easeOut(p01(lf, len))), SY); },
  // 6 — cozido: vapor sobe do fogão; ele espera (o relógio não é prometido)
  (lf, f, len, c) => { dentro(f); clip('s_idle', lf, { x: FOGAO.x, z: FOGAO.z, ry: N });
    for (let i = 0; i < 4; i++) puff(FOGAO.x, 1.0, FOGAO.z - .85, (lf + i * 8) % 34, { n: 2, seed: i + 3, life: 34, size: .16, rise: 1.0, color: '#e8e8e8', op: .4 });
    camOn(c, FOGAO.x, FOGAO.z - .4, lerp(6.0, 5.2, easeOut(p01(lf, len))), SY); },
  // 7 — podre não entra: ele recusa, balançando a cabeça (olha para os lados)
  (lf, f, len, c) => { dentro(f); const k = p01(lf, len); clip(k < .35 ? 's_idle' : k < .7 ? 's_lookleft' : 's_lookright', lf, { x: BANC.x, z: BANC.z, ry: N + .5 }); camOn(c, BANC.x + .2, BANC.z - .5, lerp(6.4, 5.8, easeOut(k)), SY); },
  // 8 — abre o pote na hora de comer, à mesa
  (lf, f, len, c) => { dentro(f); clip('s_lootlow', lf, { x: BANC.x, z: BANC.z, ry: N }); camOn(c, BANC.x + .2, BANC.z - .5, lerp(6.2, 5.6, easeOut(p01(lf, len))), SY); },
  // 9 — CTA: horta ao fundo, ele sorri para a câmera (joinha)
  (lf, f, len, c) => { fora(); H.mato(false).planta('*', 'ok'); const p = junto('tomate'); clip('s_thumbsup', lf, Object.assign({}, p, { ry: .8, loop: false })); camOn(c, p.x, p.z - .2, lerp(8, 7, easeOut(p01(lf, len))), SY); },
];
// abertura: o take padrão do canal, fluido (animacoes.js)
window.EP.abertura = aberturaZumbi;
run(TOMADAS);
