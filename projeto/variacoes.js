// Variações de aparência do jogo (criação de personagem): tom de pele, cor e corte de cabelo, barba.
// Tudo de media/ (textures/Body/MaleBody01-05 e FemaleBody01-05; cores de MainCreationMethods.lua addHairColor).
// ?v=pele|cabelo|corte|barba · ?sex=M|F
import { THREE, PZ, scene, cam, setCam, frame, draw, pose, light, S, Z } from './engine.js';
const q = new URLSearchParams(location.search), V = q.get('v') || 'pele', SEX = q.get('sex') || 'M';
const LX = -150, LZ = 150, rgb = (r, g, b) => '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
// cores de cabelo comuns do jogo (SurvivorDesc.addHairColor), 0-255
const CABELOS = [[212,171,69,'loiro'],[169,133,81],[159,108,43,'castanho claro'],[156,130,86],[152,112,76],[146,121,89],[111,87,60],[86,67,45],[88,53,34],[56,41,27],[52,49,48],[27,23,22,'preto'],[124,120,112,'cinza'],[166,158,128],[188,177,157],[166,164,159,'branco'],[190,133,103,'loiro avermelhado'],[166,93,63,'laranja'],[149,64,64,'vermelho'],[134,66,48,'vermelho escuro']].map(a => rgb(a[0], a[1], a[2]));
const PELE = n => (SEX === 'F' ? 'femalebody0' : 'malebody0') + n;
const ROUPA = SEX === 'F' ? { layers: [['clothingjeanstint', '#4a6a94'], ['tshirt_white', '#d9d4c5'], 'trainers_white'] } : { layers: [['clothingjeanstint', '#3d5f96'], ['tshirt_white', '#d9d4c5'], 'brownshoes'] };
const CORTES = SEX === 'F' ? ['bob', 'bun', 'kate', 'long', 'long2', 'overeye', 'ponytail'] : ['baldspot', 'crewcut', 'messy', 'messycurly', 'mullet', 'ponytail', 'short', 'shortcurly'];
let lista = [];
if (V === 'pele') lista = [1, 2, 3, 4, 5].map(n => ({ skin: PELE(n), hair: SEX === 'F' ? 'bob' : 'short', hairColor: rgb(86, 67, 45) }));
else if (V === 'cabelo') lista = CABELOS.map(c => ({ skin: PELE(2), hair: SEX === 'F' ? 'long' : 'short', hairColor: c }));
else if (V === 'corte') lista = CORTES.map(h => ({ skin: PELE(2), hair: h, hairColor: rgb(86, 67, 45) }));
else lista = [[], ['M_beard_chin'], ['M_beard_goatee'], ['M_beard_moustache'], ['M_beard_goatee', 'M_beard_moustache'], ['M_beard_chin', 'M_beard_moustache']].map(b => ({ skin: PELE(2), hair: 'short', hairColor: rgb(86, 67, 45), beard: b.map(m => [m, rgb(56, 41, 27)]) }));
frame(40); light('day'); scene.background = new THREE.Color('#201d19'); scene.fog = null; S.g.visible = false; Z.forEach(z => z.g.visible = false);
const cols = Math.min(5, lista.length), linhas = Math.ceil(lista.length / cols), dx = 1.05, dz = 3.0;
const catcher = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: .5 })); catcher.rotation.x = -Math.PI / 2; catcher.position.set(LX, .005, LZ); catcher.receiveShadow = true; scene.add(catcher);
setCam(LX, LZ, 10, .95, { still: 1 }); cam.updateMatrixWorld();
const dir = new THREE.Vector3(); cam.getWorldDirection(dir); dir.y = 0; dir.normalize();   // sentido do olhar no plano do chão
const dir2 = dir.clone().negate(), dr = new THREE.Vector3(-dir.z, 0, dir.x);      // dr = direita da tela; dir2 = para a câmera
lista.forEach((o, i) => {
  const c = i % cols, r = Math.floor(i / cols), n = Math.min(cols, lista.length - r * cols), u = (c - (n - 1) / 2) * dx, w = (r - (linhas - 1) / 2) * dz;
  const h = PZ.humanPZ({ sex: SEX, ...ROUPA, masks: [], seed: 3, hd: true, bat: false, ...o }, scene);
  pose(h, { x: LX + dr.x * u + dir.x * -w, z: LZ + dr.z * u + dir.z * -w, ry: Math.atan2(dir2.x, dir2.z), clip: ['s_idle', 6, true] }); PZ.apoiar(h, 0);
});
const vw = cols * dx + .1, vh = Math.max(vw / (1080 / 1920), linhas * dz * .62 + 2);
setCam(LX, LZ, vh / .86, .95, { still: 1 });
draw(); window.__done = true;
