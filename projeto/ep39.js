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
const pos = (m, x, y, z, k = 1) => { m.visible = k > 0; m.position.set(x, y, z); const s = m.userData.tam * Math.max(k, .001); m.scale.set(s, s, 1); m.material.rotation = k > 0 ? Math.sin(lf0 / 14 + x * 3) * .09 * Math.min(k, 1) + (1 - Math.min(k, 1)) * .5 : 0; };   // balança de leve; entra girando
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
const limpa = () => { TARDE.off(); clima('', 0); clarao(0); SP.forEach(m => { m.visible = false; }); COW.visible = false; if (typeof PELE_S !== "undefined") PELE_S.visible = false; };
const fora = (kind = 'day') => { limpa(); light(kind); tileLuz('#ffffff'); C.show(); };
const dentro = f => { limpa(); light('dawn'); KC.show(); TARDE.set(f); tileLuz('#b0a594'); };

const PE = W(-.5, 2.0), FR = W(-.5, 4.0), RY = face(PE.x, PE.z, FR.x, FR.z + 6);
const MID = { x: PE.x, z: PE.z + .6 };
const cam = (c, z0, z1, lf, len, dx = 0) => camOn(c, MID.x + dx, MID.z, lerp(z0, z1, easeOut(p01(lf, len))), SY);
const flutua = (m, dx, y, ini, lf, n = 0) => { const t = easeOut(pop(lf, ini, 9)); pos(m, MID.x + dx, y + Math.sin((lf + n * 9) / 12) * .04, MID.z + .3, t ? t * ovr(pop(lf, ini, 10)) : 0); };
const p0 = (pt) => ({ x: pt.x, z: pt.z });
// ---------- pátio do couro (revisão 06/12, Jose: "o vídeo não tem takes respectivos às ideias"): as 4 estações do jogo em fila ao lado da trilha ----------
// sprites do jogo (Tiles2x.pack): gancho de açougueiro crafted_04_120, cavalete (SofteningBeam) crafted_05_76, balde de curtir crafted_05_73,
// suporte de secagem pequeno crafted_05_74 + couro esticado crafted_05_132. Animal: A_cow com Cow_Dead / Cow_OnHook do jogo. Personagem: Bob_IdleMaking,
// Bob_IdleTanningBucket, Bob_IdleCraftTyingMid do jogo.
const ST = { gancho: W(-3, 1.6), cavalete: W(-3, 3.8), balde: W(-3, 6.0), suporte: W(-3, 8.2) };
FZ.C.obj('crafted_04_120', -3, 1.6, { w: .5, d: .5 }); FZ.C.obj('crafted_05_76', -3, 3.8, { w: .6, d: .6 }); FZ.C.obj('crafted_05_73', -3, 6.0, { w: .5, d: .5 }); FZ.C.obj('crafted_05_74', -3, 8.2, { w: .9, d: .9 });
const PELE_S = FZ.C.obj('crafted_05_132', -3, 8.2, { w: .8, d: .8 }); PELE_S.visible = false;   // couro esticado no suporte (some e volta pela cena)
const TXT0 = window.TXT || [], fr = (i, frag) => { const t = TXT0[i] || ''; return t ? Math.max(0, t.indexOf(frag)) / t.length : 0; };
const lado = (st, dx = 1.55, dz = 0) => ({ x: st.x + dx, z: st.z + dz, ry: face(st.x + dx, st.z + dz, st.x, st.z) });
const ao = (c, st, z0, z1, lf, len, dx = 0, dz = 0) => camOn(c, st.x + dx, st.z + dz, lerp(z0, z1, easeOut(p01(lf, len))), SY);
const mix = (a, b, k) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });
const sobre = (m, p, y, k = 1, n = 0) => pos(m, p.x, y + Math.sin((lf0 + n * 9) / 12) * .04, p.z, k);
let lf0 = 0;
// posiciona a vaca com a pose do jogo e a ASSENTA: o ponto mais baixo da malha (já animada) fica em yMin — não atravessa o chão
const _bx = new THREE.Box3();
const vaca = (g, p, ry, nome, yMin = 0, off = 0) => { g.visible = true; g.position.set(p.x, 0, p.z); g.rotation.set(0, ry, 0); PZ.animalClip(g, nome, 0); g.updateMatrixWorld(true);
  _bx.setFromObject(g, true); g.position.y = yMin - _bx.min.y + off; g.updateMatrixWorld(true); };
const PENDURADA = { x: ST.gancho.x - .25, z: ST.gancho.z + .25 };   // Cow_OnHook (pose do jogo, de cabeça para baixo) sob o braço do gancho
const mao = (L, y = 1.25) => ({ x: L.x + Math.sin(L.ry) * .5, z: L.z + Math.cos(L.ry) * .5, y });

