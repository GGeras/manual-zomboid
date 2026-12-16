// EP 55 — O relógio do corpo — cenas 3D (rascunho, 16/12/2026). Roteiro: roteiros/ep55-abate-relogio.md (v1).
// Três lugares do Sandbox: floresta (a caça), fazenda (gancho, mesa, relógio dia/noite) e estrada (atropelado).
// Cervos = malhas e clipes do jogo (deer_alert/death/dead/onhook); gancho = sprite do jogo crafted_04_120. Personagem: PZ.SOBREVIVENTE, sem mochila.
import { THREE, PZ, pose, S, light, scene, puff, prop, U, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { camOn, rota, VEL } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pesAcimaModais, luzSandbox } from './animacoes.js';
import { montarSandbox } from './cena.js';
import { luzMapa } from './luzmapa.js';
import { luz } from './luz.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
window.__TILES.push(PZ.addClips('s_lootlow', 's_thumbsup', 's_emoteno', 's_emoteshrug', 's_emoteyes', 's_emotesmellbad', 's_emotethumbsdown', 's_emotewavehi', 's_hammer', 's_making', 's_walk'));

// ---------- lugares ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
async function lugar(nome, x, area, mais = []) {   // area = retângulo de ladrilhos limpo para a cena: sai bicho, veículo e objeto solto do mapa
  const cena = await ler(`./assets/sandbox/${nome}.cena.json`); delete cena.clima; delete cena.camera;
  const [i0, j0, i1, j1] = area;
  cena.objetos = cena.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item) && !(o.x > i0 && o.x < i1 && o.z > j0 && o.z < j1) && !(o.item.startsWith('objeto.') && (o.y || 0) > .02));
  cena.objetos.push(...mais.map((o, n) => ({ uid: 'ep55_' + n, categoria: o.item.split('.')[0], andar: 0, rot: 0, w: 1, d: 1, ...o })));
  const M = await montarSandbox(cena, catalogo, { x, z: 500 });
  M.W = (i, j, y = 0) => new THREE.Vector3(x + .5 + i, y, 500.5 + j);
  return M;
}
const FAZ = await lugar('fazenda', 500, [21.5, 11, 33, 21]);
const MATA = await lugar('floresta', 700, [21.5, 22, 33, 31]);
const EST = await lugar('estrada', 900, [33, 8, 52, 20], [{ item: 'veiculo.car_pickuptruckcrash_front', x: 40, z: 14, giro: [0, 90, 0] }]);
const BOLA = m => m.isMesh && m.geometry?.type === 'CircleGeometry' && m.material?.isMeshBasicMaterial && m.material.color?.getHex() === 0;
const sombras = g => g.traverse(m => { if (BOLA(m)) { m.visible = false; return; } if (m.isMesh && !m.material?.isMeshBasicMaterial && !m.isPoints) { m.castShadow = true; m.receiveShadow = true; } });
const chaoE = me => me.isInstancedMesh || /^(floors|walls|blends_natural|e_|d_|f_)/.test((() => { for (let q = me, n = 0; q && n < 4; q = q.parent, n++) if (q.userData?.tile) return q.userData.tile; return ''; })());
for (const M of [MATA, EST]) { luzSandbox(M.C.G, { ceu: 1, recebe: chaoE }); sombras(M.C.G); }
sombras(S.g);
sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, far: 90 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.map?.dispose(); sun.shadow.map = null;

// ---------- elenco ----------
const bicho = (key, k = .65) => { const g = PZ.animalPZ(key, 1.94 * k); prop(g); sombras(g); g.visible = false; return g; };
const cx = new THREE.Box3();
const deita = (g, p, ry, nome, yMin = .03, q = 1) => { g.visible = true; g.position.set(p.x, 0, p.z); g.rotation.set(0, ry, 0); PZ.animalClip(g, nome, q, false); g.updateMatrixWorld(true); cx.setFromObject(g, true); g.position.y += yMin - cx.min.y; };
const VIVO = bicho('A_deer'), MORTO = bicho('A_deer'), PEND = bicho('A_deer'), PODRE = bicho('A_deerpodre'), CORCA = bicho('A_doe');
const TODOS_BICHOS = [VIVO, MORTO, PEND, PODRE, CORCA];

