// EP 49 — Pesca na chuva — cenas 3D (RASCUNHO v1, 15/12/2026). Roteiro v4: roteiros/ep49-pesca-chuva.md.
// Lugar: lago (cenarios.js), lugar fixo da pesca, usado como está. Enquadramento diferente do EP30: outro ponto da margem (terra pisada em i 4),
// plano médio com o personagem inteiro no meio da tela e o lago atrás (o EP30 filmava de trás, no ponto i 0).
// Chuva fixa do primeiro ao último quadro (clima.rain + clima.chuvaChao + clima.pocas), luz de dia nublado; sem neblina nem vento.
// Elenco do catálogo: PZ.SOBREVIVENTE (sem mochila); Vara de Pesca = malha do jogo fishingrod_modern presa à mão; boia = malha do jogo bobbermodel.
// Sem clipe de pesca no jogo exportado: pose parada (s_idle) com a vara na mão; joinha s_thumbsup na fala 5.
import { THREE, PZ, pose, S, Z, light, scene, prop, U } from './engine.js';
import { run } from './ep3d.js';
import { lago, camOn, clima, pocas, chuvaChao } from './cenarios.js';
import { rain } from './sets.js';
import { aberturaFogueira, prepararAbertura, pesAcimaModais } from './animacoes.js';
const { clamp, lerp } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

await prepararAbertura(); window.EP.abertura = aberturaFogueira;
const L = lago(260, -120), LC = L.C;
const W = (i, j, y = .035) => new THREE.Vector3(LC.x(i), y, LC.z(j));
const SI = 4, SJ = 1.05, P = W(SI, SJ);                    // ponto da pesca: terra pisada em i 4 (o EP30 usou i 0)
const BI = 5.6, BJ = -.6;                                  // boia na água, na diagonal: ele fica de perfil para a câmera
pocas(LC, [[2.6, 1.6, .7, .45], [5.6, 1.4, .6, .4], [3.4, 2.8, .5, .35]]);   // poças na margem de cá

