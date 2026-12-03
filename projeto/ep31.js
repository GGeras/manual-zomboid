// EP 31 — Helicóptero (B42.22) — RASCUNHO v4 (02/12): cenas feitas à mão (sai o rascunho automático do auto3d.js).
// Lugares FIXOS (canal/lugares-de-gravacao.md): casaDentro({ completa, estanteCheia }) com janelas barricadas + frestas (herança EP25/26) e rua() (EP22–24).
// O helicóptero é INVISÍVEL (fato heli-invisivel): nunca aparece em 3D — ele existe só no SOM (sfx no manifesto) e nos ANÉIS de barulho no chão.
// 0 rua: zumbis de costas, o som chega, eles viram · 1 casa: personagem calmo, as 4 frequências · 2 casa à noite: janela, noites 6–9
// 3 rua: ele anda e o dia passa (amanhecer → dia → entardecer) · 4 casa: rádio · 5 rua: mira a pistola e nada acontece (não dá pra atirar)
// 6 rua vista de cima: anel grande de barulho em volta do jogador · 7 DISTÂNCIA: câmera se afasta e zumbis de cada distância ouvem quando o anel chega
// 8 corre: o anel vai junto com ele e a horda atrás · 9 depois: rua cheia · 10 noite: tiros ao longe (metaevento)
// 11 (dica) na rua e ele te viu: corre PARA LONGE da base, zumbis atrás · 12 (dica) dentro de casa: agachado e escondido · 13 casa: quieto na poltrona
// NÃO incluído: "vento no chão" do helicóptero — não confirmado nos arquivos do jogo (só existe a opção geral "Efeitos Visuais do Vento"); ver CHANGELOG.
import { THREE, PZ, pose, S, Z, light, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { rua, PISO, arvore, casaFora, WALL_H, casaDentro, luzInterior, camOn as camOn0, clima, clarao, tileLuz, rota, VEL } from './cenarios.js';
const { clamp, lerp, easeOut } = U;
const camOn = (c, x, z, h, sy) => window.DBG ? camOn0(c, window.DBGX ?? S.g.position.x, window.DBGZ ?? S.g.position.z, window.DBG, .5, .7) : camOn0(c, x, z, h, sy);

// ---------- lugares fixos ----------
// v5: bairro como no jogo (Riverside): cada casa no seu LOTE — fachada com porta e janelas, quintal, caminho, moitas, árvore e cerca-viva separando a vizinha; recuos e cores diferentes. Carros FORA da faixa de ação; rua/terreno estendidos para as vistas de cima
const RUA = rua(300, 0, 'verao', { bairro: true, semPlaca: true, carro: [28, 1.15], casas: [] }), RC = RUA.C, R = RC.at; window.__R = R;
RC.chao(PISO.grama, -46, -14, 46, 12, { y: -.006, seed: 7 });
[[-46, -17], [17, 46]].forEach(([a, b]) => { RC.chao(PISO.asfalto[0], a, 0, b, 1, { y: .02 }); RC.chao(PISO.calcada[0], a, -1, b, -1, { y: .025 }); RC.chao(PISO.calcada[0], a, 2, b, 2, { y: .025 });
  for (let i = a; i <= b; i++) if (i % 9) RC.parede('N', 'fencing_01_5', i, -1); });
for (let i = -46; i <= 46; i++) if (i % 9 && i !== -6 && i !== 5) RC.parede('N', 'fencing_01_5', i, 4);   // cerca dos quintais do outro lado da rua
[[-30, 6], [-22, 8], [-4, 8], [20, 7], [27, 6], [-26, 10], [12, 9]].forEach(([i, j], k) => arvore(RC, i, j, 'verao', k + 3));
['f_bushes_1_101', 'f_bushes_1_108', 'f_bushes_1_64', 'f_bushes_1_67'].forEach((n, k) => { for (let i = -44 + k * 5; i <= 44; i += 17) RC.placa(n, i, 3.55, { fz: .2 }); });
const ESTILO = [{ parede: 'siding', tint: '#e8dcc0', teto: '#7b6a5c', teto2: '#5c4f45', cortina: 'fixtures_windows_curtains_01_26' }, { parede: 'tijolo', tint: null, teto: '#66707c', teto2: '#4a525c', cortina: 'fixtures_windows_curtains_01_10' },
  { parede: 'siding', tint: '#b9c7d3', teto: '#6e4f46', teto2: '#533a34', cortina: 'fixtures_windows_curtains_01_10' }, { parede: 'tora', tint: null, teto: '#566656', teto2: '#3f4d3f', cortina: 'fixtures_windows_curtains_01_26' },
  { parede: 'siding', tint: '#d3dcba', teto: '#8c7c6a', teto2: '#6a5d4f', cortina: 'fixtures_windows_curtains_01_10' }];
const MOITA = ['f_bushes_1_101', 'f_bushes_1_108', 'f_bushes_1_64', 'f_bushes_1_67'];
function lote(i0, w, k, j1) {
  const st = ESTILO[k % ESTILO.length], i1 = i0 + w - 1, j0 = j1 - 4, jan = []; for (let x = i0 + 2; x < i1; x += 3) jan.push(x);   // porta em i0+1; janela a cada 3 ladrilhos
  casaFora(RC, i0, i1, j0, j1, { parede: st.parede, janelas: jan, cortina: st.cortina, tint: st.tint, tetoTint: st.teto, porta: i0 + 1, fechada: true });
  RC.chao(PISO.telhado, i0, j0, i1, j0 + 2, { y: WALL_H + .03, tint: st.teto2 });   // água de trás do telhado mais escura (duas águas)
  RC.chao(PISO.calcada, i0 + 1, j1 + 1, i0 + 1, -2, { y: .026 });                                                  // caminho da porta até o portão
  [i0 + 4, i1].forEach((x, n) => RC.placa(MOITA[(k + n) % 4], x, j1 + 1.4, { fz: .2 }));                              // moitas na frente da casa
  arvore(RC, i1 - 1, (j1 + 1 + -2) / 2, 'verao', k);                                                                  // árvore no quintal da frente
  for (let j = j0; j <= -2; j += 1.4) RC.placa(MOITA[(((Math.floor(j) + k) % 4) + 4) % 4], i1 + 3, j, { fz: .2 });            // cerca-viva entre este lote e o próximo
  return i1;
}
{ const J1 = [-5, -6, -5, -7, -6], W = [8, 7, 9, 7, 8]; lote(-7, 7, 0, -5); lote(4, 8, 1, -5);
  for (let i1 = -12, n = 2; i1 > -40; n++) { const w = W[n % 5]; lote(i1 - w + 1, w, n, J1[n % 5]); i1 -= w + 4; }
  for (let i0 = 16, n = 3; i0 < 40; n++) { const w = W[n % 5]; lote(i0, w, n, J1[n % 5]); i0 += w + 4; } }
{ const car2 = PZ.vehicle('normal', '#2f4a63'); car2.position.set(-28, 0, 1.15); RC.G.add(car2); }
[['d_trash_1_9', 2, 2.3], ['d_trash_1_13', 9, 2.2], ['trash_01_33', -7, 2.4]].forEach(([n, i, j]) => RC.placa(n, i, j));
const CASA = casaDentro(-60, 80, { completa: true, pia: 'fixtures_sinks_01_9', rackTV: true, tvI: 4, estanteCheia: true }), KC = CASA.C, K = KC.at;
KC.parede('N', 'carpentry_01_13', 3, 0, { off: .05 }); KC.parede('W', 'carpentry_01_12', 0, 3, { off: .05 });   // janelas tapadas (herança da casa)
const TARDE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], abajur: [0, 1], hora: 'tarde', frestas: true });
const NOITE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], abajur: [0, 1], hora: 'noite', lua: true, frestas: true });
// pistola do jogo na mão (cena 5)
const GUN = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_handgun', 'handgun'));
S.g.traverse(o => { o.renderOrder = 2; });

