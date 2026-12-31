// longo/dir.js (kit) — direção do vídeo longo (25/12, rascunho 3): figurino por cena, rotina de ações (o personagem nunca fica no mesmo gesto),
// planos de câmera variados (o da decupagem + um segundo/terceiro ângulo), parede móvel de cinema e bichos vivos. Tudo função do tempo.
import { PASSO, andante, quadroDe } from './passo.js';
import { cortes as planosAuto } from './vivo.js';
const clamp = (t, a = 0, b = 1) => Math.max(a, Math.min(b, t)), sm = t => { t = clamp(t); return t * t * (3 - 2 * t); }, lerp = (a, b, t) => a + (b - a) * t;
const D2R = Math.PI / 180, FPS = 30, VEL_CLIPE = .85;

// ---------- figurino (mesmo rosto e cabelo, sem mochila; roupa por cenário e hora) ----------
export const ROUPAS = {
  horta: ['Hat_StrawHat', 'Shirt_Lumberjack_Green', 'Trousers_Denim', 'Shoes_Wellies'],
  composta: ['Hat_StrawHat', 'Shirt_Lumberjack_Green', 'Trousers_Denim', 'Shoes_Wellies', 'Gloves_LeatherGloves'],
  chuva: ['PonchoYellow', 'Shirt_Lumberjack_Green', 'Trousers_Denim', 'Shoes_Wellies'],
  lago: ['Hat_BucketHatFishing', 'Shirt_Denim', 'Vest_Hunting_Khaki', 'Shorts_LongDenim', 'Shoes_Wellies'],
  armadilhas: ['Hat_BonnieHat_CamoGreen', 'Jacket_HuntingCamo', 'Trousers_CamoGreen', 'Shoes_HikingBoots'],
  mata: ['Hat_Beany', 'Jumper_PoloNeck', 'Vest_Hunting_Orange', 'Trousers_CamoGreen', 'Shoes_HikingBoots'],
  curral: ['Hat_Cowboy', 'Shirt_Lumberjack', 'Trousers_Denim', 'Shoes_CowboyBoots'],
  abate: ['Apron_White', 'Shirt_Workman', 'Trousers_OliveDrab', 'Shoes_Wellies', 'Gloves_LeatherGloves'],
  fogo: ['Apron_BBQ', 'Shirt_Workman', 'Trousers_Denim', 'Shoes_Brown'],
  casa: ['Apron_Black', 'Shirt_Denim', 'Trousers_OliveDrab', 'Shoes_Brown'],
  frio: ['Jacket_SheepSkin', 'Trousers_Denim', 'Shoes_HikingBoots', 'Hat_Beany'],
  // saída para saquear: em casa sem mochila; na rua com a Mochila Militar
  saqueCasa: ['Shirt_Denim', 'Trousers_CamoGreen', 'Shoes_ArmyBoots'],
  saque: ['Jacket_ArmyCamoGreen', 'Trousers_CamoGreen', 'Shoes_ArmyBoots', 'Bag_ALICEpack_Army'],
  // uma mochila vestida de cada tipo (30/12, Klistro: "exemplos visuais muito simples"): a bolsa que a fala cita aparece nas costas
  ...Object.fromEntries(Object.entries({ bolsaEscola: ['Bag_SchoolBag'], bolsaViagem: ['Bag_DuffelBag'], bolsaGrande: ['Bag_BigHikingBag'], bolsaTrilha: ['Bag_HikingBag'], bolsaMilitar: ['Bag_ALICEpack_Army'],
    bolsaArmacao: ['Bag_CraftedFramepack_Lrg'], bolsaColete: ['Bag_ChestRig'], bolsaDupla: ['Bag_ALICEpack_Army', 'Bag_Satchel_Military'], bolsaTudo: ['Bag_ALICEpack_Army', 'Bag_Satchel_Military', 'Bag_ChestRig'] }).map(([n, b]) => [n, ['Shirt_Denim', 'Trousers_CamoGreen', 'Shoes_ArmyBoots', ...b]])),
};
const peleDe = PZ => ({ skin: PZ.SOBREVIVENTE.skin, hair: 'short', hairColor: PZ.SOBREVIVENTE.hairColor, bat: false, seed: 1, hd: true, fino: true,
  tintas: { Shoes_Wellies: '#39482c' }, texturas: { Shirt_Denim: 'zt_clothes_shirt_tshirt_textures_shirt_denimlight' } });
// corredor de comparação: o mesmo sobrevivente pintado de uma cor só (lê como marcador, não como outra pessoa), sem sombra
export async function criaFantasma({ PZ, scene, vestidoCom, itens, cor = '#8dffa4', tom = '#1f9a42' }) {
  const h = await vestidoCom(itens, scene, peleDe(PZ)); if (h.bat) h.bat.visible = false;
  const troca = m => { const c = m.clone(); c.userData = m.userData; c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; c.color.set(cor); c.emissive.set(tom); c.emissiveMap = null; c.emissiveIntensity = .5; return c; };
  h.g.traverse(o => { if (!o.isMesh) return; o.castShadow = false; o.material = Array.isArray(o.material) ? o.material.map(troca) : troca(o.material); });
  h.g.visible = false; return h;
}

export async function criaElenco({ PZ, scene, vestidoCom, sombras, umaLuz, usadas, monta }) {
  const pele = peleDe(PZ), E = {};
  for (const nome of usadas) { const h = await vestidoCom(ROUPAS[nome], scene, { ...pele }); if (h.bat) h.bat.visible = false; sombras(h.g); h.g.visible = false;
    const mao = monta(h); for (const o of Object.values(mao)) { sombras(o); umaLuz(o); } umaLuz(h.g); E[nome] = { h, mao }; }
  return E;
}

