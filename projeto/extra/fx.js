// extra/fx.js — efeitos ORIGINAIS do jogo: clarão de tiro (malha + textura do jogo), traçante (parâmetros de media/effects) e pedaços de sangue (media/gibs).
// Dados gerados por pipeline/pz/add_fx.py: assets/pz/itens/Fx.js (malhas fx_muzzle_flash_* + 6 texturas), assets/pz/fx/_index.js (armas, calibres, regras do jar)
// e assets/pz/fx/gibs/*.png. Nada aqui é desenhado à mão: forma, textura, cor, tempo e física saem dos arquivos e do código do jogo (regra 14).
//
// Uso:
//   import * as FX from './extra/fx.js';  await FX.pronto();
//   await FX.carregarArmasMao();                            // malhas de mão das armas de fogo do jogo (assets/pz/armas_mao.js), uma vez
//   const arma = FX.armaNaMao(S, 'Pistol');                 // malha da arma do jogo na mão (Bip01_Prop1), já com o clarão preso na boca do cano
//   FX.disparo(arma, idadeEmQuadros, { tiro: n });          // mostra o clarão só enquanto o jogo mostra (0,04 s) e sorteia 1 das 6 texturas por tiro
//   const c = FX.claraoDoJogo('Shotgun'); malhaDaArma.add(c) // só o clarão, para prender em qualquer malha de arma em coordenadas do jogo (PZ.propMesh)
//   const t = FX.tracante('bullets_9mm', de, para); scene.add(t.g); t.atualizar(idadeEmQuadros);   // de/para: THREE.Vector3 no mundo
//   const p = FX.gibs({ x, z }, { dir: [dx, dz], seed: 3 }); scene.add(p.g); p.atualizar(idadeEmQuadros);
// Tudo é função da idade em quadros (30 fps): serve para __seek (ir e voltar no tempo dá o mesmo quadro).
import * as PZ from '../pz.js';
import { cam, flashAt } from '../engine.js';
import { WALL_H } from '../tiles.js';
const { THREE } = PZ;
const K_PX = Math.SQRT2 / 128;             // unidades de mundo por pixel de sprite do jogo (a mesma conta do tiles.js)
const FPS = 30;                            // base do jogo (IsoPhysicsObject: 30 / fps) e do render do canal
const grau = Math.PI / 180;

export let DADOS = null;                   // assets/pz/fx/_index.js: { armas, clarao, tracantes, tracantePadrao, gibs, regras }
export let ARMAS = {}, CALIBRES = [];
const TEX_GIB = {}, MAT_FLASH = {};
let _pronto = null;
export function pronto() {
  return _pronto || (_pronto = (async () => {
    DADOS = (await import('../assets/pz/fx/_index.js')).default; ARMAS = DADOS.armas; CALIBRES = Object.keys(DADOS.tracantes);
    await PZ.addModelos((await import('../assets/pz/itens/Fx.js')).default);
    const L = new THREE.TextureLoader();
    await Promise.all(Object.values(DADOS.gibs).flat().map(n => new Promise(res => L.load(new URL('../assets/pz/fx/gibs/' + n + '.png', import.meta.url).href, t => {
      t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; TEX_GIB[n] = t; res(); }, undefined, () => res()))));
    return DADOS; })());
}
const exige = () => { if (!DADOS) throw new Error('fx: faltou await FX.pronto()'); };
// sorteio com semente (o jogo usa Rand; aqui o mesmo quadro tem de dar o mesmo resultado)
function sorteio(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

// ---------------------------------------------------------------------------------------------------------------------------------
// CLARÃO DE TIRO — EffectsManager: malha do MuzzleFlashModelKey da arma, presa no attachment `muzzle` do modelo da arma, com 1 das 6
// texturas muzzle_flash_0N sorteada (Rand.Next(6)), sem luz da cena (ignoreLighting) e sem descarte de face (cullFace = None).
// ---------------------------------------------------------------------------------------------------------------------------------
const matFlash = n => MAT_FLASH[n] || (MAT_FLASH[n] = (() => { const im = PZ.img(n); if (!im) throw new Error('fx: textura do clarão ausente: ' + n);
  const map = new THREE.Texture(im); map.flipY = false; map.colorSpace = THREE.SRGBColorSpace; map.magFilter = THREE.LinearFilter; map.minFilter = THREE.LinearMipmapLinearFilter; map.needsUpdate = true;   // como PZ.tex, mas sem pixel serrilhado
  return new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false }); })());
