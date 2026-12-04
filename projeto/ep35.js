// EP 35 — Conservas (B42.22) — RASCUNHO v1 (04/12): cenas à mão. Lugares fixos: horta() (EP28, a colheita) e a cozinha de casaDentro() (EP33), melhorados sem trocar.
// Fatos: info-validada/conservas.md. Sem modelo 3D de pote/tampa e sem a animação de preparo (Bob_IdleMixingBowl) extraídos: potes e ingredientes entram como ícone (cfg).
// 0 colhe o repolho · 1 fresco só 2 dias · 2 ingredientes · 3 aprende (revista) · 4 quantidade por pote · 5 fechado, sem fogo · 6 cozido no fogão · 7 podre não entra · 8 abre o pote · 9 CTA
import { THREE, PZ, pose, S, light, puff, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { horta, casaDentro, luzInterior, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;

// ---------- lugares ----------
const H = horta(260, -260), A = (i, j) => H.at(i, j);   // EP28: mesma horta, mesmas coordenadas
const CASA = casaDentro(-60, 80), KC = CASA.C, K = KC.at;   // EP33: casa completa (herança)
// 04/12 (Jose: sala "muito forte e artificial"): sem o abajur (poça de luz laranja no chão, brilho na parede e PointLight 6); só a luz das janelas
const TARDE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], hora: 'tarde', frestas: true });
S.g.traverse(o => { o.renderOrder = 2; });

// livro na mão (revista): modelo do jogo, anexo do jogo (como o EP19)
const BOOK = new THREE.Group();
{ const me = PZ.propMesh('w_bookhand', 'bookred'); me.material.side = THREE.DoubleSide;
  const M4 = new THREE.Matrix4().compose(new THREE.Vector3(.0177, .0107, .0062), new THREE.Quaternion().setFromEuler(new THREE.Euler(...[-11.7984, 87.0744, -81.8605].map(d => d * Math.PI / 180), 'XYZ')), new THREE.Vector3(1, 1, 1));
  me.applyMatrix4(M4); BOOK.add(me); }
PZ.attach(S, 'Bip01_Prop2', BOOK);

