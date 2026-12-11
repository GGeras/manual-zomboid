// EP 43 — Mochila — cenas 3D (rascunho v1, 11/12/2026). Lugar: casaDentro() (nicho "Interior da casa"), luz do EP37 (tarde, só as janelas).
// Mesa grande do jogo (furniture_tables_high_01_8) no tapete da sala com as mochilas em cima (malhas do jogo); Mochila com Armação no chão
// encostada na mesa; sacos no chão junto da porta; Bornal e Colete de Carga no tapete, perto da poltrona.
// Mochila nas costas = malha do jogo com pele (PZ.vestir): Militar (M_ALICE_Pack), Grande com Armação (M_CraftedFramepack_Lrg3),
// Grande de Trilha (a do SOBREVIVENTE), Bornal (M_Satchel_New) e Colete de Carga (Bob_ChestRig). Saco de Lixo na mão = malha do chão no osso da mão.
import { THREE, PZ, pose, S, light, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { casaDentro, luzInterior, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;

window.EP.abertura = aberturaZumbi;
const CASA = casaDentro(-60, 80), KC = CASA.C, K = KC.at;
const TARDE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], hora: 'tarde', frestas: true });
S.g.traverse(o => { o.renderOrder = 2; });

// ---------- mesa grande na sala (centro do tapete) ----------
const MI = 2, MJ = 2, MESA = KC.obj('furniture_tables_high_01_8', MI, MJ), TOPO = () => MESA.userData.h;
// objeto do jogo apoiado (local da cena: i, j); y = altura do apoio; deita = maior face para baixo
const apoia = (me, i, j, y, ry = 0, deita = false) => { const g = new THREE.Group(), w = new THREE.Group(); w.add(me); g.add(w);
  if (deita) w.rotation.x = -Math.PI / 2; g.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(g), c = bb.getCenter(new THREE.Vector3());
  w.position.set(-c.x, -bb.min.y, -c.z); g.position.set(i, y, j); g.rotation.y = ry; g.traverse(m => { m.castShadow = true; }); KC.G.add(g); return g; };
