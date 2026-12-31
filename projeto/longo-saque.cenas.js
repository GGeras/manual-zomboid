// "A saída para saquear" — capítulos 3 (a arma) e 6 (a porta) refeitos (v10, 29/12, Klistro): cada fala é uma cena encadeada, com lugar variado.
// O que ele faz segue o roteiro: pega, testa, corta, acerta, força, bate, dá a volta, entra, fecha, saqueia, anota e guarda.
import { THREE, PZ, scene, sombras, umaLuz, P, PROPS, poe, fixo, COR } from './longo/motor.js';
import { glass } from './engine.js';
import { coreo } from './longo/luta.js';
import { lembra } from './longo/vivo.js';

const { R: VM, V: VD, A, B, Az } = COR;
const PI = Math.PI, LESTE = PI / 2, OESTE = -PI / 2, NORTE = PI, SUL = 0;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const k = (icone, rotulo, valor, cor = B, m = .3) => [icone, rotulo, valor, cor, m];
const RU = o => ({ l: 'rua', h: 16.5, ...o }), G = o => ({ l: 'garagem', h: 10, ...o }), PO = o => ({ l: 'portao', h: 16.8, ...o }), S = o => ({ l: 'casaSuburbio', h: 9, z: [], ...o });
const seg = (em, clip, o = {}) => ({ em, clip, loop: /idle|walk|run|loot|breath|claw|chop/.test(clip), mistura: .25, ...o });
const anda = (em, de, para, v = 1.25, o = {}) => ({ em, clip: o.clip || 's_walk', loop: 1, de, para, anda: v, mistura: .2, ...o });
// planos: [tipo, fim (fração), c?, al?] — tipo 'escrito' usa c; os de cinema (desce, grua, heroi, rosto, detalhe, topo) partem de c
const cam = (c, al, ...planos) => ({ c, al, planos: planos.map(([tipo, ate = 1, c2, al2]) => ({ ate, tipo, c: c2 || c, al: al2 || al })) });
const zumbi = (...segs) => ({ linha: segs });
// vidraça e travessas do buraco da janela somem a partir de `em`; restauraJanelas() devolve tudo a cada quadro
const JANELAS = new Map();
function janela(i) {
  if (JANELAS.has(i)) return JANELAS.get(i);
  const alvo = P('casaSuburbio', i, 10.5), v = new THREE.Vector3(); let pecas = null;
  scene.traverse(o => { if (pecas || !/^parede_/.test(o.userData.uid || '')) return; o.getWorldPosition(v); if (Math.hypot(v.x - (alvo.x - .5), v.z - alvo.z) > .05) return;
    const l = o.children.filter(c => c.geometry?.type === 'PlaneGeometry' || (c.geometry?.parameters?.width === .03 && c.geometry.parameters.height === 1.0) || (c.geometry?.parameters?.width === .62 && c.geometry.parameters.height === .03)); if (l.length) pecas = l; });
  if (pecas) JANELAS.set(i, pecas); return pecas || [];
}
const quebra = (i, em) => ({ s }) => { if (s >= em) for (const o of janela(i)) o.visible = false; };
export const restauraJanelas = () => { for (const l of JANELAS.values()) for (const o of l) o.visible = true; };
// porta que cede: tomba para dentro pela soleira
const derruba = (chave, em) => ({ s }) => { const o = PROPS[chave]; if (!o) return; const b = lembra(o), q = sm((s - em) / .45); o.rotation.order = 'YXZ'; o.rotation.x = -(Math.cos(o.rotation.y) >= 0 ? 1 : -1) * q * 1.5; o.position.y = b.p.y + .012 * q; o.position.x = b.p.x - .8 * q; };
// zumbi parado que ouve: vira para o barulho e vem (quando = 99: está fora do raio e não ouve)
const alerta = (de, fonte, quando, anda_ = 'z_walk') => { const d = Math.hypot(fonte[0] - de[0], fonte[1] - de[1]), m = [de[0] + (fonte[0] - de[0]) / d * 4.5, de[1] + (fonte[1] - de[1]) / d * 4.5];
  return { linha: [{ em: 0, clip: 'z_idle', loop: 1, de, ry: Math.atan2(de[0] - fonte[0], de[1] - fonte[1]) + .7 }, { em: quando, clip: 'z_idle', loop: 1, olha: fonte, mistura: .45 }, anda(quando + .7, undefined, m, 1.0, { clip: anda_ })] }; };
const some = (em, ...chaves) => ({ s }) => { if (s >= em) for (const c of chaves) if (PROPS[c]) PROPS[c].visible = false; };
const junta = (...fs) => o => fs.forEach(f => f(o));

// ---------- portas, vidro e itens que voam ----------
const abre = (chave, ang, em, dur = .45, de = 0) => ({ s }) => { const o = PROPS[chave]; if (!o) return; const b = lembra(o), a = de + (ang - de) * sm((s - em) / dur);
  o.position.x = b.p.x - .49 + .49 * Math.cos(a); o.position.z = b.p.z - .49 * Math.sin(a); o.rotation.y = a; };
// a porta leva o tranco de cada golpe e volta (não abre)
const treme = (chave, quando, f = 1) => ({ s }) => { const o = PROPS[chave]; if (!o) return; const b = lembra(o); let a = 0;
  for (const t of quando) { const d = s - t; if (d >= 0 && d < .45) a += Math.sin(d * 42) * .07 * f * (1 - d / .45) ** 2; }
  o.position.z = b.p.z - Math.abs(a) * .5; o.rotation.y = b.r.y + a * .35; };
