// EP 39 — Couro (B42.22) — RASCUNHO v1 (06/12): roteiro de cenas em roteiros/ep39-couro.md. Lugar fixo fazenda() (cenas 0–8, área da trilha ao lado do celeiro) e casaDentro() (cena 9, luz do EP35/37).
// Estações (cavalete, barril de tanino, suporte de secagem) e gancho de açougueiro: sem sprite extraído → ícone + chip (regra 4.4). Avisar o Jose.
// 0 vaca no chão, sem couro · 1 pele + 4 passos · 2 três estações (chips) · 3 raspar · 4 raspadeira de osso · 5 cabeça → cérebro · 6 mistura e barril · 7 secar e chuva · 8 tiras · 9 peças (casa) · 10 CTA
import { THREE, PZ, pose, S, Z, zWalk, light, puff, flashAt, prop, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { fazenda, casaDentro, luzInterior, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut, face, T } = U;

const FZ = fazenda(-10, 75), C = FZ.C, W = (i, j) => C.at(i, j);
const CASA = casaDentro(-60, 80), KC = CASA.C, K = KC.at;
const TARDE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], hora: 'tarde', frestas: true });
S.g.traverse(o => { o.renderOrder = 2; });

// ícones do jogo em sprite (igual ao EP37)
const sprite = (icon, tam) => { const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
  window.__TILES.push(new Promise(res => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; res(); }; im.onerror = () => res(); im.src = './assets/items/' + icon + '.png'; }));
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); m.scale.set(tam, tam, 1); m.renderOrder = 1; m.visible = false; scene.add(m); return m; };
const SP = [];
const spr = (icon, tam = .4) => { const m = sprite(icon, tam); m.userData.tam = tam; SP.push(m); return m; };
const pos = (m, x, y, z, k = 1) => { m.visible = k > 0; m.position.set(x, y, z); const s = m.userData.tam * Math.max(k, .001); m.scale.set(s, s, 1); };
const pop = (lf, ini, dur = 8) => clamp((lf - ini) / dur);
const ovr = k => 1 + Math.sin(clamp(k) * Math.PI) * .35;
const PELE = spr('Item_AnimalPelt', .5), CRU = spr('Item_LeatherHide_Crude', .5), ROLO = spr('Item_HideLarge_Rolled', .5);
const RASP = spr('Item_FleshingTool', .34), RASPO = spr('Item_Bone_FleshingTool', .34), OSSO = spr('Item_Bone', .34), FACA = spr('Item_HuntingKnife', .34);
const CAB = spr('Item_Head_CowFemale_Brown', .45), CABP = spr('Item_Head_CowFemaleRotten', .45), CRANIO = spr('Item_Skull_CowFemale', .36), CEREB = spr('Item_BrainLarge', .32);
const AGUA = spr('Item_BowlFull_Water', .34), MIST = spr('Item_BrainTan', .34), TIGELA = spr('Item_Bowl', .3);
const TIRAS = spr('Item_LeatherStripsBundle', .4), TESOURA = spr('Item_Scissors', .3);
const SACO = spr('Item_Sack_StitchedHide', .42), JAQ = spr('Item_Jacket_Hide', .46), MOCH = spr('Item_BackpackCrafted', .44);

// vaca do jogo (modelo original), caída de lado no chão na cena 0
const COW = PZ.animalPZ('A_cow', 1.94 * .74); prop(COW); COW.visible = false;

