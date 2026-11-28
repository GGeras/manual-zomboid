// EP 26 — Fome e Peso do Corpo (B42.22) — v4 (28/11): colher e comida na tigela, panela de ensopado, janelas barricadas, estante com livros.
// v3: sai o rascunho automático (chão genérico, fogueira no asfalto, chuva no lugar de neve).
// Lugares fixos (canal/lugares-de-gravacao.md): a cozinha/sala de casaDentro (como EP22–25) e a rua de inverno (rua(..., 'inverno')).
// 0 poltrona comendo · 1 janela (a fome aperta) · 2 geladeira · 3 poltrona comendo · 4 bancada · 5 mão na cabeça (fraco) · 6 anda devagar e para sem fôlego
// 7 geladeira · 8 panela no fogão · 9 carne crua: passa mal · 10 neve: treme e come · 11 janela · 12 poltrona comendo
import { THREE, PZ, pose, S, light, puff, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { casaDentro, rua, luzInterior, camOn, clima, clarao, tileLuz, neve } from './cenarios.js';
const { clamp, lerp, easeOut } = U;

const CASA = casaDentro(-60, 80, { completa: true, pia: 'fixtures_sinks_01_9', rackTV: true, estanteCheia: true }), KC = CASA.C, K = KC.at;
const TARDE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], abajur: [0, 1], hora: 'tarde', frestas: true });
// janelas tapadas com tábuas (sprites do jogo, como no EP17/EP25)
KC.parede('N', 'carpentry_01_13', 3, 0, { off: .05 }); KC.parede('W', 'carpentry_01_12', 0, 3, { off: .05 });
const RUA = rua(60, -80, 'inverno'), RC = RUA.C, RA = RUA.at;

const mat = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c }, o));
const malha = (g, geo, m, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); g.add(q); return q; };
// casca aberta (tigela/panela): perfil girado [raio, altura]
const casca = pts => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 28);
// ensopado: caldo + pedaços (carne, batata, cenoura, verde)
const ensopado = (g, r, y, n, tam) => { const caldo = malha(g, new THREE.CircleGeometry(r, 28), mat('#9a4a1e', { emissive: '#2a1004' }), 0, y, 0); caldo.rotation.x = -Math.PI / 2;
  const cores = ['#5a2a14', '#e0b858', '#e8701c', '#6a9a34', '#e0b858', '#5a2a14'], l = [];
  for (let k = 0; k < n; k++) { const a = k * 2.4, d = r * .82 * Math.sqrt((k + .5) / n), t = tam * (.8 + .4 * U.R(k * 5 + 1));
    const q = malha(g, new THREE.DodecahedronGeometry(t), mat(cores[k % 6], { emissive: new THREE.Color(cores[k % 6]).multiplyScalar(.18) }), Math.cos(a) * d, y + t * .25, Math.sin(a) * d); q.rotation.set(a, k, a * 2); q.scale.y = .7; l.push(q); }
  return l; };
const naCena = (g, ordem) => { g.traverse(o => { o.renderOrder = ordem; }); g.visible = false; scene.add(g); return g; };