const vidro = (i, j, em, semente = 3) => ({ s, l }) => { if (s < em) return; const p = P(l, i, j, 1.55); glass(p.x, p.y, p.z, (s - em) * 30, 22, semente, PI); glass(p.x, p.y - .35, p.z, (s - em) * 30 - 2, 12, semente + 7, PI); };
// os itens saem da mesa e vão para a mochila nas costas dele
const paraMochila = (chaves, ini, passo, dur = .6) => ({ tm, l, s }) => { const a = tm.a(l, s); const boca = new THREE.Vector3(a.p.x - Math.sin(a.ry) * .28, 1.25, a.p.z - Math.cos(a.ry) * .28);
  chaves.forEach((c, i) => { const o = PROPS[c], t = ini + i * passo; if (!o || s < t) return; const b = lembra(o), q = sm((s - t) / dur); o.userData.voando = true;
    if (q >= 1) { o.visible = false; return; }
    o.position.lerpVectors(b.p, boca, q); const lado = Math.sin(q * PI); o.position.x += Math.cos(a.ry) * .48 * lado; o.position.z -= Math.sin(a.ry) * .48 * lado; o.position.y += lado * .6; o.rotation.set(b.r.x + q * 2.6, b.r.y + q * 4, b.r.z); o.scale.copy(b.s).multiplyScalar(1 - .45 * q * q); }); };

const MESA = [10.5, 12.6], TMESA = .8;
const MESA_CASA = [['c6lata', 'canclosedsoup', 8.8, 18.05], ['c6milho', 'canclosedcorn', 9.15, 17.95], ['c6agua', 'waterbottlefull', 9.55, 18.1], ['c6kit', 'firstaidkit_camping', 9.95, 17.95], ['c6cereal', 'cereal', 9.3, 18.18]];

// objetos e portas que só estas cenas usam (chamar depois de monta())
export function montaCenas() {
  // porta dos fundos: mesma folha da porta da frente
  const porta = PROPS.porta.clone(); porta.position.copy(P('casaSuburbio', 9, 20.5)); porta.visible = false; scene.add(porta); fixo('porta3', porta, .2);
  MESA_CASA.forEach(([chave, n, i, j]) => poe(chave, n, 'casaSuburbio', i, j, { y: .74 }));
  poe('sacChao', 'plasticbag_ground', 'portao', 10.5, 14.25, { ry: .6 });
}
export const CLIPES_CENAS = ['s_idleleveropenmid', 's_idleleveropenhigh', 's_idleleveropenlow', 's_windowsmash', 's_climbwindowstart', 's_climbwindowend', 'z_walk2', 'z_walk3', 's_walk', 's_run', 's_idle', 's_idlebat', 's_idleaimbat', 's_walkbwdaimbat', 's_walkbwdnoaim1hand', 's_attackbat', 's_attack2h', 's_attackfloorbat', 's_shove', 's_lootmid', 's_lootlow', 's_loothigh',
  's_idlechopdowntree', 's_idle2h_heavyext01', 's_emoteheavybreathing', 's_emotebentdouble', 's_emotewipebrow', 's_emoteno', 's_thumbsup', 's_emoteyes', 's_emoteshrug', 's_emoteundecided',
  's_emotepainleftarm', 's_emotespooked', 's_idlecraftweapon2h', 's_idlewritejournal', 'z_walk', 'z_idle', 'z_doorclaw', 'z_doorshoulder', 'z_door', 'z_staggerbackfall', 'z_hitreact_headright', 'z_hitreact_flooronback'];

// ---------- abertura: um lugar por passo (30/12, Klistro: "melhore o início"; "falta variação de cenário") ----------
const BANCADA = ['peca', 'machado', 'lenha', 'katana', 'marreta'];
export const PREVIA = {
  arma: () => G({ a: coreo([seg(0, 's_lootmid', { de: [10.5, 11.75], ry: SUL, quadro: 26 }), seg(.2, 's_idleaimbat', { ry: .55, mao: 'peca', mistura: .12 }), seg(.4, 's_attackbat', { mistura: .1 })], {}),
    p: BANCADA, vivo: some(.2, 'peca'), ...cam([[32, 14, 3.0], [18, 10, 2.6]], ['a', 1.05], ['escrito', 1]) }),
  porta: () => S({ a: coreo([anda(0, [13, 9.0], [13, 9.65], 1.7, { ry: SUL, clip: 's_run' }), seg(.4, 's_shove', { mistura: .06 })], {}),
    p: ['porta'], vivo: treme(porta, [.65], 1.6), ...cam([[238, 12, 3.6], [250, 10, 3.2]], ['a', 1.05], ['escrito', 1]) }),
  volta: () => PO({ h: 17.8, ceu: 'entardecer', a: coreo([anda(0, [13, 16.6], [13, 13.6], 1.5)], {}),
    ...cam([[164, 10, 4.6], [176, 8, 3.8]], ['a', 1.0], ['escrito', 1]) }),
};

