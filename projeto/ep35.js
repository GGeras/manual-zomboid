// EP 35 — Conservas — cenas 3D no KIT (projeto/tomada.js). Roteiro: roteiros/ep35-conservas.md (v2); decupagem: ep35.tomadas.json (11 tomadas).
// Lugar: cozinha e sala de casaDentro() (herança, aprovada). Potes e ingredientes = malhas do jogo, na escala do jogo.
import { THREE, PZ, S, scene, prop, sun } from './engine.js';
import { camOn, sombras, umaLuz, PISO } from './cenarios.js';
import { cena } from './tiles.js';
import { aberturaFogueira, prepararAbertura } from './animacoes.js';
import { rodar, palavra, cabe, prepara, seq, maos, hora, som, cenario, quem, mostra, expr, corpoAceso, TAM_K, tamanho, PLANO } from './tomada.js';

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara('Read:book', 'MixingBowl', 'Making', 'Loot', 's_idle', 's_emotethumbsdown', 's_emoteyes', 's_thumbsup', 's_emoteno', 's_emotewavebye', 's_emotestop');

// ---------- lugar: cozinha montada com sprites do jogo (21/12: a casaDentro() antiga reprova nos portões novos; novo, revisar na Central) ----------
const KC = cena(-60, 80), K = KC.at;
const W = (i, j, y = 0) => { const p = K(i, j); return new THREE.Vector3(p.x, y, p.z); };
const P = [36, 37, 38, 44, 45].map(n => 'walls_interior_house_01_' + n);
KC.chao(PISO.madeira, -10, 0, 18, 18, { y: .02 });
for (let i = -10; i <= 18; i++) KC.parede('N', P[i === 4 || i === 11 ? 4 : 1], i, 0);
[4, 11].forEach(i => { KC.parede('N', 'fixtures_windows_01_17', i, 0, { off: .02 }); KC.parede('N', 'fixtures_windows_curtains_01_30', i, 0, { off: .035 }); });
for (let i = -10; i <= 18; i++) KC.parede('N', 'walls_interior_detailing_01_33', i, 0, { off: .012 });
for (let j = 0; j <= 14; j++) KC.parede('W', P[0], -1, j);
const BANC = [6, 7].map(i => KC.obj('fixtures_counters_01_45', i, 0, { m3d: true }));
const FOG = KC.obj('appliances_cooking_01_13', 8, 0, { m3d: true });
KC.obj('appliances_refrigeration_01_0', 9, 0, { w: .85, d: .85 });
[6, 7].forEach(i => KC.obj('fixtures_counters_01_26', i, 0, { yb: 141 }));
KC.obj('furniture_shelving_01_40', 2, 0, { inteiro: false });
// canto de leitura (junto da estante) e o resto do chão: tapete, mesa baixa, cadeira e caixas do jogo (R23: chão nunca liso)
for (let i = 1; i <= 5; i++) for (let j = 1; j <= 3; j++) KC.chao('floors_rugs_01_' + (j === 1 ? (i === 1 ? 6 : i === 5 ? 7 : 5) : j === 3 ? (i === 1 ? 0 : i === 5 ? 1 : 4) : i === 1 ? 2 : i === 5 ? 3 : 60), i, j, i, j, { y: .03 });
KC.obj('furniture_shelving_01_40', 3, 0, { inteiro: false });
KC.obj('furniture_seating_indoor_01_8', 5, 4);

// canto da porta (T1/T7): cadeira e cômoda encostada na parede
KC.obj('furniture_storage_01_13', 0, 0);
KC.obj('furniture_seating_indoor_01_8', 9, 5);   // frente da cozinha: o chão não fica liso na T9
KC.obj('furniture_storage_01_13', 12, 0);
KC.obj('furniture_seating_indoor_01_8', 5, 0);
KC.show();
const alto = m => new THREE.Box3().setFromObject(m).max.y;
const TAMPO = alto(BANC[1]), BOCAS = FOG.userData.tampo ?? alto(FOG);

