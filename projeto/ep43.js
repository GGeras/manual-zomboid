// EP 43 — Mochila — cenas 3D (rascunho v1, 11/12/2026). Lugar: casaDentro() (nicho "Interior da casa"), luz do EP41/42 (fim de tarde).
// Mesa grande do jogo (furniture_tables_high_01_8) no tapete da sala com as mochilas em cima (malhas do jogo); Mochila com Armação no chão
// encostada na mesa; sacos no chão junto da porta; Bornal e Colete de Carga no tapete, perto da poltrona.
// Mochila nas costas = malha do jogo com pele (PZ.vestir): Militar (M_ALICE_Pack), Grande com Armação (M_CraftedFramepack_Lrg3),
// Grande de Trilha (a do SOBREVIVENTE), Bornal (M_Satchel_New) e Colete de Carga (Bob_ChestRig). Saco de Lixo na mão = malha do chão no osso da mão.
import { THREE, PZ, pose, S, light, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { casaDentro, solto, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;

window.EP.abertura = aberturaZumbi;
const CASA = casaDentro(-60, 80), KC = CASA.C, K = KC.at;
S.g.traverse(o => { o.renderOrder = 2; });

// ---------- mesa grande na sala: as 2 metades do jogo (_8 + _9) num desenho só, no CENTRO do tapete 5×5 (centro 3, 3) ----------
// (11/12, Bruno: "mesa cortada pela metade, faltando textura" — só a _8 era a metade esquerda)
const MX = 3, MZ = 3, MESA_Y = .85, CAM0 = Math.PI / 4;   // centro e altura do tampo (a mesma família da mesa da cozinha)
KC.junto([['furniture_tables_high_01_8', 0, 0], ['furniture_tables_high_01_9', 1, 0]], MX - .5, MZ);
// objeto do jogo apoiado (solto: deita = maior face para baixo; frente = desenha na frente do desenho da mesa)
const OBJ = window.__OBJ43 = [];   // (conferência de tamanho no navegador)
const naMesa = (me, x, z, ry, deita) => { const g = solto(KC, me, x, MESA_Y, z, { ry, deita, frente: [MX, MZ] }); OBJ.push(g); return g; };
const noChao = (me, x, z, ry, deita) => { const g = solto(KC, me, x, .045, z, { ry, deita }); OBJ.push(g); return g; };
const esc = (me, k) => { me.scale.multiplyScalar(k); return me; };   // tamanho real ao lado do personagem (1,83): mochila deitada ~0,6 × 0,45
const empe = (me, rx) => { const g = new THREE.Group(); me.rotation.x = rx; g.add(me); return g; };   // malha de chão do jogo (deitada) posta em pé
// na mesa: a Militar EM PÉ (frente para a câmera) e a Grande de Trilha DEITADA (bolsos para cima); personagem atrás da mesa, de frente
window.__A43 = { alice: naMesa(esc(PZ.propMesh('bag_alice', 'alicepack_green'), .72), MX - .62, MZ + .02, CAM0 + Math.PI / 2),
  big: naMesa(esc(PZ.propMesh('bag_bighiking', 'bighikingbaggreen'), .9), MX - .02, MZ + .1, -.5, true),
  // no chão, na frente da mesa: a de Armação EM PÉ (a armação de madeira à vista) e a de Trilha deitada
  arm: noChao(empe(PZ.propMesh('bag_framepack3', 'bag_framepack3'), -Math.PI / 2), MX - .5, MZ + .95, CAM0 + Math.PI),
  hik: noChao(PZ.propMesh('bag_hiking', 'hikingbaggreen'), MX + .5, MZ + .95, .8) };

// carga espalhada na mesa (latas, garrafas) saindo das mochilas
window.__TILES.push((async () => { try {
  for (const c of ['Junk', 'Container', 'Bag']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const it = (n, t, s = 1.94) => PZ.itemModel(n, t, s);
  [[.38, .22, .2], [.5, .02, 1.1], [.3, -.1, 2.0]].forEach(([dx, dz, ry]) => naMesa(it('tincanempty'), MX + dx, MZ + dz, ry));
  [[.78, .05], [.86, .25]].forEach(([dx, dz], k) => naMesa(PZ.itemModel('waterbottle', 'waterbottle'), MX + dx, MZ + dz, k));
  // sacos cheios no chão da sala, do lado aberto (junto da porta a parede do quarto escondia a cena)
  noChao(it('garbagebag_ground', undefined, 1.4), 4.15, 4.4, .4); noChao(it('bag_gunny_ground', undefined, 3.6), 4.8, 4.55, -.3);   // a malha do chão vem pequena (0,35): saco cheio ~0,6
  // no tapete, perto da poltrona: bornal de couro e colete de carga
  noChao(it('satchel_leather_ground'), 1.25, 4.55, .7); noChao(it('chestrig_ground'), 1.75, 5.05, -.5);
} catch (e) { console.warn('ep43 lotes:', e); } })());

// ---------- mochilas no corpo ----------
const PACK = S.pz.meshes.pack;   // Mochila Grande de Trilha do SOBREVIVENTE
const V = {
  militar: PZ.vestir(S, 'alice', 'M_alicepack', 'alicepack_green'),
  armacao: PZ.vestir(S, 'framepack3', 'M_framepack3', 'craftedframepack_lrg3'),
  bornal: PZ.vestir(S, 'satchel', 'M_satchel', 'satchel_leather'),
  colete: PZ.vestir(S, 'chestrig', 'M_chestrig', 'chestrig', { folga: [1.1, 1.14] }),
  saco: PZ.vestir(S, 'garbagehand', 'M_garbagehand', 'garbagebag_hand')   // saco de lixo SEGURADO: a malha do jogo para a mão (GarbageBag_LHand), presa aos ossos da mão
};
// livro aberto na mão para ler (o mesmo do EP19: model Book do jogo, anexo do scripts/generated/models_items.txt)
const LIVRO = new THREE.Group();
{ const me = PZ.propMesh('w_bookhand', 'bookred'); me.material.side = THREE.DoubleSide;
  me.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(.0177, .0107, .0062), new THREE.Quaternion().setFromEuler(new THREE.Euler(...[-11.7984, 87.0744, -81.8605].map(d => d * Math.PI / 180), 'XYZ')), new THREE.Vector3(1, 1, 1)));
  LIVRO.add(me); }
PZ.attach(S, 'Bip01_Prop2', LIVRO); LIVRO.visible = false;
const SACO_AF = [0, 0, 0], SACO_ROT = [0, .3, 0];   // pega na mão (sem deslocar) e inclina em volta da pegada para longe da perna
// o saco segurado tem parte presa ao osso Bip01_Prop2, que no nosso esqueleto não fica na pose de bind do jogo: essa parte segue a MÃO
// na mesma relação do bind (Prop2 = mão × inv(bind mão) × bind Prop2) — sem isso o saco abria no meio do corpo
{ const sk = V.saco.skeleton, i = sk.bones.indexOf(S.pz.bones.Bip01_Prop2), m = sk.bones.indexOf(S.pz.bones.Bip01_L_Hand);
  // AFASTA (no espaço da mão) o saco inteiro da perna: sem isso ele atravessava a coxa ao pender da mão
  if (i >= 0 && m >= 0) { const af = new THREE.Group(); af.position.set(...SACO_AF); af.rotation.set(...SACO_ROT); S.pz.bones.Bip01_L_Hand.add(af);
    const h = new THREE.Object3D(), d = new THREE.Object3D(); d.matrixAutoUpdate = false; d.matrix.copy(sk.boneInverses[m].clone().multiply(sk.boneInverses[i].clone().invert()));
    af.add(h, d); sk.bones[m] = h; sk.bones[i] = d; } }
const veste = (...k) => { Object.entries(V).forEach(([n, m]) => m.visible = k.includes(n)); if (PACK) PACK.visible = k.includes('trilha');
  LIVRO.visible = k.includes('livro'); S.bat.visible = false; if (S.hammer) S.hammer.visible = false; };

// ---------- luz do EP41/42 (fim de tarde: sprites neutros-frios levemente escuros, céu azulado + sol baixo alaranjado nas malhas, vinheta NEUTRA leve) ----------
// sem fonte quente (não há fogo na sala); constante no vídeo inteiro (qualidade-de-take: luz constante, sem filtro de cor)
const gl0 = document.getElementById('gl');
{ const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply;background:radial-gradient(ellipse 70% 52% at 50% 56%, rgba(255,255,255,1) 0%, rgba(226,226,234,1) 62%, rgba(150,152,168,1) 100%)'; gl0.parentNode.insertBefore(d, gl0.nextSibling); }
const dentro = () => { clima('', 0); clarao(0); light('dawn'); KC.show();
  scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = 1.75; o.color.set('#b4bccd'); o.groundColor.set('#2c2a28'); } if (o.isDirectionalLight) { o.intensity = 2.9; o.color.set('#ffb070'); } });
  tileLuz('#d2d4dc'); };