const TOMADAS = [
  // 0 — gancho: a vaca morta no chão (pose do jogo Cow_Dead), ele agachado esquartejando; o gancho vazio ao fundo (a pele não sai no chão)
  (lf, f, len, c) => { lf0 = lf; fora(); const v = W(-4.6, 0.6); vaca(COW, v, 1.1, 'cow_dead', .02);
    clip('s_lootlow', lf, { x: v.x + 1.1, z: v.z + .2, ry: face(v.x + 1.1, v.z + .2, v.x, v.z) });
    if (lf > len * .4) puff(v.x, .5, v.z, (lf - len * .4) % 24, { n: 3, seed: 3, life: 24, size: .1, rise: .1, color: '#7a1010', op: .5 });
    camOn(c, v.x + .6, v.z + .8, lerp(9.2, 7.4, easeOut(p01(lf, len))), SY); },
  // 1 — a cadeia andando pelas estações: pele no gancho → carne/pelo no cavalete → curtir no balde → secar no suporte
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), est = k < .3 ? 0 : k < .55 ? 1 : k < .78 ? 2 : 3, S = [ST.gancho, ST.cavalete, ST.balde, ST.suporte][est];
    vaca(COW, PENDURADA, 0, 'cow_onhook', .15);
    const L = lado(S); const ant = [ST.gancho, ST.cavalete, ST.balde][Math.max(0, est - 1)], kk = easeOut(clamp((k - [0, .3, .55, .78][est]) / .08)), P = est === 0 ? L : mix(lado(ant), L, kk);
    clip(est === 0 || kk < 1 && est > 0 ? (est > 0 && kk < 1 ? 's_walk' : 's_making') : est === 2 ? 's_tanbucket' : est === 3 ? 's_tying' : 's_making', lf, { x: P.x, z: P.z, ry: L.ry });
    const hm = mao(P, 1.5); pos(est < 2 ? PELE : est === 2 ? CRU : ROLO, hm.x, hm.y + .3 + Math.sin(lf / 12) * .04, hm.z, easeOut(pop(lf, 4, 9)));
    const A = mix(ST.gancho, ST.suporte, clamp(k)); camOn(c, A.x + .9, A.z, lerp(8.4, 8.4, 0), SY); },
  // 2 — a câmera percorre as 3 estações (cavalete, balde de curtir, suporte); o personagem anda à frente
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), a = fr(2, 'cavalete'), b = fr(2, 'barril'), d = fr(2, 'suporte');
    const kc = k < a ? 0 : k < b ? 1 : k < d ? 2 : 3, alvo = [ST.cavalete, ST.cavalete, ST.balde, ST.suporte][kc];
    const q = k < a ? ST.cavalete : k < b ? mix(ST.cavalete, ST.balde, easeOut(clamp((k - a) / (b - a)))) : k < d ? mix(ST.balde, ST.suporte, easeOut(clamp((k - b) / (d - b)))) : ST.suporte;
    const Lp = lado(alvo, 1.9, 0); clip('s_idle', lf, { x: Lp.x, z: Lp.z, ry: Lp.ry });
    vaca(COW, PENDURADA, 0, 'cow_onhook', .15);
    camOn(c, q.x + .8, q.z, 8.6, SY); },
  // 3 — no cavalete: raspa a pele (Bob_IdleMaking), pelo/carne saem em poeirinha; pele → bruta
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), L = lado(ST.cavalete); clip('s_making', lf, { x: L.x, z: L.z, ry: L.ry });
    const hm = mao(L, 1.3); pos(RASP, hm.x, hm.y + .55, hm.z, 1); pos(k < .55 ? PELE : CRU, ST.cavalete.x, 1.7, ST.cavalete.z + .45, 1);
    puff(ST.cavalete.x + .4, 1.2, ST.cavalete.z, lf % 16, { n: 3, seed: 5, life: 16, size: .06, rise: .25, color: '#8a6a45', op: .55 });
    if (k > .6) puff(ST.cavalete.x + .4, 1.2, ST.cavalete.z + .2, lf % 12, { n: 2, seed: 9, life: 14, size: .05, rise: .1, color: '#5a4630', op: .5 });
    ao(c, ST.cavalete, 6.6, 5.6, lf, len, .7); },
  // 4 — raspadeira de osso: osso + faca → ele entalha com Making; a raspadeira nasce
  (lf, f, len, c) => { lf0 = lf; fora(); const L = lado(ST.cavalete, 1.7, -.9); clip('s_making', lf, { x: L.x, z: L.z, ry: L.ry }); const k = p01(lf, len), hm = mao(L, 1.3);
    if (k < .6) { pos(OSSO, hm.x - .2, hm.y + .5, hm.z, 1); pos(FACA, hm.x + .2, hm.y + .5, hm.z, 1); } else { pos(RASPO, hm.x, hm.y + .6, hm.z, easeOut(pop(lf, len * .6, 8))); brilho(hm.x, hm.y + .6, hm.z, lf - len * .6); }
    puff(hm.x, hm.y + .3, hm.z, lf % 14, { n: 2, seed: 4, life: 14, size: .05, rise: .15, color: '#e8dcc0', op: .5 });
    ao(c, ST.cavalete, 6.4, 5.8, lf, len, .9, -.6); },
  // 5 — a cabeça do animal: a vaca pendurada; ele descarna a cabeça → crânio + cérebro; cabeça podre não dá
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), L = lado(ST.gancho, 1.5, .4); vaca(COW, PENDURADA, 0, 'cow_onhook', .15);
    clip('s_making', lf, { x: L.x, z: L.z, ry: face(L.x, L.z, ST.gancho.x, ST.gancho.z) }); const hm = mao(L, 1.5);
    if (k < .35) pos(CAB, hm.x, hm.y + .5, hm.z, easeOut(pop(lf, 4, 9))); else if (k < .65) { pos(CRANIO, hm.x - .25, hm.y + .5, hm.z, easeOut(pop(lf, len * .35, 9))); pos(CEREB, hm.x + .25, hm.y + .5, hm.z, easeOut(pop(lf, len * .35 + 4, 9))); } else pos(CABP, hm.x, hm.y + .5, hm.z, easeOut(pop(lf, len * .65, 9)));
    ao(c, ST.gancho, 7.2, 6.2, lf, len, .8); },
  // 6 — tigela + água + cérebro → mistura; mexe no balde de curtir (Bob_IdleTanningBucket); o couro sai curtido
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), L = lado(ST.balde, 1.3); clip('s_tanbucket', lf, { x: L.x, z: L.z, ry: L.ry }); const hm = mao(L, 1.2);
    if (k < .45) { pos(AGUA, hm.x - .25, hm.y + .6, hm.z, easeOut(pop(lf, 4, 9))); pos(CEREB, hm.x + .25, hm.y + .6, hm.z, easeOut(pop(lf, 10, 9))); }
    else if (k < .78) { pos(MIST, hm.x, hm.y + .6, hm.z, easeOut(pop(lf, len * .45, 9))); if (lf - len * .45 < 14) brilho(ST.balde.x, 1, ST.balde.z, lf - len * .45); }
    else { pos(CRU, hm.x - .25, hm.y + .6, hm.z, easeOut(pop(lf, len * .78, 9))); pos(TIGELA, hm.x + .25, hm.y + .6, hm.z, easeOut(pop(lf, len * .78 + 4, 9))); }
    ao(c, ST.balde, 6.4, 5.6, lf, len, .8); },
  // 7 — secar: pendura o couro no suporte (Bob_IdleCraftTyingMid), o couro esticado aparece; passam os dias e vem a chuva
  (lf, f, len, c) => { lf0 = lf; const k = p01(lf, len), ch = k > .62; fora(ch ? 'dark' : 'day'); if (ch) clima('chuva', clamp((k - .62) / .1));
    const L = lado(ST.suporte, 1.4, .2); clip(k < .3 ? 's_tying' : 's_idle', lf, { x: L.x, z: L.z, ry: face(L.x, L.z, ST.suporte.x, ST.suporte.z) });
    PELE_S.visible = k > .22; if (k < .22) { const hm = mao(L, 1.3); pos(CRU, hm.x, hm.y + .5, hm.z, 1); }
    ao(c, ST.suporte, 6.8, 6.0, lf, len, .7); },
  // 8 — tiras: couro seco + tesoura → pilha de tiras
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), L = lado(ST.suporte, 1.4, .2); PELE_S.visible = k < .4; clip('s_making', lf, { x: L.x, z: L.z, ry: face(L.x, L.z, ST.suporte.x, ST.suporte.z) }); const hm = mao(L, 1.3);
    if (k < .4) { pos(ROLO, hm.x - .25, hm.y + .55, hm.z, easeOut(pop(lf, 4, 9))); pos(TESOURA, hm.x + .25, hm.y + .55, hm.z, easeOut(pop(lf, 10, 9))); } else { pos(TIRAS, hm.x, hm.y + .55, hm.z, easeOut(pop(lf, len * .4, 9))); if (lf - len * .4 < 14) brilho(hm.x, hm.y + .55, hm.z, lf - len * .4); }
    ao(c, ST.suporte, 6.6, 5.8, lf, len, .7); },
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
// transição: cada cena entra e sai de um escurecer curto (corte suave, não seco) — exceto a 0 (entra direto na abertura) e a última na saída
const COM_FADE = TOMADAS.map((t, i) => (lf, f, len, c) => { t(lf, f, len, c); const a = i === 0 ? 0 : 1 - clamp(lf / 7), b = i === TOMADAS.length - 1 ? 0 : clamp((lf - (len - 6)) / 6); clarao(Math.max(a, b) * .85, '#050806'); });
window.EP.abertura = aberturaZumbi;
run(COM_FADE);