export const texturaDoTiro = (tiro = 0, seed = 1) => 'fx_muzzle_flash_0' + Math.floor(sorteio(seed * 97 + tiro * 13 + 5)() * DADOS.regras.clarao.texturas);

// arma = item do jogo (ex.: 'Pistol', 'Shotgun', 'Revolver_Long'; lista em FX.ARMAS) ou a chave do modelo de clarão ('muzzle_flash_handgun').
// Devolve um Group para pôr como FILHO da malha da arma em coordenadas do jogo (PZ.propMesh): já vem na posição e no giro do attachment muzzle.
// Com a chave do modelo (sem arma) vem na origem, apontando para -Z do arquivo (o chamador posiciona).
export function claraoDoJogo(arma, o = {}) { exige();
  const A = ARMAS[arma], chave = A ? A.clarao : arma, C = DADOS.clarao[chave];
  if (!C) throw new Error('fx: arma/clarão desconhecido: ' + arma + ' (ver FX.ARMAS e FX.DADOS.clarao)');
  if (!PZ.hasMesh(C.malha)) throw new Error('fx: malha do clarão ausente no lote Fx.js: ' + C.malha);
  const m = PZ.MODELS.mesh[C.malha], geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(m.pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(m.uv, 2));
  const me = new THREE.Mesh(geo, matFlash(o.textura || texturaDoTiro(o.tiro || 0, o.seed || 1))); me.renderOrder = 5; me.frustumCulled = false;
  const eixo = new THREE.Group(); eixo.scale.set(C.escala, C.escala, EIXO_Z * C.escala); eixo.add(me);   // escala do model (cap gun: 0.25)
  const g = new THREE.Group(); g.add(eixo);
  if (A && A.boca) { const b = A.boca; g.position.fromArray(b.offset); g.rotation.set(b.rotate[0] * grau, b.rotate[1] * grau, b.rotate[2] * grau, 'XYZ'); if (b.scale) g.scale.setScalar(b.scale); }
  g.userData.fx = { arma: A ? arma : null, chave, malha: C.malha, me, comprimento: Math.max(Math.abs(m.min[2]), Math.abs(m.max[2])) * C.escala };
  g.visible = o.visivel !== false; return g; }
// O FBX do clarão se estende para -Z do arquivo; o jogo carrega pelo Assimp em convenção de mão esquerda (DirectX), que inverte o Z:
// com o `rotate = -90 0 0` do attachment o fogo sai PARA FORA do cano (+Y do modelo da arma, onde fica o offset do muzzle).
const EIXO_Z = -1;

// o jogo mostra o clarão por no máximo 0,04 s (EffectsManager$ModelInstanceEffect): a 30 fps = quadros 0 e 1 do tiro
export const claraoVisivel = (idade, fps = FPS) => idade >= 0 && idade / fps <= DADOS.regras.clarao.duracao_s;
export function trocarTextura(clarao, tiro = 0, seed = 1) { clarao.userData.fx.me.material = matFlash(texturaDoTiro(tiro, seed)); return clarao; }
// ponto da boca do cano no mundo (para a luz e para o começo do traçante)
export function bocaNoMundo(clarao, v = new THREE.Vector3()) { clarao.updateWorldMatrix(true, false); return v.setFromMatrixPosition(clarao.matrixWorld); }
// direção do tiro no mundo (eixo do clarão)
export function direcaoNoMundo(clarao, v = new THREE.Vector3()) { const e = clarao.children[0]; e.updateWorldMatrix(true, false);
  const a = new THREE.Vector3().setFromMatrixPosition(e.matrixWorld), b = new THREE.Vector3(0, 0, -1).applyMatrix4(e.matrixWorld); return v.copy(b).sub(a).normalize(); }
// luz do tiro — EffectsManager.startMuzzleFlash: IsoLightSource (0.8, 0.8, 0.6) x força, raio 18; força = max(noite*0.8, [em sala: 1 - luz], 0.2).
// Usa a luz de clarão do motor SEM o brilho genérico (intensidade <= 2.5): quem desenha o fogo é a malha do jogo.
export function luzDoTiro(clarao, idade, forca = 1, fps = FPS) { const L = DADOS.regras.clarao.luz, v = bocaNoMundo(clarao);
  flashAt(v.x, v.y, v.z, new THREE.Color(L.rgb[0], L.rgb[1], L.rgb[2]), claraoVisivel(idade, fps) ? 2.5 * Math.max(.2, Math.min(1, forca)) : 0, L.raio); }