// panela de ensopado em cima do fogão (a altura vem do próprio sprite do fogão)
const fogao = KC.G.children.find(o => o.userData.tile === 'appliances_cooking_01_13');
const FOGAO_H = (fogao && fogao.userData.h) || 1.05, FP = K(8, .05);
const POT = new THREE.Group(), ferro = mat('#34363c', { side: THREE.DoubleSide, emissive: '#0c0d10' }), borda = mat('#8a8e96', { emissive: '#1c1e22' });
malha(POT, casca([[0, 0], [.17, 0], [.205, .03], [.215, .2]]), ferro);
malha(POT, new THREE.TorusGeometry(.215, .014, 8, 32), borda, 0, .2, 0).rotation.x = Math.PI / 2;
[-1, 1].forEach(l => { const a = malha(POT, new THREE.TorusGeometry(.055, .014, 8, 16, Math.PI), borda, l * .22, .15, 0); a.rotation.set(Math.PI / 2, 0, -l * Math.PI / 2); });
const PEDACOS = ensopado(POT, .2, .165, 16, .036);
const BOLHAS = [0, 1, 2, 3, 4].map(() => malha(POT, new THREE.SphereGeometry(.022, 10, 8), mat('#d88a48', { transparent: true, opacity: .9, emissive: '#40200a' })));
const COLHERAO = new THREE.Group(); malha(COLHERAO, new THREE.CylinderGeometry(.012, .014, .36, 8), mat('#b98a52', { emissive: '#24180a' }), 0, .17, 0); POT.add(COLHERAO);
COLHERAO.position.set(.035, .125, .035); COLHERAO.rotation.set(0, 0, -1.08);   // parada, apoiada na borda
const CHAMA = []; for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; CHAMA.push(malha(POT, new THREE.ConeGeometry(.022, .07, 6), new THREE.MeshBasicMaterial({ color: k % 2 ? '#4aa0ff' : '#ffa030', transparent: true, opacity: .9 }), Math.cos(a) * .2, .0, Math.sin(a) * .2)); }
POT.position.set(FP.x, FOGAO_H + .015, FP.z); naCena(POT, 3);
const ferver = lf => { POT.visible = true;
  PEDACOS.forEach((q, k) => { q.position.y = .172 + .012 * Math.sin(lf * .22 + k * 1.7); });
  BOLHAS.forEach((q, k) => { const t = ((lf + k * 7) % 24) / 24, c = Math.floor((lf + k * 7) / 24) + k * 9, a = U.R(c) * 6.28, d = .15 * Math.sqrt(U.R(c + 3)); q.position.set(Math.cos(a) * d, .17, Math.sin(a) * d); q.scale.setScalar(.3 + t); q.visible = t < .85; });
  CHAMA.forEach((q, k) => { q.scale.y = .8 + .35 * Math.sin(lf * .8 + k * 2.1); });
  for (let i = 0; i < 6; i++) puff(FP.x, FOGAO_H + .28, FP.z, (lf + i * 7) % 42, { n: 2, seed: i, life: 42, size: .09, rise: .75, color: '#f4f4f4', op: .45 }); };

// tigela com ensopado (mão esquerda) e colher (mão direita)
const BOWL = new THREE.Group();
malha(BOWL, casca([[0, 0], [.055, 0], [.1, .028], [.125, .078]]), mat('#e6e0d2', { side: THREE.DoubleSide, emissive: '#25221c' }));
malha(BOWL, new THREE.TorusGeometry(.125, .007, 8, 32), mat('#f4f0e6'), 0, .078, 0).rotation.x = Math.PI / 2;
ensopado(BOWL, .113, .062, 11, .026); naCena(BOWL, 3);
const SPOON = new THREE.Group(), aco = mat('#c9ced6', { emissive: '#3a3e46' });   // cabo na origem, concha em +z
const COMP = .23, ALCANCE = COMP - .03;   // do punho fechado até a concha
const cabo = malha(SPOON, new THREE.CylinderGeometry(.008, .012, COMP, 8), aco, 0, 0, COMP / 2 - .03); cabo.rotation.x = Math.PI / 2;
malha(SPOON, new THREE.SphereGeometry(.036, 14, 10), aco, 0, 0, COMP - .03).scale.set(1, .35, 1.35);
const GARFADA = new THREE.Group(); GARFADA.position.set(0, .016, COMP - .03); SPOON.add(GARFADA);
[['#5a2a14', 0, 0], ['#e0b858', .016, .016], ['#e8701c', -.014, -.016]].forEach(([c, x, z]) => malha(GARFADA, new THREE.DodecahedronGeometry(.02), mat(c, { emissive: new THREE.Color(c).multiplyScalar(.25) }), x, 0, z));
naCena(SPOON, 4);
S.g.traverse(o => { o.renderOrder = 2; });