const bolsa = (n, t, i, j, y, ry, deita) => apoia(PZ.propMesh(n, t), i, j, y, ry, deita);
// mochilas na mesa (deitadas, abertas para a câmera) e a de Armação no chão, encostada na mesa
bolsa('bag_alice', 'alicepack_green', MI - .2, MJ - .1, TOPO(), .5, true);
bolsa('bag_bighiking', 'bighikingbaggreen', MI + .22, MJ + .12, TOPO(), -.4, true);
const ARMACAO_CHAO = bolsa('bag_framepack3', 'bag_framepack3', MI - .75, MJ + .35, .03, Math.PI / 2);
bolsa('bag_hiking', 'hikingbaggreen', MI + .3, MJ + .85, .03, 1.1);
const SACO = PZ.attach(S, 'Bip01_Prop2', new THREE.Group()); SACO.visible = false;
// carga espalhada na mesa (latas, garrafas) saindo das mochilas
window.__TILES.push((async () => { try {
  for (const c of ['Junk', 'Container', 'Bag']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const it = (n, t, s = 1.94) => PZ.itemModel(n, t, s);
  [[.05, -.25, .2], [.15, -.05, 1.1], [-.05, .2, 2.0]].forEach(([di, dj, ry]) => apoia(it('tincanempty'), MI + di, MJ + dj, TOPO(), ry));
  [[.35, -.3], [.42, -.18]].forEach(([di, dj], k) => apoia(PZ.itemModel('waterbottle', 'waterbottle'), MI + di, MJ + dj, TOPO(), k));
  // sacos cheios no chão da sala, do lado aberto (junto da porta a parede do quarto escondia a cena)
  apoia(it('garbagebag_ground'), 3.75, 3.85, .045, .4); apoia(it('bag_gunny_ground'), 4.35, 4.15, .045, -.3);
  // no tapete, perto da poltrona: bornal de couro e colete de carga
  apoia(it('satchel_leather_ground'), 1.25, 4.55, .045, .7); apoia(it('chestrig_ground'), 1.6, 5.05, .045, -.5);
  // saco de lixo na mão (cena 15): a malha do chão no osso da mão esquerda
  SACO.add(it('garbagebag_ground', undefined, .7)); SACO.children[0].position.set(0, -.12, 0);   // tamanho de saco na mão (a malha do chão na escala do chão cobria o corpo)
} catch (e) { console.warn('ep43 lotes:', e); } })());

// ---------- mochilas no corpo ----------
const PACK = S.pz.meshes.pack;   // Mochila Grande de Trilha do SOBREVIVENTE
const V = {
  militar: PZ.vestir(S, 'alice', 'M_alicepack', 'alicepack_green'),
  armacao: PZ.vestir(S, 'framepack3', 'M_framepack3', 'craftedframepack_lrg3'),
  bornal: PZ.vestir(S, 'satchel', 'M_satchel', 'satchel_leather'),
  colete: PZ.vestir(S, 'chestrig', 'M_chestrig', 'chestrig', { folga: [1.1, 1.14] })
};
const veste = (...k) => { Object.entries(V).forEach(([n, m]) => m.visible = k.includes(n)); if (PACK) PACK.visible = k.includes('trilha');
  SACO.visible = k.includes('saco'); S.bat.visible = false; if (S.hammer) S.hammer.visible = false; };

// ---------- luz (a do EP37) ----------
const dentro = f => { TARDE.off(); clima('', 0); clarao(0); light('dawn'); KC.show(); TARDE.set(f); tileLuz('#b0a594'); };

// ---------- pontos ----------
const CAM = Math.PI / 4;   // de frente para a câmera (ela fica em +x +z)
const MESA_P = K(MI + 1.2, MJ - .25), FOCO_M = K(MI + .95, MJ + .05), RYM = face(MESA_P.x, MESA_P.z, K(MI, MJ).x, K(MI, MJ).z);
const IDA = [[K(5.1, 1.1).x, K(5.1, 1.1).z], [K(5.1, 3.0).x, K(5.1, 3.0).z]];   // faixa livre a leste do tapete (sem saco nem mesa no caminho)
const PORTA = K(4.75, 3.25), SALA = K(4.3, 2.4);
const SY = .64;
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: CAM, clip: [name, lf, o.loop !== false] }, o)); PZ.apoiar(S, 0); };
// parado: vira suave do rumo da chegada (ry0) para a câmera
const parado = (p, lf, ry0 = CAM) => { const k = Math.min(1, lf / 10); clip('s_idle', lf, { x: p.x, z: p.z, ry: ry0 + (CAM - ry0) * k * k * (3 - 2 * k) }); };
const andar = (pts, lf, nome = 's_walk') => { const q = rota(pts, lf / 30, VEL[nome] || VEL.s_walk); clip(q.fim ? 's_idle' : nome, lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const foco = (c, p, h = 6.4) => camOn(c, p === MESA_P ? FOCO_M.x : p.x, p === MESA_P ? FOCO_M.z : p.z, h, SY);   // na mesa: enquadra mesa + personagem (ele ao lado, não na frente)
const vaiVolta = (lf, len, nome) => { const L = Math.hypot(IDA[1][0] - IDA[0][0], IDA[1][1] - IDA[0][1]), tf = L / (VEL[nome] || VEL.s_walk) * 30;
  const pts = (Math.floor(lf / tf) % 2) ? [IDA[1], IDA[0]] : IDA; andar(pts, lf % tf, nome); };

const TOMADAS = [
  // 0 gancho: Militar nas costas, diante da mesa com a carga
  (lf, f, len, c) => { veste('militar'); parado(MESA_P, lf); foco(c, MESA_P, lerp(7.2, 6.4, easeOut(clamp(lf / len)))); },
  // 1 guardada no inventário: sem mochila nas costas
  (lf, f, len, c) => { veste(); parado(MESA_P, lf); foco(c, MESA_P); },
  // 2 só alivia equipada: Militar vestida e saco na mão desde o 1º quadro (objeto fixo no take)
  (lf, f, len, c) => { veste('militar', 'saco'); parado(MESA_P, lf); foco(c, MESA_P); },
  // 3 a conta: olhando a mesa
  (lf, f, len, c) => { veste('militar'); clip('s_idle', lf, { x: MESA_P.x, z: MESA_P.z, ry: RYM }); foco(c, MESA_P); },
  // 4 Militar
  (lf, f, len, c) => { veste('militar'); parado(MESA_P, lf); foco(c, MESA_P, 6.0); },
  // 5 Grande com Armação
  (lf, f, len, c) => { veste('armacao'); parado(MESA_P, lf); foco(c, MESA_P, 6.0); },
  // 6 cheias: a de Armação nas costas
  (lf, f, len, c) => { veste('armacao'); parado(MESA_P, lf); foco(c, MESA_P); },
  // 7 lentidão: anda pela sala com a Militar
  (lf, f, len, c) => { veste('militar'); vaiVolta(lf, len, 's_walk'); camOn(c, S.g.position.x - .4, S.g.position.z - .4, 6.8, SY); },
  // 8 a troca: a de Armação anda pela sala
  (lf, f, len, c) => { veste('armacao'); vaiVolta(lf, len, 's_walk'); camOn(c, S.g.position.x - .4, S.g.position.z - .4, 6.8, SY); },
  // 9 receita: de frente para a mesa (a armação no chão ao lado)
  (lf, f, len, c) => { veste(); clip('s_idle', lf, { x: MESA_P.x, z: MESA_P.z, ry: RYM }); foco(c, K(MI + .5, MJ + .6), 6.2); },
  // 10 aprender
  (lf, f, len, c) => { veste(); parado(MESA_P, lf); foco(c, MESA_P); },
  // 11 a do meio: Grande de Trilha
  (lf, f, len, c) => { veste('trilha'); parado(MESA_P, lf); foco(c, MESA_P, 6.0); },
  // 12 espaço no corpo: Militar + Bornal + Colete + saco na mão, tudo desde o 1º quadro (objeto fixo no take)
  (lf, f, len, c) => { veste('militar', 'bornal', 'colete', 'saco'); parado(SALA, lf); foco(c, SALA); },
  // 13 Bornal e Colete
  (lf, f, len, c) => { veste('militar', 'bornal', 'colete'); parado(SALA, lf); foco(c, SALA, 6.0); },
  // 14 não combinam: só o colete
  (lf, f, len, c) => { veste('colete'); parado(SALA, lf); foco(c, SALA); },
  // 15 saco na mão: junto da porta
  (lf, f, len, c) => { veste('militar', 'saco'); parado(PORTA, lf); foco(c, PORTA); },
  // 16 Organizado
  (lf, f, len, c) => { veste('militar'); parado(MESA_P, lf); foco(c, MESA_P); },
  // 17 fecho: Militar nas costas, olhando para a câmera
  (lf, f, len, c) => { veste('militar'); parado(MESA_P, lf); foco(c, MESA_P, lerp(6.4, 7.4, easeOut(clamp(lf / len)))); }
];
run(TOMADAS.map(fn => (lf, f, len, c) => { dentro(f); fn(lf, f, len, c); }));