// malha de mão que o projeto já tem no models.js para o modelo da arma (arquivo do jogo -> [malha, textura]); as outras vêm do armas_mao.js (maoDoJogo).
export const NA_MAO = { 'weapons/firearm/M9_Pistol': ['w_m9', 'm9_pistol'], 'weapons/firearm/PumpAction_Shotgun': ['w_pump', 'pumpaction_shotgun'] };
// as outras armas de fogo: malha de mão do jogo em assets/pz/armas_mao.js (pipeline/pz/add_armas_mao.py), chave w_<arquivo>; carregar com await carregarArmasMao()
export const maoDoJogo = arq => arq.endsWith('/MSR788_Rifle') ? 'w_msr788' : 'w_' + arq.split('/').pop().toLowerCase().replace(/[^a-z0-9]/g, '_');
let _mao = null;
export function carregarArmasMao() { return _mao || (_mao = import('../assets/pz/armas_mao.js').then(m => PZ.addModelos(m.default))); }
const malhaDaMao = A => { const p = NA_MAO[A.malhaArma]; if (p && PZ.hasMesh(p[0])) return p; const k = maoDoJogo(A.malhaArma); return PZ.hasMesh(k) ? [k, k] : null; };
export const temNaMao = arma => { const A = ARMAS[arma]; return !!(A && malhaDaMao(A)); };
// prende a arma do jogo na mão direita (osso Bip01_Prop1, como o jogo) com o clarão dela na boca do cano. o.malha/o.textura: outra malha de mão já carregada.
export function armaNaMao(h, arma, o = {}) { exige(); const A = ARMAS[arma]; if (!A) throw new Error('fx: arma desconhecida: ' + arma);
  const p = o.malha ? [o.malha, o.textura || o.malha] : malhaDaMao(A);
  if (!p || !PZ.hasMesh(p[0])) throw new Error('fx: sem malha de mão para ' + arma + ' (' + A.malhaArma + '): passar { malha, textura } ou await FX.carregarArmasMao()');
  const me = PZ.attach(h, o.osso || 'Bip01_Prop1', PZ.propMesh(p[0], p[1])), c = claraoDoJogo(arma, o); c.visible = false; me.add(c);
  me.userData.fx = { arma, clarao: c }; return me; }
// um quadro do tiro: idade = quadros desde o disparo (negativo ou grande = sem clarão). o.tiro = nº do tiro (troca a textura como o jogo), o.luz = força 0..1 (0 = sem luz)
export function disparo(armaMesh, idade, o = {}) { const c = armaMesh.userData.fx ? armaMesh.userData.fx.clarao || armaMesh : armaMesh, v = claraoVisivel(idade, o.fps || FPS);
  if (v && o.tiro != null) trocarTextura(c, o.tiro, o.seed || 1); c.visible = v; if (o.luz) luzDoTiro(c, idade, o.luz, o.fps || FPS); return v; }

// ---------------------------------------------------------------------------------------------------------------------------------
// TRAÇANTE — IsoBulletTracerEffects$Effect.render: três linhas por tiro, mistura aditiva, espessura diferente no começo e no fim:
//   caminho  (Path)        da boca até onde a bala está: alfa = PathAlpha * (1 - frac * PathFadeRate)
//   rastro   (Trail)       os últimos TrailLength ladrilhos atrás da bala (só depois de andar mais que isso): alfa = TrailAlpha * (1 - frac)
//   projétil (Projectile)  da bala até Length à frente: alfa = Alpha; perto do fim perde Alpha * FadeRate por quadro
// avanço = timer * ProjectileSpeed / 200 ladrilhos (1 ladrilho = 1 unidade do mundo); frac = avanço / alcance. O efeito acaba em alcance - Length.
// Assumido (não está nos arquivos): timer anda 1 por quadro a 30 fps (multiplier / 1.6) e a espessura do LineDrawer é em pixels de tela (x K_PX).
// ---------------------------------------------------------------------------------------------------------------------------------
export const paramsTracante = calibre => { exige(); const c = String(calibre).replace(/^base[:_]/, ''); return DADOS.tracantes[c] || DADOS.tracantePadrao; };
export const calibreDaArma = arma => { exige(); const A = ARMAS[arma]; if (!A) throw new Error('fx: arma desconhecida: ' + arma); return A.tracante || A.municao; };
function fita(cor) { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(12), 3)); geo.setIndex([0, 1, 2, 2, 1, 3]);
  const me = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false, fog: false }));
  me.frustumCulled = false; me.renderOrder = 6; return me; }
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _n = new THREE.Vector3(), _d = new THREE.Vector3(), _c = new THREE.Vector3();
function poeFita(me, a, b, e0, e1, alfa, camera) { me.visible = alfa > 0 && a.distanceToSquared(b) > 1e-10; if (!me.visible) return;
  camera.getWorldDirection(_c); _n.copy(b).sub(a).cross(_c).normalize(); const p = me.geometry.attributes.position;   // largura no plano da tela
  p.setXYZ(0, a.x + _n.x * e0 / 2, a.y + _n.y * e0 / 2, a.z + _n.z * e0 / 2); p.setXYZ(1, a.x - _n.x * e0 / 2, a.y - _n.y * e0 / 2, a.z - _n.z * e0 / 2);
  p.setXYZ(2, b.x + _n.x * e1 / 2, b.y + _n.y * e1 / 2, b.z + _n.z * e1 / 2); p.setXYZ(3, b.x - _n.x * e1 / 2, b.y - _n.y * e1 / 2, b.z - _n.z * e1 / 2); p.needsUpdate = true;
  me.material.opacity = Math.min(1, alfa); }