// 14 zumbis a mais (o engine traz 16): as cenas de rua cheia precisam de mais gente; skins do jogo intercaladas (zumbiPZ(i))
for (let i = Z.length; i < 30; i++) Z.push(PZ.zumbiPZ(i, scene));

// ---------- ANEL DE BARULHO (v4): onda de pressão no chão — faixa clara + eco atrás + brilho suave dentro; o raio cresce linear (a dist. que o zumbi "ouve" = o raio) ----------
const ONDA_TEX = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  [[0, 'rgba(255,255,255,0)'], [.5, 'rgba(255,255,255,.06)'], [.78, 'rgba(255,255,255,.22)'], [.88, 'rgba(255,255,255,.95)'], [.93, 'rgba(255,255,255,.95)'], [.975, 'rgba(255,255,255,.2)'], [1, 'rgba(255,255,255,0)']].forEach(([k, c]) => gr.addColorStop(k, c));
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const POOL = Array.from({ length: 40 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: ONDA_TEX, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.visible = false; m.renderOrder = 1; scene.add(m); return m; });
let po = 0;
const ondas = (x, z, age, { period = 10, life = 34, maxR = 9, color = '#ffffff', until = 1e9 } = {}) => {
  if (age < 0) return;
  for (let k = 0; k * period <= Math.min(age, until); k++) { const a = age - k * period; if (a < 0 || a > life + 8) continue;
    [[0, 1], [8, .5]].forEach(([dl, op]) => { const b = a - dl; if (b < 0 || b > life) return; const m = POOL[po++]; if (!m) return; const t = b / life;
      m.visible = true; m.position.set(x, .05 + po * .0015, z); m.scale.setScalar((.4 + t * maxR) / .9); m.material.color.set(color); m.material.opacity = op * Math.pow(1 - t, 1.15); }); }
};

