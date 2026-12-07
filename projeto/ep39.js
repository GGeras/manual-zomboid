// EP 39 — Couro (B42.22) — RASCUNHO v1 (06/12): roteiro de cenas em roteiros/ep39-couro.md. Lugar fixo fazenda() (cenas 0–8, área da trilha ao lado do celeiro) e casaDentro() (cena 9, luz do EP35/37).
// Estações (cavalete, barril de tanino, suporte de secagem) e gancho de açougueiro: sem sprite extraído → ícone + chip (regra 4.4). Avisar o Jose.
// 0 vaca no chão, sem couro · 1 pele + 4 passos · 2 três estações (chips) · 3 raspar · 4 raspadeira de osso · 5 cabeça → cérebro · 6 mistura e barril · 7 secar e chuva · 8 tiras · 9 peças (casa) · 10 CTA
import { THREE, PZ, pose, S, Z, zWalk, light, puff, flashAt, prop, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { fazenda, casaDentro, PISO, luzInterior, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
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
const MART = spr('Item_Hammer', .36), TAB = spr('Item_Plank', .36), PREG = spr('Item_Nails', .3), BARB = spr('Item_Twine', .34), CARV = spr('Item_Charcoal', .3);
const GLV = spr('Item_GlovesLeatherBrown', .46), CAL = spr('Item_Trousers_BrownLeather', .5), HG = spr('Item_LeatherHide_CowBlack', .5), HM = spr('Item_LeatherHide_SheepWhite', .46), HP = spr('Item_HideSmall_Rolled', .4);
const SACO = spr('Item_Sack_StitchedHide', .42), JAQ = spr('Item_Jacket_Hide', .46), MOCH = spr('Item_BackpackCrafted', .44);

const PAN = [];
// vaca do jogo (modelo original), caída de lado no chão na cena 0
const COW = PZ.animalPZ('A_cow', 1.94 * .74); prop(COW); COW.visible = false;
const OVE = PZ.animalPZ('A_sheep', 1.94 * .82); prop(OVE); OVE.visible = false;

// ferramentas do jogo presas no osso de item da mão (como no EP38): faca de caça já está no models.js; a raspadeira entra quando o lote Tool carrega (abaixo)
const MAO = { faca: PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife')), rasp: null };
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false;
  MAO.faca.visible = !!o.faca; if (MAO.rasp) MAO.rasp.visible = !!o.rasp; PZ.apoiar(S, 0); };
const andar = (pts, lf, nome = 's_walk', vel = VEL.s_walk) => { const q = rota(pts, lf / 30, vel); clip(q.fim ? 's_idle' : nome, lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const p01 = (lf, len) => lf / Math.max(len, 1);
const brilho = (x, y, z, a, cor = '#ffe2c0') => flashAt(x, y, z, cor, Math.max(0, 1.6 - a * .12), 3.5);
const SY = .62;

// ---------- estado base ----------
const limpa = () => { TARDE.off(); clima('', 0); clarao(0); SP.forEach(m => { m.visible = false; }); COW.visible = false; OVE.visible = false; PAN.forEach(p => { p.m.visible = false; }); if (typeof PELE_S !== "undefined") PELE_S.visible = false; };
const fora = (kind = 'day') => { limpa(); light(kind); tileLuz('#ffffff'); C.show(); };
const dentro = f => { limpa(); light('dawn'); KC.show(); TARDE.set(f); tileLuz('#b0a594'); };

const PE = W(-.5, 2.0), FR = W(-.5, 4.0), RY = face(PE.x, PE.z, FR.x, FR.z + 6);
const MID = { x: PE.x, z: PE.z + .6 };
const cam = (c, z0, z1, lf, len, dx = 0) => camOn(c, MID.x + dx, MID.z, lerp(z0, z1, easeOut(p01(lf, len))), SY);
const flutua = (m, dx, y, ini, lf, n = 0) => { const t = easeOut(pop(lf, ini, 9)); pos(m, MID.x + dx, y + Math.sin((lf + n * 9) / 12) * .04, MID.z + .3, t ? t * ovr(pop(lf, ini, 10)) : 0); };
const p0 = (pt) => ({ x: pt.x, z: pt.z });
// ---------- pátio do couro (revisão 06–07/12, Jose: takes que mostram a ideia; pátio limpo e organizado): as 4 estações do jogo em fila ----------
// sprites do jogo (Tiles2x.pack): gancho de açougueiro crafted_04_120, cavalete (SofteningBeam) crafted_05_76, balde de curtir crafted_05_73,
// suporte de secagem pequeno crafted_05_74 + couro esticado crafted_05_132. Animal: A_cow com Cow_Dead / Cow_OnHook do jogo. Personagem: Bob_IdleMaking,
// Bob_IdleTanningBucket, Bob_IdleCraftTyingMid do jogo.
// revisão 07/12 (Jose: "área bem organizada, mesa entre as bancadas, ferramentas do tema em cima"): linha de trabalho na ordem do processo, estações a 2,6 ladrilhos
// e uma mesa do jogo (furniture_tables_high_01_8) entre cada par, recuada um ladrilho. Mesa 1 = abate (gancho → cavalete), mesa 2 = raspar e preparar a mistura (cavalete → barril),
// mesa 3 = acabamento (barril → suporte). Lugar fixo dos próximos takes de esquartejar, esfolar e ossos.
const JS = { gancho: 1.0, cavalete: 3.6, balde: 6.2, suporte: 8.8 }, JM = [2.3, 4.9, 7.5], IM = -4.1;   // mesas um ladrilho atrás da linha das estações: não ficam atrás do personagem que trabalha na estação
const ST = { gancho: W(-3, JS.gancho), cavalete: W(-3, JS.cavalete), balde: W(-3, JS.balde), suporte: W(-3, JS.suporte) };

// pátio limpo: some o capim, as flores e os arbustos da faixa das estações e entra terra batida com lajes por baixo (a vegetação continua em volta)
const _v = new THREE.Vector3(), _bx0 = new THREE.Box3(), _sz = new THREE.Vector3();
{ const A = W(-6.6, -.6), B = W(-.4, 11.2), x0 = Math.min(A.x, B.x), x1 = Math.max(A.x, B.x), z0 = Math.min(A.z, B.z), z1 = Math.max(A.z, B.z);
  FZ.C.G.traverse(o => { if (o === FZ.C.G || !(o.isMesh || o.isSprite)) return; _bx0.setFromObject(o); if (_bx0.isEmpty()) return; if (/^(fencing|fixtures_doors_fences)/.test((o.userData && o.userData.tile) || '')) return;   // cercas e portões dos cercados ficam _bx0.getSize(_sz); if (_sz.x > 3.5 || _sz.z > 3.5) return;
    o.getWorldPosition(_v); if (_v.x > x0 && _v.x < x1 && _v.z > z0 && _v.z < z1) o.visible = false; }); }
FZ.C.chao(PISO.terra, -6, 0, -1, 10, { y: .03, seed: 21 });
FZ.C.chao(PISO.madeira, -5, 0, -2, 10, { y: .035 });   // estrado de madeira sob toda a linha de trabalho (estações + mesas)
FZ.C.obj('carpentry_02_116', -5.8, .1, { w: .8, d: .8 }); FZ.C.placa('camping_01_32', -5.1, 10.1); FZ.C.placa('camping_01_34', -4.5, 10.2);

FZ.C.obj('crafted_05_76', -3, JS.cavalete, { w: .6, d: .6 }); FZ.C.obj('crafted_05_73', -3, JS.balde, { w: .5, d: .5 }); FZ.C.obj('crafted_05_74', -3, JS.suporte, { w: .9, d: .9 });
const MESAS = JM.map(j => FZ.C.obj('furniture_tables_high_01_12', IM, j, { w: .8, d: .8 }));
// ferramentas e peças do tema em cima das mesas: malha + textura do jogo (regra 14), carregadas do lote da categoria (add_itens.py) antes do 1º quadro
// [mesa, malha, di, dj, giro]
const ESC_MESA = { bowlground: .55, bowlbraintan: .55, animalbrain: 1, cuttingboard_wood_ground: .7, cow_skull: .7, bones_ground: .7, rolledhide_large: .6, twine: .5 };   // tamanho na mesa de .8 (escala do personagem); o resto 1:1 (ferramenta pequena)
const TOPO = me => me.userData.h + .005, OI = .28, OJ = .12;   // o tampo desenhado no sprite aparece mais perto da câmera que o centro da caixa: itens puxados (OI, OJ)
const DEITA = { bowlground: -Math.PI / 2, bowlbraintan: -Math.PI / 2 };   // tigelas do chão vêm de pé: deitadas com a boca para cima
const NA_MESA = [
  [0, 'cuttingboard_wood_ground', -.05, -.08, .3], [0, 'cow_skull', .12, .2, 2.4], [0, 'bones_ground', -.2, .22, .8], [0, 'whetstone', .22, -.22, 1.2], [0, 'sharpbone', .02, -.05, 2.0],
  [1, 'fleshingtool', -.12, -.18, .5], [1, 'fleshing_tool_bone', .15, -.15, 2.2], [1, 'bowlbraintan', -.1, .18, 0], [1, 'animalbrain', .2, .16, 1.0], [1, 'bowlground', .05, .02, 0],
  [2, 'leatherstripsbundle', -.15, -.15, .4], [2, 'scissorsblunt', .18, -.18, 2.6], [2, 'awl_leather', .2, .05, 1.4], [2, 'needle', .05, .1, .7], [2, 'twine', -.18, .15, 0], [2, 'rolledhide_large', .05, .26, 1.57]];
window.__TILES.push((async () => { try { const IDX = (await import('./assets/pz/itens/_index.js')).default, cats = [...new Set(NA_MESA.map(([, n]) => n).map(n => IDX[n] && IDX[n].cat).filter(Boolean))];
  for (const c of cats) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  if (PZ.hasMesh('fleshingtool')) { MAO.rasp = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('fleshingtool', (PZ.MODELS.mesh.fleshingtool || {}).tex || 'fleshingtool')); MAO.rasp.visible = false; }
  NA_MESA.forEach(([m, n, di, dj, ry]) => { if (!PZ.hasMesh(n)) return; const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94 * (ESC_MESA[n] || 1)), g = new THREE.Group(); it.rotation.x = DEITA[n] || 0; g.add(it); g.rotation.y = ry; g.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(it); it.position.y -= bb.min.y; g.position.set(IM + OI - .06 + di * .45, TOPO(MESAS[m]), JM[m] + OJ - .1 + dj * .6); FZ.C.G.add(g); });
  } catch (e) { console.warn('ep39 mesas:', e); } })());
const PELE_S = FZ.C.obj('crafted_05_132', -3, JS.suporte, { w: .8, d: .8 }); PELE_S.visible = false;   // couro esticado no suporte (some e volta pela cena)
const tintaPele = cor => PELE_S.traverse(o => { if (o.material && o.material.color) o.material.color.set(cor); });
const TXT0 = window.TXT || [], fr = (i, frag) => { const t = TXT0[i] || ''; return t ? Math.max(0, t.indexOf(frag)) / t.length : 0; };
// revisão 07/12 (Jose: "ver ele fazendo a animação"): o personagem fica do lado +j da estação (a câmera olha de +i), de três quartos para a câmera,
// em vez de ficar de costas na frente dela. Entre estações ele contorna pela frente (via), sem atravessar estação nem mesa.
const FRENTE = { x: 0, z: -1 };   // câmera fica em +i+j: do lado −j, virado para +j, ele aparece de três quartos de frente
const lado = (st, d = 1) => { const x = st.x + FRENTE.x * d, z = st.z + FRENTE.z * d; return { x, z, ry: face(x, z, st.x, st.z) }; };
const via = (a, b, k) => ({ x: lerp(a.x, b.x, k) + Math.sin(Math.PI * k) * 1.3, z: lerp(a.z, b.z, k) });
const viaRy = (a, b, k) => { const p = via(a, b, Math.max(0, k - .02)), q = via(a, b, Math.min(1, k + .02)); return face(p.x, p.z, q.x, q.z); };
const ao = (c, st, z0, z1, lf, len) => camOn(c, st.x + .2, st.z - .4, lerp(z0, z1, easeOut(p01(lf, len))), SY);   // centro entre a estação e o personagem
const mix = (a, b, k) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });
let lf0 = 0;
const A = (lf, len, i, frag, d = 9) => easeOut(pop(lf, len * fr(i, frag), d));   // 0→1 a partir da palavra da voz
const na = (k, i, frag) => k >= fr(i, frag);
// posiciona a vaca com a pose do jogo e a ASSENTA: o ponto mais baixo da malha (já animada) fica em yMin — não atravessa o chão
const _bx = new THREE.Box3();
// quadro 1 = pose final dos clipes de 2 quadros do jogo (Cow_OnHook / Cow_Dead), como no EP38 (revisão 07/12: o quadro 0 deixava a vaca torta e "voando")
const vaca = (g, p, ry, nome, yMin = 0, off = 0, esc = 1) => { g.visible = true; g.scale.setScalar(esc); g.position.set(p.x, 0, p.z); g.rotation.set(0, ry, 0); PZ.animalClip(g, nome, 1, false); g.updateMatrixWorld(true);
  g.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); }); _bx.setFromObject(g, true); g.position.y = yMin - _bx.min.y + off; g.updateMatrixWorld(true); return _bx.max.y - _bx.min.y; };
