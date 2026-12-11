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
const MX = 3, MZ = 3, MESA_Y = .85;   // centro e altura do tampo (a mesma família da mesa da cozinha)
KC.junto([['furniture_tables_high_01_8', 0, 0], ['furniture_tables_high_01_9', 1, 0]], MX - .5, MZ);
// objeto do jogo apoiado (solto: deita = maior face para baixo; frente = desenha na frente do desenho da mesa)
const OBJ = window.__OBJ43 = [];   // (conferência de tamanho no navegador)
const naMesa = (me, x, z, ry, deita) => { const g = solto(KC, me, x, MESA_Y, z, { ry, deita, frente: [MX, MZ] }); OBJ.push(g); return g; };
const noChao = (me, x, z, ry, deita) => { const g = solto(KC, me, x, .045, z, { ry, deita }); OBJ.push(g); return g; };
const esc = (me, k) => { me.scale.multiplyScalar(k); return me; };   // tamanho real ao lado do personagem (1,83): mochila deitada ~0,6 × 0,45
naMesa(esc(PZ.propMesh('bag_alice', 'alicepack_green'), .72), MX - .45, MZ - .05, .5, true);
naMesa(esc(PZ.propMesh('bag_bighiking', 'bighikingbaggreen'), .9), MX + .35, MZ + .02, -.4, true);
noChao(PZ.propMesh('bag_framepack3', 'bag_framepack3'), MX + .45, MZ + .95, -.8);   // Mochila com Armação deitada no chão, na frente da mesa (à vista)
noChao(PZ.propMesh('bag_hiking', 'hikingbaggreen'), MX - .6, MZ + .85, .8);
const SACO = PZ.attach(S, 'Bip01_Prop2', new THREE.Group()); SACO.visible = false;
// carga espalhada na mesa (latas, garrafas) saindo das mochilas
window.__TILES.push((async () => { try {
  for (const c of ['Junk', 'Container', 'Bag']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const it = (n, t, s = 1.94) => PZ.itemModel(n, t, s);
  [[-.05, .22, .2], [.08, .05, 1.1], [-.12, -.12, 2.0]].forEach(([dx, dz, ry]) => naMesa(it('tincanempty'), MX + dx, MZ + dz, ry));
  [[.78, -.12], [.82, .12]].forEach(([dx, dz], k) => naMesa(PZ.itemModel('waterbottle', 'waterbottle'), MX + dx, MZ + dz, k));
  // sacos cheios no chão da sala, do lado aberto (junto da porta a parede do quarto escondia a cena)
  noChao(it('garbagebag_ground', undefined, 1.4), 4.15, 4.4, .4); noChao(it('bag_gunny_ground', undefined, 3.6), 4.8, 4.55, -.3);   // a malha do chão vem pequena (0,35): saco cheio ~0,6
  // no tapete, perto da poltrona: bornal de couro e colete de carga
  noChao(it('satchel_leather_ground'), 1.25, 4.55, .7); noChao(it('chestrig_ground'), 1.75, 5.05, -.5);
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

// ---------- luz do EP41/42 (fim de tarde: sprites neutros-frios levemente escuros, céu azulado + sol baixo alaranjado nas malhas, vinheta NEUTRA leve) ----------
// sem fonte quente (não há fogo na sala); constante no vídeo inteiro (qualidade-de-take: luz constante, sem filtro de cor)
const gl0 = document.getElementById('gl');
{ const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply;background:radial-gradient(ellipse 70% 52% at 50% 56%, rgba(255,255,255,1) 0%, rgba(226,226,234,1) 62%, rgba(150,152,168,1) 100%)'; gl0.parentNode.insertBefore(d, gl0.nextSibling); }
const dentro = () => { clima('', 0); clarao(0); light('dawn'); KC.show();
  scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = 1.75; o.color.set('#b4bccd'); o.groundColor.set('#2c2a28'); } if (o.isDirectionalLight) { o.intensity = 2.9; o.color.set('#ffb070'); } });
  tileLuz('#d2d4dc'); };

// ---------- pontos ----------
const CAM = Math.PI / 4;   // de frente para a câmera (ela fica em +x +z)
const MESA_P = K(MX + 1.45, MZ - .15), FOCO_M = K(MX + .5, MZ + .15), RYM = face(MESA_P.x, MESA_P.z, K(MX, MZ).x, K(MX, MZ).z);   // na ponta leste da mesa
const IDA = [[K(5.1, 1.1).x, K(5.1, 1.1).z], [K(5.1, 3.0).x, K(5.1, 3.0).z]];   // faixa livre a leste do tapete (sem saco nem mesa no caminho)
const PORTA = K(4.85, 3.7), SALA = K(4.5, 1.6);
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
  (lf, f, len, c) => { veste(); clip('s_idle', lf, { x: MESA_P.x, z: MESA_P.z, ry: RYM }); foco(c, K(MX + .5, MZ + .3), 6.2); },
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