// braço direito em 2 ossos (cotovelo sempre para o mesmo lado) + punho fechado na colher: a colher é presa à mão e nunca estica
const V = () => new THREE.Vector3(), wp = b => b.getWorldPosition(V());
const mirar = (osso, de, para) => { const p = osso.parent, a = p.worldToLocal(de.clone()).sub(osso.position), b = p.worldToLocal(para.clone()).sub(osso.position);
  osso.quaternion.premultiply(new THREE.Quaternion().setFromUnitVectors(a.normalize(), b.normalize())); osso.updateMatrixWorld(true); };
const QUADRO = 60;   // quadro fixo da animação do jogo usado como pose do corpo (braço esquerdo segurando a tigela)
const fixar = nome => { const d = PZ.MODELS.clips.s_eatbowl.b[nome]; if (d) S.pz.bones[nome].quaternion.fromArray(d.r, Math.min(QUADRO, d.r.length / 4 - 1) * 4).conjugate(); };
const alcancar = (alvo, polo) => { const B = S.pz.bones, om = B.Bip01_R_UpperArm, co = B.Bip01_R_Forearm, mao = B.Bip01_R_Hand; S.g.updateMatrixWorld(true);
  const o = wp(om), e = wp(co), a = e.distanceTo(o), b = wp(mao).distanceTo(e), u = alvo.clone().sub(o), d = clamp(u.length(), Math.abs(a - b) + .01, a + b - .004); u.normalize();
  const v = polo.clone().addScaledVector(u, -polo.dot(u)).normalize(), cs = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1);
  const cot = o.clone().addScaledVector(u, a * cs).addScaledVector(v, a * Math.sqrt(1 - cs * cs));
  mirar(om, e, cot); mirar(co, wp(mao), o.clone().addScaledVector(u, d)); };
// ciclo da colherada (75 quadros): enche na tigela → sobe → boca → desce
const suave = x => x * x * (3 - 2 * x);
const colherada = (lf, ry) => { const t = lf % 75, k = t < 18 ? 0 : t < 36 ? suave((t - 18) / 18) : t < 50 ? 1 : t < 68 ? 1 - suave((t - 50) / 18) : 0;
  const punho = V(), dc = V(), cima = V().set(0, 1, 0), frente = V().set(Math.sin(ry), 0, Math.cos(ry)), dir = V().set(Math.cos(ry), 0, -Math.sin(ry));   // dir = lado direito do corpo
  // posClip = ajuste por cima da animação do jogo (vale também no redesenho do engine)
  S.posClip = () => { const B = S.pz.bones, mao = B.Bip01_R_Hand; ['Bip01_R_UpperArm', 'Bip01_R_Forearm', 'Bip01_R_Hand'].forEach(fixar); S.g.updateMatrixWorld(true);
    // a cabeça desce um pouco até a tigela e volta
    const h = wp(B.Bip01_Head); mirar(B.Bip01_Neck, h, h.clone().addScaledVector(frente, .025 * (1 - k)));
    BOWL.position.copy(wp(B.Bip01_L_Hand)).lerp(wp(B.Bip01_Prop2), .6); BOWL.position.y -= .025;
    const mexe = t < 18 ? t / 18 * Math.PI * 2 : 0;
    const prato = BOWL.position.clone().add(V().set(Math.cos(mexe) * .025, .075, Math.sin(mexe) * .025));
    const boca = wp(B.Bip01_Head).addScaledVector(frente, .15); boca.y += .05;
    const d0 = V().addScaledVector(dir, -.55).addScaledVector(cima, -.75).addScaledVector(frente, .15).normalize();
    const d1 = V().addScaledVector(dir, -.45).addScaledVector(cima, .35).addScaledVector(frente, -.8).normalize();
    dc.copy(d0).lerp(d1, k).normalize();
    const ponta = prato.lerp(boca, k); ponta.y += .03 * Math.sin(k * Math.PI);
    const quer = ponta.addScaledVector(dc, -ALCANCE), polo = V().addScaledVector(dir, .35).addScaledVector(cima, -.95).addScaledVector(frente, -.05);
    const dedos = V().addScaledVector(dir, -.75).addScaledVector(frente, .6).addScaledVector(cima, -.15).normalize();
    const pulso = quer.clone().addScaledVector(dedos, -.1);
    for (let n = 0; n < 5; n++) { alcancar(pulso, polo); const w = wp(mao); mirar(mao, wp(B.Bip01_R_Finger1), w.addScaledVector(dedos, .16));
      punho.copy(mao.localToWorld(V().set(.062, .012, 0))); pulso.add(quer).sub(punho); } };
  PZ.sync(S); BOWL.visible = true;
  SPOON.position.copy(punho); SPOON.lookAt(punho.clone().add(dc)); SPOON.visible = true;
  GARFADA.visible = t >= 14 && t < 44; };