// ---------- rotina de ações ----------
const C = (clipe, dur, o = {}) => ({ clipe, dur, ...o });
const CICLOS = {
  s_idle: [C('s_idle', 1.5), C('s_emotewipebrow', 1.8, { uma: 1 }), C('s_idle', 1.4, { olhar: .3, vira: .55 }), C('s_lootmid', 1.7), C('s_idle', 1.3, { olhar: -.2, vira: -.5 })],
  s_dig_trowel: [C('s_dig_trowel', 2.7), C('s_emotewipebrow', 1.6, { uma: 1, semMao: 1 }), C('s_dig_trowel', 2.3, { vira: .35 }), C('s_lootlow', 1.6, { semMao: 1 }), C('s_dig_trowel', 2.4, { vira: -.3 })],
  s_lootlow: [C('s_lootlow', 2.5), C('s_lootmid', 1.4, { olhar: -.3 }), C('s_lootlow', 2.2, { vira: .3 }), C('s_idle', 1.2, { olhar: -.35, vira: -.2 })],
  s_lootmid: [C('s_lootmid', 2.1), C('s_idlemaking_surface', 2.1), C('s_idle', 1.0, { olhar: -.3 }), C('s_idlechopfood', 2.0, { mao: 'faca' }), C('s_lootmid', 1.6, { vira: .25 })],
  s_water_waterincan: [C('s_water_waterincan', 2.6), C('s_water_waterincan', 2.2, { vira: .45 }), C('s_idle', 1.0, { olhar: -.3 }), C('s_water_waterincan', 2.4, { vira: -.4 })],
  s_fishidle: [C('s_fishidle', 1.8), C('s_fishingpull_centre', 1.5), C('s_fishidle', 1.4, { olhar: .16, vira: .2 }), C('s_fishingcast', 2.0, { uma: 1 }), C('s_fishidle', 1.6, { olhar: -.12, vira: -.15 })],
  s_making: [C('s_making', 2.3), C('s_idlehammer_surface', 2.3, { mao: 'martelo' }), C('s_idle', .9, { olhar: -.3 }), C('s_lootmid', 1.6, { vira: .3 })],
};
CICLOS.s_fishingidle = CICLOS.s_fishidle;
// quadro do personagem na tomada: base = o que a decupagem pediu (tm.a); depois de chegar, a rotina
// REAÇÃO (29/12, Klistro: "realismo, ação e reação, todo momento"): quando a dica entra na fala, ele reage com o gesto do jogo que casa com a
// cor dela (vermelho nega, âmbar limpa o suor ou dá de ombros, verde aprova, neutro faz que sim). Só por cima de quem está parado ou gesticulando.
const REAGE = { R: ['s_emoteno', 's_emotewipebrow'], A: ['s_emoteshrug', 's_emotewipehead'], V: ['s_thumbsup', 's_emoteyes'], B: ['s_emoteyes', 's_emoteshrug'] };
function reacaoEm(PZ, reacoes, tau, k) {
  for (let i = reacoes.length - 1; i >= 0; i--) {
    const [em, cor] = reacoes[i], clip = (REAGE[cor] || REAGE.B)[(k + i) % 2], n = PZ.MODELS.clips[clip]?.n; if (!n) continue;
    const dt = tau - em, len = (n - 1) / FPS / VEL_CLIPE; if (dt >= 0 && dt < len + .3) return { clip, fr: dt * FPS * VEL_CLIPE, w: sm(dt / .25) * (1 - sm((dt - len) / .3)) };
  }
  return null;
}
export function atuar({ PZ, pose, h, mao, base, s, k, dur, gancho, t, reacoes = [] }) {
  for (const o of Object.values(mao)) o.visible = false;
  let ry = base.ry, olhar = 0, mix = null, clip, fr, loop = true, segMao = base.mao;
  h.camadaUp = null; h.olhar = base.olhar || 0;
  const mostra = m => { for (const k2 of [m].flat()) if (k2 && mao[k2]) mao[k2].visible = true; };
  if (base.direto) {   // coreografia (luta.js, jornada.js): o quadro já vem pronto; sem rotina de gestos nem respiro por cima
    // reação à dica por cima do que ele faz: de pé, tronco e braços; agachado ou de mão ocupada, só a cabeça
    const r = base.reage && reacaoEm(PZ, reacoes, s, k);
    if (r && r.w > 0) h.camadaUp = [r.clip, r.fr, false, r.w, base.emPe && !segMao ? undefined : /Neck|Head/];
    h.olharY = 0; pose(h, { x: base.p.x, z: base.p.z, ry, clip: base.direto }); PZ.apoiar(h, 0);
    mostra(segMao); return { ...base, mao: segMao };
  }
  if (andante(base.clip) && PASSO[base.clip]) { clip = base.clip; fr = base.andou != null ? quadroDe(clip, base.andou) : s * FPS; }
  else {
    const tau = base.t ?? s, chegou = base.t != null;
    let seq, ini = 0;
    if (/emote|thumbs/.test(base.clip)) {   // gesto: uma vez, na hora da palavra; antes e depois, parado olhando
      const n = PZ.MODELS.clips[base.clip]?.n || 50, dg = (n - 1) / FPS / VEL_CLIPE, em = Math.max(.25, gancho * dur - .5 - (s - tau));
      seq = [C('s_idle', em, { olhar: -.15 }), C(base.clip, dg, { uma: 1 }), C('s_idle', 1.2, { olhar: .2, vira: .4 }), C('s_lootmid', 1.6), C('s_idle', 9)];
    } else {
      seq = CICLOS[base.clip] || [C(base.clip, 9)];
      if (base.clip === 's_idle' || base.clip === 's_fishidle') ini = [0, 1, 3, 2, 4][k % 5] % seq.length;
    }
    let i = 0, ac = 0; const em = n => seq[(ini + n) % seq.length];
    while (tau >= ac + em(i).dur && i < 40) { ac += em(i).dur; i++; }
    const seg = em(i), ant = i > 0 ? em(i - 1) : null, dt = tau - ac, q = sm(dt / .45);
    clip = seg.clipe; loop = !seg.uma; fr = dt * FPS * VEL_CLIPE;
    ry = base.ry + lerp(ant?.vira || 0, seg.vira || 0, q); olhar = lerp(ant?.olhar || 0, seg.olhar || 0, q);
    if (ant && dt < .35) mix = [ant.clipe, (ant.dur + dt) * FPS * VEL_CLIPE, !ant.uma, 1 - sm(dt / .35)];
    else if (!ant && chegou && dt < .35 && (base.de || base.veio != null)) mix = base.de ? [base.de, (dt + 2) * FPS * VEL_CLIPE, true, 1 - sm(dt / .35)] : [base.vindo, quadroDe(base.vindo, base.veio), true, 1 - sm(dt / .35)];
    segMao = seg.semMao ? null : seg.mao || base.mao;
    if (mix && !PZ.MODELS.clips[mix[0]]) mix = null;
    if (!PZ.MODELS.clips[clip]) clip = 's_idle';
  }
  const r = /^s_(idle$|emote|thumbs)/.test(base.clip) && reacaoEm(PZ, reacoes, s, k);
  if (r && r.w > 0) { mix = [clip, fr, loop, 1 - r.w]; clip = r.clip; fr = r.fr; loop = false; }
  h.olharY = olhar + Math.sin(t * 1.7) * .035;
  pose(h, { x: base.p.x, z: base.p.z, ry, clip: mix ? [clip, fr, loop, null, mix] : [clip, fr, loop] });
  PZ.apoiar(h, 0);
  mostra(segMao);
  return { ...base, ry, clip, mao: segMao };
}