// gancho do jogo (crafted_04_120) como no EP38/catálogo (animacao.cow_onhook aprovada): placa do sprite; o poste cresce até a vaca caber com a cabeça
// no chão, e a vaca (Cow_OnHook) pendura com os cascos no ponto do gancho de ferro (35 px da esquerda, 100 px do topo do desenho de 128×256)
const ESC_VACA = .75, ALT_VACA = vaca(COW, { x: 0, z: 0 }, 0, 'cow_onhook', 0, 0, ESC_VACA); COW.visible = false;
const HOOK = FZ.C.placa('crafted_04_120', -3, JS.gancho), HKK = HOOK.geometry.parameters.width / 128, HRT = new THREE.Vector3(1, 0, 0).applyQuaternion(HOOK.quaternion), HUP = new THREE.Vector3(0, 1, 0).applyQuaternion(HOOK.quaternion);
const HESC = Math.max(1, (ALT_VACA - .04) / (124 * HKK * HUP.y));
{ const P0 = HOOK.position.clone().addScaledVector(HUP, -96 * HKK); HOOK.scale.setScalar(HESC); HOOK.position.copy(P0).addScaledVector(HUP, 96 * HKK * HESC); HOOK.updateMatrix(); HOOK.updateMatrixWorld(true); }
const HPT = HOOK.position.clone().addScaledVector(HUP, 28 * HKK * HESC).addScaledVector(HRT, -29 * HKK * HESC);   // ponto do gancho de ferro (local ao cenário)
const PENDURADA = { x: HPT.x + ST.gancho.x + 3, z: HPT.z + ST.gancho.z - JS.gancho };
const penduraVaca = () => vaca(COW, PENDURADA, 0, 'cow_onhook', .06, 0, ESC_VACA);
// na mesa, do lado −j (como nas estações), de três quartos para a câmera: a mesa vira bancada de trabalho e o tampo fica à vista
const naMesa = m => { const p = W(IM + .05, JM[m] - .82), t = W(IM, JM[m]); return { x: p.x, z: p.z, ry: face(p.x, p.z, t.x, t.z) }; };
const LV = () => { const x = PENDURADA.x, z = PENDURADA.z - .9; return { x, z, ry: face(x, z, PENDURADA.x, PENDURADA.z) }; };   // na vaca: de três quartos, virado para ela e para a câmera
const mao = (L, y = 1.25) => ({ x: L.x + Math.sin(L.ry) * .5, z: L.z + Math.cos(L.ry) * .5, y });
const gota = (x, y, z, lf, cor = '#5aa0d0') => puff(x, y, z, lf % 14, { n: 2, seed: 7, life: 14, size: .05, rise: -.18, color: cor, op: .7 });