const clip = (name, lf, o = {}) => { S.posClip = null; pose(S, Object.assign({ ry: .6, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false;
  PZ.apoiar(S, 0); S.userData.assento = o.assento; S.shadow.visible = !o.assento;
  BOWL.visible = SPOON.visible = false; if (o.bowl) colherada(o.t ?? lf, o.ry ?? .6); };
const casaT = f => { light('dawn'); clima('', 0); KC.show(); TARDE.set(f); clarao(0); CASA.poltrona.sobrepor(false); POT.visible = false; };
const zoom = (lf, len, a, b) => lerp(a, b, easeOut(clamp(lf / len)));
const SY = .69, SYT = .69;   // SYT: personagem mais baixo, sob a tabela de peso

// sentado na poltrona comendo
const SEAT = K(.22, 2);
const comendo = (lf, f, len, c, h0, h1) => { casaT(f); CASA.poltrona.sobrepor(true);
  clip('s_satchair', lf, { x: SEAT.x, z: SEAT.z, ry: Math.PI / 2, up: ['s_eatbowl', QUADRO], assento: CASA.poltrona.userData.hs, bowl: true });
  // plano aberto (casa com estante e janelas tapadas) e, no meio, punch-in na tigela e na colher
  const p = easeOut(clamp((lf - Math.min(len * .45, 50)) / 12)), h = lerp(zoom(lf, len, h0, h1), 5.5, p);
  camOn(c, SEAT.x + lerp(.6, .3, p), SEAT.z + lerp(.2, .05, p), h, lerp(SY, .66, p)); };
// em pé na sala, perto da janela
const janela = (lf, f, len, c, anim, h0, h1) => { casaT(f); const p = K(3.1, 1.5); clip(anim, lf, { x: p.x, z: p.z, ry: .5 }); camOn(c, p.x + .2, p.z + .3, zoom(lf, len, h0, h1), SY); };
// em pé de frente para um móvel da cozinha (personagem à esquerda/frente do móvel)
const movel = (lf, f, len, c, i, j, ai, aj, anim, h0, h1, sy = SY) => { casaT(f); const p = K(i, j), a = K(ai, aj);
  clip(anim, lf, { x: p.x, z: p.z, ry: U.face(p.x, p.z, a.x, a.z) }); camOn(c, p.x + .2, p.z + .35, zoom(lf, len, h0, h1), sy); };

run([
  // 0 — gancho: comendo na poltrona (a fome some)
  (lf, f, len, c) => comendo(lf, f, len, c, 7.4, 6.4),
  // 1 — fome: parado perto da janela; no fim, sem forças (mão na cabeça)
  (lf, f, len, c) => { const k = len * .7; if (lf < k) janela(lf, f, len, c, 's_idle', 7.2, 6.6); else janela(lf - k, f, len - k, c, 's_painhead1', 6.8, 6.4); },
  // 2 — calorias: abrindo a geladeira
  (lf, f, len, c) => movel(lf, f, len, c, 8.1, 1.3, 9, 0, 's_lootlow', 7.8, 7.0),
  // 3 — fruta e legume: comendo
  (lf, f, len, c) => comendo(lf, f, len, c, 7.6, 7.2),
  // 4 — comida calórica: procurando na bancada
  (lf, f, len, c) => movel(lf, f, len, c, 6.6, 1.35, 7, 0, 's_lootlow', 7.9, 7.5, .715),
  // 5 — faixas de peso: parado na sala, embaixo da tabela
  (lf, f, len, c) => { casaT(f); const p = K(3.6, 3.2); clip('s_idle', lf, { x: p.x, z: p.z, ry: .6 }); camOn(c, p.x, p.z, zoom(lf, len, 9.8, 9.2), SYT); },
  // 6 — magro: fraco
  (lf, f, len, c) => { casaT(f); const p = K(4.2, 3.4); clip('s_painhead1', lf % 120, { x: p.x, z: p.z, ry: .6 }); camOn(c, p.x, p.z, zoom(lf, len, 10.0, 9.4), SYT); },
  // 8 — pesado: anda devagar (a câmera acompanha) e para sem fôlego
  (lf, f, len, c) => { casaT(f); const v = .75, anda = len * .5, d = Math.min(lf, anda) / 30 * v, p = K(1.8 + d, 3.6);
    if (lf < anda) clip('s_walkslow', lf, { x: p.x, z: p.z, ry: Math.PI / 2 }); else clip('s_breath', lf - anda, { x: p.x, z: p.z, ry: .6 });
    camOn(c, p.x, p.z, zoom(lf, len, 10.0, 9.4), SYT); },
  // 8 — na prática: geladeira
  (lf, f, len, c) => movel(lf, f, len, c, 8.1, 1.3, 9, 0, 's_lootlow', 7.6, 7.2),
  // 9 — cozinhar: panela de ensopado fervendo no fogão; no meio, punch-in na panela
  (lf, f, len, c) => { movel(lf, f, len, c, 7.2, 1.05, 8, .1, 's_idle', 7.4, 6.6); ferver(lf);
    const p = easeOut(clamp((lf - len * .34) / 12)); if (p > 0) camOn(c, lerp(K(7.4, 1.4).x, (K(7.2, 1.05).x + FP.x) / 2 + .18, p), lerp(K(7.4, 1.4).z, (K(7.2, 1.05).z + FP.z) / 2 - .08, p), lerp(6.8, 5.0, p) - .2 * clamp(lf / len), lerp(SY, .6, p)); },
  // 10 — carne crua: passa mal
  (lf, f, len, c) => { casaT(f); const p = K(6.4, 2.4); clip('s_painhead1', lf % 120, { x: p.x, z: p.z, ry: .6 }); camOn(c, p.x, p.z, zoom(lf, len, 7.4, 6.8), .655); },
  // 11 — inverno: treme de frio na calçada; depois come
  (lf, f, len, c) => { light('day'); tileLuz('#eef3fa'); clima('gelo', .5); clarao(0); RC.show(); POT.visible = false; const p = RA(.5, 2.6), k = len * .55;
    if (lf < k) clip('s_shiver', lf % 96, { x: p.x, z: p.z, ry: .6 }); else clip('s_idle', lf - k, { x: p.x, z: p.z, ry: .6, up: ['s_eatbowl', QUADRO], bowl: true, t: lf - k });
    neve(p.x, p.z, f, 1); const q = easeOut(clamp((lf - k - 4) / 12)); camOn(c, p.x, p.z, lerp(zoom(lf, len, 8.0, 7.2), 5.6, q), lerp(SY, .645, q)); },
  // 12 — modo Apocalipse: parado na sala
  (lf, f, len, c) => janela(lf, f, len, c, 's_idle', 7.6, 6.8),
  // 13 — fecho: come sentado
  (lf, f, len, c) => comendo(lf, f, len, c, 7.8, 7.0)
]);