// ---------- câmera ----------
// ampla(tm): tomada sem ator que pede plano em órbita (bicho grande) · semRosto(tm): o plano de rosto vira plano de lado (objeto passa na frente)
export function criaDiretor({ THREE, L, P, TOM, V, durDe, ampla = () => false, semRosto = tm => !!tm.boia,
  abertos = ['rua', 'carros', 'portao', 'casaSuburbio'], longe = { fora: 1.6, dentro: 1.3 } }) {
  // quanto a câmera se afasta: mais ao ar livre (o cenário entra no quadro), menos entre paredes; sem ele em cena, quase o da decupagem
  const afasta = tm => abertos.includes(tm.l) ? (tm.a ? longe.fora : 1.28) : tm.a ? longe.dentro : 1.08;
  const RC = new THREE.Raycaster(), cache = new Map();
  const paredes = {};   // lugar -> [{ vis, sol, a: [x, z], b: [x, z] }]
  for (const [nome, m] of Object.entries(L)) {
    const vis = m.raiz.children.filter(o => /^parede_(?!cerca)/.test(o.userData.uid || '')), sol = m.solidos.children.filter(o => /^parede_(?!cerca)/.test(o.userData.uid || ''));
    paredes[nome] = vis.map((o, i) => { const x = o.position.x + m.O.x, z = o.position.z + m.O.z, deLado = Math.abs(o.rotation.y) > .1; return { vis: o, sol: sol[i], a: [x, z], b: deLado ? [x, z + 1] : [x + 1, z], presos: [] }; });
    // armário de cima sai junto com a parede em que está pregado (senão fica solto no ar, na frente da câmera)
    m.raiz.updateMatrixWorld(true); m.raiz.traverse(o => { if (!/^movel\./.test(o.userData.uid || '')) return; const cx = new THREE.Box3().setFromObject(o); if (cx.isEmpty() || cx.min.y < 1.2) return; const c = cx.getCenter(new THREE.Vector3());
      let perto = null, menor = .8; for (const w of paredes[nome]) { const d = Math.hypot((w.a[0] + w.b[0]) / 2 - c.x, (w.a[1] + w.b[1]) / 2 - c.z); if (d < menor) { menor = d; perto = w; } } perto?.presos.push(o); });
    m.solidosRaio = []; m.solidos.updateMatrixWorld(true);
    m.solidos.children.forEach(o => { if (!/^parede_|mourao/.test(o.userData.uid || '')) { const caixa = new THREE.Box3().setFromObject(o).expandByScalar(.3), carro = /^(veiculo|sucata)/.test(o.userData.uid || ''); o.traverse(x => { if (x.isMesh) { x.userData.caixa = caixa; x.userData.carro = carro; m.solidosRaio.push(x); } }); } });
    // os carros do cenário não estão em solidos: sem isto um táxi ficava no meio do quadro
    m.raiz.updateMatrixWorld(true); m.raiz.traverse(o => { if (/^(veiculo|sucata)/.test(o.userData.uid || '')) { const caixa = new THREE.Box3().setFromObject(o).expandByScalar(.2), sobre = caixa.clone().expandByScalar(.8); o.traverse(x => { if (x.isMesh) { x.userData.sobre = sobre; x.userData.caixa = caixa; x.userData.carro = true; m.solidosRaio.push(x); } }); } });
    // móvel alto da decoração (armário, estante) não está em solidos: sem isto a câmera entrava no armário do vestiário (30/12)
    m.raiz.traverse(o => { if (!o.userData.movel && !/^movel\./.test(o.userData.uid || '')) return; const cx = new THREE.Box3().setFromObject(o); if (cx.isEmpty() || cx.min.y > 1.2 || cx.max.y - cx.min.y < 1.4) return;   // banco, mesa e sacola não escondem ninguém
      const miolo = cx.clone(), caixa = cx.expandByScalar(.25), sobre = caixa.clone(); sobre.max.y += .7; o.traverse(x => { if (x.isMesh && !x.userData.caixa) { x.userData.miolo = miolo; x.userData.sobre = sobre; x.userData.caixa = caixa; x.userData.alto = true; m.solidosRaio.push(x); } }); });
    m.raiz.traverse(o => { if (!o.userData.tapa) return; const miolo = new THREE.Box3().setFromObject(o), caixa = miolo.clone().expandByScalar(.25); o.userData.miolo = miolo; o.userData.caixa = caixa; o.userData.alto = true; m.solidosRaio.push(o); });
  }
  const tapadoPorArvore = (m, olho, alvo) => { const d = olho.distanceTo(alvo), n = Math.ceil(d / .5); for (const a of m.arvores) { const s = a.s || 1, x = a.x + m.O.x, z = a.z + m.O.z;
      if (Math.hypot(x - (olho.x + alvo.x) / 2, z - (olho.z + alvo.z) / 2) > d / 2 + 3 * s) continue;
      for (let i = 0; i <= n; i++) { const f = i / n * Math.max(0, 1 - 1.6 / d), px = lerp(olho.x, alvo.x, f), py = lerp(olho.y, alvo.y, f), pz = lerp(olho.z, alvo.z, f);
        const h = Math.hypot(px - x, pz - z); if ((h < 1.75 * s && py > 1.15 * s && py < 6.2 * s) || (h < .3 * s && py < 1.6 * s)) return true; } }
    return false; };
  const tapadoPorPeca = (m, olho, alvo) => { if (m.solidosRaio.some(x => (x.userData.alto || x.userData.carro) && (x.userData.sobre || x.userData.caixa).containsPoint(olho) && !(x.userData.miolo || x.userData.caixa).containsPoint(alvo))) return true;   // olho dentro do móvel ou rente por cima (tampo ou capô tomava a tela)
    const dir = alvo.clone().sub(olho), d = dir.length(); RC.set(olho, dir.divideScalar(d)); RC.near = 0; RC.far = Math.max(0, d - .55);
    if (RC.intersectObjects(m.solidosRaio, false).some(h => !(h.object.userData.miolo || h.object.userData.caixa)?.containsPoint(alvo))) return true;
    // carro e armário também não podem esconder da cintura para baixo
    const baixo = alvo.clone().setY(Math.min(alvo.y, .7)).sub(olho), db = baixo.length(); RC.set(olho, baixo.divideScalar(db)); RC.far = Math.max(0, db - .55);
    if (RC.intersectObjects(m.solidosRaio, false).some(h => (h.object.userData.carro || h.object.userData.alto) && !(h.object.userData.miolo || h.object.userData.caixa)?.containsPoint(alvo))) return true;
    for (const e of [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, -1, 0]]) { RC.set(olho, V(...e)); RC.far = e[1] ? .5 : .3; if (RC.intersectObjects(m.solidosRaio, false).length) return true; } return false; };   // para baixo: capô ou teto de carro logo sob a câmera

  const comprime = (el, d) => d > 9 ? Math.min(el, 8 + (el - 8) * .4) : d > 4.5 ? Math.min(el, 8 + (el - 8) * .55) : d > 3 ? el * .82 : el;
  const esfera = (alvo, az, el, d) => { const a = az * D2R, e = el * D2R; return V(alvo.x + d * Math.cos(e) * Math.sin(a), Math.max(.14, alvo.y + d * Math.sin(e)), alvo.z + d * Math.cos(e) * Math.cos(a)); };
  const alvoDe = (l, q, ator) => q[0] === 'a' ? V(ator.p.x, q[1], ator.p.z) : P(l, q[0], q[2], q[1]);
  const alvoTomada = (tm, q, ator) => { const al0 = tm.al[0], al1 = tm.al[1], um = Array.isArray(al0) ? alvoDe(tm.l, al0, ator) : alvoDe(tm.l, tm.al, ator); return al1 && Array.isArray(al1) ? um.lerp(alvoDe(tm.l, al1, ator), q) : um; };

  // tipos de plano: (u da tomada, ul do plano, ator, cabeça) -> { alvo, az, el, dist, fov, dof }
  // meio = ângulo, altura e distância médios da tomada (os planos de cinema partem deles, sempre do mesmo lado da ação)
  const meio = tm => { const [a, b] = tm.c; return { az: (a[0] + b[0]) / 2, el: (a[1] + b[1]) / 2, d: Math.sqrt(a[2] * b[2]) }; };
  const PLANOS = {
    // PLANOS DE CINEMA (29/12, Klistro: "gostei das câmeras dos takes iniciais e finais, utilizar mais no vídeo"): um movimento só por plano
    grua: (tm, u, e) => { const m = meio(tm); return { alvo: alvoTomada(tm, e, tm._ator), az: m.az + lerp(-4, 4, e), el: clamp(lerp(m.el - 9, m.el + 20, e), 4, 58), dist: m.d * lerp(.85, 1.5, e), fov: 38, dof: .25 }; },
    desce: (tm, u, e) => { const m = meio(tm), q = 1 - e; return { alvo: alvoTomada(tm, e, tm._ator), az: m.az + lerp(-4, 4, e), el: clamp(lerp(m.el - 5, m.el + 24, q), 4, 58), dist: m.d * lerp(.95, 1.55, q), fov: 38, dof: .25 }; },
    topo: (tm, u, e) => { const m = meio(tm); return { alvo: alvoTomada(tm, e, tm._ator), az: m.az + lerp(8, 22, e), el: 54, dist: clamp(m.d * 1.15, 3.6, 9) * lerp(1.06, .94, e), fov: 36, dof: .2 }; },
    heroi: (tm, u, e, at, cab) => { const m = meio(tm), h = at?.alt ?? cab?.y ?? 1.55; return { alvo: at ? V(at.p.x, clamp(h * .64, .45, 1), at.p.z) : alvoTomada(tm, .5, tm._ator), az: m.az + lerp(-34, -24, e), el: 4, dist: clamp(m.d * .72, 2.5, 4.2) * lerp(1.07, .93, e), fov: 44, dof: .55, perto: 1 }; },
    detalhe: (tm, u, e, at, cab) => { const m = meio(tm), h = at?.alt ?? cab?.y ?? 1.55; return { alvo: at ? V(at.p.x + Math.sin(at.ry) * .35, clamp(h - .55, .35, 1), at.p.z + Math.cos(at.ry) * .35) : alvoTomada(tm, .9, tm._ator), az: m.az + lerp(46, 34, e), el: 17, dist: lerp(2.0, 1.65, e), fov: 32, dof: 1, perto: 1 }; },
    tomada: (tm, u) => { const q = sm(u * .92 + .04), [a, b] = tm.c;
      // um movimento calmo: no máximo 10° de giro, 8° de altura e 18% de distância por plano (girar em volta dava tontura)
      const perto = (x, y, max) => { const m = (x + y) / 2, v = clamp(y - x, -max, max); return lerp(m - v / 2, m + v / 2, q); }, r = clamp(b[2] / a[2], .85, 1.18), meio = Math.sqrt(a[2] * b[2]);
      let dist = meio * Math.pow(r, q - .5); if (dist > 9) dist = 9 + (dist - 9) * .6;
      return { alvo: alvoTomada(tm, q, tm._ator), az: perto(a[0], b[0], 10), el: comprime(perto(a[1], b[1], 8), dist), dist, fov: dist > 4.5 ? 40 : 36 }; },
    baixa: (tm, u, e, at) => ({ alvo: V(at.p.x, .95, at.p.z), az: tm.c[1][0] + 34 + 16 * e, el: 5, dist: lerp(4.0, 3.2, e), fov: 46, dof: .35 }),
    rosto: (tm, u, e, at, cab) => ({ alvo: V(at.p.x, 1.45, at.p.z).lerp(cab, .7), az: at.ry / D2R + lerp(42, 20, e), el: 6, dist: lerp(2.05, 1.65, e), fov: 31, dof: 1 }),
    ombro: (tm, u, e, at, cab) => ({ alvo: V(at.p.x + Math.sin(at.ry) * .9, Math.max(.3, cab.y * .45), at.p.z + Math.cos(at.ry) * .9), az: at.ry / D2R + 180 + lerp(-38, -22, e), el: 24, dist: lerp(2.7, 2.2, e), fov: 40, dof: .55 }),
    lado: (tm, u, e, at, cab, k) => ({ alvo: V(at.p.x + Math.sin(at.ry) * lerp(-.2, .55, e), Math.max(.55, cab.y * .58), at.p.z + Math.cos(at.ry) * lerp(-.2, .55, e)), az: at.ry / D2R + (k % 2 ? 90 : -90) + lerp(-8, 8, e), el: 4, dist: 3.5, fov: 42, dof: .5 }),
    perto: (tm, u, e) => ({ alvo: alvoTomada(tm, .9, tm._ator), az: tm.c[1][0] - 34 + 18 * e, el: clamp(tm.c[1][1] + 4, 20, 42), dist: clamp(tm.c[1][2] * .55, .75, 3.2) * lerp(1.1, .94, e), fov: 30, dof: 1 }),
    rasante: (tm, u, e) => ({ alvo: alvoTomada(tm, .9, tm._ator).add(V(0, .06, 0)), az: tm.c[1][0] + 56 - 20 * e, el: 10, dist: clamp(tm.c[1][2] * .85, 1.1, 4.5), fov: 40, dof: .9 }),
    orbita: (tm, u, e) => ({ alvo: alvoTomada(tm, .9, tm._ator), az: tm.c[1][0] + 40 - 22 * e, el: clamp(tm.c[1][1] + 5, 14, 34), dist: tm.c[1][2] * lerp(1.08, .94, e), fov: 40, dof: .3 }),
    // visão de mapa (simulações): de cima, parada, sem desviar de árvore nem parede
    mapa: (tm, u, e) => ({ alvo: alvoTomada(tm, e, tm._ator), az: tm.c[1][0] - 7 + 14 * e, el: tm.c[1][1], dist: tm.c[1][2] * lerp(1.07, .91, e), fov: 42, dof: 0, limpo: true }),
    alta: (tm, u, e) => ({ alvo: alvoTomada(tm, .9, tm._ator), az: tm.c[1][0] - 10 + 24 * e, el: 60, dist: clamp(tm.c[1][2] * 1.05, 1.9, 9), fov: 36, dof: .25 }),
    // primeira pessoa (31/12, Klistro: não repetir só 3ª pessoa): o olho um palmo à frente do rosto, olhando para onde ele vai
    olhos: (tm, u, e, at, cab) => ({ alvo: V(at.p.x + Math.sin(at.ry) * 3, cab.y - .55, at.p.z + Math.cos(at.ry) * 3), az: at.ry / D2R + 180 + lerp(-4, 4, e), el: 10, dist: 2.72, fov: 52, dof: 0, primeira: true }),
  };
  // corte da tomada em planos (fixo por tomada)
  const COM = ['baixa', 'ombro', 'rosto', 'lado'], SEM = ['rasante', 'perto', 'alta'];
  let nc = 0, ns = 0, no = 0;
  // quem caminha um trecho com a câmera nele: uma em cada duas começa em primeira pessoa
  const caminha = tm => { const s = tm.a?.segs?.[0], al = tm.al; return !!s && /walk|run|sneak/.test(s.clip) && !!s.de && !!s.para && Math.hypot(s.para[0] - s.de[0], s.para[1] - s.de[1]) >= 1.8 && (!al || al[0] === 'a') && !tm.z?.length; };
  const planos = TOM.map((tm, k) => {
    if (tm.folha || !tm.c) return null;
    // abertura de capítulo: o primeiro plano com o movimento do capítulo
    const olhos = !tm.abre && tm.l === 'rua' && caminha(tm) && no++ % 2 === 0;
    const abre = l => (l && l[0] && (tm.abre || olhos) ? [{ ...l[0], tipo: tm.abre || 'olhos' }, ...l.slice(1)] : l);
    // planos escritos na tomada: tm.planos = [{ ate: fração, c: [de, para], al }] (cortes e ângulos escolhidos à mão)
    if (tm.planos) return abre(tm.planos.map((q, i, l) => ({ u0: i ? l[i - 1].ate : 0, u1: q.ate ?? 1, tipo: q.tipo || 'escrito', c: q.c || tm.c, al: q.al || tm.al })));
    if (tm.auto) return planosAuto(tm, durDe(k), { k, novo: k === 0 || TOM[k - 1].l !== tm.l || !!TOM[k - 1].folha }).map((q, i, l) => ({ u0: i ? l[i - 1].ate : 0, u1: q.ate, tipo: q.tipo || 'escrito', c: q.c, al: tm.al }));
    // plano único só até 6,8 s: acima disso o mesmo enquadramento cansa (retenção: limite de 7 s)
    const dur = durDe(k), n = tm.umPlano ? (dur >= 6.2 ? 2 : 1) : dur >= 8 ? 3 : dur >= 4.3 ? 2 : 1;
    const cortes = n === 3 ? [0, .38, .69, 1] : n === 2 ? [0, .54, 1] : [0, 1];
    const grande = !tm.a && ampla(tm);
    return abre(Array.from({ length: n }, (_, i) => { let tipo = i === 0 ? 'tomada' : tm.a ? COM[nc++ % COM.length] : grande ? 'orbita' : SEM[ns++ % SEM.length];
      if (tipo !== 'tomada' && tm.a && tm.z?.some(z => z.linha)) tipo = 'lado';   // luta: nunca close; o perfil mostra quem bate e quem leva
      if (tipo === 'rosto' && semRosto(tm)) tipo = 'lado';   // ex.: a vara passa na frente do rosto
      return { u0: cortes[i], u1: cortes[i + 1], tipo }; }));
  });

  // LR07 (30/12, prévia v12): plano acima de 5,3 s, mesmo o escrito à mão, ganha um segundo ângulo (mais perto e de lado),
  // cortando na fração em que a tomada mostra a próxima informação.
  const PLANO_MAX = 4.6, DIVIDE = 5.3;   // dividir só acima de 5,3 s: cortar um de 4,4 s ao meio deixava picado
  planos.forEach((lista, k) => {
    if (!lista) return;
    const tm = TOM[k], dur = durDe(k), deixas = (tm.n || []).map(x => x[4]).filter(x => typeof x === 'number');
    planos[k] = lista.flatMap(pl => {
      const len = (pl.u1 - pl.u0) * dur;
      if (len <= DIVIDE) return [pl];
      const mapa = pl.tipo === 'mapa';
      const n = Math.ceil(len / PLANO_MAX), saida = [];
      let ant = pl.u0;
      for (let j = 0; j < n; j++) {
        const resto = n - 1 - j, meio = ant + (pl.u1 - ant) / (resto + 1);
        const min = Math.max(ant + 1.6 / dur, pl.u1 - resto * PLANO_MAX / dur), max = Math.min(ant + PLANO_MAX / dur, pl.u1 - resto * 1.6 / dur);
        const fim = resto ? deixas.filter(x => x >= min && x <= max).sort((a, b) => Math.abs(a - meio) - Math.abs(b - meio))[0] ?? clamp(meio, min, max) : pl.u1;
        // o mapa só aproxima (o desenho continua virado para o mesmo lado)
        const lado = (k + j) % 2 ? 1 : -1, [a, b] = pl.c || tm.c, v = q => mapa ? [q[0], q[1] - 6, q[2] * (j % 2 ? .66 : 1)] : [q[0] + 28 * lado, q[1] + 7, q[2] * (j % 2 ? (q[2] < 3.2 ? 1.3 : .72) : 1.12)];   // plano já perto abre em vez de fechar
        // segue o personagem (al 'a'): o corte vira outro tipo de câmera, não só outro ângulo de 3ª pessoa
        const al = pl.al || tm.al, segue = !al || al === 'a' || al[0] === 'a', briga = tm.z?.some(z => z.linha), anda = /walk|run|sneak/.test(tm.a?.segs?.[0]?.clip || '');
        const outros = briga ? ['alta', 'lado', 'rasante'] : anda ? ['olhos', 'ombro', 'rasante', 'alta'] : ['detalhe', 'rasante', 'ombro', 'alta', 'baixa'];
        const vario = j && !mapa && tm.a && segue ? outros.filter(t => t !== 'olhos' || tm.l === 'rua')[(k + j) % (outros.length - (tm.l === 'rua' ? 0 : outros.includes('olhos') ? 1 : 0))] : null;
        saida.push(j ? { u0: ant, u1: fim, tipo: mapa ? 'mapa' : vario || 'escrito', c: [v(a), v(b)], al } : { ...pl, u1: fim });
        ant = fim;
      }
      return saida;
    });
  });

  // quem anda não fica preso no centro do quadro (virava esteira: pernas mexendo e o mundo parado): a câmera segue o meio do caminho e só parte dele
  const comPasso = (ator, meio, meia) => { if (!ator || !meio || meia < .5) return ator; const f = Math.max(.35, 1 - 1.2 / meia); return { ...ator, p: meio.clone().lerp(ator.p, f) }; };
  const pede = (tm, pl, ul, u, ator, cab, k, ajuste) => { tm._ator = ator && pl.meio ? comPasso(ator, pl.meio, pl.meia) : ator; const e = sm(ul * .9 + .05), v = pl.c || pl.al ? Object.assign(Object.create(tm), { c: pl.c || tm.c, al: pl.al || tm.al, _ator: tm._ator }) : tm, r = pl.tipo === 'escrito' ? PLANOS.tomada(v, ul) : PLANOS[pl.tipo](v, u, e, ator, cab, k); r.az += (ul - .5) * 2.5 * (k % 2 ? 1 : -1) + ajuste.az; r.dist *= r.primeira ? 1 : (1.025 - .05 * e) * (r.perto ? 1 : afasta(tm));   // nenhum plano parado: avança devagar; com ele em cena, mais aberto
    r.el = Math.min(75, r.el + ajuste.el); r.dist *= ajuste.d; r.olho = esfera(r.alvo, r.az, r.el, r.dist); return r; };
  const AZ = [0, 22, -22, 45, -45], VOLTA = [70, -70, 105, -105, 150, -150, 180], EL = [0, 8, 17, 28];
  // CASA FECHADA (30/12, Klistro: "parede invisível, falta teto visto por fora"): no mapa marcado `fechada`, parede não some.
  // Por fora a câmera fica do lado de fora, sem parede no meio; dentro, ela entra no cômodo, abaixo do teto.
  const casaDe = (m, p) => (m.casas || []).find(c => p.x > c.x0 && p.x < c.x1 && p.z > c.z0 && p.z < c.z1) || null;
  const atravessa = (l, a, b) => paredes[l].some(w => { const t = cruza([a.x, a.z], [b.x, b.z], w.a, w.b, 0); return t >= 0 && t <= .98; });
  const distSeg = (p, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((p.x - a[0]) * dx + (p.z - a[1]) * dz) / (dx * dx + dz * dz || 1)); return Math.hypot(p.x - a[0] - dx * t, p.z - a[1] - dz * t); };
  const casaLivre = (tm, m, r) => { const dentro = casaDe(m, r.alvo), olho = casaDe(m, r.olho);
    if (dentro) { if (olho !== dentro || paredes[tm.l].some(w => distSeg(r.olho, w.a, w.b) < .35)) return false;
      // nem pelo vão da porta: três olhares (meio e 0,9 m para cada lado do assunto) sem parede, senão a moldura toma o quadro
      const dx = r.alvo.x - r.olho.x, dz = r.alvo.z - r.olho.z, n = Math.hypot(dx, dz) || 1, rx = -dz / n, rz = dx / n;
      return [-.9, 0, .9].every(o => !atravessa(tm.l, r.olho, { x: r.alvo.x + rx * o, z: r.alvo.z + rz * o })); }
    return !olho && !atravessa(tm.l, r.olho, r.alvo); };
  // primeiro ângulo livre (sem peça nem árvore na frente) no começo, meio e fim do plano
  function ajusta(tm, pl, k, i, amostras) {
    const chave = k + ':' + i; if (cache.has(chave)) return cache.get(chave);
    if (pl.tipo === 'mapa' || pl.tipo === 'olhos') { const livre = { az: 0, el: 0, d: 1 }; cache.set(chave, livre); return livre; }
    const m = L[tm.l]; let achou = null;
    // 2º e 3º planos tentam primeiro o ajuste do 1º (sem pular de lado); dar a volta no assunto é o último recurso
    const antes = i > 0 && cache.get(k + ':0'), cand = antes ? [antes] : [];
    for (const d of [1, .78]) for (const el of EL) for (const az of AZ) cand.push({ az, el, d });
    for (const d of [1, .78, .62]) for (const el of EL) for (const az of VOLTA) cand.push({ az, el, d });
    if (m.casas) for (const d of [.62, .5, .4]) for (const el of [0, -6, 8]) for (const az of [...AZ, ...VOLTA]) cand.push({ az, el, d });
    for (const aj of cand) {
      const ok = amostras.every(a => { const r = pede(tm, pl, a.ul, a.u, a.ator, a.cab, k, aj); if (m.casas) { fecha(m, r); if (!casaLivre(tm, m, r)) return false; } return !tapadoPorArvore(m, r.olho, r.alvo) && !tapadoPorPeca(m, r.olho, r.alvo); });
      if (ok) { achou = aj; break; }
    }
    if (!achou) { achou = { az: 0, el: 20, d: .8 }; console.warn('longo: sem ângulo livre', chave, pl.tipo); }
    cache.set(chave, achou); return achou;
  }
  // dentro da casa: abaixo do teto e, mais perto, lente mais aberta
  function fecha(m, r) { if (!casaDe(m, r.alvo)) return; r.olho.y = Math.min(r.olho.y, 2.3); const d = r.olho.distanceTo(r.alvo); if (d < 2.8) r.fov = Math.min(60, r.fov * (1 + (2.8 - d) * .22)); }
  // paredes entre o olho e o alvo saem (parede móvel)
  const cruza = (p, q, a, b, folga = .3) => { const d = (q[0] - p[0]) * (b[1] - a[1]) - (q[1] - p[1]) * (b[0] - a[0]); if (Math.abs(d) < 1e-6) return -1;
    const t = ((a[0] - p[0]) * (b[1] - a[1]) - (a[1] - p[1]) * (b[0] - a[0])) / d, s = ((a[0] - p[0]) * (q[1] - p[1]) - (a[1] - p[1]) * (q[0] - p[0])) / d;
    return t >= 0 && t <= 1.02 && s >= -folga && s <= 1 + folga ? t : -1; };
  function cortaParedes(l, vistas) {
    for (const w of paredes[l]) {
      const sai = vistas.some(({ olho, alvo }) => { const dx = alvo.x - olho.x, dz = alvo.z - olho.z, n = Math.hypot(dx, dz) || 1, rx = -dz / n, rz = dx / n;
        const mx = (w.a[0] + w.b[0]) / 2, mz = (w.a[1] + w.b[1]) / 2; if (Math.hypot(mx - olho.x, mz - olho.z) < .9) return true;
        return [-1.5, -.75, 0, .75, 1.5].some(o => { const t = cruza([olho.x + rx * o * .4, olho.z + rz * o * .4], [alvo.x + rx * o, alvo.z + rz * o], w.a, w.b); return t >= 0 && lerp(olho.y, alvo.y, t) < 3.1; }); });
      w.vis.visible = !sai; if (w.sol) w.sol.visible = !sai; for (const o of w.presos) o.visible = !sai;
    }
  }
  // LM08 (29/12): a modal nunca por cima do personagem. O quadro anda para o lado o que faltar para o corpo sair de trás do painel,
  // um valor só por plano (sem tremer), sem empurrar o personagem para fora da direita. base = deslocamento que o motor já dá.
  const desvios = new Map(), olheiro = new THREE.PerspectiveCamera(40, 16 / 9, .05, 500);
  function desvio(chave, vistas, amostras, base, { borda = 590, alto: teto = 660 } = {}, direita = null) {
    let esq = 1e9, dir = -1e9;
    vistas.forEach((r, j) => {
      const a = amostras[j].ator; if (!a) return;
      olheiro.fov = r.fov; olheiro.position.copy(r.olho); olheiro.lookAt(r.alvo); olheiro.updateProjectionMatrix(); olheiro.updateMatrixWorld(true);
      const lado = new THREE.Vector3(1, 0, 0).applyQuaternion(olheiro.quaternion).multiplyScalar(.45), alto = a.alturaCab + .2;   // .45: a mochila passa do ombro
      for (const y of [.1, alto * .35, alto * .65, alto]) for (const q of [-1, 0, 1]) {
        const v = V(a.p.x, y, a.p.z).addScaledVector(lado, q);
        if (v.clone().applyMatrix4(olheiro.matrixWorldInverse).z > -.2) continue;   // atrás da câmera
        v.project(olheiro); const px = (v.x + 1) * 960 + base, py = (1 - v.y) * 540;
        if (py < 0 || py > 1080) continue;
        dir = Math.max(dir, px); if (py < teto) esq = Math.min(esq, px);
      }
    });
    let d = clamp(Math.min(borda - esq, Math.max(2200 - dir, 320)), 0, 640);   // 320: no plano fechado ele já passa da borda e ainda assim sai de trás da ficha
    // selo do item à direita (selos.js): o personagem também não fica atrás dele; espremido entre os dois, fica no meio
    if (direita != null && dir > direita) { const preciso = base || borda > 0 ? borda - esq : -1e9, folga = direita - dir; d = Math.min(Math.max(d, 0), folga); if (d < preciso) d = (preciso + folga) / 2; d = clamp(d, -520, 640); }
    desvios.set(chave, Math.round(d)); return borda - esq;   // quanto precisaria andar para sair de trás do painel
  }
  return {
    planos,
    planos,
    // a câmera do meio do primeiro plano, sem efeito nenhum: para quem precisa saber o que vai aparecer no quadro (bichos)
    vista(k, atorEm) {
      const tm = TOM[k], pl = planos[k]?.[0]; if (!pl) return null;
      if (pl.meio === undefined) { const a = atorEm(pl.u0), b = atorEm(pl.u1), m = atorEm((pl.u0 + pl.u1) / 2); pl.meio = m?.p ? m.p.clone() : null; pl.meia = a?.p && b?.p ? a.p.distanceTo(b.p) / 2 : 0; }
      const amostras = [0, .5, 1].map(x => { const uu = lerp(pl.u0, pl.u1, x), at = atorEm(uu); return { ul: x, u: uu, ator: at, cab: at ? V(at.p.x, at.alturaCab, at.p.z) : null }; });
      const aj = ajusta(tm, pl, k, 0, amostras), a = amostras[1];
      return pede(tm, pl, a.ul, a.u, a.ator, a.cab, k, aj);
    },
    // ator(u) devolve a posição/rumo do personagem numa fração da tomada (para escolher o ângulo)
    enquadra({ k, u, t, atorEm, ator, cab, painel = 0, caixa = null, direita = null }) {
      const tm = TOM[k], lista = planos[k]; let i = 0; while (i + 1 < lista.length && u >= lista[i].u1) i++;
      const pl = lista[i], ul = clamp((u - pl.u0) / (pl.u1 - pl.u0));
      if (pl.meio === undefined) { const a = atorEm(pl.u0), b = atorEm(pl.u1), m = atorEm((pl.u0 + pl.u1) / 2); pl.meio = m?.p ? m.p.clone() : null; pl.meia = a?.p && b?.p ? a.p.distanceTo(b.p) / 2 : 0; }
      // nove instantes: com cinco, um carro passava entre a câmera e ele sem ser visto
      const amostras = [0, .125, .25, .375, .5, .625, .75, .875, 1].map(x => { const uu = lerp(pl.u0, pl.u1, x), at = atorEm(uu); return { ul: x, u: uu, ator: at, cab: at ? V(at.p.x, at.alturaCab, at.p.z) : null }; });
      const aj = ajusta(tm, pl, k, i, amostras);
      const vistas = amostras.map(a => pede(tm, pl, a.ul, a.u, a.ator, a.cab, k, aj));
      const m = L[tm.l];
      if (pl.tipo === 'mapa') this.repoe(tm.l); else if (m.casas) { vistas.forEach(q => fecha(m, q)); if (vistas.every(q => casaLivre(tm, m, q))) this.repoe(tm.l); else cortaParedes(tm.l, vistas); } else cortaParedes(tm.l, vistas);
      // a câmera segue a média de meio segundo do personagem: tranco de clipe não sacode o quadro
      let liso = ator; if (ator?.p) { const du = .25 / Math.max(.6, durDe(k)), viz = [atorEm(clamp(u - du)), ator, atorEm(clamp(u + du))].filter(x => x?.p);
        liso = { ...ator, p: viz.reduce((m, x) => m.add(x.p), V(0, 0, 0)).multiplyScalar(1 / viz.length) }; }
      const r = pede(tm, pl, ul, u, liso, cab, k, aj); if (L[tm.l].casas) fecha(L[tm.l], r);
      const lim = direita ? direita(pl.u0, pl.u1) : null;
      if ((painel || caixa || lim != null) && !desvios.has(k + ':' + i)) { const am = [0, .25, .5, .75, 1].map(x => { const uu = lerp(pl.u0, pl.u1, x), at = atorEm(uu); return { ul: x, u: uu, ator: at, cab: at ? V(at.p.x, at.alturaCab, at.p.z) : null }; });
        const precisa = desvio(k + ':' + i, am.map(a => pede(tm, pl, a.ul, a.u, a.ator, a.cab, k, aj)), am, painel, caixa || (painel ? undefined : { borda: -1e9 }), lim);
        // o segundo ângulo joga o personagem para trás do painel e não há como afastar: o plano volta à câmera da tomada
        if (precisa > 660 && pl.tipo === 'escrito' && pl.c !== tm.c) { pl.c = tm.c; cache.delete(k + ':' + i); desvios.delete(k + ':' + i); return this.enquadra({ k, u, t, atorEm, ator, cab, painel, caixa, direita }); } }
      r.desvia = desvios.get(k + ':' + i) || 0;
      // câmera na mão só onde há briga; no resto é câmera de tripé com um respiro que mal se vê
      const amp = Math.min(.012, r.dist * .0009) * Math.min(1.6, tm.tremor || 1) * (tm.z && tm.impactos ? 1 : .3);
      r.olho.x += (Math.sin(t * .93) + Math.sin(t * 1.9) * .35) * amp; r.olho.y += Math.sin(t * 1.27 + 1) * amp * .6; r.olho.z += Math.cos(t * .71) * amp;
      // a cabeça não sai do quadro quando ele levanta: a câmera sobe o olhar e abre um pouco. Um valor só por plano (sem zoom pulsando)
      let sobe = 0, tgf = 0, prof = 0;
      vistas.forEach((q, j) => { const c = amostras[j].cab; if (!c || Math.hypot(c.x - q.alvo.x, c.z - q.alvo.z) >= 3.6) return;
        const f = q.alvo.clone().sub(q.olho).normalize(), dir = new THREE.Vector3().crossVectors(f, V(0, 1, 0)).normalize(), cima = new THREE.Vector3().crossVectors(dir, f);
        const v = c.clone().add(V(0, .3, 0)).sub(q.olho), p = v.dot(f), tg = Math.tan(q.fov * D2R / 2), y = v.dot(cima) / Math.max(.2, p) / tg;
        const sobra = clamp(y - .86, 0, 1.5) * (1 - sm((y - 3.2) / .9)); if (sobra > sobe && p > .2) { sobe = sobra; tgf = tg; prof = p; } });
      if (sobe > 0) { r.alvo.y += sobe * tgf * prof * .9; r.fov *= 1 + sobe * .3; }
      return r;
    },
    // esquece o que foi enquadrado (a calibração do golpe move gente antes do primeiro quadro)
    limpa() { cache.clear(); desvios.clear(); for (const l of planos) for (const p of l || []) { delete p.meio; delete p.meia; } },
    // todas as paredes de volta (fotos aéreas)
    repoe(l) { for (const w of paredes[l]) { w.vis.visible = true; if (w.sol) w.sol.visible = true; for (const o of w.presos) o.visible = true; } },
  };
}