// gancho do jogo na fazenda (mesma conta do patioAbate): o poste cresce até o cervo pendurado caber
const GI = 26, GJ = 15;
const HOOK = FAZ.C.placa('crafted_04_120', GI, GJ), HKK = HOOK.geometry.parameters.width / 128;
const HRT = new THREE.Vector3(1, 0, 0).applyQuaternion(HOOK.quaternion), HUP = new THREE.Vector3(0, 1, 0).applyQuaternion(HOOK.quaternion);
deita(PEND, { x: 0, z: 0 }, 0, 'deer_onhook', 0); cx.setFromObject(PEND, true); const ALT = cx.max.y - cx.min.y; PEND.visible = false;
const HESC = (ALT + .25) / (124 * HKK);
{ const P0 = HOOK.position.clone().addScaledVector(HUP, -96 * HKK); HOOK.scale.setScalar(HESC); HOOK.position.copy(P0).addScaledVector(HUP, 96 * HKK * HESC); HOOK.updateMatrix(); HOOK.updateMatrixWorld(true); }
const HPT = HOOK.position.clone().addScaledVector(HUP, 28 * HKK * HESC).addScaledVector(HRT, -29 * HKK * HESC);
const PENDURADO = { x: 500.5 + HPT.x, z: 500.5 + HPT.z };
console.log('EP55 gancho', JSON.stringify(PENDURADO), 'altura', ALT.toFixed(2));
const NO_GANCHO = (() => { const x = PENDURADO.x - .5, z = PENDURADO.z + .5; return { x, z, ry: face(x, z, PENDURADO.x, PENDURADO.z) }; })();

// carne, ferramentas e a mesa: malhas do jogo
let CARNES = [], PODRES = [], MESA = null, LAMP = null, FACA = null, MART = null;
const MESA_P = new THREE.Vector3(PENDURADO.x - 1.55, 0, PENDURADO.z + 1.25);
window.__TILES.push((async () => {
  for (const c of ['Food', 'LightSource', 'ToolWeapon']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const novo = (n, m) => { const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(); g.add(it);
    const v = new THREE.Vector3(); g.updateMatrixWorld(true); cx.setFromObject(it).getSize(v); it.scale.multiplyScalar(m / Math.max(v.x, v.y, v.z, .001));
    g.updateMatrixWorld(true); cx.setFromObject(it); it.position.y -= cx.min.y; it.position.x -= (cx.min.x + cx.max.x) / 2; it.position.z -= (cx.min.z + cx.max.z) / 2; sombras(g); prop(g); g.visible = false; return g; };
  // bancada: caixa de madeira simples com o tampo na altura de uma mesa (o móvel do mapa é desenho chapado de perto)
  MESA = new THREE.Group(); { const mat = new THREE.MeshLambertMaterial({ color: '#6b4a2b' }), tampo = new THREE.Mesh(new THREE.BoxGeometry(1.25, .08, .8), mat); tampo.position.y = .72; MESA.add(tampo);
    [[-.55, -.32], [.55, -.32], [-.55, .32], [.55, .32]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(.08, .7, .08), mat); p.position.set(x, .35, z); MESA.add(p); }); }
  MESA.position.copy(MESA_P); sombras(MESA); prop(MESA);
  const lugarCarne = n => ({ x: MESA_P.x - .45 + (n % 4) * .3, z: MESA_P.z - .18 + Math.floor(n / 4) * .34 });
  for (let n = 0; n < 8; n++) { const g = novo('venison', .3), p = lugarCarne(n); g.position.set(p.x, .76, p.z); CARNES.push(g); }
  for (let n = 0; n < 4; n++) { const g = novo('venisonrotten', .27), p = lugarCarne(n + 2); g.position.set(p.x, .76, p.z); PODRES.push(g); }
  LAMP = novo('lantern_hurricane', .38); LAMP.position.set(PENDURADO.x - .7, .02, PENDURADO.z + .7);
})());

// ---------- luz ----------
// fazenda: mapa de luz do jogo (dia = sol baixo; noite = ambiente de noite + lampião)
const LM = luzMapa(FAZ.C, { i0: 14, j0: 6, i1: 40, j1: 26, ambiente: 'solAlto' });
const LL = luz('Base.Lantern_HurricaneLit');
const PL = new THREE.PointLight('#ffc27a', 0, 8, 1.3); scene.add(PL);
const fazendaLuz = (f, noite) => { light('day'); PL.intensity = noite ? 18 : 0; PL.position.set(PENDURADO.x - .9, 1.5, PENDURADO.z + .9); LM.ambiente(noite ? 'noite' : .72); LL.set(f, PENDURADO.x - 500.5 - 1.1, PENDURADO.z - 500.5 - .2, noite ? 1 : 0); LM.update(f); };
const diaFora = () => { light('day'); hemi.color.set('#c4d2ee'); hemi.groundColor.set('#4a4030'); hemi.intensity = 1.9; sun.color.set('#ffd2a0'); sun.intensity = 2.6; sun.position.copy(sun.target.position).add(new THREE.Vector3(18, 16, -6)); };