// ---------- CAPÍTULO 3 — a arma (falas 39 a 51) ----------
export const CAP3 = [
  // 39: entra na oficina e passa a mão pelas armas na bancada (o mapa do capítulo cobre os primeiros 3 s)
  G({ a: coreo([anda(2.2, [13.6, 14.6], [12.3, 11.9], 1.5), anda(3.6, undefined, [10.5, 11.75], 1.3), seg(5.1, 's_lootmid', { ry: SUL })], { reage: 1 }), p: ['peca', 'machado', 'lenha', 'katana', 'marreta'],
    aponta: [['peca', 'PÉ DE CABRA', 'fôlego 2', .55], ['machado', 'BOMBEIRO', 'fôlego 3', .64], ['lenha', 'PARA LENHA', 'fôlego 9', .73], ['marreta', 'MARRETA', 'fôlego 24', .82]], n: [k('Item_Crowbar', 'O QUE VAI NA MÃO', 'Arma é peso e fôlego', A, .5)],
    ...cam([[18, 40, 3.8], [4, 38, 3.2]], [[10.5, .85, 12.45]], ['desce', 1]) }),
  // 40: pega o Pé de Cabra, testa a pegada e um golpe no ar
  G({ a: coreo([seg(0, 's_lootmid', { de: [10.5, 11.75], ry: SUL, quadro: 24 }), seg(.9, 's_idleaimbat', { ry: .55, mao: 'peca' }), seg(2.2, 's_attackbat', { mistura: .15 })], {}),
    p: ['peca', 'machado', 'lenha', 'katana', 'marreta'], vivo: some(.9, 'peca'), n: [k('Item_Crowbar', 'PÉ DE CABRA', 'A escolha de quem vai longe', VD, .3)],
    ...cam([[24, 34, 3.7], [10, 32, 3.3]], [[10.5, .95, 12.2]], ['escrito', .48], ['detalhe', .74], ['heroi', 1]) }),
  // 41: no quintal, um zumbi chega pelo portão: dois golpes certeiros
  PO({ h: 16.8, a: coreo([seg(0, 's_idlebat', { de: [10.6, 15.2], ry: LESTE }), seg(1.15, 's_attackbat', { mistura: .12 }), seg(2.7, 's_attackbat', { mistura: .15 }), anda(3.15, undefined, [12.3, 16.1], 2.4), seg(3.75, 's_attackfloorbat', { ry: NORTE, mistura: .2 }), anda(5.0, undefined, [10.3, 16.25], .9, { clip: 's_walkbwdaimbat', ry: LESTE })], { mao: 'peca' }),
    z: [zumbi(anda(0, [13.0, 15.2], [11.55, 15.2], .95, { clip: 'z_walk', ry: OESTE }), { em: 1.42, clip: 'z_hitreact_headright', mistura: .08 }, anda(2.3, undefined, [11.4, 15.2], .5, { clip: 'z_walk', ry: OESTE }), { em: 2.97, clip: 'z_staggerbackfall', raiz: true, mistura: .1 }, { em: 4.07, clip: 'z_hitreact_flooronback', mistura: .08 })],
    impactos: [[1.42, 11.6, 15.2, 1.6], [2.97, 11.5, 15.2, 1.55], [4.07, 12.2, 15.2, .2]], g: ['1.050', 'GOLPES EM MÉDIA, SEM TREINO', VD, .55, 'Item_Crowbar'],
    ...cam([[14, 12, 4.6], [-8, 12, 4.0]], ['a', .95], ['heroi', .5], ['grua', 1]) }),
  // 42: o Machado de Bombeiro corta a árvore; no fim ele confere a cabeça do machado
  PO({ h: 16.8, a: coreo([anda(0, [6.4, 16.4], [3.55, 17.0], 1.3), seg(2.3, 's_idlechopdowntree', { ry: OESTE, mistura: .3 }), seg(5.6, 's_idle2h_heavyext01', { ry: .35, mistura: .4 })], { mao: 'machado', reage: 1 }),
    z: [], n: [k('Item_Axe', 'MACHADO DE BOMBEIRO', 'Cabo: ~455 · a cabeça gasta', A, .25)],
    ...cam([[30, 14, 4.4], [10, 12, 3.6]], ['a', 1.0], ['escrito', .38], ['heroi', .7], ['detalhe', 1]) }),
  // 43: a katana derruba um e ele olha a lâmina
  PO({ h: 17.6, ceu: 'entardecer', a: coreo([seg(0, 's_idlebat', { de: [16.6, 15.4], ry: OESTE }), seg(.9, 's_attackbat', { mistura: .12 }), seg(2.3, 's_idleaimbat', { ry: .5, loop: true, mistura: .35 })], { mao: 'katana' }),
    z: [zumbi(anda(0, [14.8, 15.4], [15.72, 15.4], 1.0, { clip: 'z_walk', ry: LESTE }), { em: 1.17, clip: 'z_staggerbackfall', raiz: true, mistura: .08 })], impactos: [[1.17, 15.75, 15.4, 1.6]],
    n: [k('Item_Katana', 'KATANA', 'Só 150', VM, .35)],
    ...cam([[-10, 12, 4.6], [4, 10, 4.2]], [[15.45, 1.0, 15.4]], ['escrito', .55], ['rosto', 1]) }),
  // 44: a marreta: dois golpes pesados e ele se curva, sem fôlego
  RU({ a: coreo([seg(0, 's_idlebat', { de: [10.6, 22.8], ry: LESTE }), seg(.3, 's_attack2h', { mistura: .15 }), anda(1.7, [10.6, 22.8], [11.9, 23.75], 1.6), seg(2.85, 's_attackfloorbat', { ry: NORTE, mistura: .2 }), seg(4.3, 's_emotebentdouble', { mistura: .3 }), seg(5.4, 's_emoteheavybreathing', { loop: true, mistura: .3 })], { mao: 'marreta' }),
    z: [zumbi(anda(0, [12.7, 22.8], [11.6, 22.8], 1.0, { clip: 'z_walk', ry: OESTE }), { em: 1.0, clip: 'z_staggerbackfall', raiz: true, mistura: .08 }, { em: 3.25, clip: 'z_hitreact_flooronback', mistura: .08 })],
    impactos: [[1.0, 11.65, 22.8, 1.55], [3.25, 12.05, 22.8, .2]], g: ['12×', 'A MARRETA CANSA MAIS QUE O PÉ DE CABRA', VM, .5, 'Item_Sledgehamer'],
    ...cam([[36, 10, 4.2], [14, 10, 3.6]], ['a', .95], ['heroi', .42], ['topo', .7], ['escrito', 1, [[-70, 14, 3.6], [-52, 12, 3.2]], ['a', .85]]) }),
  // 45: o machado para lenha no caído e o suor na testa
  RU({ a: coreo([seg(0, 's_idlebat', { de: [12.3, 23.75], ry: NORTE }), seg(.3, 's_attackfloorbat', { mistura: .12 }), seg(1.8, 's_attackfloorbat', { mistura: .15 }), seg(3.4, 's_emotewipebrow', { ry: .3, mistura: .3 }), anda(5.0, undefined, [13.6, 24.2], .9)], { mao: 'lenha', reage: 1 }),
    z: [zumbi({ em: 0, clip: 'z_staggerbackfall', quadro: 50, de: [12, 22.8], ry: LESTE }, { em: .7, clip: 'z_hitreact_flooronback', mistura: .08 }, { em: 2.2, clip: 'z_hitreact_flooronback', mistura: .08 })],
    impactos: [[.7, 12.3, 22.8, .2], [2.2, 12.3, 22.8, .2]], n: [k('Item_WoodAxe', 'MACHADO PARA LENHA', 'Cansa 3× o de Bombeiro', VM, .35)],
    ...cam([[-92, 20, 4.4], [-112, 16, 3.8]], ['a', .9], ['escrito', 1]) }),
  // 46: o Pé de Cabra pede as duas mãos
  G({ p: ['machado', 'lenha', 'katana', 'marreta'], ja: ['machado', 'lenha', 'katana', 'marreta'], a: coreo([anda(0, [12.6, 13.0], [11.0, 14.15], 1.2), seg(1.5, 's_idleaimbat', { ry: .25, mistura: .3 }), seg(3.0, 's_attackbat', { mistura: .2 })], { mao: 'peca' }),
    n: [k('Item_Crowbar', 'ARMA DE DUAS MÃOS', 'Deixe as duas livres', A, .4)],
    ...cam([[18, 12, 3.2], [-6, 10, 2.7]], ['a', 1.05], ['escrito', .45], ['detalhe', 1]) }),
  // 47: com a sacola na outra mão o golpe sai fraco e o zumbi continua vindo
  PO({ h: 16.8, a: coreo([seg(0, 's_idlebat', { de: [10.6, 14.8], ry: LESTE }), seg(1.0, 's_attackbat', { vel: .7, mistura: .2 }), anda(2.4, undefined, [9.7, 14.8], .9, { clip: 's_walkbwdaimbat', ry: LESTE }), seg(3.7, 's_shove', { mistura: .15 })], { mao: ['peca', 'sacola'] }),
    z: [zumbi(anda(0, [13.2, 14.8], [11.6, 14.8], 1.1, { clip: 'z_walk', ry: OESTE }), { em: 1.55, clip: 'z_hitreact_headright', vel: 1.5, mistura: .1 }, anda(2.4, undefined, [11.0, 14.8], .55, { clip: 'z_walk', ry: OESTE }), { em: 3.3, clip: 'z_lunge', mistura: .25 }, { em: 4.0, clip: 'z_staggerback', raiz: true, mistura: .1 })],
    impactos: [[1.55, 11.55, 14.8, 1.6]], n: [k('Item_Crowbar', 'OUTRA MÃO OCUPADA', 'Dano cai pela metade ou mais', VM, .4)],
    ...cam([[8, 12, 4.2], [-16, 10, 3.6]], ['a', .95], ['heroi', .5], ['escrito', 1]) }),
  // 48: larga a sacola no chão, ergue a arma com as duas mãos e derruba
  PO({ h: 16.8, a: coreo([seg(0, 's_lootlow', { de: [10.6, 14.8], ry: .9, quadro: 6, mao: ['peca', 'sacola'] }), seg(.95, 's_idleaimbat', { ry: LESTE, mao: 'peca', mistura: .3 }), seg(2.0, 's_attackbat', { mistura: .1 }), anda(3.0, undefined, [11.2, 16.25], 2.4), anda(3.6, undefined, [12.35, 15.75], 2.4), seg(4.15, 's_attackfloorstamp_bat', { ry: NORTE, mistura: .2 }), anda(4.95, undefined, [12.35, 16.65], .9, { clip: 's_walkbwdaimbat', ry: NORTE, mistura: .25 })], { mao: ['peca', 'sacola'] }),
    p: ['sacChao'], vivo: ({ s }) => { if (s < .9 && PROPS.sacChao) PROPS.sacChao.visible = false; },
    z: [zumbi(anda(0, [12.6, 14.8], [11.55, 14.8], .5, { clip: 'z_walk', ry: OESTE }), { em: 2.27, clip: 'z_staggerbackfall', raiz: true, mistura: .1 }, { em: 4.7, clip: 'z_hitreact_flooronback', mistura: .08 })],
    impactos: [[2.27, 11.55, 14.8, 1.6], [4.7, 12.6, 14.8, .2]], n: [k('Item_Plasticbag', 'SACOLA × ARMA', 'Decida antes do combate', A, .5)],
    ...cam([[24, 16, 3.6], [-6, 14, 3.2]], ['a', .9], ['detalhe', .35], ['heroi', .7], ['grua', 1]) }),
  // 49: três juntos: dois golpes derrubam dois; o terceiro salta nele, leva o empurrão e cai no golpe seguinte (31/12, Klistro: "chega perto sem atacar")
  RU({ a: coreo([seg(0, 's_idlebat', { de: [11, 22.8], ry: LESTE }), seg(1.1, 's_attackbat', { mistura: .15 }), seg(2.2, 's_idleaimbat', { ry: 2.1 }), seg(2.5, 's_attackbat', { ry: 2.1, mistura: .15 }), seg(3.75, 's_shove', { ry: .8, mistura: .12 }), seg(4.55, 's_attackbat', { ry: .8, mistura: .12 }), seg(5.6, 's_emoteheavybreathing', { loop: true, mistura: .3 })], { mao: 'peca' }),
    z: [zumbi(anda(0, [13.2, 22.8], [12.0, 22.8], 1.0, { clip: 'z_walk', ry: OESTE }), { em: 1.37, clip: 'z_staggerbackfall', raiz: true, mistura: .1 }),
      zumbi(anda(0, [13.8, 20.6], [12.1, 22.0], .8, { clip: 'z_walk', olha: [11, 22.8] }), { em: 2.77, clip: 'z_staggerbackfall', raiz: true, mistura: .1, olha: [11, 22.8] }),
      zumbi(anda(0, [15.8, 24.2], [11.7, 23.45], 1.15, { clip: 'z_walk2', olha: [11, 22.8] }), { em: 3.65, clip: 'z_lunge', mistura: .2, olha: [11, 22.8] }, { em: 4.05, clip: 'z_staggerback', raiz: true, mistura: .08, olha: [11, 22.8] }, { em: 4.82, clip: 'z_staggerbackfall', raiz: true, mistura: .08, olha: [11, 22.8] })],
    impactos: [[1.37, 11.95, 22.8, 1.6], [2.77, 11.95, 22.05, 1.55], [4.05, 11.6, 23.3, 1.35], [4.82, 11.85, 23.5, 1.55]], n: [k('Item_DeadPerson_MaleZombie', 'PADRÃO APOCALIPSE', 'Um zumbi por golpe', VM, .5)],
    ...cam([[-20, 30, 6], [14, 26, 5]], ['a', .7], ['topo', .5], ['escrito', 1, [[-34, 18, 3.8], [-46, 14, 3.2]], ['a', .85]]) }),
  // 50: na bancada, a fita não entra no Pé de Cabra
  G({ a: coreo([anda(0, [11.9, 11.6], [10.5, 11.75], 1.1), seg(1.3, 's_lootmid', { ry: SUL }), seg(3.0, 's_emoteno', { ry: .3, mistura: .3 })], { mao: 'peca' }),
    p: ['fita', 'cola', 'machado', 'lenha', 'katana', 'marreta'], ja: ['machado', 'lenha', 'katana', 'marreta'], n: [k('Item_Crowbar', 'O PÉ DE CABRA', 'Não aceita fita nem cola', A, .4)],
    ...cam([[20, 44, 3.3], [4, 40, 2.8]], [[10.75, .85, 12.6]], ['escrito', .65], ['rosto', 1]) }),
  // 51: o Machado de Bombeiro vai para o conserto e sai pronto
  G({ a: coreo([seg(0, 's_lootmid', { de: [10.5, 11.75], ry: SUL, quadro: 20 }), seg(.9, 's_idlecraftweapon2h', { loop: true, mistura: .3 }), seg(4.6, 's_idleaimbat', { ry: .5, mistura: .3 }), seg(5.6, 's_thumbsup', { mistura: .3 })], { mao: 'machado' }),
    p: ['fita', 'cola', 'colam', 'peca', 'lenha', 'katana', 'marreta'], ja: ['fita', 'cola', 'peca', 'lenha', 'katana', 'marreta'], n: [k('Item_DuctTape', 'MACHADO DE BOMBEIRO', 'Aceita fitas e cola', VD, .35)],
    ...cam([[22, 40, 3.4], [6, 36, 3.0]], [[10.7, .9, 12.45]], ['escrito', .5], ['detalhe', .75], ['rosto', 1]) }),
];