// painel desenhado em canvas (barras de peso e defesa), no mundo
const painel = (w, h, tam) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); m.scale.set(tam, tam * h / w, 1); m.renderOrder = 3; m.visible = false; scene.add(m); const o = { m, x, t, w, h }; PAN.push(o); return o; };
const FONTE = "bold 30px 'Courier New', monospace";
const caixa = (P, cor) => { const x = P.x; x.clearRect(0, 0, P.w, P.h); x.fillStyle = 'rgba(12,14,12,.86)'; x.strokeStyle = cor; x.lineWidth = 4; x.beginPath(); x.roundRect(4, 4, P.w - 8, P.h - 8, 18); x.fill(); x.stroke(); };
const barra = (P, px, py, w, h, k, cor, fundo = 'rgba(239,229,207,.18)') => { const x = P.x; x.fillStyle = fundo; x.fillRect(px, py, w, h); x.fillStyle = cor; x.fillRect(px, py, w * clamp(k), h); };
const texto = (P, t, px, py, cor = '#efe5cf', fonte = FONTE, al = 'left') => { const x = P.x; x.font = fonte; x.fillStyle = cor; x.textAlign = al; x.textBaseline = 'middle'; x.fillText(t, px, py); };
const PESO = painel(560, 300, 1.7), DEF = painel(640, 360, 1.8);