// bando de fundo: zumbis ainda sem ouvir nada (parados ou arrastando os pés) — dá vida à rua nas tomadas calmas
// zumbi que anda de verdade: o corpo se desloca na velocidade do passo (v m/s) e o clipe roda na mesma proporção (v / V_ZW) — sem deslizar. dir = +1/-1 ao longo da rua.
const andaRua = (zi, f, lf, x, z, dir, v = .45, nome = 'z_walk') => { const p = R(x + dir * v * lf / 30, z); zClip(Z[zi], nome, f * (v / V_ZW) + zi * 13, { x: p.x, z: p.z, ry: dir > 0 ? FACE : -FACE }); };
// bando de fundo: parados (idle, SEM deslocar a posição — idle com o corpo andando desliza) ou andando de verdade
const bando = (f, lf, lista) => lista.forEach(([i, x, z, ry], n) => { if (n % 3) { const p = R(x, z); zClip(Z[i], 'z_idle', f + n * 17, { x: p.x, z: p.z, ry }); } else andaRua(i, f, lf, x, z, n % 2 ? -1 : 1); });

// ---------- animação (padrão EP24/25/27) ----------
const SY = .7, SYI = .6, V_ZW = .85;
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: Math.PI / 2, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false; GUN.visible = !!o.gun;
  S.olhar = o.olhar || 0; PZ.apoiar(S, 0); S.userData.assento = o.assento; S.shadow.visible = !o.assento; };
const zClip = (z, name, lf, o = {}) => { pose(z, Object.assign({ clip: [name, lf, o.loop !== false] }, o)); PZ.apoiar(z, 0); };
const rua0 = (k = 'day') => { light(k); clima('', 0); RC.show(); clarao(0); tileLuz(k === 'day' ? '#ffffff' : k === 'dark' ? '#969eb8' : k === 'dusk' ? '#ffc890' : '#ffe6cc'); };
const casaT = f => { light('dawn'); clima('', 0); KC.show(); TARDE.set(f); clarao(0); tileLuz('#fff2e0'); CASA.poltrona.sobrepor(false); };
const casaN = f => { light('dark'); clima('', 0); KC.show(); NOITE.set(f); clarao(0); tileLuz('#a99f90'); CASA.poltrona.sobrepor(false); };
const SEAT = K(.22, 2);
const sentado = (lf, o = {}) => { CASA.poltrona.sobrepor(true); clip('s_satchair', lf, Object.assign({ x: SEAT.x, z: SEAT.z, ry: Math.PI / 2, assento: CASA.poltrona.userData.hs }, o)); };