// ---------- personagem ----------
const ele = (p, ry, clip, f, o = {}) => { S.g.visible = true; pose(S, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, undefined, o.mix] }); PZ.apoiar(S, 0); S.bat.visible = false; S.hammer.visible = false; if (S.shadow) S.shadow.visible = false;
  if (!FACA && PZ.MODELS.mesh.w_knife) FACA = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife'));
  if (!MART && PZ.MODELS.mesh.w_hammer) MART = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer'));
  if (FACA) FACA.visible = !!o.faca; if (MART) MART.visible = !!o.martelo; };
const CAMV = Math.PI / 4;
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag);
  if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"'); const w = t.slice(0, i).split(/\s+/).filter(Boolean).length;
  return E.PAL[k] ? E.PAL[k][w] * 30 : len * i / t.length * .85; };
// atua: parado + [[quadro, clipe]]; cada gesto entra por mistura e volta ao parado
const atua = (lf, f, pos, ry, gestos = [], o = {}) => { let m;
  gestos.forEach(([t0, nome], i) => { const n = PZ.clipLen(nome), prox = gestos[i + 1] ? gestos[i + 1][0] + 4 : 1e9, fim = Math.min(t0 + n / .8, prox);
    if (lf < t0 || lf >= fim) return; const t = (lf - t0) * .8; m = [nome, Math.min(t, n - 1), false, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0]; });
  ele(pos, ry, 's_idle', f * .8, { ...o, mix: m }); };
// câmera: passos [[quadro, alvo, h0, h1]] — vale o último cujo quadro passou (corte na palavra, aproximação lenta)
const plano = (c, lf, len, ...ps) => { let k = 0; ps.forEach((q, i) => { if (lf >= q[0]) k = i; }); const [t0, a, h0, h1, solto] = ps[k], t1 = ps[k + 1] ? ps[k + 1][0] : len;
  camOn(c, a.x, a.z, lerp(h0, h1, sm((lf - t0) / Math.max(1, t1 - t0))), .45); if (!solto) pesAcimaModais(); };
const entre = (a, b, k = .5) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });

const limpa = () => { TODOS_BICHOS.forEach(b => { b.visible = false; }); [...CARNES, ...PODRES].forEach(g => { g.visible = false; g.scale.setScalar(1); }); if (MESA) MESA.visible = false; if (LAMP) LAMP.visible = false; };
const pendurado = () => deita(PEND, PENDURADO, 0, 'deer_onhook', .06);
const bancada = (n, esc = 1) => { MESA.visible = true; CARNES.forEach((g, i) => { g.visible = i < n; g.scale.setScalar(esc); }); };
const CENA_GANCHO = entre(PENDURADO, NO_GANCHO);
const BANCA = { x: PENDURADO.x - .5, z: PENDURADO.z + 1.55 };   // em pé ao lado da bancada