// calibre: 'bullets_9mm', 'shotgun_shells'... (FX.CALIBRES) ou o item da arma ('Pistol'); calibre sem arquivo no jogo usa o padrão do código.
// de, para: THREE.Vector3 no mundo (boca do cano -> onde a bala para). o.espessura multiplica a espessura (padrão 1 = pixels do jogo).
export function tracante(calibre, de, para, o = {}) { exige();
  const P = paramsTracante(ARMAS[calibre] ? calibreDaArma(calibre) : calibre), dir = para.clone().sub(de), alcance = dir.length(); dir.normalize();
  const cor = (r, g, b) => new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace), esp = (o.espessura || 1) * K_PX;
  const caminho = fita(cor(P.ProjectilePathRed, P.ProjectilePathGreen, P.ProjectilePathBlue)), rastro = fita(cor(P.ProjectileTrailRed, P.ProjectileTrailGreen, P.ProjectileTrailBlue)),
    bala = fita(cor(P.ProjectileRed, P.ProjectileGreen, P.ProjectileBlue));
  const g = new THREE.Group(); g.add(caminho, rastro, bala);
  const fim = alcance - P.ProjectileLength, passo = P.ProjectileSpeed / 200;                       // ladrilhos por quadro (30 fps)
  const quadros = Math.max(1, Math.ceil(fim / passo));                                             // quadros até o efeito sair da lista do jogo
  function atualizar(idade, camera = cam) { const t = idade; g.visible = t >= 0 && t <= quadros; if (!g.visible) return false;
    const d = Math.min(t * passo, alcance), frac = Math.min(1, Math.max(0, d / alcance)), atual = _a.copy(de).addScaledVector(dir, d);
    poeFita(caminho, de, atual, P.ProjectilePathStartThickness * esp, P.ProjectilePathEndThickness * esp, P.ProjectilePathAlpha * (1 - frac * P.ProjectilePathFadeRate), camera);
    if (d > P.ProjectileTrailLength) { _b.copy(de).addScaledVector(dir, d - P.ProjectileTrailLength);
      poeFita(rastro, _b, atual, P.ProjectileTrailStartThickness * esp, P.ProjectileTrailEndThickness * esp, P.ProjectileTrailAlpha * (1 - frac), camera); } else rastro.visible = false;
    // perto do fim (avanço > alcance - Length / FadeRate) o projétil perde Alpha * FadeRate por quadro
    const ini = alcance - P.ProjectileLength * (1 / P.ProjectileFadeRate), nFim = d > ini ? Math.floor((d - Math.max(ini, 0)) / passo) + 1 : 0;
    _d.copy(atual).addScaledVector(dir, P.ProjectileLength);
    poeFita(bala, atual, _d, P.ProjectileStartThickness * esp, P.ProjectileEndThickness * esp, P.ProjectileAlpha * (1 - nFim * P.ProjectileFadeRate), camera);
    return true; }
  return { g, params: P, alcance, quadros, atualizar }; }