// ---------- pontos ----------
const CAM = Math.PI / 4;   // de frente para a câmera (ela fica em +x +z)
const MESA_P = K(MX - .15, MZ - .95), FOCO_M = K(MX + .05, MZ + .05), RYM = CAM;   // ATRÁS da mesa, de frente para a câmera (como num balcão): mexe na carga olhando para o espectador
const IDA = [[K(4.6, 1.1).x, K(4.6, 1.1).z], [K(4.6, 3.0).x, K(4.6, 3.0).z]];   // faixa livre a leste do tapete, longe do rack da TV (a mochila de armação encostava nele)
const PORTA = K(4.85, 3.7), SALA = K(4.5, 1.6);
const SY = .64;
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: CAM }, o, { clip: [name, lf, o.loop !== false, o.up, o.mix] })); PZ.apoiar(S, 0); };   // mix = [outra, quadro, loop, peso, giro] (pz.js)
// parado: vira suave do rumo da chegada (ry0) para a câmera
const parado = (p, lf, ry0 = CAM) => { const k = Math.min(1, lf / 10); clip('s_idle', lf, { x: p.x, z: p.z, ry: ry0 + (CAM - ry0) * k * k * (3 - 2 * k) }); };
const andar = (pts, lf, nome = 's_walk') => { const q = rota(pts, lf / 30, VEL[nome] || VEL.s_walk); clip(q.fim ? 's_idle' : nome, lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const foco = (c, p, h = 6.4) => camOn(c, p === MESA_P ? FOCO_M.x : p.x, p === MESA_P ? FOCO_M.z : p.z, h, SY);   // na mesa: enquadra mesa + personagem (ele ao lado, não na frente)
const vaiVolta = (lf, len, nome) => { const L = Math.hypot(IDA[1][0] - IDA[0][0], IDA[1][1] - IDA[0][1]), tf = L / (VEL[nome] || VEL.s_walk) * 30;
  const pts = (Math.floor(lf / tf) % 2) ? [IDA[1], IDA[0]] : IDA; andar(pts, lf % tf, nome); };

// ---------- vida no personagem (clipes do jogo) ----------
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
// desfile (refinado 11/12): gira 360° no próprio eixo como no jogo — dá PASSOS curtos no lugar enquanto vira (s_walkslow misturado ao
// s_idle na medida da velocidade do giro: parado = 0, giro mais rápido = passo inteiro), acelera e freia suave, para um instante de costas
// mostrando a mochila e completa a volta de frente para a câmera
const DESF = { ini: 14, meia: 44, pausa: 20 };
const giro = lf => { const t = lf - DESF.ini; if (t <= 0) return 0; if (t < DESF.meia) return Math.PI * sm(t / DESF.meia);
  if (t < DESF.meia + DESF.pausa) return Math.PI; return Math.PI + Math.PI * sm((t - DESF.meia - DESF.pausa) / DESF.meia); };
// cabe na cena (voz real mais curta): a volta inteira termina 8 quadros antes do corte
const encaixa = (ini, len) => { const livre = len - 8 - ini; DESF.ini = ini; DESF.pausa = Math.round(Math.min(20, Math.max(8, livre * .15))); DESF.meia = Math.max(22, Math.min(44, (livre - DESF.pausa) / 2)); };
const desfile = (p, lf, ini = 14, len = 999) => { encaixa(ini, len); const a = giro(lf), v = Math.abs(giro(lf + 1) - giro(lf - 1)) / 2, vmax = 1.5 * Math.PI / DESF.meia;
  const w = clamp(v / vmax * 1.15);   // quanto do passo entra
  clip('s_idle', lf, { x: p.x, z: p.z, ry: CAM + a, mix: w > .02 ? ['s_walkslow', lf * .9, true, w * .85, 0] : undefined }); };
// gesto: idle → clipe do jogo uma vez (a partir de ini) → idle, com mistura de 7 quadros na entrada e na saída (sem tranco)
const DUR = { s_thumbsup: 51, s_lootmid: 81, s_making: 21, s_breath: 21, s_stretch: 86 };
const gesto = (p, lf, nome, ini, ry = CAM, vezes = 1) => { const d = DUR[nome] * vezes, t = lf - ini, F = 7;
  if (t < 0 || t >= d) return clip('s_idle', lf, { x: p.x, z: p.z, ry });
  const w = sm(Math.min(t / F, (d - t) / F)); clip('s_idle', lf, { x: p.x, z: p.z, ry, mix: [nome, vezes > 1 ? t % DUR[nome] : t, vezes > 1, w, 0] }); };
// desfile seguido de um gesto de frente para a câmera
const desfileE = (p, lf, nome, len = 999) => { encaixa(14, Math.min(len, 130)); const fim = DESF.ini + 2 * DESF.meia + DESF.pausa + 6; if (lf < fim) desfile(p, lf); else gesto(p, lf, nome, fim + 4); };
const RYL = RYM;   // virado para a mesa
const READSP = .55;

const TOMADAS = [
  // 0 gancho: Militar nas costas; gira e mostra a mochila
  (lf, f, len, c) => { veste('militar'); desfile(MESA_P, lf, 20, len); foco(c, MESA_P, lerp(7.2, 6.4, easeOut(clamp(lf / len)))); },
  // 1 guardada no inventário (sem mochila): mexe na carga da mesa
  (lf, f, len, c) => { veste(); gesto(MESA_P, lf, 's_lootmid', 8, RYL); foco(c, MESA_P); },
  // 2 só alivia equipada: Militar vestida e saco de lixo segurado, desde o 1º quadro; gira para mostrar os dois
  (lf, f, len, c) => { veste('militar', 'saco'); desfile(MESA_P, lf, 10, len); foco(c, MESA_P); },
  // 3 a conta: arruma a carga na mesa
  (lf, f, len, c) => { veste('militar'); clip('s_making', lf, { x: MESA_P.x, z: MESA_P.z, ry: RYL }); foco(c, MESA_P); },
  // 4 Militar: a que mais alivia — joinha
  (lf, f, len, c) => { veste('militar'); gesto(MESA_P, lf, 's_thumbsup', 12); foco(c, MESA_P, 6.0); },
  // 5 troca para a Grande com Armação: desfile e joinha
  (lf, f, len, c) => { veste('armacao'); desfileE(MESA_P, lf, 's_thumbsup', len); foco(c, MESA_P, 6.0); },
  // 6 cheias: a de Armação pesa mais — respira fundo, cansado
  (lf, f, len, c) => { veste('armacao'); gesto(MESA_P, lf, 's_breath', 10, CAM, 5); foco(c, MESA_P); },
  // 7 lentidão: anda com a Militar; na volta, devagar (cheia)
  (lf, f, len, c) => { veste('militar'); vaiVolta(lf, len, lf < len * .5 ? 's_walk' : 's_walkslow'); camOn(c, S.g.position.x - .4, S.g.position.z - .4, 6.8, SY); },
  // 8 a troca: a de Armação anda pela sala
  (lf, f, len, c) => { veste('armacao'); vaiVolta(lf, len, 's_walk'); camOn(c, S.g.position.x - .4, S.g.position.z - .4, 6.8, SY); },
  // 9 receita: trabalha na mesa (a armação no chão à frente)
  (lf, f, len, c) => { veste(); clip('s_making', lf, { x: MESA_P.x, z: MESA_P.z, ry: RYL }); foco(c, K(MX + .5, MZ + .3), 6.2); },
  // 10 aprender: lê (livro aberto na mão)
  (lf, f, len, c) => { veste('livro'); clip('s_read', lf * READSP, { x: MESA_P.x, z: MESA_P.z, ry: CAM - .35 }); foco(c, MESA_P); },
  // 11 troca para a Grande de Trilha: desfile e joinha
  (lf, f, len, c) => { veste('trilha'); desfileE(MESA_P, lf, 's_thumbsup', len); foco(c, MESA_P, 6.0); },
  // 12 espaço no corpo: Militar + Bornal + Colete + saco, tudo desde o 1º quadro; gira para mostrar tudo
  (lf, f, len, c) => { veste('militar', 'bornal', 'colete', 'saco'); desfile(SALA, lf, 10, len); foco(c, SALA); },
  // 13 Bornal e Colete: joinha
  (lf, f, len, c) => { veste('militar', 'bornal', 'colete'); gesto(SALA, lf, 's_thumbsup', 14); foco(c, SALA, 6.0); },
  // 14 não combinam: só o colete; gira e mostra que fica só ele
  (lf, f, len, c) => { veste('colete'); desfile(SALA, lf, 12, len); foco(c, SALA); },
  // 15 saco na mão: anda da sala até a porta segurando o saco
  (lf, f, len, c) => { veste('militar', 'saco'); const tf = Math.hypot(PORTA.x - SALA.x, PORTA.z - SALA.z) / VEL.s_walk * 30, ry0 = Math.atan2(PORTA.x - SALA.x, PORTA.z - SALA.z);
    if (lf < tf) andar([[SALA.x, SALA.z], [PORTA.x, PORTA.z]], lf); else parado(PORTA, lf - tf, ry0); foco(c, K(4.7, 2.7)); },
  // 16 Organizado: joinha
  (lf, f, len, c) => { veste('militar'); gesto(MESA_P, lf, 's_thumbsup', 10); foco(c, MESA_P); },
  // 17 fecho: Militar; gira devagar e termina olhando para a câmera
  (lf, f, len, c) => { veste('militar'); desfile(MESA_P, lf, 8, len); foco(c, MESA_P, lerp(6.4, 7.4, easeOut(clamp(lf / len)))); }
];
run(TOMADAS.map(fn => (lf, f, len, c) => { dentro(f); fn(lf, f, len, c); }));