// ---------- bichos: comem, olham, andam um pouco (galinhas) ----------
export function viveBichos(PZ, m, f, t) {
  const tem = n => !!PZ.MODELS.clips[n];
  for (const b of m.bichos) {
    const ave = /hen|rooster|chick|turkey/.test(b.esp), ciclo = ave ? 6.5 : 9, fase = (t + b.fase) % ciclo, volta = Math.floor((t + b.fase) / ciclo);
    let clip = b.clip;
    if (ave && tem(b.esp + '_walk')) {
      const ang = i => b.fase * 7 + i * 2.1, ponto = i => [b.x + Math.cos(ang(i)) * .55, b.z + Math.sin(ang(i)) * .55], A = ponto(volta), B = ponto(volta + 1), dur = 2.2;
      if (fase < dur) { const q = sm(fase / dur); b.o.position.set(lerp(A[0], B[0], q), 0, lerp(A[1], B[1], q)); b.o.rotation.y = Math.atan2(B[0] - A[0], B[1] - A[1]); clip = b.esp + '_walk'; }
      else { b.o.position.set(B[0], 0, B[1]); b.o.rotation.y = Math.atan2(B[0] - A[0], B[1] - A[1]) + Math.sin(t * .7 + b.fase) * .4; if (tem(b.esp + '_eat') && fase > 3) clip = b.esp + '_eat'; }
    } else { const alt = volta % 3; if (alt === 1 && tem(b.esp + '_eat')) clip = b.esp + '_eat'; else if (alt === 2 && tem(b.esp + '_idle2')) clip = b.esp + '_idle2'; }
    if (tem(clip)) PZ.animalClip(b.o, clip, f * .8 + b.fase * 30, true);
  }
}