// o fundo claro engolia o personagem (portão PERSONAGEM MAIS ESCURO QUE O FUNDO): o lugar fica um tom abaixo; personagem e itens não mudam
{ const feitos = new Map(); KC.G.traverse(o => { if (!o.isMesh) return; const piso = o.geometry.type === 'PlaneGeometry' && Math.abs(o.rotation.x) < .1, k = piso ? .7 : .85;
  const um = m => { const id = m.uuid + k; let n = feitos.get(id); if (!n) { n = m.clone(); n.color.multiplyScalar(k);
    if (m.userData.tint) n.userData.tint = m.userData.tint.clone().multiplyScalar(k);   // o motor repinta a cor pelo tint (o clone o perde)
    feitos.set(id, n); } return n; };
  o.material = Array.isArray(o.material) ? o.material.map(um) : um(o.material); }); }
// ---------- malhas do jogo (bancada e fogão) ----------
const _b = new THREE.Box3(), _v = new THREE.Vector3();
const POSTOS = {};
const peca = (id, nome, i, j, y, giro = 0, m) => { const it = PZ.itemModel(nome, null, 1.94), g = new THREE.Group(); g.add(it); g.updateMatrixWorld(true);
  _b.setFromObject(it).getSize(_v); it.scale.multiplyScalar((m || tamanho(nome) || .2) * TAM_K / Math.max(_v.x, _v.y, _v.z, .001)); g.updateMatrixWorld(true);
  _b.setFromObject(it); it.position.x -= (_b.min.x + _b.max.x) / 2; it.position.y -= _b.min.y; it.position.z -= (_b.min.z + _b.max.z) / 2;
  g.position.copy(W(i, j, y)); g.rotation.y = giro; g.userData.semApoio = true; prop(g); scene.add(g); sombras(g); umaLuz(g); g.visible = false; POSTOS[id] = g; return g; };
const POTE = 'jarfoodtomatoes_ground', REP = 'cabbage_ground', TOM = 'tomato_ground', FACA = 'w_kitchenknife';
window.__TILES.push((async () => {
  for (const c of ['Food', 'Avulso', 'Cooking', 'Water']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const TP = tamanho(POTE);
  // bancada (tampo i 5,8..7,5, j ≈ 0)
  peca('vazio', 'jarempty', 6.5, .24, TAMPO, 0, TP); peca('tampa', 'lidjar', 6.75, .22, TAMPO); peca('vinagre', 'vinegar', 6.95, .02, TAMPO);
  peca('sal', 'salt', 7.12, .12, TAMPO); peca('agua', 'waterbottlefull', 7.3, .0, TAMPO); peca('tomate', TOM, 7.35, .24, TAMPO);
  peca('t1', TOM, 6.95, .2, TAMPO); peca('t2', TOM, 7.08, .05, TAMPO, 1.2); peca('t3', TOM, 7.14, .24, TAMPO, 2.1); peca('t4', TOM, 7.26, .08, TAMPO, .6);
  peca('rep1', REP, 6.6, .08, TAMPO); peca('rep2', REP, 7.45, .02, TAMPO, 1.5); peca('podre', 'cabbage_groundrotten', 6.3, .24, TAMPO);
  peca('aberto', 'jarfoodred_open', 6.8, .15, TAMPO); peca('tampaab', 'lidjar', 7.05, .24, TAMPO); peca('fechado', POTE, 7.3, .06, TAMPO);
  peca('fech2', POTE, 6.8, .15, TAMPO); peca('p1', POTE, 6.7, .02, TAMPO); peca('p2', POTE, 6.95, .1, TAMPO, 1); peca('p3', 'jarfoodcabbage_ground', 7.2, .0, TAMPO);
  // fogão (i 8)
  peca('nofogao', POTE, 8, .12, BOCAS);
})());
umaLuz(KC.G); sombras(KC.G); cenario(KC.G);

// mostra só o que a tomada pede (e põe no enquadramento)
const poeNaTela = (...ids) => ids.forEach(id => { const g = POSTOS[id]; if (g) { g.visible = true; quem(g); } });
const fundo = (...ids) => ids.forEach(id => { const g = POSTOS[id]; if (g) g.visible = true; });   // visível ao fundo, sem puxar o enquadramento
const dentro = () => { Object.values(POSTOS).forEach(g => { g.visible = false; }); KC.show(); };

const dur = i => { const F = window.__F; return (i + 1 < F.length ? F[i + 1] : Math.round(window.__DUR * 30) + 3) - F[i]; };
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
const voo = (c, lf, ch) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0] = ch[k], [t1, b, h1] = ch[Math.min(k + 1, ch.length - 1)];
  const u = Math.max(0, Math.min(1, (lf - t0) / Math.max(1, t1 - t0))), t = u * u * (3 - 2 * u); camOn(c, a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t, h0 * Math.pow(h1 / h0, t), .62); };