// ---------------------------------------------------------------------------------------------------------------------------------
// PEDAÇOS DE SANGUE — CombatManager.splash + IsoZombieGiblets + IsoPhysicsObject.update (números em DADOS.regras.gibs):
//   por golpe: N tentativas conforme o sangue da sandbox (padrão: 7 tentativas, nasce 1 em 3), tipo A (Giblet_00, 3 quadros de sprite);
//   nasce no alvo a +0,5 andar (0,2 se rastejando/no chão), velocidade = direção do golpe x sorteio 1,5–5,0 (empurrão: 0–0,5) + desvio ±0,2;
//   2 em cada 3 nascem invisíveis (só largam mancha); cor x 0,5; some em 1 s (alfa = 1 - tempo); atrito 0,9 e gravidade 0,005 por quadro a 30 fps.
// Assumido: 1 andar = WALL_H do tiles.js; troca de quadro do sprite = 1 por quadro (a velocidade da animação do sprite não está nos arquivos).
// ---------------------------------------------------------------------------------------------------------------------------------
// pos: { x, z, y? } do alvo no mundo (y = chão dele). o.dir = [dx, dz] direção do golpe (de quem bate para o alvo), o.nivel = sangue da sandbox 1..5 (3 = padrão),
// o.tipo 'A' | 'B', o.empurrao, o.noChao, o.seed; o.todos = true mostra também os que o jogo deixa invisíveis (NÃO é o padrão do jogo).
export function gibs(pos, o = {}) { exige(); const R = DADOS.regras.gibs, F = R.fisica30fps, rnd = sorteio(o.seed || 1), tipo = o.tipo || 'A', quad = DADOS.gibs[tipo];
  if (!quad) throw new Error('fx: tipo de pedaço desconhecido: ' + tipo);
  const [tent, emN] = R.porNivelDeSangue[String(o.nivel || 3)], faixa = o.empurrao ? R.velocidadeEmpurrao : R.velocidade, d = o.dir || [0, 1], dl = Math.hypot(d[0], d[1]) || 1;
  const fx = faixa[0] + rnd() * (faixa[1] - faixa[0]), fz = faixa[0] + rnd() * (faixa[1] - faixa[0]);   // um sorteio por eixo, por golpe (splash)
  const g = new THREE.Group(), L = [];
  for (let i = 0; i < tent; i++) { const nasce = emN === 0 || Math.floor(rnd() * emN) === 0; if (!nasce) continue;
    const jx = rnd() * .4 - R.desvio, jz = rnd() * .4 - R.desvio, invis = Math.floor(rnd() * 3) !== 0;
    if (invis && !o.todos) continue;
    const img = TEX_GIB[quad[0]].image, mat = new THREE.SpriteMaterial({ map: TEX_GIB[quad[0]], color: new THREE.Color().setRGB(R.cor[0], R.cor[1], R.cor[2], THREE.SRGBColorSpace), transparent: true, depthWrite: false, fog: false });
    const s = new THREE.Sprite(mat); s.scale.set(img.width * K_PX * (o.escala || 1), img.height * K_PX * (o.escala || 1), 1); s.renderOrder = 4; g.add(s);
    L.push({ s, vx: d[0] / dl * fx + jx, vz: d[1] / dl * fz + jz, f0: Math.floor(rnd() * quad.length) }); }
  const y0 = (pos.y || 0), z0 = o.noChao ? R.alturaNoChao : R.altura;
  function atualizar(idade) { g.visible = idade >= 0 && idade / FPS < 1; if (!g.visible) return false;
    for (const p of L) { let x = pos.x, z = pos.z, h = z0, vx = p.vx, vz = p.vz, vh = 0;              // refaz do começo: mesmo quadro = mesma posição
      for (let k = 0; k < idade; k++) { x += vx * (1 - F.atrito) * 3 * F.atrito; z += vz * (1 - F.atrito) * 3 * F.atrito; vx *= F.atrito; vz *= F.atrito;   // nextX += (vel antes - vel depois) * 3 * 0.9
        vh -= F.gravidade; h += vh * F.subida; if (h < 0) { h = 0; vh = -vh * F.quique; } }
      p.s.position.set(x, y0 + h * WALL_H + p.s.scale.y / 2, z); p.s.material.map = TEX_GIB[quad[(p.f0 + idade) % quad.length]]; p.s.material.opacity = 1 - Math.min(1, Math.max(0, idade / FPS)); }
    return true; }
  return { g, n: L.length, tentativas: tent, atualizar }; }
