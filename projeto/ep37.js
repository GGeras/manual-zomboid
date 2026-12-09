// EP 37 — Costura (B42.22) — v5 (05/12): ataques na rua() com clipes misturados, costura em casa; janelas em cima (ep37.cfg.js), aproximação suave na palavra. Lugar fixo: a sala/cozinha de casaDentro() (EP33/EP35).
// LUZ = a do EP35 (Jose, 04/12: "iluminação da casa MUITO FORTE"): sem abajur (poça laranja, brilho e PointLight), só as janelas; e o tileLuz('#b0a594') vem DEPOIS de TARDE.set()
// (luzInterior().set já chama tileLuz por dentro e sobrescrevia o do episódio).
// 0 zumbi ataca, furo na jaqueta · 1 camadas somam · 2 segura e fura · 3 agulha, linha, tecido · 4 couro > jeans > pano · 5 costura sobe · 6 remendar × acolchoar · 7 restaura · 8 um remendo por parte · 9 CTA
import { THREE, PZ, pose, S, Z, light, puff, scene, flashAt, U } from './engine.js';
import { run } from './ep3d.js';
import { rua, casaDentro, luzInterior, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;
const CASA = casaDentro(-60, 80), KC = CASA.C, K = KC.at;
const TARDE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], hora: 'tarde', frestas: true });
S.g.traverse(o => { o.renderOrder = 2; });
const RUA = rua(300, 0, 'verao', { bairro: true }), RC = RUA.C, R = RC.at;      // os ataques são na rua do bairro (Jose, 05/12: zumbi não aparece dentro de casa)

// ícones do jogo em sprite (sem modelo 3D extraído), por baixo do personagem
const sprite = (icon, tam) => { const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
  window.__TILES.push(new Promise(res => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; res(); }; im.onerror = () => res(); im.src = './assets/items/' + icon + '.png'; }));
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); m.scale.set(tam, tam, 1); m.renderOrder = 1; m.visible = false; scene.add(m); return m; };
const SP = [];
const spr = (icon, tam = .4) => { const m = sprite(icon, tam); m.userData.tam = tam; SP.push(m); return m; };
const pos = (m, x, y, z, k = 1) => { m.visible = k > 0; m.position.set(x, y, z); const s = m.userData.tam * Math.max(k, .001); m.scale.set(s, s, 1); };
const pop = (lf, ini, dur = 8) => clamp((lf - ini) / dur);                    // 0→1
const AGULHA = spr('Item_Needle', .32), LINHA = spr('Item_Thread', .32), PANO = spr('Item_ClothStripsBundle', .36);