const meio = (a, b, k = .5) => W0(a.x + (b.x - a.x) * k, a.z + (b.z - a.z) * k);
const W0 = (x, z) => new THREE.Vector3(x, 0, z);
const peito = (lf, t0 = 0, mao = 'R') => mostra({ mao, peso: Math.max(0, Math.min(1, (lf - t0) / 18)), lado: .2, frente: .3, alt: 0, sobe: 15, tela: 1 });

// ---------- pontos (rumo: 0 = +z, π/2 = +x, π/4 = de frente para a câmera) ----------
corpoAceso(.5);   // personagem um pouco mais aceso que o lugar (cinema; não muda nada do jogo)
const BANCADA = W(7.0, .1), ESQ = W(5.9, 1.45), FRENTE_B = W(9.2, 2.3), MESA = W(4.6, 4.6), SALA = W(3.0, 1.9), PORTA = W(10.8, 2.2), FIM = W(6.2, 1.7), FOGAO = W(7.2, 1.45), PERTO_B = W(6.3, 1.45);
const RY_CAM = Math.PI / 4;

// ---------- tomadas ----------
const TOMADAS = [
  // 0 gancho: o pote sem cozinhar na mão; em "podre", reprova. Abre do alto e desce
  (lf, f, len, c) => { hora(16, 16.1); dentro(); poeNaTela('p1', 'p2'); const t = cabe(palavra(0, 'podre') - 8, 's_emotethumbsdown', len, 1);
    seq(lf, f, ESQ, RY_CAM, [[0, 's_idle'], [t, 's_emotethumbsdown', { vel: 1 }]], { novo: true }); maos({ R: POTE }); peito(lf, -18); quem(S.g);
    voo(c, lf, [[0, meio(ESQ, BANCADA, .4), AB * 1.2], [45, meio(ESQ, BANCADA, .35), AB * 1.15], [len, meio(ESQ, BANCADA, .25), AB * 1.1]]); },
  // 1 repolho cru na mão
  (lf, f, len, c) => { hora(16.1, 16.2); dentro(); seq(lf, f, PORTA, RY_CAM, [[0, 's_idle']], { novo: true }); maos({ R: REP }); peito(lf, -18);
    voo(c, lf, [[0, PORTA, ME], [len, PORTA, ME * .95]]); },
  // 2 os ingredientes na bancada, a faca na mão
  (lf, f, len, c) => { hora(16.2, 16.35); dentro(); poeNaTela('vazio', 'tampa', 'vinagre', 'sal', 'agua', 'tomate'); const t = cabe(palavra(2, 'conserva') - 8, 's_emoteyes', len);
    seq(lf, f, ESQ, RY_CAM, [[0, 's_idle'], [t, 's_emoteyes'], [cabe(palavra(2, 'água') - 4, 's_thumbsup', len, 1), 's_thumbsup', { vel: 1 }]], { novo: true }); maos({ R: FACA });
    voo(c, lf, [[0, meio(ESQ, BANCADA, 0), ME * 1.06], [len, meio(ESQ, BANCADA, .05), ME * 1.02]]); },
  // 3 lê a revista na sala
  (lf, f, len, c) => { hora(16.35, 16.5); dentro(); seq(lf, f, SALA, RY_CAM, [[0, 'Read:book'], [154, 's_idle']], { novo: true }); maos({ L: 'w_bookhand' });
    som('player_reading_book_open_01', { q: 8, causa: 'S', motivo: 'ele abre a revista', db: -16 });
    voo(c, lf, [[0, W(3.3, 2.6), AB * .9], [len, W(3.2, 2.5), AB * .86]]); },
  // 4 profissões e traços: joinha
  (lf, f, len, c) => { hora(16.5, 16.55); dentro(); const t = cabe(palavra(4, 'sabendo') - 8, 's_thumbsup', len, 1);
    seq(lf, f, SALA, RY_CAM, [[0, 's_idle'], [t, 's_thumbsup', { vel: 1 }]]);
    voo(c, lf, [[0, SALA, ME * .84], [len, SALA, ME * .8]]); },
  // 5 a quantidade: prepara encostado na bancada; nega o podre
  (lf, f, len, c) => { hora(16.6, 16.8); dentro(); poeNaTela('vazio', 't1', 't2', 't3', 't4', 'rep1', 'rep2', 'podre'); const t = cabe(palavra(5, 'não pode') - 8, 's_emoteno', len, 1);
    const e = { p: W(6.35, 1.34), ry: Math.PI * .36 };   // junto da bancada, de 3/4 (o kit não tem contato medido destes clipes)
    seq(lf, f, e.p, e.ry, [[0, 'MixingBowl'], [t, 's_emoteno', { volta: 's_idlemixingbowl', mis: 16, vel: 1 }]], { novo: true });
    voo(c, lf, [[0, meio(e.p, BANCADA, .45), ME * 1.06], [len, meio(e.p, BANCADA, .5), ME * 1.02]]); },
  // 6 cozinhar: encosta no fogão e larga o pote nas bocas
  (lf, f, len, c) => { hora(16.8, 17); dentro(); fundo('rep1', 'rep2', 'podre', 't1', 't2', 't3', 't4');
    const e = { p: W(7.5, 1.34), ry: Math.PI * .68 }, ini = 14, q = ini + 16;
    seq(lf, f, e.p, e.ry, [[0, 's_idle'], [ini, 'Loot', { q0: 0, vel: 1, mis: 12 }], [q + 34, 's_idle', { mis: 16 }]], { novo: true });
    maos({ R: POTE }, [{ q, mao: 'R', larga: POTE }]); if (lf >= q) poeNaTela('nofogao'); quem(W(8, .1, 1));
    voo(c, lf, [[0, meio(e.p, W(8, .1), .2), FE * 1.02], [len, meio(e.p, W(8, .1), .3), FE * .98]]); },
  // 7 a tampa na mão
  (lf, f, len, c) => { hora(17, 17.15); dentro(); const t = cabe(palavra(7, 'desgastar') - 8, 's_emotestop', len); seq(lf, f, PORTA, RY_CAM, [[0, 's_idle'], [t, 's_emotestop']], { novo: true }); maos({ R: 'lidjar' }); peito(lf, -18);
    voo(c, lf, [[0, PORTA, FE * 1.05], [len, PORTA, FE * .98]]); },
  // 8 abre o pote: fechado na bancada, abre na palavra
  (lf, f, len, c) => { hora(17.15, 17.3); dentro(); const q = palavra(8, 'aberto'); poeNaTela('fechado'); if (lf >= q) poeNaTela('aberto', 'tampaab'); else poeNaTela('fech2');
    const e = { p: W(6.5, 1.34), ry: Math.PI * .5 };
    seq(lf, f, e.p, e.ry, [[0, 'Making']], { novo: true });
    voo(c, lf, [[0, meio(e.p, BANCADA, .45), FE * 1.04], [len, meio(e.p, BANCADA, .5), FE]]); },
  // 9 regra: sim, com os potes
  (lf, f, len, c) => { hora(17.3, 17.4); dentro(); poeNaTela('p1', 'p2', 'p3', 'nofogao'); fundo('aberto', 'tampaab'); const t = cabe(palavra(9, 'cozinhe') - 8, 's_emoteyes', len);
    seq(lf, f, FRENTE_B, RY_CAM, [[0, 's_idle'], [t, 's_emoteyes']], { novo: true });
    voo(c, lf, [[0, meio(FRENTE_B, BANCADA, 0), AB * .85], [len, meio(FRENTE_B, BANCADA, 0), AB * .82]]); },
  // 10 pergunta: aceno, a câmera sobe
  (lf, f, len, c) => { hora(17.4, 17.5); dentro(); poeNaTela('tomate', 'rep2'); const t = cabe(palavra(10, 'Manda') - 10, 's_emotewavehi', len);
    seq(lf, f, FIM, RY_CAM, [[0, 's_idle'], [t, 's_emotewavehi', { mis: 16 }]], { novo: true, semGesto: true });
    voo(c, lf, [[0, meio(FIM, BANCADA, .4), AB * 1.05], [Math.max(30, len - 110), meio(FIM, BANCADA, .4), AB], [len - 55, meio(FIM, BANCADA, .4), GE * 1.55], [len, meio(FIM, BANCADA, .4), GE * 1.55]]); },
];
rodar(TOMADAS, { antes: () => { sun.castShadow = false; } });
