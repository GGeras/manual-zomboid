// Prévia de um item do catálogo (pipeline/previas_catalogo.py):
//   animacao.s_* / animacao.z_*  -> vídeo em loop (sobrevivente / zumbi 0)
//   personagem.sobrevivente      -> imagem do SOBREVIVENTE parado (s_idle)
//   zumbi.NN                     -> imagem do zumbi NN (Z[NN] = PZ.ZUMBIS[NN]) parado (z_idle)
//   animacao.cow_* / sheep_* / hen_* / rooster_* -> vídeo em loop do animal (escala do EP16)
//   objeto.* / veiculo.* / modelo.* (malhas de models.js) -> vídeo girando 360° (4 s)
// Contrato do render.mjs: window.__duration + window.__seek(t). shot.mjs espera window.__done.
import { setCam, frame, draw, pose, light, S, Z, PZ, scene, THREE } from './engine.js';

// textura do jogo de cada malha (mesmo par usado nos episódios; sem par = mesmo nome)
const TEX = {
  w_bat: 'baseballbat', w_hammer: 'hammer', w_knife: 'huntingknife', w_handgun: 'handgun', w_shotgun: 'shotgun', w_axe: 'fireaxe',
  w_m9: 'm9_pistol', w_pump: 'pumpaction_shotgun', w_blowtorch: 'blowtorch', w_book: 'book', w_hacksaw: 'hacksaw', w_bookhand: 'bookred',
  bag_school: 'schoolbag_blue', bag_duffel: 'duffelbaggreen', bag_hiking: 'hikingbaggreen', bag_bighiking: 'bighikingbaggreen',
  bag_alice: 'alicepack_green', cigarette: 'cigarette_lit', cigpack: 'cigarettepack',
  M_body: 'malebody02', F_body: 'femalebody01', M_jacket: 'jacket_white', F_jacket: 'jacket_white', M_hoodie: 'hoodieup_white',
  F_hoodie: 'hoodieup_white', F_trousers: 'trousersmesh_denim', M_schoolbag: 'schoolbag_blue', F_schoolbag: 'schoolbag_blue',
  M_hikingbag: 'bighikingbaggreen', F_hikingbag: 'bighikingbaggreen',
};
const texDe = n => TEX[n] || (/hair/i.test(n) ? (n.startsWith('F_') ? 'f_hair_brown' : 'hairshort') : n);

// malha girando: monta o objeto, centraliza no chão e enquadra pela caixa
function giro(n, cat) {
  const cab = n.match(/^([MF])_hair_(\w+)$/);
  if (cab) {   // cabelo: só existe tingido e preso na cabeça -> num personagem sem roupa extra, girando
    const h = PZ.humanPZ({ sex: cab[1], skin: cab[1] === 'M' ? 'malebody02' : 'femalebody01', layers: [['tshirt_white', '#d9d4c5'], ['clothingjeanstint', '#3d5f96'], 'brownshoes'], hair: cab[2], hairColor: '#4a2e1a', seed: 3 }, scene);
    return { h, alto: 2.4, cy: 1.0 };
  }
  let o;
  if (cat === 'veiculo') o = PZ.vehicle(n.replace('car_', ''));
  else if (/^a_/.test(n)) o = PZ.animal(n);
  else o = PZ.itemModel(n, texDe(n));
  const g = new THREE.Group(); g.add(o); scene.add(g);
  const bb = new THREE.Box3().setFromObject(g), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
  o.position.x -= c.x; o.position.z -= c.z; o.position.y -= bb.min.y;
  const alto = Math.max(sz.y, Math.hypot(sz.x, sz.z) * .9, .25);
  return { g, alto, cy: sz.y / 2 };
}

const id = new URLSearchParams(location.search).get('id') || 'animacao.s_idle';
const [cat, nome] = id.split('.');

let h, clip, FR, zumbi, obj = null, bicho = null;
// animais: mesma escala do EP16 (vaca na altura do peito do personagem); câmera pelo tamanho
const BICHO = { cow: ['A_cow', .74, 7, .7], sheep: ['A_sheep', .82, 4, .45], hen: ['A_hen', 1, 2.2, .22], rooster: ['A_rooster', 1, 2.4, .25] };
if (cat === 'animacao' && /^[sz]_/.test(nome)) { clip = nome; zumbi = nome.startsWith('z_'); h = zumbi ? Z[0] : S; FR = Math.min(Math.max(PZ.clipLen(nome) - 1, 30), 180); }
else if (cat === 'animacao' && BICHO[nome.split('_')[0]]) {
  const [key, k, alto, cy] = BICHO[nome.split('_')[0]];
  bicho = { g: PZ.animalPZ(key, 1.94 * k), alto, cy }; scene.add(bicho.g); clip = nome; FR = Math.min(Math.max(PZ.clipLen(nome) - 1, 30), 180);
}
else if (cat === 'personagem' && nome === 'sobrevivente') { clip = 's_idle'; zumbi = false; h = S; FR = 1; }
else if (cat === 'zumbi' && /^\d+$/.test(nome) && Z[+nome]) { clip = 'z_idle'; zumbi = true; h = Z[+nome]; FR = 1; }
else if (['objeto', 'veiculo', 'modelo'].includes(cat) && PZ.hasMesh(nome)) { obj = giro(nome, cat); FR = 120; }
else throw new Error('catalogo: prévia ainda não suportada para ' + id);
if (!obj && !PZ.CLIPS.includes(clip)) throw new Error('catalogo: animação ausente: ' + clip);
const aj = (cat === 'animacao' && PZ.AJUSTE_CLIP[clip]) || {};   // correções da revisão (pz.js AJUSTE_CLIP)
if (aj.previa) FR = Math.max(FR, Math.round(aj.previa * 30));
if (aj.vel) FR = Math.min(Math.max(FR, Math.round((PZ.clipLen(clip) - 1) / aj.vel)), 240);
if (aj.roupa && !zumbi) { S.g.visible = false; h = PZ.humanPZ(Object.assign({}, PZ.SOBREVIVENTE, PZ.ROUPAS[aj.roupa]), scene); }
window.__duration = FR / 30;

function render(t) {
  const f = Math.min(FR - 1, Math.round(t * 30));
  frame(f); light('day');
  if (bicho) {
    S.g.visible = false; bicho.g.rotation.y = -.9; PZ.animalClip(bicho.g, clip, f, true);
    setCam(0, 0, bicho.alto, bicho.cy, { still: true }); draw(); return;
  }
  if (obj) {   // 360° em FR quadros, câmera enquadrando a altura do objeto
    S.g.visible = false; const ry = .6 + f / FR * Math.PI * 2;
    if (obj.h) pose(obj.h, { x: 0, z: 0, ry, clip: ['s_idle', 0, true] }); else obj.g.rotation.y = ry;
    setCam(0, 0, obj.alto * 1.9, obj.cy, { still: true }); draw(); return;
  }
  if (zumbi || h !== S) S.g.visible = false; else { S.bat.visible = false; if (S.hammer) S.hammer.visible = false; }
  const ry = .6, d = (aj.anda || 0) * f / 30;   // anda: desloca na direção do corpo (frente = +z girado por ry)
  pose(h, { x: Math.sin(ry) * d, z: Math.cos(ry) * d, ry, clip: [clip, f, true] });
  if (aj.apoio) PZ.apoiar(h, 0);
  setCam(0, 0, 4.2, 1.0, { still: true });
  draw();
}
window.__seek = t => render(t);
render(0);
window.__done = true; window.__pronto();