// potes de vidro na mesa e no fogão: ícone original do jogo em sprite (sem modelo 3D extraído), por baixo do personagem (renderOrder 1 < 2).
// ícones conferidos a olho (04/12): vazio/aberto = Item_JarEmpty2 (vidro sem tampa) · cheio e fechado = Item_JarBrown / JarGreen / JarWhite (vidro com tampa e conserva) · tampa = Item_JarLid. Item_Pickles é pepino: NÃO usar
const sprite = (icon, tam) => { const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
  window.__TILES.push(new Promise(res => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; res(); }; im.onerror = () => res(); im.src = './assets/items/' + icon + '.png'; }));
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); m.scale.set(tam, tam, 1); m.renderOrder = 1; m.visible = false; scene.add(m); return m; };
const POTES = (icon, lugares, tam = .36) => lugares.map(([p, y = .95], i) => { const m = sprite(Array.isArray(icon) ? icon[i % icon.length] : icon, tam); m.position.set(p.x, y, p.z); return m; });
// 04/12 (Jose): os potes ficam na BANCADA da cozinha (tampo i 6–7, j 0; a pia é i 6), não na mesa de jantar. Aberto = pote sem tampa (Item_JarEmpty2) + a tampa ao lado.
const TAMPO_Y = 1.08;   // centro do ícone: o fundo assenta no tampo da bancada (≈ 0,9 m)
const JB = [K(6.85, .12), K(7.2, .1), K(7.55, .13)];
const VAZIOS = POTES('Item_JarEmpty2', JB.map(p => [p, TAMPO_Y]));
const CHEIOS = POTES(['Item_JarBrown', 'Item_JarGreen', 'Item_JarWhite'], JB.map(p => [p, TAMPO_Y]));
const ABERTO = POTES('Item_JarEmpty2', [[JB[0], TAMPO_Y]]);
const NOFOGAO = POTES('Item_JarBrown', [[K(8.0, .15), 1.1]], .34);   // pote no fogão
const TAMPAS = POTES('Item_JarLid', [[K(6.55, .4), TAMPO_Y - .1]], .2);   // tampa ao lado do pote aberto
const mostra = (l, v = true) => l.forEach(m => { m.visible = v; });
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false; BOOK.visible = !!o.book; PZ.apoiar(S, 0); };
const andar = (pts, lf, nome = 's_walk', vel = VEL.s_walk) => { const q = rota(pts, lf / 30, vel); clip(q.fim ? 's_idle' : nome, lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const p01 = (lf, len) => lf / Math.max(len, 1);
const SY = .62;   // personagem um pouco mais alto (regra 4.3: pés acima de 1580 px)

// ---------- luz e clima ----------
const limpa = () => { TARDE.off(); BOOK.visible = false; clima('', 0); clarao(0); [VAZIOS, CHEIOS, ABERTO, NOFOGAO, TAMPAS].forEach(l => mostra(l, false)); };
const fora = () => { limpa(); light('day'); tileLuz(new THREE.Color(1.14, 1.14, 1.14)); clima('sol', 1); H.C.show(); };
// 04/12 (Jose, 3 rodadas: "iluminação da casa MUITO FORTE"). Causa: TARDE.set(f) chama tileLuz() por dentro (frestas: #d9c3a6) e SOBRESCREVIA o meu tileLuz,
// que vinha antes. Agora o tileLuz vem DEPOIS do set: #9a8f7f (≈ 30% mais escuro que o #d9c3a6 que de fato aparecia nas prévias).
const dentro = f => { limpa(); light('dawn'); KC.show(); TARDE.set(f); tileLuz('#b0a594'); };

// ---------- pontos ----------
const junto = nome => { const c = H.canteiro(nome); return { x: c.x + .35, z: c.z + .75, ry: Math.PI }; };   // agachado de frente para o canteiro (como no EP28)
const BANC = K(7.0, 1.25), FOGAO = K(8.0, 1.25), MESA = K(7.5, 1.7), ENTRADA = K(3.6, 3.6), PE = K(6.1, 1.45), VERB = K(7.4, .1);   // PE = ao lado dos potes (fora da linha da câmera: não cobre os ícones), de frente para a bancada   // cozinha: bancada (i 6–7), fogão (i 8), mesa de jantar
const N = Math.PI, RYB = face(PE.x, PE.z, VERB.x, VERB.z), CAMB = { x: (PE.x + VERB.x) / 2, z: (PE.z + VERB.z) / 2 };   // de frente para a parede N (bancada e fogão)

const TOMADAS = [
  // 0 — gancho: colhe o repolho (o canteiro fica só a terra arada)
  (lf, f, len, c) => { fora(); const k = p01(lf, len); H.mato(false).planta('*', 'ok'); if (k > .5) H.planta('repolho', 'ok', true); const p = junto('repolho');
    clip(k < .5 ? 's_forage' : 's_idle', k < .5 ? 40 + lf : lf, p); camOn(c, p.x, p.z - .2, lerp(9.5, 8, easeOut(clamp(k * 1.3))), SY); },
  // 1 — cru, só dois dias: ele segura a colheita e a horta fica ao fundo
  (lf, f, len, c) => { fora(); H.mato(false).planta('*', 'ok').planta('repolho', 'ok', true); const p = junto('repolho');
    clip('s_idle', lf, { x: p.x + .3, z: p.z + .2, ry: .8 }); camOn(c, p.x, p.z - .2, lerp(8.5, 7.6, easeOut(p01(lf, len))), SY); },
  // 2 — cozinha: chega à bancada, onde os potes vazios esperam; um cartão por ingrediente (cfg)
  (lf, f, len, c) => { dentro(f); mostra(VAZIOS); const q = andar([[ENTRADA.x, ENTRADA.z], [K(5.4, 2.1).x, K(5.4, 2.1).z], [PE.x, PE.z]], lf, 's_walk', VEL.s_walk * .8);
    camOn(c, lerp(q.x, CAMB.x, .5) + .2, lerp(q.z, CAMB.z, .5), lerp(7.4, 6.6, easeOut(p01(lf, len))), SY); },
  // 3 — lê a revista em pé, ao lado da bancada (livro do jogo na mão)
  (lf, f, len, c) => { dentro(f); mostra(VAZIOS); clip('s_read', lf * .8, { x: PE.x, z: PE.z, ry: .8, book: true }); camOn(c, CAMB.x - .2, CAMB.z + .2, lerp(6.6, 5.8, easeOut(p01(lf, len))), SY); },
  // 4 — a conta de cada pote: de frente para os potes vazios na bancada
  (lf, f, len, c) => { dentro(f); mostra(VAZIOS); clip('s_idle', lf, { x: PE.x, z: PE.z, ry: RYB }); camOn(c, CAMB.x, CAMB.z, lerp(6.8, 6.2, easeOut(p01(lf, len))), SY); },
  // 5 — potes cheios e fechados na bancada, ainda sem fogo
  (lf, f, len, c) => { dentro(f); mostra(CHEIOS); clip('s_idle', lf, { x: PE.x, z: PE.z, ry: RYB }); camOn(c, CAMB.x, CAMB.z, lerp(6.8, 6.2, easeOut(p01(lf, len))), SY); },
  // 6 — cozido: o pote no fogão, vapor sobe; ele espera (o relógio não é prometido)
  (lf, f, len, c) => { dentro(f); mostra(NOFOGAO); clip('s_idle', lf, { x: FOGAO.x, z: FOGAO.z, ry: N });
    for (let i = 0; i < 4; i++) puff(FOGAO.x, 1.3, FOGAO.z - .85, (lf + i * 8) % 34, { n: 2, seed: i + 3, life: 34, size: .16, rise: 1.0, color: '#e8e8e8', op: .4 });
    camOn(c, FOGAO.x, FOGAO.z - .4, lerp(6.0, 5.2, easeOut(p01(lf, len))), SY); },
  // 7 — podre não entra: parado diante dos potes prontos (04/12, Jose 00-41: tirei a cabeça balançando, sem sentido)
  (lf, f, len, c) => { dentro(f); mostra(CHEIOS); clip('s_idle', lf, { x: PE.x, z: PE.z, ry: RYB }); camOn(c, CAMB.x, CAMB.z, lerp(6.4, 6.0, easeOut(p01(lf, len))), SY); },
  // 8 — na hora de comer: um pote aberto (sem tampa) com a tampa ao lado, os outros fechados. Sem animação nem som de abrir pote extraídos do jogo (Jose, 00-43): parado, o cfg troca FECHADO → ABERTO
  (lf, f, len, c) => { dentro(f); mostra(CHEIOS.slice(1)); mostra(ABERTO); mostra(TAMPAS, lf > len * .45); clip('s_idle', lf, { x: PE.x, z: PE.z, ry: RYB }); camOn(c, CAMB.x, CAMB.z, lerp(6.4, 5.8, easeOut(p01(lf, len))), SY); },
  // 9 — CTA: horta ao fundo, ele sorri para a câmera (joinha)
  (lf, f, len, c) => { fora(); H.mato(false).planta('*', 'ok'); const p = junto('tomate'); clip('s_thumbsup', lf, Object.assign({}, p, { ry: .8, loop: false })); camOn(c, p.x, p.z - .2, lerp(8, 7, easeOut(p01(lf, len))), SY); },
];
// abertura: o take padrão do canal, fluido (animacoes.js)
window.EP.abertura = aberturaZumbi;
run(TOMADAS);