const TOMADAS = [
  // 0 — a vaca morta no chão (pose do jogo Cow_Dead), ele agachado esquartejando; o gancho vazio ao fundo (a pele não sai no chão)
  (lf, f, len, c) => { lf0 = lf; fora(); const v = W(-1.6, 2.2); vaca(COW, v, 1.1, 'cow_dead', .02);   // revisão 07/12: fora da linha das mesas (na frente do gancho)
    clip('s_lootlow', lf, { x: v.x - .75, z: v.z - .75, ry: face(v.x - .75, v.z - .75, v.x, v.z), faca: true });   // de três quartos para a câmera
    if (lf > len * .4) puff(v.x, .5, v.z, (lf - len * .4) % 24, { n: 3, seed: 3, life: 24, size: .1, rise: .1, color: '#7a1010', op: .5 });
    camOn(c, v.x + .6, v.z + .8, lerp(9.2, 7.4, easeOut(p01(lf, len))), SY); },
  // 1 — a pele só sai no gancho: ele chega, a vaca está pendurada e a pele sai inteira do corpo para a mão dele
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), L = LV(); penduraVaca();
    const q = rota([[W(-1.0, 1.4).x, W(-1.0, 1.4).z], [L.x, L.z]], lf / 30, VEL.s_walk), ry = face(L.x, L.z, PENDURADA.x, PENDURADA.z);
    clip(q.fim ? 's_making' : 's_walk', lf, { x: q.fim ? L.x : q.x, z: q.fim ? L.z : q.z, ry: q.fim ? ry : q.ry, faca: q.fim });
    const a = fr(1, 'sai') * len, t = easeOut(clamp((lf - a) / 26)), hm = mao(L, 1.5);
    if (lf > a) { pos(PELE, lerp(PENDURADA.x, hm.x, t), lerp(1.5, hm.y + .35, t), lerp(PENDURADA.z, hm.z, t), easeOut(pop(lf, a, 8))); puff(PENDURADA.x, 1.2, PENDURADA.z, (lf - a) % 20, { n: 3, seed: 4, life: 20, size: .08, rise: -.1, color: '#7a1010', op: .5 }); }
    const LL = LV(); camOn(c, (PENDURADA.x + LL.x) / 2 + .3, (PENDURADA.z + LL.z) / 2, lerp(9, 7.2, easeOut(k)), SY); },
  // 2 — os 4 passos: ele leva a pele por cada estação, na hora da palavra: gancho → cavalete (carne, pelo) → barril (curtir) → suporte (secar)
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), th = [0, fr(2, 'remover carne'), fr(2, 'curtir'), fr(2, 'secar')], est = k < th[1] ? 0 : k < th[2] ? 1 : k < th[3] ? 2 : 3, EST = [PENDURADA, ST.cavalete, ST.balde, ST.suporte];
    penduraVaca(); const PT = e => e === 0 ? LV() : lado(EST[e]), L = PT(est), ant = PT(Math.max(0, est - 1)), kk = est === 0 ? 1 : easeOut(clamp((k - th[est]) / .1)), P = via(ant, L, kk);
    const anda = kk < 1; clip(anda ? 's_walk' : est === 1 ? 's_making' : est === 2 ? 's_tanbucket' : est === 3 ? 's_tying' : 's_idle', lf, { x: P.x, z: P.z, ry: anda ? viaRy(ant, L, kk) : L.ry });
    const hm = mao({ x: P.x, z: P.z, ry: L.ry }, 1.5); pos(est < 2 ? PELE : est === 2 ? CRU : ROLO, hm.x, hm.y + .3 + Math.sin(lf / 12) * .04, hm.z, easeOut(pop(lf, 4, 9)));
    if (est === 1 && !anda) puff(ST.cavalete.x + .4, 1.2, ST.cavalete.z, lf % 16, { n: 3, seed: 5, life: 16, size: .06, rise: .25, color: k < fr(2, 'remover pelo') ? '#7a2a1a' : '#8a6a45', op: .55 });
    if (est === 3 && !anda) PELE_S.visible = k > th[3] + .12; tintaPele('#8a7866');
    const Z = mix(ST.gancho, ST.suporte, clamp((k - .1) / .8)); camOn(c, Z.x + .4, Z.z - .4, 8.4, SY); },
  // 3 — três tamanhos: vaca (grande), ovelha (média) e a pele pequena; a câmera passa de um para o outro
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), pc = W(-.7, 2.4), po = W(-.7, 4.9), pp = W(-.7, 7.3), a = fr(3, 'média'), b = fr(3, 'pequena');
    vaca(COW, pc, 2.2, 'cow_idle', 0); PZ.animalClip(COW, 'cow_idle', lf);
    OVE.visible = true; OVE.position.set(po.x, 0, po.z); OVE.rotation.set(0, 2.4, 0); PZ.animalClip(OVE, 'sheep_idle', lf);
    clip('s_idle', lf, { x: pp.x + 1.0, z: pp.z - 2.3, ry: face(pp.x + 1.0, pp.z - 2.3, po.x, po.z) });
    pos(HG, pc.x, 2.2 + Math.sin(lf / 12) * .05, pc.z, easeOut(pop(lf, len * fr(3, 'grande'), 9))); pos(HM, po.x, 1.9 + Math.sin(lf / 12 + 1) * .05, po.z, easeOut(pop(lf, len * a, 9))); pos(HP, pp.x, 1.0 + Math.sin(lf / 12 + 2) * .05, pp.z, easeOut(pop(lf, len * b, 9)));
    const alvo = k < a ? pc : k < b ? mix(pc, po, easeOut(clamp((k - a) / .06))) : mix(po, pp, easeOut(clamp((k - b) / .06))); camOn(c, alvo.x + .6, alvo.z, 8.2, SY); },
  // 4 — a câmera percorre as 3 estações (cavalete, barril de tanino, suporte); o personagem anda à frente
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), a = fr(4, 'cavalete'), b = fr(4, 'barril'), d = fr(4, 'suporte');
    const kc = k < a ? 0 : k < b ? 1 : k < d ? 2 : 3, alvo = [ST.cavalete, ST.cavalete, ST.balde, ST.suporte][kc];
    const q = k < a ? ST.cavalete : k < b ? mix(ST.cavalete, ST.balde, easeOut(clamp((k - a) / (b - a)))) : k < d ? mix(ST.balde, ST.suporte, easeOut(clamp((k - b) / (d - b)))) : ST.suporte;
    const Lp = lado(alvo, 1.5); clip('s_idle', lf, { x: Lp.x, z: Lp.z, ry: Lp.ry });
    penduraVaca(); camOn(c, q.x + .3, q.z - .4, 8.6, SY); },
  // 5 — construir: martelo, tábuas e pregos no cavalete (Making com martelo); depois o suporte, com barbante
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), ts = fr(5, 'suporte'), L1 = lado(ST.cavalete), L2 = lado(ST.suporte), kk = easeOut(clamp((k - ts) / .12)), P = via(L1, L2, kk), alvo = mix(ST.cavalete, ST.suporte, kk);
    clip(kk > 0 && kk < 1 ? 's_walk' : 's_making', lf, { x: P.x, z: P.z, ry: kk > 0 && kk < 1 ? viaRy(L1, L2, kk) : kk === 1 ? L2.ry : L1.ry }); const hm = mao({ x: P.x, z: P.z, ry: kk === 1 ? L2.ry : L1.ry }, 1.3);
    pos(MART, hm.x + Math.sin(lf / 3) * .05, hm.y + .55 + Math.abs(Math.sin(lf / 5)) * .12, hm.z, k < ts ? 1 : 0);
    pos(TAB, ST.cavalete.x + .1, 2.1 + Math.sin(lf / 12) * .04, ST.cavalete.z + .5, k < ts ? A(lf, len, 5, 'duas tábuas') : 0); pos(PREG, ST.cavalete.x + .55, 1.9 + Math.sin(lf / 12 + 1) * .04, ST.cavalete.z + .5, k < ts ? A(lf, len, 5, 'dois pregos') : 0);
    if (k < ts) puff(ST.cavalete.x + .5, 1.1, ST.cavalete.z + .2, lf % 12, { n: 2, seed: 6, life: 12, size: .05, rise: .1, color: '#cdbb98', op: .5 }); else pos(BARB, ST.suporte.x + .6, 1.9 + Math.sin(lf / 12) * .04, ST.suporte.z + .4, A(lf, len, 5, 'barbante', 9) || A(lf, len, 5, 'suporte', 9));
    camOn(c, alvo.x + .3, alvo.z - .4, lerp(6.4, 6.0, easeOut(k)), SY); },
  // 6 — no cavalete: raspa a pele (Bob_IdleMaking), pelo/carne saem em poeirinha; ela gasta (escurece)
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), L = lado(ST.cavalete); clip('s_making', lf, { x: L.x, z: L.z, ry: L.ry, rasp: true });
    const hm = mao(L, 1.3); pos(RASP, hm.x, hm.y + .55, hm.z, 1); RASP.material.color.set(na(k, 6, 'E ela') ? '#8a7a6a' : '#ffffff'); if (MAO.rasp) MAO.rasp.traverse(o => { if (o.material && o.material.color) o.material.color.set(na(k, 6, 'E ela') ? '#8a7a6a' : '#ffffff'); });   // raspadeira do jogo na mão; escurece quando 'gasta' pos(k < .55 ? PELE : CRU, ST.cavalete.x, 1.7, ST.cavalete.z + .45, 1);
    puff(ST.cavalete.x + .4, 1.2, ST.cavalete.z, lf % 16, { n: 3, seed: 5, life: 16, size: .06, rise: .25, color: '#8a6a45', op: .55 });
    if (k > .55) puff(ST.cavalete.x + .4, 1.2, ST.cavalete.z + .2, lf % 12, { n: 2, seed: 9, life: 14, size: .05, rise: .1, color: '#5a4630', op: .5 });
    ao(c, ST.cavalete, 6.6, 5.6, lf, len); },
  // 7 — raspadeira de osso: osso + faca → ele entalha; depois a de metal (carvão + martelo, brilho de forja)
  (lf, f, len, c) => { lf0 = lf; fora(); const L = naMesa(1); clip('s_making', lf, { x: L.x, z: L.z, ry: L.ry }); const k = p01(lf, len), hm = mao(L, 1.3), tm = fr(7, 'A de metal'), tr = fr(7, 'sai') + .05;
    if (k < Math.min(tm, tr + .22)) { pos(OSSO, hm.x - .2, hm.y + .5, hm.z, 1); pos(FACA, hm.x + .2, hm.y + .5, hm.z, 1); } else if (k < tm) { pos(RASPO, hm.x, hm.y + .6, hm.z, easeOut(pop(lf, len * (tr + .22), 8))); }
    if (k >= tm) { pos(CARV, hm.x - .25, hm.y + .55, hm.z, easeOut(pop(lf, len * tm, 9))); pos(MART, hm.x + .25, hm.y + .55, hm.z, easeOut(pop(lf, len * tm + 5, 9))); if (lf - len * tm < 16) brilho(hm.x, hm.y + .55, hm.z, lf - len * tm, '#ff9a3c'); }
    puff(hm.x, hm.y + .3, hm.z, lf % 14, { n: 2, seed: 4, life: 14, size: .05, rise: .15, color: k < tm ? '#e8dcc0' : '#ff9a3c', op: .5 });
    { const T = W(IM, JM[1]); camOn(c, T.x + .1, T.z, lerp(6.0, 5.4, easeOut(p01(lf, len))), SY); } },
  // 8 — a cabeça do animal: a vaca pendurada; ele descarna a cabeça → crânio + cérebro; cabeça podre não dá
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), L = LV(); penduraVaca();
    clip('s_making', lf, { x: L.x, z: L.z, ry: face(L.x, L.z, PENDURADA.x, PENDURADA.z), faca: true }); const hm = mao(L, 1.5), t1 = fr(8, 'Ele vem'), t2 = fr(8, 'se ela');
    if (k < t1) pos(CAB, hm.x, hm.y + .5, hm.z, easeOut(pop(lf, len * fr(8, 'cabeça'), 9))); else if (k < t2) { pos(CRANIO, hm.x - .25, hm.y + .5, hm.z, easeOut(pop(lf, len * t1, 9))); pos(CEREB, hm.x + .25, hm.y + .5, hm.z, easeOut(pop(lf, len * t1 + 4, 9))); } else pos(CABP, hm.x, hm.y + .5, hm.z, easeOut(pop(lf, len * t2, 9)));
    if (k > t1 && k < t2) puff(hm.x, hm.y + .2, hm.z, lf % 14, { n: 2, seed: 8, life: 14, size: .05, rise: .1, color: '#e8dcc0', op: .5 });
    { const LL = LV(); camOn(c, (PENDURADA.x + LL.x) / 2 + .3, (PENDURADA.z + LL.z) / 2, lerp(7.2, 6.2, easeOut(p01(lf, len))), SY); } },
  // 9 — cérebro numa tigela com água vira a mistura (no balde de curtir: mexe com Bob_IdleTanningBucket)
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), L = lado(ST.balde); clip('s_tanbucket', lf, { x: L.x, z: L.z, ry: L.ry }); const hm = mao(L, 1.2), tv = fr(9, 'vira');
    if (k < tv) { pos(TIGELA, hm.x, hm.y + .45, hm.z, A(lf, len, 9, 'tigela')); pos(CEREB, hm.x + .3, hm.y + .75, hm.z, easeOut(pop(lf, 4, 9))); pos(AGUA, hm.x - .3, hm.y + .75, hm.z, A(lf, len, 9, 'água')); }
    else { pos(MIST, hm.x, hm.y + .6, hm.z, easeOut(pop(lf, len * tv, 9))); if (lf - len * tv < 14) brilho(hm.x, hm.y + .6, hm.z, lf - len * tv); }
    ao(c, ST.balde, 6.4, 5.6, lf, len); },
  // 10 — curtir: a mistura vai para o barril, o couro sai curtido e molhado, a tigela volta vazia
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), L = lado(ST.balde); clip('s_tanbucket', lf, { x: L.x, z: L.z, ry: L.ry }); const hm = mao(L, 1.2), to = fr(10, 'O couro'), tt = fr(10, 'volta');
    if (k < to) { const d = easeOut(clamp((k - fr(10, 'Curtir') - .1) / .15)); pos(MIST, lerp(hm.x, ST.balde.x, d), lerp(hm.y + .6, .9, d), lerp(hm.z, ST.balde.z, d), 1 - d * .4); }
    else { pos(CRU, hm.x - .1, hm.y + .6, hm.z, easeOut(pop(lf, len * to, 9))); if (lf - len * to < 16) brilho(ST.balde.x, 1, ST.balde.z, lf - len * to, '#9ad0e8'); gota(hm.x - .1, hm.y + .3, hm.z, lf); }
    if (k >= tt) pos(TIGELA, hm.x + .35, hm.y + .55, hm.z, easeOut(pop(lf, len * tt, 9)));
    ao(c, ST.balde, 6.4, 5.6, lf, len); },
  // 11 — molhado não serve: ele leva o couro pingando do barril ao suporte e pendura (Bob_IdleCraftTyingMid)
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), tp = fr(11, 'Pendura'), L1 = lado(ST.balde), L2 = lado(ST.suporte), kk = easeOut(clamp((k - tp) / .22)), P = via(L1, L2, kk);
    const anda = kk > 0 && kk < 1; clip(anda ? 's_walk' : kk === 1 ? 's_tying' : 's_tanbucket', lf, { x: P.x, z: P.z, ry: anda ? viaRy(L1, L2, kk) : kk === 1 ? L2.ry : L1.ry });
    const hm = mao({ x: P.x, z: P.z, ry: kk === 1 ? L2.ry : L1.ry }, 1.3); const solto = kk === 1 && k > fr(11, 'espera') - .05; if (!solto) { pos(CRU, hm.x, hm.y + .5, hm.z, 1); gota(hm.x, hm.y + .2, hm.z, lf); }
    if (solto) { PELE_S.visible = true; tintaPele('#6a5a4c'); } const Z = mix(ST.balde, ST.suporte, kk); camOn(c, Z.x + .3, Z.z - .4, 6.6, SY); },
  // 12 — secar: os dias passam (contador), o couro vai clareando; a 40 °C mais rápido, a 10 °C bem mais lento, a 0 °C não seca (fica molhado)
  (lf, f, len, c) => { lf0 = lf; const k = p01(lf, len), t2 = fr(12, 'A quarenta'), t3 = fr(12, 'A dez'), t4 = fr(12, 'A zero'); fora(k >= t4 ? 'dark' : 'day'); const L = lado(ST.suporte); clip('s_idle', lf, { x: L.x, z: L.z, ry: face(L.x, L.z, ST.suporte.x, ST.suporte.z) });
    PELE_S.visible = true; const seca = k < t2 ? clamp(k / t2) : k < t3 ? 1 : k < t4 ? clamp((k - t3) / (t4 - t3)) : 0; const cm = (a, b, t) => Math.round(lerp(a, b, t)); const tc = seca * .9; tintaPele(`rgb(${cm(106, 255, tc)},${cm(90, 245, tc)},${cm(76, 235, tc)})`);
    caixa(DEF, '#ffb020'); const dia = k < t2 ? Math.max(1, Math.ceil(seca * 7)) : k < t3 ? null : k < t4 ? Math.max(1, Math.ceil(seca * 28)) : null;
    texto(DEF, k < t2 ? '20 °C OU MAIS' : k < t3 ? '40 °C' : k < t4 ? '10 °C' : '0 °C OU MENOS', 320, 90, '#ffb020', "bold 44px 'Courier New', monospace", 'center');
    texto(DEF, dia ? `DIA ${dia}` : k < t3 ? 'METADE DO TEMPO' : 'NÃO SECA', 320, 190, k >= t4 ? '#ff3d55' : '#8fe04a', "bold 64px 'Courier New', monospace", 'center'); barra(DEF, 60, 270, 520, 28, k >= t4 ? 0 : seca, '#8fe04a'); DEF.t.needsUpdate = true;
    DEF.m.visible = true; DEF.m.position.set(ST.suporte.x + .55, 3.1, ST.suporte.z - .05); ao(c, ST.suporte, 6.6, 6.2, lf, len); },
  // 13 — chuva sobre o suporte: o couro molha de novo e a secagem para
  (lf, f, len, c) => { lf0 = lf; const k = p01(lf, len); fora('dawn'); clima('chuva', clamp(k / .12)); const L = lado(ST.suporte); clip('s_idle', lf, { x: L.x, z: L.z, ry: face(L.x, L.z, ST.suporte.x, ST.suporte.z) });
    PELE_S.visible = true; const m = clamp(k / .45); const cm = (a, b, t) => Math.round(lerp(a, b, t)); tintaPele(`rgb(${cm(255, 106, m)},${cm(245, 90, m)},${cm(235, 76, m)})`); gota(ST.suporte.x + .2, 1.4, ST.suporte.z + .2, lf);
    ao(c, ST.suporte, 6.8, 6.0, lf, len); },
  // 14 — tiras: couro seco + faca/tesoura → pilha de tiras (25 · 12 · 6)
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), L = lado(ST.suporte), tt = fr(14, 'tiras'), tf = fr(14, 'faca'); PELE_S.visible = k < tt + .15; tintaPele('#ffffff'); clip('s_making', lf, { x: L.x, z: L.z, ry: face(L.x, L.z, ST.suporte.x, ST.suporte.z) }); const hm = mao(L, 1.3);
    if (k < tt) pos(ROLO, hm.x, hm.y + .55, hm.z, easeOut(pop(lf, 4, 9))); else pos(TIRAS, hm.x, hm.y + .55, hm.z, easeOut(pop(lf, len * tt, 9)));
    if (k >= tf) { MAO.faca.visible = true; pos(TESOURA, hm.x + .35, hm.y + .75, hm.z, easeOut(pop(lf, len * tf + 4, 9))); }
    if (lf - len * tt < 14 && lf > len * tt) brilho(hm.x, hm.y + .55, hm.z, lf - len * tt);
    ao(c, ST.suporte, 6.6, 5.8, lf, len); },
  // 15 — peças, dentro de casa (sala/cozinha do EP37): saco, jaqueta, mochila, um por palavra
  (lf, f, len, c) => { dentro(f); const P = K(6.1, 1.45), V = K(7.4, .1), M = { x: (P.x + V.x) / 2, z: (P.z + V.z) / 2 };
    clip('s_makinglow', lf, { x: P.x, z: P.z, ry: face(P.x, P.z, V.x, V.z) });
    [[SACO, -.7, 'saco'], [JAQ, 0, 'jaqueta'], [MOCH, .7, 'mochila']].forEach(([m, dx, w], n) => { const t = A(lf, len, 15, w, 9); pos(m, M.x + dx, 2.1 + Math.sin((lf + n * 8) / 11) * .04, M.z + .2, t ? t * ovr(pop(lf, len * fr(15, w), 10)) : 0); });
    camOn(c, M.x, M.z, lerp(6.8, 6.0, easeOut(p01(lf, len))), SY); },
  // 16 — luvas e calça de couro: Costura 6, só couro sem pelo (a pele com pelo fica de fora)
  (lf, f, len, c) => { dentro(f); const P = K(6.1, 1.45), V = K(7.4, .1), M = { x: (P.x + V.x) / 2, z: (P.z + V.z) / 2 }, k = p01(lf, len);
    clip('s_makinglow', lf, { x: P.x, z: P.z, ry: face(P.x, P.z, V.x, V.z) });
    [[GLV, -.5, 'Luvas'], [CAL, .5, 'calça']].forEach(([m, dx, w], n) => { const t = A(lf, len, 16, w, 9); pos(m, M.x + dx, 2.1 + Math.sin((lf + n * 8) / 11) * .04, M.z + .2, t ? t * ovr(pop(lf, len * fr(16, w), 10)) : 0); });
    if (na(k, 16, 'só')) { pos(CRU, M.x, 3.0 + Math.sin(lf / 12) * .04, M.z + .2, A(lf, len, 16, 'só', 9)); }
    camOn(c, M.x, M.z, lerp(6.8, 6.0, easeOut(p01(lf, len))), SY); },
  // 17 — saco ou mochila: o peso carregado cai (−50% / −65%), com a capacidade de cada um
  (lf, f, len, c) => { dentro(f); const P = K(6.1, 1.45), V = K(7.4, .1), M = { x: (P.x + V.x) / 2, z: (P.z + V.z) / 2 }, k = p01(lf, len), a = clamp((k - fr(17, 'vinte')) / .14), b = clamp((k - fr(17, 'quatorze')) / .14);
    clip('s_idle', lf, { x: P.x, z: P.z, ry: face(P.x, P.z, V.x, V.z) });
    pos(SACO, M.x - .9, 2.0 + Math.sin(lf / 11) * .04, M.z + .3, A(lf, len, 17, 'saco') || easeOut(pop(lf, 4, 9))); pos(MOCH, M.x + .9, 2.0 + Math.sin(lf / 11 + 2) * .04, M.z + .3, A(lf, len, 17, 'mochila'));
    caixa(PESO, '#8fe04a'); texto(PESO, 'PESO CARREGADO', 280, 36, '#efe5cf', "bold 28px 'Courier New', monospace", 'center');
    texto(PESO, 'SACO · CAP. 20', 24, 96, '#efe5cf'); barra(PESO, 24, 124, 512, 30, 1 - .5 * easeOut(a), '#8fe04a'); texto(PESO, '−50%', 536, 96, '#8fe04a', FONTE, 'right');
    texto(PESO, 'MOCHILA · CAP. 14', 24, 192, '#efe5cf'); barra(PESO, 24, 220, 512, 30, 1 - .65 * easeOut(b), '#ffb020'); texto(PESO, '−65%', 536, 192, '#ffb020', FONTE, 'right'); PESO.t.needsUpdate = true;
    PESO.m.visible = true; PESO.m.position.set(M.x, 2.9, M.z + .3); camOn(c, M.x, M.z, 6.4, SY); },
  // 18 — defesa: mordida e arranhão da jaqueta, das luvas e da calça
  (lf, f, len, c) => { dentro(f); const P = K(6.1, 1.45), V = K(7.4, .1), M = { x: (P.x + V.x) / 2, z: (P.z + V.z) / 2 }, k = p01(lf, len);
    clip('s_idle', lf, { x: P.x, z: P.z, ry: face(P.x, P.z, V.x, V.z) });
    [[JAQ, -.9, 'jaqueta'], [GLV, 0, 'luvas'], [CAL, .9, 'calça']].forEach(([m, dx, w], n) => { const t = A(lf, len, 18, w, 9); pos(m, M.x + dx, 2.0 + Math.sin((lf + n * 8) / 11) * .04, M.z + .3, t ? t * ovr(pop(lf, len * fr(18, w), 10)) : 0); });
    caixa(DEF, '#ffb020'); texto(DEF, 'MORDIDA', 220, 30, '#ff6a7a', "bold 24px 'Courier New', monospace", 'left'); texto(DEF, 'ARRANHÃO', 420, 30, '#ffb020', "bold 24px 'Courier New', monospace", 'left');
    [['JAQUETA', 10, 20, 'dez', 'jaqueta'], ['LUVAS', 15, 30, 'luvas', 'luvas'], ['CALÇA', 20, 40, 'calça', 'calça']].forEach(([nm, mo, ar, , w], n) => { const y = 80 + n * 90, t = easeOut(clamp((k - fr(18, w)) / .12)); texto(DEF, nm, 20, y + 14, '#efe5cf', "bold 26px 'Courier New', monospace");
      barra(DEF, 220, y, 180, 24, t * mo / 40 * 2, '#ff6a7a'); barra(DEF, 220, y + 34, 180, 24, t * ar / 80 * 2, '#ffb020'); texto(DEF, String(mo), 410, y + 12, '#ff6a7a'); texto(DEF, String(ar), 410, y + 46, '#ffb020'); });
    DEF.t.needsUpdate = true; DEF.m.visible = true; DEF.m.position.set(M.x, 2.9, M.z + .3); camOn(c, M.x, M.z, 6.4, SY); },
  // 19 — muitas criações (cou-muitas-pecas): ele trabalha na mesa de acabamento, de frente para a câmera; a cada peça citada, um brilho no tampo
  (lf, f, len, c) => { lf0 = lf; fora(); const k = p01(lf, len), L = naMesa(2), T = W(IM, JM[2]); clip('s_making', lf, { x: L.x, z: L.z, ry: L.ry, faca: k < fr(19, 'Para quem') });
    ['botas', 'chapéu', 'casaco', 'cinto', 'cantil', 'saco de dormir'].forEach(w => { const a = len * fr(19, w); if (lf > a && lf - a < 14) brilho(T.x + .2, 1.05, T.z, lf - a); });
    camOn(c, T.x + .1, T.z + .1, lerp(6.2, 5.4, easeOut(k)), SY); },
  // 20 — CTA: dentro de casa, joinha; as cinco peças aparecem nos cartões (um por vez)
  (lf, f, len, c) => { dentro(f); const P = K(6.1, 1.45), V = K(7.4, .1), M = { x: (P.x + V.x) / 2, z: (P.z + V.z) / 2 }; clip('s_thumbsup', lf, { x: P.x, z: P.z, ry: face(P.x, P.z, V.x, V.z), loop: false });
    camOn(c, M.x, M.z, lerp(6.8, 6.0, easeOut(p01(lf, len))), SY); },
];
// transição: cada cena entra e sai de um escurecer curto (corte suave, não seco) — exceto a 0 (entra direto na abertura) e a última na saída
const COM_FADE = TOMADAS.map((t, i) => (lf, f, len, c) => { t(lf, f, len, c); const a = i === 0 ? 0 : 1 - clamp(lf / 7), b = i === TOMADAS.length - 1 ? 0 : clamp((lf - (len - 6)) / 6); clarao(Math.max(a, b) * .85, '#050806'); });
window.EP.abertura = aberturaZumbi;
run(COM_FADE);