// apoiar() sobe/desce o corpo; a sombra redonda fica numa altura fixa (antes sumia e voltava durante os passos na calcada)
const assentar = h => { PZ.apoiar(h, 0); if (h.shadow) h.shadow.position.y = .015 - h.g.position.y; };
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false; assentar(S); };
const zClip = (z, name, lf, o = {}) => { pose(z, Object.assign({ clip: [name, lf, o.loop !== false] }, o)); assentar(z); };
const andar = (pts, lf, nome = 's_walk', vel = VEL.s_walk) => { const q = rota(pts, lf / 30, vel); clip(q.fim ? 's_idle' : nome, lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const p01 = (lf, len) => lf / Math.max(len, 1);
const SY = .66;                                      // personagem na faixa de baixo: as janelas ocupam y 560–1060
const LONGE = 7.9, PERTO = 7.0;
// plano aberto que se aproxima NA PALAVRA (frase i, trecho): movimento suave de ~1 s, sem corte seco, para dar tempo de ler
function aproxima(c, i, trecho, x, z, lf, perto = PERTO, sy = SY) {
  const em = window.EP.quando(i, trecho) - window.__CUTS[i], k = clamp((lf - em) / 32), s = k * k * (3 - 2 * k);
  camOn(c, x + .1 * s, z, lerp(lerp(LONGE + .25, LONGE, easeOut(clamp(lf / 60))), perto, s), lerp(SY, sy, s));
}
const brilho = (x, y, z, a, cor = '#ffe2c0') => flashAt(x, y, z, cor, Math.max(0, 1.6 - a * .12), 3.5);   // clarão curto que apaga em ~13 quadros

// ---------- luz (a do EP35) ----------
const limpa = () => { TARDE.off(); clima('', 0); clarao(0); SP.forEach(m => { m.visible = false; }); };
const dentro = f => { limpa(); light('dawn'); KC.show(); TARDE.set(f); tileLuz('#b0a594'); };
const fora = () => { limpa(); light('dawn'); RC.show(); tileLuz('#ffe6cc'); };

// ---------- pontos (cozinha/sala, como no EP35) ----------
const BANC = K(7.0, 1.25), PE = K(6.1, 1.45), VERB = K(7.4, .1), ENTRADA = K(3.6, 3.6), CENTRO = K(4.2, 2.6);
const RYB = face(PE.x, PE.z, VERB.x, VERB.z), CAMB = { x: (PE.x + VERB.x) / 2, z: (PE.z + VERB.z) / 2 };
const TAMPO = 1.08;                                  // altura do tampo da bancada
const BX = (d = 0) => K(6.85 + d, .12);                                      // pontos sobre a bancada

const GOLPE = R(2.2, .8), VINDO = R(-.6, .8);
const naBancada = (lf, nome = 's_idle', o = {}) => clip(nome, lf, Object.assign({ x: PE.x, z: PE.z, ry: RYB }, o));
const suave = k => { k = clamp(k); return k * k * (3 - 2 * k); };
// pose com MISTURA de dois clipes do jogo (peso 0..1 do segundo): nenhuma troca de animação é seca
const misto = (h, a, fa, la, b, fb, lb, w, o) => { pose(h, Object.assign({ clip: w <= 0 ? [a, fa, la] : w >= 1 ? [b, fb, lb] : [a, fa, la, null, [b, fb, lb, w]] }, o)); assentar(h); };
const INVESTIDA = 24;                                            // quadros entre o começo da investida e o contato
// aproximação do zumbi: passo constante e depois a arrancada, que freia no contato (curva contínua, sem tranco)
function chegada(lf, hit) {
  const x0 = VINDO.x, x1 = GOLPE.x - .82, ini = hit - INVESTIDA, xi = x1 - .85, v = (xi - x0) / ini;
  if (lf < ini) return x0 + v * lf;
  const u = clamp((lf - ini) / INVESTIDA), u2 = u * u, u3 = u2 * u;
  return xi * (2 * u3 - 3 * u2 + 1) + v * INVESTIDA * (u3 - 2 * u2 + u) + x1 * (-2 * u3 + 3 * u2);
}
// andar -> investida (braços à frente) -> mordida. defende = false: ele leva o golpe; true: segura (par de animações do jogo)
function ataque(lf, hit, defende) {
  const ini = hit - INVESTIDA, morde = hit - 8, fm = lf - morde, passo = lf * Math.max(.8, (GOLPE.x - 1.67 - VINDO.x) / ini * 30 / VEL.z_walk);
  const empurrao = defende ? .12 * suave((lf - hit - 6) / 16) : .24 * suave((lf - hit) / 14);
  const volta = Math.max(0, fm - 58), recua = defende ? .55 * suave((fm - 38) / 22) - Math.min(.4, volta / 30 * .28) : 0;   // segurou: é empurrado e volta a avançar
  const zo = { x: chegada(lf, hit) + empurrao * .7 - recua, z: GOLPE.z, ry: Math.PI / 2 };
  if (lf < morde) misto(Z[0], 'z_walk', passo, true, 'z_lunge', (lf - ini) * 1.1, true, suave((lf - ini) / 12), zo);
  else if (!defende) misto(Z[0], 'z_lunge', (lf - ini) * 1.1, true, 'z_bite', fm, true, suave(fm / 12), zo);
  else if (fm < 36) misto(Z[0], 'z_lunge', (lf - ini) * 1.1, true, 'z_bite', fm, false, suave(fm / 12), zo);
  else misto(Z[0], 'z_bite', fm, false, 'z_walk', fm * .6, true, suave((fm - 36) / 14), zo);
  // personagem: percebe e reage no mesmo instante do contato, e volta à postura sem salto
  const so = { x: GOLPE.x + empurrao, z: GOLPE.z, ry: -Math.PI / 2 };
  if (defende) { const f = lf - morde;
    if (f < 40) misto(S, 's_idle', lf, true, 's_bitedefend', Math.max(f, 0), false, suave(f / 9), so);
    else misto(S, 's_bitedefend', f, false, 's_idle', lf, true, suave((f - 40) / 12), so); }
  else { const f = lf - (hit - 3);
    if (f < 20) misto(S, 's_idle', lf, true, 's_hitreact', Math.max(f, 0), false, suave(f / 6), so);
    else misto(S, 's_hitreact', f, false, 's_idle', lf, true, suave((f - 20) / 14), so); }
  S.bat.visible = false; S.hammer.visible = false;
  const g = lf - hit;
  if (g > 0 && g < 14) brilho(GOLPE.x - .3, 1.3, GOLPE.z, g);
  return g;
}

const TOMADAS = [
  // 0 — gancho: o zumbi vem andando, arranca e acerta no "Aquela"; a câmera se aproxima quando a janela entra
  (lf, f, len, c) => { fora(); const hit = window.EP.quando(0, 'Aquela') - window.__CUTS[0] - 4, a = ataque(lf, hit, false); c.shake(a, .15);
    if (a > 1) puff(GOLPE.x - .3, 1.3, GOLPE.z, a - 1, { n: 7, seed: 7, life: 16, size: .11, rise: .1, color: '#7a1010', op: .65 });
    aproxima(c, 0, 'Aquela', GOLPE.x - .35, GOLPE.z, lf); },
  // 1 — defesa e camadas: plano aberto; detalhe quando as camadas começam a somar
  (lf, f, len, c) => { dentro(f); naBancada(lf); aproxima(c, 1, 'As camadas', CAMB.x, CAMB.z, lf); },
  // 2 — segura e ainda fura: o contato cai no "segura"; ele empurra o zumbi e a câmera se aproxima no "ainda"
  (lf, f, len, c) => { fora(); const hit = window.EP.quando(2, 'segura') - window.__CUTS[2], a = ataque(lf, hit, true); c.shake(a, .1);
    aproxima(c, 2, 'ainda', GOLPE.x - .35, GOLPE.z, lf); },
  // 3 — chega andando à bancada; agulha, linha e pano caem sobre ela na palavra
  (lf, f, len, c) => { dentro(f); const via = [[ENTRADA.x, ENTRADA.z], [K(5.4, 2.1).x, K(5.4, 2.1).z], [PE.x, PE.z]], vel = VEL.s_walk * 1.15;
    const comp = via.slice(1).reduce((s, p, n) => s + Math.hypot(p[0] - via[n][0], p[1] - via[n][1]), 0), fim = comp / vel * 30, q = rota(via, lf / 30, vel);
    const w = suave((lf - fim + 7) / 14);                         // os últimos passos se misturam à postura parada, já virando para a bancada
    misto(S, 's_walk', lf, true, 's_idle', lf, true, w, { x: q.x, z: q.z, ry: w > 0 ? lerp(q.ry, q.ry + Math.atan2(Math.sin(RYB - q.ry), Math.cos(RYB - q.ry)), suave((lf - fim) / 12)) : q.ry }); S.bat.visible = false; S.hammer.visible = false;
    [[AGULHA, -.4, 'agulha'], [LINHA, 0, 'linha'], [PANO, .4, 'tecido']].forEach(([m, d, w]) => { const ini = window.EP.quando(3, w) - window.__CUTS[3], t = pop(lf, ini, 7), b = BX(d + .35); pos(m, b.x, lerp(TAMPO + .7, TAMPO + .12, easeOut(t)), b.z, t ? 1 : 0); });
    aproxima(c, 3, 'tecido', lerp(q.x, CAMB.x, .25), lerp(q.z, CAMB.z, .25), lf); },
  // 4 — couro > jeans > pano: os cartões fazem a comparação
  (lf, f, len, c) => { dentro(f); naBancada(lf); aproxima(c, 4, 'e o jeans', CAMB.x, CAMB.z, lf); },
  // 5 — Costura sobe: ele costura agachado, fagulhas verdes a cada passo
  (lf, f, len, c) => { dentro(f); const k = p01(lf, len); naBancada(lf, 's_makinglow');
    for (let n = 0; n < Math.floor(k * 5); n++) puff(PE.x + (n - 2) * .1, 1.0, PE.z, (lf + n * 5) % 20, { n: 1, seed: n + 2, life: 20, size: .07, rise: .3, color: '#bfe27a', op: .5 });
    aproxima(c, 5, 'até', CAMB.x, CAMB.z, lf); },
  // 6 — remendar furo × acolchoar: detalhe quando entra o acolchoamento
  (lf, f, len, c) => { dentro(f); naBancada(lf, 's_makinglow'); aproxima(c, 6, 'Acolchoar', CAMB.x, CAMB.z, lf, 7.6, .68); },
  // 7 — Costura 8: ele costura; no "furo se fecha", brilho verde e detalhe
  (lf, f, len, c) => { dentro(f); naBancada(lf, 's_makinglow'); const a = lf - (window.EP.quando(7, 'o furo') - window.__CUTS[7]);
    if (a > 0) { brilho(PE.x, 1.1, PE.z, a, '#c8ffb0'); puff(PE.x, 1.1, PE.z, a, { n: 9, seed: 4, life: 24, size: .09, rise: .45, color: '#8fe04a', op: .65 }); }
    aproxima(c, 7, 'o furo', CAMB.x, CAMB.z, lf); },
  // 8 — um remendo por parte: o segundo é barrado (tranco)
  (lf, f, len, c) => { dentro(f); naBancada(lf); aproxima(c, 8, 'por parte', CAMB.x, CAMB.z, lf); c.shake(lf - (window.EP.quando(8, 'um remendo') - window.__CUTS[8]) - 28, .08); },
  // 9 — CTA: joinha
  (lf, f, len, c) => { dentro(f); naBancada(lf, 's_thumbsup', { loop: false }); camOn(c, CAMB.x, CAMB.z, lerp(8.2, 7.2, easeOut(p01(lf, len))), SY); },
];
window.EP.abertura = aberturaZumbi;
run(TOMADAS);