// zumbis parados (de costas) → o anel de barulho chega → viram → andam até o alvo (pés na velocidade do corpo: v / 0,85 m/s do Zombie_Walk).
// lista = [[índice, x, z, ry0], ...]; ev = quadro em que o som começa; com { chega, maxR, life } cada um reage quando o ANEL passa por ele (distância percebida).
const ouve = (f, lf, ev, lista, alvo, o = {}) => lista.forEach(([zi, x, z, ry0], n) => {
  const dx = alvo.x - x, dz = alvo.z - z, d = Math.hypot(dx, dz), ry1 = Math.atan2(dx, dz);
  const t0 = ev + (o.chega ? Math.max(0, d - .3) / o.maxR * o.life : n * 4), a = lf - t0;
  if (a < 0) return zClip(Z[zi], 'z_idle', f + zi * 11, { x, z, ry: ry0 });
  let dr = ry1 - ry0; while (dr > Math.PI) dr -= 2 * Math.PI; while (dr < -Math.PI) dr += 2 * Math.PI;
  const v = o.v ?? .6, anda = Math.min(Math.max(0, a - 14) / 30 * v, Math.max(0, d - (o.para ?? 1.8)));
  const cap = Math.max(0, d - (o.para ?? 1.8)), mexe = anda > 0 && anda < cap - .02;   // parou (chegou)? idle: andar sem sair do lugar = patinar
  zClip(Z[zi], mexe ? (zi % 2 ? 'z_walk2' : 'z_walk') : 'z_idle', (mexe ? f * (v / V_ZW) : f) + zi * 11, { x: x + dx / d * anda, z: z + dz / d * anda, ry: ry0 + dr * easeOut(clamp(a / 14)) }); });
const faixa = R(0, 1.0).z, FACE = Math.PI / 2;   // faixa da rua; ry = π/2 olha para +x