// ---------- CAPÍTULO 6 — a porta (falas 80 a 93): uma casa só, da calçada até a mochila ----------
const porta = 'porta';
export const CAP6 = [
  // 80: chega pela calçada e testa a maçaneta: trancada
  S({ a: coreo([anda(2.0, [13, 6.6], [13, 9.6], 1.35), seg(4.25, 's_lootmid', { ry: SUL, quadro: 20 }), seg(5.1, 's_emoteundecided', { ry: .5, mistura: .3 })], { mao: 'peca', reage: 1 }),
    p: [porta], vivo: treme(porta, [5.0], .5), n: [k('Item_Door', 'PARE E SIGA A PÉ', 'A porta está trancada', A, .5)],
    ...cam([[196, 18, 4.6], [220, 14, 3.8]], ['a', .9], ['desce', 1]) }),
  // 81: nível 0: mete o Pé de Cabra na fresta e força; a porta só geme; esfrega o braço e faz que não
  S({ a: coreo([anda(0, [13, 9.6], [13, 9.78], 1.1, { ry: SUL }), seg(.55, 's_idleleveropenmid', { loop: true, ry: SUL, mistura: .3 }), seg(3.9, 's_emotepainleftarm', { ry: .35, mistura: .3 }), seg(4.9, 's_emoteno', { ry: .2, mistura: .3 })], { mao: 'peca' }),
    toca: [porta], p: [porta], vivo: treme(porta, [1.3, 2.1, 2.9, 3.5], .9), n: [k('Item_Door', 'FORÇAR NO NÍVEL 0', '1% por tentativa', VM, .5)],
    ...cam([[216, 12, 3.4], [196, 10, 2.9]], [[13, 1.25, 10.4]], ['escrito', .55], ['escrito', 1, [[250, 8, 2.6], [236, 8, 2.3]], ['a', 1.15]]) }),
  // 82: força em cima e embaixo, com mais corpo; a porta treme mais, mas segura
  S({ a: coreo([seg(0, 's_idleleveropenhigh', { de: [13, 9.85], ry: SUL, loop: true, vel: 1.3 }), seg(2.1, 's_idleleveropenlow', { loop: true, vel: 1.5, mistura: .25 }), anda(2.9, undefined, [13, 9.45], .9, { clip: 's_walkbwdaimbat', ry: SUL, mistura: .2 }), seg(3.9, 's_emoteheavybreathing', { loop: true, ry: .4, mistura: .3 })], { mao: 'peca' }),
    toca: [porta], p: [porta], vivo: treme(porta, [.6, 1.2, 1.7, 2.3], 1.4), n: [k('Item_Door', 'FORÇA 5', '6% por tentativa', A, .15), k('Item_Door', 'FORÇA 8 EM DIANTE', '20% por tentativa', VD, .6)],
    ...cam([[130, 14, 3.4], [150, 12, 2.9]], [[13, 1.25, 10.4]], ['escrito', .5], ['escrito', 1, [[228, 30, 3.2], [212, 24, 2.8]]]) }),
  // 83: Ladrão: alavanca rápida e certeira, a folha estala; ele para e faz que sim
  S({ a: coreo([seg(0, 's_idleaimbat', { de: [13, 9.85], ry: SUL }), seg(.35, 's_idleleveropenmid', { loop: true, vel: 1.8, mistura: .25 }), seg(2.5, 's_emoteyes', { ry: .5, mistura: .3 })], { mao: 'peca' }),
    toca: [porta], p: [porta], vivo: treme(porta, [.8, 1.25, 1.75, 2.25], 1.7), n: [k('Item_Door', 'LADRÃO', 'Soma 20 pontos', VD, .3)],
    ...cam([[232, 14, 3.2], [214, 12, 2.8]], [[13, 1.25, 10.4]], ['escrito', .65], ['escrito', 1, [[196, 12, 2.6], [186, 10, 2.4]], ['a', 1.35]]) }),
  // 84: derruba a porta a golpes: o anel de 20 quadrados abre no chão e quem está dentro dele vira e vem
  S({ a: coreo([seg(0, 's_idleaimbat', { de: [13, 9.55], ry: SUL }), seg(.25, 's_attackbat', { mistura: .1 }), seg(1.45, 's_attackbat', { mistura: .1 }), seg(2.7, 's_idlebat', { ry: NORTE, mistura: .35 }), seg(3.4, 's_idleaimbat', { ry: NORTE - .5, mistura: .3, vigia: [20, 2] })], { mao: 'peca' }),
    toca: [porta], p: [porta], vivo: treme(porta, [.62, 1.82], 1.8), ondas: [{ em: .62, i: 13, j: 10.5, r: 20, cor: '#ff5a48', rotulo: '20 quadrados', grande: true, az: 2.6, avisa: [[4.5, 2.5], [20.5, 3.0], [27, 9.5], [9.0, 1.2]] }],
    z: [alerta([4.5, 2.5], [13, 10.5], .9), alerta([20.5, 3.0], [13, 10.5], 1.1, 'z_walk2'), alerta([27, 9.5], [13, 10.5], 1.3, 'z_walk3'), alerta([9.0, 1.2], [13, 10.5], 1.0)],
    ...cam([[170, 16, 4.4], [190, 18, 4.0]], [[13, 1.1, 9.9]], ['escrito', .36], ['mapa', 1, [[172, 68, 34], [180, 68, 34]], [[13, .2, 6]]]) }),
  // 85: na janela, o anel é a metade: 10 quadrados (o de 20 fica apagado para comparar)
  S({ a: coreo([anda(0, [12.2, 9.8], [10, 9.68], 1.9, { ry: undefined }), seg(1.2, 's_windowsmash', { ry: SUL, mistura: .2 }), seg(2.9, 's_idleaimbat', { ry: NORTE + .6, mistura: .35, vigia: [4, 4] })], { mao: 'peca' }),
    vivo: junta(vidro(10, 10.45, 1.9), quebra(10, 1.9)), ondas: [{ em: 0, i: 10, j: 10.5, r: 20, cor: '#ff5a48', forca: .28 }, { em: 1.9, i: 10, j: 10.5, r: 10, cor: '#ffb02e', rotulo: '10 quadrados', grande: true, az: 2.6, avisa: [[5.0, 4.5], [15.5, 4.0]] }],
    z: [alerta([5.0, 4.5], [10, 10.5], 2.2), alerta([15.5, 4.0], [10, 10.5], 2.4, 'z_walk2'), alerta([29, 3.0], [10, 10.5], 99)],
    n: [k('Item_DrinkingGlass', 'JANELA QUEBRADA', '10 quadrados, metade da porta', A, .3)],
    ...cam([[196, 12, 3.6], [184, 12, 3.2]], [[10, 1.35, 10.4]], ['escrito', .55], ['mapa', 1, [[172, 68, 26], [180, 68, 26]], [[11, .2, 7]]]) }),
  // 86: o vidro duplo aguenta a pancada; o simples cede na primeira — ele limpa a moldura e pula para dentro
  S({ janela: true, a: coreo([seg(0, 's_idleaimbat', { de: [10, 9.65], ry: SUL }), seg(.15, 's_attackbat', { mistura: .1 }), anda(1.15, [10, 9.65], [8, 9.65], 2.1, { ry: undefined }), seg(2.15, 's_attackbat', { ry: SUL, mistura: .12 }),
      { em: 3.15, clip: 's_climbwindowstart', para: [8, 10.4], dur: .53, mistura: .15, ry: SUL }, { em: 3.68, clip: 's_climbwindowend', para: [8, 11.45], dur: 1.2, mistura: .08, ry: SUL }], { mao: 'peca' }),
    vivo: junta(vidro(8, 10.45, 2.52, 11), quebra(8, 2.52)), p: [],
    aponta: [[[8, 2.15, 10.45], 'VIDRO SIMPLES', '', .05], [[10, 2.15, 10.45], 'VIDRO DUPLO', '', .1]],
    n: [k('Item_DrinkingGlass', 'VIDRO SIMPLES', 'Metade da vida do duplo', B, .4)],
    ...cam([[180, 10, 4.6], [186, 10, 4.2]], [[9, 1.25, 10.4]], ['escrito', .5], ['escrito', 1, [[214, 12, 3.6], [200, 12, 3.2]], [[8, 1.2, 10.4]]]) }),
  // 87: olha a porta, olha a janela; um zumbi vem chegando
  S({ a: coreo([anda(0, [8, 9.2], [10.6, 9.2], 1.2), seg(2.2, 's_emoteundecided', { ry: NORTE - .7, vigia: [13, 10.5], mistura: .35 }), seg(3.5, 's_emoteshrug', { ry: NORTE + .4, vigia: [8, 10.5], mistura: .35 })], { mao: 'peca' }),
    p: [porta], z: [[2.5, 4, 'z_walk', { para: [8.5, 7.6], vel: .8 }]], n: [k('Item_Door', 'ESCOLHA', 'Insistir ou fazer barulho', A, .3)],
    ...cam([[186, 16, 5.0], [204, 14, 4.2]], ['a', 1.0], ['escrito', .45], ['rosto', 1]) }),
  // 88: "mas antes": a fita volta o pulo pela janela e ele dá a volta na casa testando o resto
  S({ fita: 1.15, fitaTexto: '◀◀ MAS ANTES', a: coreo([{ em: 0, clip: 's_climbwindowend', quadro: 40, vel: -1.7, de: [8, 11.45], para: [8, 10.4], dur: .7, ry: SUL, mistura: 0 }, { em: .7, clip: 's_climbwindowstart', quadro: 15, vel: -1.2, para: [8, 9.7], dur: .45, ry: SUL },
      anda(1.15, [8, 9.7], [4.45, 10.05], 2.4, { clip: 's_run' }), anda(2.45, [4.4, 12.6], [4.55, 14.0], 1.4, { mistura: .01 }), seg(3.45, 's_lootmid', { ry: LESTE, quadro: 20 }), anda(4.4, undefined, [4.35, 16.2], 1.6)], { mao: 'peca' }),
    p: [porta, 'porta3'], n: [k('Item_Door', 'OUTRA ENTRADA', 'Teste portas e janelas', VD, .3)],
    ...cam([[214, 12, 3.6], [200, 12, 3.2]], [[8, 1.2, 10.4]], ['escrito', .21], ['escrito', .5, [[232, 30, 7.4], [222, 26, 6.4]], ['a', .9]], ['escrito', 1, [[268, 22, 4.2], [288, 18, 3.6]], ['a', .9]]) }),
  // 89: a porta dos fundos está aberta: entra e fecha atrás de si
  S({ h: 11, a: coreo([anda(0, [8.95, 21.9], [9.0, 19.1], 1.45), seg(2.0, 's_shove', { ry: SUL, mistura: .25 }), seg(3.0, 's_idlebat', { ry: SUL })], { mao: 'peca' }),
    toca: ['porta3'], p: ['porta3'], vivo: abre('porta3', 0, 2.15, .4, 1.75), n: [k('Item_Door', 'LÁ DENTRO', 'Feche a porta atrás de você', A, .35)],
    ...cam([[196, 26, 3.6], [164, 24, 3.2]], ['a', 1.0], ['escrito', 1]) }),
  // 90: um bate e a porta segura; chega o segundo, ela cai, e ele derruba um de cada vez no vão
  S({ h: 11, a: coreo([seg(0, 's_idlebat', { de: [9.0, 19.0], ry: SUL }), anda(2.6, undefined, [9.0, 18.85], .5, { ry: SUL, clip: 's_walkbwdaimbat' }), seg(3.4, 's_idleaimbat', { ry: SUL }), seg(3.85, 's_attackbat', { ry: SUL, mistura: .1 }), seg(5.0, 's_shove', { ry: SUL, mistura: .2 }), seg(5.9, 's_idlebat', { ry: SUL, mistura: .3 })], { mao: 'peca' }),
    p: ['porta3'], vivo: junta(treme('porta3', [.6, 1.4], .5), treme('porta3', [2.0, 2.4, 2.8, 3.15], 2), derruba('porta3', 3.35)),
    z: [zumbi({ em: 0, clip: 'z_doorclaw', loop: 1, de: [9.0, 21.22], ry: NORTE }, anda(3.6, undefined, [8.85, 19.8], 1.6, { clip: 'z_walk2', ry: NORTE }), { em: 4.22, clip: 'z_staggerbackfall', raiz: true, mistura: .1 }),
      zumbi(anda(0, [12.2, 23.5], [9.6, 21.3], 1.9, { clip: 'z_walk' }), { em: 1.7, clip: 'z_doorshoulder', loop: 1, ry: NORTE, mistura: .2 }, anda(4.3, undefined, [9.2, 20.55], 1.6, { clip: 'z_walk', ry: NORTE }), { em: 5.3, clip: 'z_staggerbackfall', raiz: true, mistura: .1 })],
    impactos: [[4.22, 8.85, 19.8, 1.6]],
    n: [k('Item_Door', 'PORTA COMUM', 'Um não quebra · dois ou mais, sim', VM, .35)],
    ...cam([[214, 24, 4.6], [208, 22, 4.4]], [[9.0, 1.1, 20.0]], ['escrito', .22], ['escrito', .53, [[262, 16, 3.0], [250, 14, 2.8]], [[9.0, 1.1, 19.2]]], ['escrito', .68, [[220, 18, 3.3], [212, 16, 3.0]], [[9.55, 1.15, 19.85]]], ['escrito', 1, [[108, 20, 3.1], [96, 17, 2.9]], [[9.0, 1.0, 19.5]]]) }),
  // 91: saqueia a cozinha com calma, armário por armário
  S({ h: 11.5, a: coreo([seg(0, 's_lootmid', { de: [7.3, 19.15], ry: SUL }), anda(1.3, undefined, [9.95, 19.1], 1.2), seg(3.55, 's_loothigh', { ry: SUL, mistura: .3 })], {}),
    n: [k('Item_Backpack', 'NO APOCALIPSE', 'O que você tira não volta', VD, .4)],
    ...cam([[168, 30, 3.8], [146, 26, 3.2]], ['a', 1.0], ['detalhe', .4, [[52, 24, 2.6], [44, 22, 2.4]]], ['escrito', 1]) }),
  // 92: anota o que ficou e olha os armários
  S({ h: 11.5, a: coreo([anda(0, [10.7, 19.25], [11.85, 18.3], 1.0), seg(1.4, 's_idlewritejournal', { ry: OESTE, mistura: .35 }), seg(3.2, 's_idle', { ry: -.3, vigia: [7, 20], mistura: .35 }), anda(3.8, undefined, [11.1, 19.3], 1.0)], { reage: 1 }),
    p: MESA_CASA.map(m => m[0]), n: [k('Item_Map', 'FICOU PARA TRÁS', 'Anote e volte com espaço', B, .3)],
    ...cam([[130, 22, 3.6], [150, 20, 3.0]], ['a', 1.0], ['escrito', .55], ['detalhe', 1, [[250, 18, 2.4], [264, 16, 2.2]]]) }),
  // 93: o que está na mesa vai para a mochila que ele veste
  S({ h: 12, a: coreo([anda(0, [11.0, 19.0], [9.3, 18.95], 1.2), seg(1.45, 's_lootmid', { ry: NORTE, loop: true, mistura: .3 }), seg(4.6, 's_emotewipebrow', { ry: NORTE - .6, mistura: .3 }), anda(5.9, undefined, [11.6, 19.2], 1.0)], { reage: 1 }),
    p: MESA_CASA.map(m => m[0]), vivo: paraMochila(MESA_CASA.map(m => m[0]), 1.9, .5), n: [k('Item_AliceBag', 'ENCHA PRIMEIRO', 'A mochila vestida', VD, .25)],
    ...cam([[206, 30, 3.6], [170, 26, 3.0]], ['a', .95], ['escrito', .5], ['heroi', 1, [[152, 10, 3.0], [132, 10, 2.8]]]) }),
];