// ---------- Vara de Pesca e boia: malhas do jogo ----------
// A vara (fishingrod_modern) fica com o cabo na mão direita (osso Bip01_Prop1) e a ponta para a água, levantada: sem clipe de pesca, o giro do osso
// em s_idle deixa a vara deitada para o lado; por isso só a POSIÇÃO vem do osso e a direção é a do lançamento (cabo → boia, 35° acima).
let VARA = null, BOIA = null, EIXO = null, COMP = 1;
const LINHA = prop(new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 14 }, () => new THREE.Vector3())), new THREE.LineBasicMaterial({ color: '#e8e8e8', transparent: true, opacity: .8 })));
scene.add(LINHA); LINHA.visible = false;
window.__TILES.push((async () => {
  for (const c of ['FishingWeapon', 'Fishing']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const me = PZ.propMesh('fishingrod_modern'); VARA = prop(new THREE.Group()); VARA.add(me); scene.add(VARA);
  me.geometry.computeBoundingBox(); const bb = me.geometry.boundingBox.clone().applyMatrix4(me.matrix), sz = bb.getSize(new THREE.Vector3());
  const k = sz.x >= sz.y && sz.x >= sz.z ? 'x' : sz.y >= sz.z ? 'y' : 'z'; EIXO = new THREE.Vector3(); EIXO[k] = Math.abs(bb.max[k]) >= Math.abs(bb.min[k]) ? 1 : -1;
  COMP = Math.max(Math.abs(bb.max[k]), Math.abs(bb.min[k]));
  const it = PZ.itemModel('bobbermodel', null, 1.94 * 1.6); BOIA = new THREE.Group(); BOIA.add(it); prop(BOIA); scene.add(BOIA); })());
const _h = new THREE.Vector3(), _d = new THREE.Vector3(), _s = new THREE.Vector3();
// vara(alvo, ergue): cabo na mão, ponta para o alvo (x, z) levantada `ergue` rad; devolve a ponta no mundo
const vara = (alvo, ergue = .6) => { if (!VARA) return null; S.g.updateMatrixWorld(true); S.pz.bones.Bip01_Prop1.getWorldPosition(_h); VARA.scale.setScalar(S.pz.bones.Bip01_Prop1.getWorldScale(_s).x);   // mesma escala que teria presa ao osso
  _d.set(alvo.x - _h.x, 0, alvo.z - _h.z).normalize(); _d.y = Math.tan(ergue); _d.normalize();
  VARA.position.copy(_h); VARA.quaternion.setFromUnitVectors(EIXO, _d); VARA.visible = true; VARA.updateMatrixWorld(true);
  return VARA.localToWorld(EIXO.clone().multiplyScalar(COMP)); };
// boia: afunda (k 0..1 = quanto afundou); balança de leve na chuva; linha da ponta da vara até a boia
const boia = (f, afunda = 0) => { if (!BOIA) return; const p = W(BI, BJ, .02 + Math.sin(f / 30 * 4) * .012 - .07 * afunda); BOIA.position.copy(p); BOIA.visible = true;
  const a = vara(p); if (!a) return; const g = LINHA.geometry.attributes.position, n = g.count, e = p.clone().add(new THREE.Vector3(0, .05, 0));
  for (let i = 0; i < n; i++) { const u = i / (n - 1); g.setXYZ(i, lerp(a.x, e.x, u), lerp(a.y, e.y, u) - .35 * 4 * u * (1 - u), lerp(a.z, e.z, u)); } g.needsUpdate = true; LINHA.visible = true; };

// ---------- personagem ----------
const AGUA = 3 * Math.PI / 4;                               // de perfil: olhando a água na diagonal (o EP30 filmava de costas)
const CAMV = Math.PI / 4;                                   // de frente para a câmera (+x +z)
const ele = (f, ry, clip) => { pose(S, { x: P.x, z: P.z, ry, clip: clip || ['s_idle', f * .8, true] }); PZ.apoiar(S, 0); if (S.shadow) S.shadow.visible = false; S.bat.visible = false; S.hammer.visible = false; };
const gira = (f, lf, t0, a, b) => { const k = clamp((lf - t0) / 14); ele(f, lerp(a, b, sm(k))); };

// ---------- clima fixo: chuva o vídeo inteiro, mesma luz ----------
const chuva = f => { light('day'); L.luz('#a8b8c6'); L.cor('#2c5a6c'); L.agua(f, { ondas: 0 }); clima('chuva', .5); rain(P.x, P.z - 1.2, f, 1); chuvaChao(f); LC.show(); Z.forEach(z => { z.g.visible = false; }); LINHA.visible = false; if (BOIA) BOIA.visible = false; if (VARA) VARA.visible = false; };

// ---------- câmera: plano médio, ele no meio, lago atrás ----------
const SY = .47, cam = (c, lf, len, h0, h1, dx = 0, dz = 0) => camOn(c, P.x + dx, P.z + dz, lerp(h0, h1, sm(lf / Math.max(len, 1))), SY);
const TXT0 = window.TXT || [], fr = (i, frag) => { const t = TXT0[i] || ''; return t ? Math.max(0, t.indexOf(frag)) / t.length : 0; };

const TOMADAS = [
  // 1 gancho: na margem, na chuva, vara na mão; a boia afunda logo (dia bom = espera no piso)
  (lf, f, len, c) => { ele(f, AGUA); const k = lf / len; boia(f, k > .55 ? sm((k - .55) / .08) * (1 - sm((k - .8) / .1)) : 0); cam(c, lf, len, 5.6, 5.0, .15, -.2); },
  // 2 a espera tem piso: ele espera pouco; a boia afunda de novo cedo
  (lf, f, len, c) => { ele(f, AGUA); const k = lf / len; boia(f, k > .35 ? sm((k - .35) / .08) * (1 - sm((k - .6) / .1)) : 0); cam(c, lf, len, 5.0, 4.8, .15, -.2); },
  // 3 de 0 a 14 °C: a boia demora (fica parada a fala toda)
  (lf, f, len, c) => { ele(f, AGUA); boia(f, 0); cam(c, lf, len, 5.4, 5.0, .15, -.2); },
  // 4 abaixo de zero: ele olha a boia parada, ainda na chuva
  (lf, f, len, c) => { ele(f, AGUA - .1); boia(f, 0); cam(c, lf, len, 5.0, 4.7, .15, -.2); },
  // 5 regra prática: ele vira de frente e faz joinha
  (lf, f, len, c) => { const t = lf - 8, n = PZ.clipLen('s_thumbsup') / .8;
    if (t <= 0) gira(f, lf, -6, AGUA, CAMV); else ele(f, CAMV, ['s_idle', f * .8, true, undefined, ['s_thumbsup', Math.min(t * .8, PZ.clipLen('s_thumbsup') - 1), false, sm(clamp(Math.min(t / 6, (n - t) / 10))), 0]]);
    vara(W(BI, BJ), .9); cam(c, lf, len, 5.4, 5.0); },
  // 6 chamada: de frente, parado, na chuva
  (lf, f, len, c) => { ele(f, CAMV); vara(W(BI, BJ), .9); cam(c, lf, len, 4.8, 4.6); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { chuva(f); fn(lf, f, len, c); pesAcimaModais(); }));