const TOMADAS = [
  // 0 — gancho: dia calmo na rua; zumbis de costas; o som chega (anel grande) e todos viram para o jogador
  (lf, f, len, c) => { rua0('day'); const p = R(-2, 1.0), ev = Math.round(len * .42);
    clip('s_idle', lf, { x: p.x, z: p.z, ry: FACE, olhar: lf > ev ? Math.sin((lf - ev) / 14) * .5 : 0 });
    ondas(R(2, 1.0).x, R(2, 1.0).z, lf - ev, { period: 22, life: 70, maxR: 17, color: '#ffb020', until: 60 });
    ouve(f, lf, ev, [[0, R(5, .5).x, R(5, .5).z, 1.3], [1, R(9, 1.6).x, R(9, 1.6).z, 1.9], [2, R(12.5, .7).x, R(12.5, .7).z, 1.6], [3, R(7, 2.5).x, R(7, 2.5).z, 1.1], [4, R(14, 1.4).x, R(14, 1.4).z, 2.0], [5, R(3, 2.6).x, R(3, 2.6).z, 1.2], [6, R(10, 1.2).x, R(10, 1.2).z, 1.7], [7, R(15.5, .4).x, R(15.5, .4).z, 1.5], [8, R(12.5, 2.7).x, R(12.5, 2.7).z, 1.4], [9, R(11, 2.4).x, R(11, 2.4).z, 1.4], [10, R(6, .3).x, R(6, .3).z, 1.5]], R(2, 1.0), { v: .55, chega: true, maxR: 17, life: 70 });   // vão ATÉ O BARULHO (a origem do anel), longe do jogador (6+ m): zumbi que se aproxima do jogador ataca
    camOn(c, R(.1, 1.0).x, faixa, lerp(8.6, 10.4, easeOut(clamp(lf / len))), SY); },   // jogador (à esquerda) e zumbis (à direita) no mesmo quadro
  // 1 — o que é: em casa, calmo; câmera lenta chegando (as quatro frequências aparecem na tela, uma por vez)
  (lf, f, len, c) => { casaT(f); const p = K(2.3, 2.9); clip(lf < 50 ? 's_idle' : 's_breath', lf, { x: p.x, z: p.z, ry: .9 });
    camOn(c, lerp(p.x + 1.5, p.x + .6, easeOut(clamp(lf / len))), p.z, lerp(7.4, 6.2, easeOut(clamp(lf / len))), SYI); },
  // 2 — sorteio: noite na casa, ele olha pela janela barricada (a lua entra pelas frestas)
  (lf, f, len, c) => { casaN(f); const p = K(1.35, 3.6); clip('s_idle', lf, { x: p.x, z: p.z, ry: -Math.PI / 2, olhar: Math.sin(lf / 50) * .25 });
    camOn(c, p.x + .5, p.z, lerp(6.8, 5.6, easeOut(clamp(lf / len))), SYI); },
  // 3 — o dia passa: ele anda pela calçada; a luz vai de amanhecer (9h) a dia a entardecer (18h) enquanto a régua preenche
  (lf, f, len, c) => { const k = lf / len; rua0(k < .3 ? 'dawn' : k < .7 ? 'day' : 'dusk'); const q = rota([[R(-9, 2.1).x, R(-9, 2.1).z], [R(5, 2.1).x, R(5, 2.1).z]], lf / 30, VEL.s_walk);
    clip('s_walk', lf, { x: q.x, z: q.z, ry: q.ry });
    bando(f, lf, [[0, -4, -.8, 1.1], [1, -1, -1, 2.2], [2, 2.5, -.9, -.8], [3, 5, -.7, 1.9], [4, 8, -1, 2.6], [5, 10.5, -.8, -1.2], [6, -7, -.9, .8], [7, 3.5, -1, 1.5], [8, 7, -.7, -2.0], [9, 12, -.8, 1.0]]);   // só na calçada do outro lado da rua (3 m), de costas e andando pela rua: longe do jogador
    camOn(c, q.x + 1, q.z - .4, 7.6, SY); },
  // 4 — rádio: em casa de dia, escutando o rádio (o ícone aparece na tela); depois olha para cima, atento
  (lf, f, len, c) => { casaT(f); const p = K(3.3, 2.1); clip(lf < len * .55 ? 's_idle' : 's_breath', lf, { x: p.x, z: p.z, ry: 2.2, olhar: lf > len * .55 ? .35 : 0 });
    camOn(c, p.x - .2, p.z - .1, lerp(6.4, 5.2, easeOut(clamp(lf / len))), SYI); },
  // 5 — não dá pra atirar: mira a pistola para o alto-céu... e nada acontece; ele abaixa a arma (o jogo avisa)
  (lf, f, len, c) => { rua0('day'); const p = R(0, 1.0), mira = lf < len * .72; clip(mira ? 's_aimhg' : 's_idlehg', lf, { x: p.x, z: p.z, ry: FACE, gun: true });
    // sem zumbis neste take (pedido do Jose, 00:50)
    camOn(c, p.x + 1.4, p.z, lerp(6.2, 5.0, easeOut(clamp(lf / len))), SYI); },
  // 6 — procura um jogador num raio grande: câmera alta, anel grande saindo do jogador (rua cheia em volta, os zumbis ainda parados)
  (lf, f, len, c) => { rua0('day'); const p = R(0, 1.0); clip('s_idle', lf, { x: p.x, z: p.z, ry: FACE });
    ondas(p.x, p.z, lf - 6, { period: 30, life: 86, maxR: 22, color: '#ff3d55', until: len });
    [[0, -11, .5, 1.2], [1, -8, 1.8, -1.9], [2, -5.5, .4, 1.0], [3, -7.5, 2.5, 2.6], [4, 5.5, .5, 2.1], [5, 6, 1.7, -1.3], [6, 8.5, .6, 1.5], [7, 11, 1.6, 2.3], [8, 13.5, .5, -1.1], [9, -13, 1.5, 1.7], [10, 15, 2.5, -2.0], [11, 12, 2.7, 1.9], [12, -7, 2.7, .6], [13, 9.5, 2.6, -.5]]
      .forEach(([i, x, z, ry]) => i % 4 ? zClip(Z[i], 'z_idle', f + i * 11, { x: R(x, z).x, z: R(x, z).z, ry }) : andaRua(i, f, lf, x, z, i % 8 ? -1 : 1, .45, 'z_walk2'));
    camOn(c, p.x, p.z, lerp(8.2, 12.5, easeOut(clamp(lf / len))), SY); },
  // 7 — DISTÂNCIA: jogador na ponta esquerda da rua; o anel cresce e a câmera se afasta; cada zumbi vira quando o anel chega (perto primeiro, longe por último)
  (lf, f, len, c) => { rua0('day'); const p = R(-13.5, 1.0), ev = 8, MR = 30, LIFE = 100;
    clip('s_idle', lf, { x: p.x, z: p.z, ry: FACE, olhar: lf > ev ? Math.sin(lf / 22) * .5 : 0 });
    ondas(p.x, p.z, lf - ev, { period: 34, life: LIFE, maxR: MR, color: '#ffb020', until: len });
    const L = Array.from({ length: 20 }, (_, n) => { const x = -7 + n * 1 + ((n * 5) % 3) * .2, z = [.5, 1.6, 2.6, .9, -.4][n % 5]; return [n, R(x, z).x, R(x, z).z, 1 + ((n * 7) % 5) * .6]; });
    ouve(f, lf, ev, L, p, { chega: true, maxR: MR, life: LIFE, v: .7, para: 5.5 });   // nenhum zumbi chega perto do jogador (a 6,5 m ou mais; param a 5,5 m)
    const k = easeOut(clamp(lf / len)); camOn(c, lerp(p.x + 3, R(1, 1).x, k), p.z, lerp(6.6, 15, k), SY); },
  // 8 — te segue: ele corre pela rua (longe do carro); o anel vai junto com ele e a horda vem ATRÁS dele
  (lf, f, len, c) => { rua0('day'); const V = 2.8, x0 = R(-5, 1.0).x, x = x0 + V * lf / 30, z = faixa;
    clip(lf < 10 ? 's_run' : 's_sprint', lf, { x, z, ry: FACE });
    ondas(x, z, lf, { period: 14, life: 40, maxR: 8, color: '#ff3d55', until: len });
    for (let i = 0; i < 12; i++) zClip(Z[i], i % 2 ? 'z_walk2' : 'z_walk', f + i * 9, { x: x0 - 3.4 - i * .95 - (i % 3) * .35 + V_ZW * lf / 30, z: z + [-.55, .5, -.1, .9, -.95][i % 5], ry: FACE });
    camOn(c, x - .9, z, lerp(8.4, 9.4, easeOut(clamp(lf / len))), .62); },
  // 9 — depois: o barulho acabou; a rua está CHEIA (24 zumbis); ele espia pela calçada (a base está cercada)
  (lf, f, len, c) => { rua0('dusk'); const q = rota([[R(13, 2.2).x, R(13, 2.2).z], [R(6, 2.2).x, R(6, 2.2).z]], lf / 30, VEL.s_sneak);
    clip('s_sneak', lf * .8, { x: q.x, z: q.z, ry: q.ry });
    for (let i = 0; i < 24; i++) { const x = -13 + i * 1.05 + ((i * 7) % 3) * .3, zz = [.4, 1.5, -.5, .9, 2.5][i % 5]; if (x > 3) continue;   // zona do jogador (calçada de baixo, x 6–13): só zumbis na calçada do outro lado (3 m ou mais), de costas — perto demais e sem atacar não existe no jogo
      if (i % 3 === 0 && zz < 1.6) { andaRua(i, f, lf, x, zz, -1, .45, i % 2 ? 'z_walk' : 'z_walk2'); continue; }
      const p = R(x, zz); zClip(Z[i], 'z_idle', f * .3 + i * 13, { x: p.x, z: p.z, ry: x > -2 ? Math.PI + Math.sin(i * 3) * .3 : 1 + ((i * 11) % 7) * .9 }); }
    camOn(c, q.x - 2.8, R(0, 1.2).z, lerp(9.8, 11.6, easeOut(clamp(lf / len))), SY); },   // jogador (calçada de baixo, à direita) e a rua cheia à esquerda
  // 10 — outros eventos: noite; tiros ao longe (anel pequeno e curto lá do fim da rua); os zumbis viram para o lado do tiro
  (lf, f, len, c) => { rua0('dark'); const p = R(-12, 2.1), src = R(13, .8), ev = Math.round(len * .46);
    clip('s_sneakidle', lf, { x: p.x, z: p.z, ry: FACE });
    ondas(src.x, src.z, lf - ev, { period: 40, life: 60, maxR: 22, color: '#ffd27a', until: 50 });
    ouve(f, lf, ev, [[0, R(-6, .6).x, R(-6, .6).z, -1.2], [1, R(-2.5, 1.5).x, R(-2.5, 1.5).z, -1.9], [2, R(1, .7).x, R(1, .7).z, -2.4], [3, R(4.5, 1.4).x, R(4.5, 1.4).z, -1.5], [5, R(7, .5).x, R(7, .5).z, -1.7], [6, R(9.5, 1.7).x, R(9.5, 1.7).z, -2.1], [7, R(-4.5, 2.5).x, R(-4.5, 2.5).z, -1.0], [8, R(2.5, 2.6).x, R(2.5, 2.6).z, -1.8], [9, R(11.5, .8).x, R(11.5, .8).z, -2.3]], src, { chega: true, maxR: 22, life: 60, v: .5, para: 3 });
    camOn(c, R(0, 1.2).x, R(0, 1.2).z, lerp(10, 12, easeOut(clamp(lf / len))), SY); },
  // 11 — DICA (rua): ele estava na rua e foi visto → corre PARA LONGE da base (os zumbis vêm atrás; a base fica para trás, sem ser infestada)
  (lf, f, len, c) => { rua0('day'); const t0 = Math.round(len * .18), V = 2.8, FL = -Math.PI / 2, run = lf > t0, x0 = R(15, 1.0).x, x = x0 - (run ? V * (lf - t0) / 30 : 0), z = faixa;
    clip(!run ? 's_idle' : lf - t0 < 10 ? 's_run' : 's_sprint', lf, { x, z, ry: FL });
    ondas(x, z, lf, { period: 14, life: 40, maxR: 8, color: '#ff3d55', until: len });
    for (let i = 0; i < 12; i++) { const xi = x0 + 4.2 + i * 1.0 + (i % 3) * .3, zi = z + [-.55, .5, -.1, .9, -.95][i % 5]; zClip(Z[i], !run ? 'z_idle' : i % 2 ? 'z_walk2' : 'z_walk', f + i * 9, { x: xi - (run ? V_ZW * (lf - t0) / 30 : 0), z: zi, ry: FL }); }
    camOn(c, x + 2.0, z, lerp(8.6, 9.6, easeOut(clamp(lf / len))), .62); },
  // 12 — DICA (dentro): dentro de casa (ou de outra construção) ele fica agachado e quieto, escondido; o helicóptero passa abafado lá fora
  (lf, f, len, c) => { casaN(f); const p = K(3.0, 3.4); clip('s_sneakidle', lf, { x: p.x, z: p.z, ry: -.7, olhar: Math.sin(lf / 45) * .3 });
    camOn(c, p.x + .5, p.z, lerp(6.4, 5.4, easeOut(clamp(lf / len))), SYI); },
  // 13 — o que fazer: dentro de casa, quieto na poltrona; câmera lenta chegando (o helicóptero passa abafado lá fora)
  (lf, f, len, c) => { casaT(f); sentado(lf);
    camOn(c, SEAT.x + .7, SEAT.z + .1, lerp(6.8, 5.4, easeOut(clamp(lf / len))), SYI); },
];
run(TOMADAS.map(fn => (...a) => { POOL.forEach(m => { m.visible = false; }); po = 0; return fn(...a); }));