// floresta
const CACA = MATA.W(28, 26.2), TIRO = MATA.W(24.2, 26.2);
// estrada
const PICAPE = { p: EST.W(40, 14) }, NA_PISTA = EST.W(43.2, 14.6), OLHA = EST.W(44.6, 16);
const TOMADAS = [
  // 0 gancho: cervo pendurado, ele ao lado com a faca; dá de ombros, depois nega
  (lf, f, len, c) => { const w = x => na(0, x, len); fazendaLuz(f, false); pendurado(); atua(lf, f, NO_GANCHO, CAMV, [[w('pra amanhã'), 's_emoteshrug'], [w('metade sumiu'), 's_emoteno']], { faca: true });
    plano(c, lf, len, [0, PENDURADO, 4.6, 5.2, true], [w('Com vinte'), CENA_GANCHO, 6.4, 5.8]); },
  // 1 floresta: cervo vivo; cai em "Matou"; ele chega andando
  (lf, f, len, c) => { const cai = 8; diaFora();
    if (lf < cai) deita(VIVO, CACA, -Math.PI / 2, 'deer_idle', .02, f); else deita(VIVO, CACA, -Math.PI / 2, 'deer_death', .02, Math.min((lf - cai) * .8, 30));
    const q = rota([[TIRO.x, TIRO.z], [CACA.x - 1.2, CACA.z + .2]], Math.max(0, lf - cai - 14) / 30, VEL.s_walk);
    if (lf < cai + 14) ele(TIRO, face(TIRO.x, TIRO.z, CACA.x, CACA.z), 's_idle', f * .8); else ele(q, q.ry, q.fim ? 's_idle' : 's_walk', lf);
    plano(c, lf, len, [0, entre(TIRO, CACA, .48), 8.0, 7.0]); },
  // 2 manhã: esquarteja no gancho; a carne aparece na bancada
  (lf, f, len, c) => { fazendaLuz(f, false); pendurado(); bancada(Math.min(8, Math.floor(Math.max(0, lf - 8) / 4)));
    ele(NO_GANCHO, NO_GANCHO.ry, 's_making', f * .8, { faca: true }); puff(PENDURADO.x, .9, PENDURADO.z - .2, lf % 20, { n: 2, seed: 5, life: 20, size: .05, rise: -.2, color: '#7a1010', op: .5 });
    plano(c, lf, len, [0, entre(CENA_GANCHO, MESA_P, .5), 7.0, 6.4]); },
  // 3 noite: o corpo continua ali, só o lampião; ele olha
  (lf, f, len, c) => { fazendaLuz(f, true); pendurado(); if (LAMP) LAMP.visible = true; ele(NO_GANCHO, NO_GANCHO.ry, 's_idle', f * .8);
    plano(c, lf, len, [0, CENA_GANCHO, 6.4, 5.4]); },
  // 4 manhã seguinte: metade dos pedaços some; o que sobra encolhe; polegar para baixo
  (lf, f, len, c) => { const w = x => na(4, x, len); fazendaLuz(f, false); const m = w('metade dos') + 4, m2 = w('metade da') + 4;
    bancada(lf < m ? 8 : 4, 1 - .35 * sm((lf - m2) / 10)); atua(lf, f, BANCA, CAMV, [[m2 + 8, 's_emotethumbsdown']]);
    plano(c, lf, len, [0, entre(MESA_P, BANCA, .3), 6.4, 5.8]); },
  // 5 39 h: um terço; nega
  (lf, f, len, c) => { const w = x => na(5, x, len); fazendaLuz(f, false); bancada(lf < w('um terço') ? 4 : 3, .65); atua(lf, f, BANCA, CAMV, [[w('um terço') + 6, 's_emoteno']]);
    plano(c, lf, len, [0, entre(MESA_P, BANCA, .3), 6.0, 5.6]); },
  // 6 apodreceu: corpo podre no chão e carne podre na bancada; tapa o nariz
  (lf, f, len, c) => { fazendaLuz(f, false); MESA.visible = true; PODRES.forEach(g => { g.visible = true; }); deita(PODRE, { x: PENDURADO.x - .1, z: PENDURADO.z + .5 }, Math.PI / 2, 'deer_dead');
    atua(lf, f, BANCA, CAMV, [[6, 's_emotesmellbad']]);
    plano(c, lf, len, [0, entre(MESA_P, PENDURADO), 6.6, 6.2]); },
  // 7 estrada: picape batida e a corça no asfalto
  (lf, f, len, c) => { const w = x => na(7, x, len); diaFora(); deita(CORCA, NA_PISTA, Math.PI * .8, 'deer_dead'); atua(lf, f, OLHA, CAMV, [[w('bem pior') - 4, 's_emoteshrug']]);
    plano(c, lf, len, [0, entre(PICAPE.p, NA_PISTA, .6), 8.6, 7.4], [w('Metade'), entre(NA_PISTA, OLHA), 5.4, 5.0]); },
  // 8 de volta ao gancho: joinha
  (lf, f, len, c) => { const w = x => na(8, x, len); fazendaLuz(f, false); pendurado(); bancada(8); atua(lf, f, BANCA, CAMV, [[w('rende'), 's_thumbsup']]);
    plano(c, lf, len, [0, CENA_GANCHO, 6.0, 6.4], [w('rende'), entre(CENA_GANCHO, MESA_P, .6), 7.0, 6.6]); },
  // 9 o gancho: martela ao lado do poste vazio
  (lf, f, len, c) => { fazendaLuz(f, false); ele(NO_GANCHO, NO_GANCHO.ry, 's_hammer', f * .8, { martelo: true });
    plano(c, lf, len, [0, entre(CENA_GANCHO, PENDURADO, .2), 5.8, 5.4]); },
  // 10 fecho: de frente, cervo pendurado atrás; acena
  (lf, f, len, c) => { const w = x => na(10, x, len); fazendaLuz(f, false); pendurado(); const p = { x: PENDURADO.x + .5, z: PENDURADO.z + .9 };
    atua(lf, f, p, CAMV, [[4, 's_emoteyes'], [w('Manda'), 's_emotewavehi']], { faca: true });
    plano(c, lf, len, [0, entre(p, PENDURADO, .4), 6.0, 5.6]); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { limpa(); FAZ.atualizar(f); MATA.atualizar(f); EST.atualizar(f); fn(lf, f, len, c); }));