const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); };
const andar = (pts, lf, nome = 's_walk', vel = VEL.s_walk) => { const q = rota(pts, lf / 30, vel); clip(q.fim ? 's_idle' : nome, lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const p01 = (lf, len) => lf / Math.max(len, 1);
const brilho = (x, y, z, a, cor = '#ffe2c0') => flashAt(x, y, z, cor, Math.max(0, 1.6 - a * .12), 3.5);
const SY = .62;

// ---------- estado base ----------
const limpa = () => { TARDE.off(); clima('', 0); clarao(0); SP.forEach(m => { m.visible = false; }); COW.visible = false; };
const fora = (kind = 'day') => { limpa(); light(kind); tileLuz('#ffffff'); C.show(); };
const dentro = f => { limpa(); light('dawn'); KC.show(); TARDE.set(f); tileLuz('#b0a594'); };

// ---------- pontos (trilha de terra ao lado do celeiro) ----------
const PE = W(-.5, 2.0), FR = W(-.5, 4.0), RY = face(PE.x, PE.z, FR.x, FR.z + 6);
const MID = { x: PE.x, z: PE.z + .6 };
const cam = (c, z0, z1, lf, len, dx = 0) => camOn(c, MID.x + dx, MID.z, lerp(z0, z1, easeOut(p01(lf, len))), SY);
const flutua = (m, dx, y, ini, lf, n = 0) => { const t = easeOut(pop(lf, ini, 9)); pos(m, MID.x + dx, y + Math.sin((lf + n * 9) / 12) * .04, MID.z + .3, t ? t * ovr(pop(lf, ini, 10)) : 0); };
const p0 = (pt) => ({ x: pt.x, z: pt.z });

const TOMADAS = [
  // 0 — gancho: a vaca caída no chão; ele agachado ao lado (esquartejando); nada de pele sai (chip no cfg)
  (lf, f, len, c) => { fora(); const v = W(.8, 2.4); COW.visible = true; COW.position.set(v.x, .35, v.z); COW.rotation.set(0, .3, Math.PI / 2);
    clip('s_lootlow', lf, { x: v.x - 1.0, z: v.z, ry: face(v.x - 1, v.z, v.x, v.z) });
    if (lf > len * .4) puff(v.x, .3, v.z, (lf - len * .4) % 24, { n: 3, seed: 3, life: 24, size: .1, rise: .1, color: '#7a1010', op: .5 });
    camOn(c, v.x - .4, v.z, lerp(8.6, 6.6, easeOut(p01(lf, len))), SY); },
  // 1 — a pele sai (no gancho: ícone) e os 4 passos acendem um por vez (chips no cfg)
  (lf, f, len, c) => { fora(); clip('s_idle', lf, { x: PE.x, z: PE.z, ry: RY });
    const k = p01(lf, len), st = k < .35 ? 0 : Math.min(3, Math.floor((k - .35) / .65 * 4)), mm = st < 2 ? PELE : st === 2 ? CRU : ROLO;
    pos(mm, MID.x, 2.2 + Math.sin(lf / 12) * .04, MID.z + .3, easeOut(pop(lf, 4, 9)));
    cam(c, 7.4, 6.4, lf, len); },
  // 2 — câmera passa ao longo da trilha (as 3 estações entram em chip, uma por vez)
  (lf, f, len, c) => { fora(); const q = andar([[W(-.5, -1).x, W(-.5, -1).z], [PE.x, PE.z], [FR.x, FR.z]], lf);
    camOn(c, q.x, q.z, lerp(8.0, 7.0, easeOut(p01(lf, len))), SY); },
  // 3 — raspar: agachado (s_makinglow), a raspadeira acima; pele → bruta; poeirinha de pelo
  (lf, f, len, c) => { fora(); const k = p01(lf, len); clip('s_makinglow', lf, { x: PE.x, z: PE.z, ry: RY });
    pos(RASP, MID.x - .5, 2.2, MID.z + .3, 1); pos(k < .5 ? PELE : CRU, MID.x + .4, 1.9, MID.z + .3, 1);
    puff(MID.x + .4, 1.0, MID.z, lf % 18, { n: 2, seed: 5, life: 18, size: .06, rise: .2, color: '#8a6a45', op: .5 });
    cam(c, 6.6, 5.8, lf, len); },
  // 4 — raspadeira de osso: osso + faca → raspadeira (ícones no cfg; aqui ele entalha)
  (lf, f, len, c) => { fora(); clip('s_makinglow', lf, { x: PE.x, z: PE.z, ry: RY });
    flutua(OSSO, -.5, 2.2, 6, lf, 0); flutua(FACA, .5, 2.2, 14, lf, 1); if (lf > len * .6) { pos(OSSO, 0, 0, 0, 0); pos(FACA, 0, 0, 0, 0); flutua(RASPO, 0, 2.3, len * .6, lf, 2); brilho(MID.x, 2.3, MID.z, lf - len * .6); }
    cam(c, 6.6, 6.0, lf, len); },
  // 5 — cabeça → crânio + cérebro; cabeça podre não dá
  (lf, f, len, c) => { fora(); const k = p01(lf, len); clip(k < .5 ? 's_makinglow' : 's_idle', lf, { x: PE.x, z: PE.z, ry: RY });
    if (k < .35) flutua(CAB, 0, 2.2, 4, lf); else if (k < .65) { flutua(CRANIO, -.4, 2.2, len * .35, lf, 1); flutua(CEREB, .4, 2.2, len * .35 + 4, lf, 2); }
    else { flutua(CABP, 0, 2.2, len * .65, lf); }
    cam(c, 6.6, 5.9, lf, len); },
  // 6 — tigela com água + cérebro → mistura; tigela volta vazia
  (lf, f, len, c) => { fora(); const k = p01(lf, len); clip('s_makinglow', lf, { x: PE.x, z: PE.z, ry: RY });
    if (k < .45) { flutua(AGUA, -.4, 2.2, 4, lf); flutua(CEREB, .4, 2.2, 10, lf, 1); }
    else if (k < .8) { flutua(MIST, 0, 2.2, len * .45, lf); if (lf - len * .45 < 14) brilho(MID.x, 2.2, MID.z, lf - len * .45); }
    else { flutua(CRU, -.4, 2.2, len * .8, lf); flutua(TIGELA, .4, 2.2, len * .8 + 4, lf, 1); }
    cam(c, 6.6, 6.0, lf, len); },
  // 7 — secar: couro pendurado; dia passa; vem a chuva
  (lf, f, len, c) => { const k = p01(lf, len), ch = k > .62; fora(ch ? 'dark' : 'day'); if (ch) clima('chuva', clamp((k - .62) / .1));
    clip('s_idle', lf, { x: PE.x, z: PE.z, ry: RY }); pos(CRU, MID.x, 2.2 + Math.sin(lf / 14) * .03, MID.z + .3, 1);
    cam(c, 7.0, 6.2, lf, len); },
  // 8 — tiras: couro seco + tesoura → pilha de tiras
  (lf, f, len, c) => { fora(); const k = p01(lf, len); clip('s_makinglow', lf, { x: PE.x, z: PE.z, ry: RY });
    if (k < .4) { flutua(ROLO, -.4, 2.2, 4, lf); flutua(TESOURA, .4, 2.2, 10, lf, 1); } else { flutua(TIRAS, 0, 2.2, len * .4, lf); if (lf - len * .4 < 14) brilho(MID.x, 2.2, MID.z, lf - len * .4); }
    cam(c, 6.6, 5.9, lf, len); },
  // 9 — peças, dentro de casa (sala/cozinha do EP37): saco, jaqueta, mochila, um por vez
  (lf, f, len, c) => { dentro(f); const P = K(6.1, 1.45), V = K(7.4, .1), M = { x: (P.x + V.x) / 2, z: (P.z + V.z) / 2 };
    clip('s_makinglow', lf, { x: P.x, z: P.z, ry: face(P.x, P.z, V.x, V.z) });
    [[SACO, -.7, 6], [JAQ, 0, len * .35], [MOCH, .7, len * .65]].forEach(([m, dx, ini], n) => { const t = easeOut(pop(lf, ini, 9)); pos(m, M.x + dx, 2.1 + Math.sin((lf + n * 8) / 11) * .04, M.z + .2, t ? t * ovr(pop(lf, ini, 10)) : 0); });
    camOn(c, M.x, M.z, lerp(6.8, 6.0, easeOut(p01(lf, len))), SY); },
  // 10 — CTA: os três itens lado a lado, joinha
  (lf, f, len, c) => { fora(); clip('s_thumbsup', lf, { x: PE.x, z: PE.z, ry: RY, loop: false });
    [[SACO, -.7], [JAQ, 0], [MOCH, .7]].forEach(([m, dx], n) => flutua(m, dx, 2.2, 6 + n * 6, lf, n));
    cam(c, 6.8, 6.0, lf, len); },
];
window.EP.abertura = aberturaZumbi;
run(TOMADAS);
