// NÚCLEO DE EPISÓDIO — monta cenas, títulos e HUD a partir de window.EP (config do episódio).
// mapa item do jogo → [ícone, nome PT-BR oficial] (assets/items/itens.js, gerado por pipeline/pz/itens_icones.py): carrega antes do script do episódio
if (!window.PZ_ITENS) document.write('<script src="./assets/items/itens.js"><\/script>');
(function () {
const EP = window.EP, FPS = 30, OFF = EP.OFF ?? 0.3, L = 3;
const EP_N = +(/ep(\d+)\.html/.exec(location.pathname) || [])[1];
{ const n = EP_N; EP.fps ??= n >= 62 && n < 90 ? 60 : 30;   // 60 quadros no final é o padrão desde o EP62 (Bruno 22/12; canal/padrao-de-qualidade.md)
  EP.semAbertura ??= n >= 67 && n < 90; }   // sem abertura (Bruno 25/12): do EP67 em diante o gancho está no quadro 0; cfg com OFF: 0.1. Antes disso, nada muda
const COM_ABERTURA = EP.OFF && !EP.semAbertura;
window.__INTRO = COM_ABERTURA ? Math.round(EP.OFF * 30) - 3 : 0;
const F = EP.T.map(t => Math.round((t + OFF) * FPS)), C = i => F[i] - L;
const VO_END = Math.round((EP.END + OFF) * FPS), DUR = (VO_END + (EP.cauda ?? 24)) / FPS;   // cauda (25/11): quadros depois da última fala (padrão 24)
window.__F = F; window.__VO_END = VO_END; window.__DUR = DUR;
// fim da transição da abertura (21/12, portão pipeline/tela.mjs; EP54–59: a queima do manual comia o título, "SE BICHO", "ÔNUS ZERO"):
// a capa queima por cima até __INTRO + 15 quadros (AB_ABRE em animacoes.js). Título e modais só entram depois disso.
const TRANS = COM_ABERTURA ? window.__INTRO + (EP.transicao ?? 15) : 0; window.__TRANS_END = TRANS;
const main = document.getElementById('main');
const el = (tag, cls, html, parent, style) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (style) e.style.cssText = style; (parent || main).appendChild(e); return e; };
let uid = 0; const nid = p => (p || 'x') + (uid++);
// ---- ícones (SVG brancos) ----
const ICON = {
  wind: '<path d="M10 30 H58 Q72 30 72 18 Q72 8 62 8 M10 46 H76 Q86 46 86 58 Q86 70 74 70 M10 62 H50" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>',
  panic: '<circle cx="45" cy="45" r="34" fill="none" stroke="#fff" stroke-width="8"/><circle cx="33" cy="38" r="5" fill="#fff"/><circle cx="57" cy="38" r="5" fill="#fff"/><ellipse cx="45" cy="60" rx="9" ry="11" fill="#fff"/>',
  drop: '<path d="M45 8 Q75 48 75 62 A30 30 0 0 1 15 62 Q15 48 45 8 Z" fill="#fff"/>',
  kg: '<circle cx="45" cy="20" r="10" fill="none" stroke="#fff" stroke-width="7"/><path d="M18 34 H72 L84 84 H6 Z" fill="#fff"/>',
  band: '<rect x="8" y="30" width="74" height="30" rx="10" fill="#fff" transform="rotate(-30 45 45)"/><rect x="34" y="34" width="22" height="22" rx="4" fill="rgba(0,0,0,.35)" transform="rotate(-30 45 45)"/>',
  thirst: '<path d="M30 14 H60 L56 80 H34 Z" fill="none" stroke="#fff" stroke-width="7"/><path d="M33 52 H57 L56 78 H34 Z" fill="#fff"/>',
  faucet: '<path d="M14 30 H50 Q66 30 66 46 V54" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="28" y="12" width="14" height="18" fill="#fff"/><path d="M66 64 Q72 74 66 80 Q60 74 66 64Z" fill="#fff"/>',
  house: '<path d="M10 46 L45 14 L80 46 V82 H10 Z" fill="#fff"/><rect x="38" y="56" width="14" height="26" fill="rgba(0,0,0,.4)"/>',
  hammer: '<rect x="40" y="30" width="10" height="54" rx="4" fill="#fff"/><rect x="20" y="12" width="50" height="22" rx="5" fill="#fff"/>',
  can: '<rect x="22" y="14" width="46" height="66" rx="8" fill="#fff"/><rect x="22" y="36" width="46" height="20" fill="rgba(0,0,0,.35)"/>',
  zzz: '<text x="14" y="78" font-family="Inter" font-weight="900" font-size="54" fill="#fff">Z</text><text x="50" y="44" font-family="Inter" font-weight="900" font-size="34" fill="#fff">z</text>',
  tired: '<path d="M18 40 Q30 50 42 40 M48 40 Q60 50 72 40" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M30 66 H60" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
  sound: '<path d="M10 34 H26 L46 16 V74 L26 56 H10 Z" fill="#fff"/><path d="M56 30 Q66 45 56 60 M66 20 Q82 45 66 70" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>',
  gun: '<path d="M8 28 H82 V44 H44 L38 74 H22 L28 44 H8 Z" fill="#fff"/>',
  siren: '<path d="M22 70 V46 A23 23 0 0 1 68 46 V70 Z" fill="#fff"/><rect x="14" y="70" width="62" height="12" rx="3" fill="#fff"/><path d="M45 6 V16 M14 18 L21 25 M76 18 L69 25" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
  car: '<path d="M10 56 L18 34 Q20 28 28 28 H62 Q70 28 72 34 L80 56 V70 H10 Z" fill="#fff"/><circle cx="26" cy="72" r="8" fill="rgba(0,0,0,.5)"/><circle cx="64" cy="72" r="8" fill="rgba(0,0,0,.5)"/>',
  gen: '<rect x="10" y="26" width="70" height="46" rx="6" fill="#fff"/><path d="M48 32 L36 50 H46 L40 66 L56 46 H46 Z" fill="rgba(0,0,0,.45)"/>',
  heli: '<rect x="8" y="16" width="74" height="6" rx="3" fill="#fff"/><rect x="42" y="22" width="6" height="10" fill="#fff"/><ellipse cx="42" cy="48" rx="26" ry="16" fill="#fff"/><rect x="62" y="44" width="24" height="7" fill="#fff"/><path d="M24 68 H60" stroke="#fff" stroke-width="6"/>',
  sneak: '<circle cx="45" cy="22" r="10" fill="#fff"/><path d="M30 80 L40 54 L30 40 L52 34 L62 50 L72 58" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  scratch: '<path d="M20 70 L50 16 M34 76 L64 22 M48 80 L76 30" stroke="#fff" stroke-width="8" stroke-linecap="round"/>',
  cut: '<path d="M14 74 L76 18" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="40" cy="62" r="6" fill="#fff"/><circle cx="56" cy="70" r="5" fill="#fff"/>',
  bite: '<path d="M14 30 Q45 6 76 30 L68 40 L60 30 L52 42 L45 30 L38 42 L30 30 L22 40 Z M14 60 Q45 84 76 60 L68 50 L60 60 L52 48 L45 60 L38 48 L30 60 L22 50 Z" fill="#fff"/>',
  shield: '<path d="M45 8 L78 20 V44 Q78 70 45 84 Q12 70 12 44 V20 Z" fill="#fff"/>',
  bio: '<circle cx="45" cy="45" r="10" fill="#fff"/><circle cx="45" cy="22" r="14" fill="none" stroke="#fff" stroke-width="7"/><circle cx="25" cy="58" r="14" fill="none" stroke="#fff" stroke-width="7"/><circle cx="65" cy="58" r="14" fill="none" stroke="#fff" stroke-width="7"/>',
  sick: '<circle cx="45" cy="45" r="34" fill="none" stroke="#fff" stroke-width="8"/><path d="M28 36 L38 42 M62 36 L52 42" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M30 64 Q37 56 45 64 Q53 72 60 64" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>',
  food: '<path d="M18 40 Q18 20 45 20 Q72 20 72 40 Z" fill="#fff"/><rect x="14" y="44" width="62" height="10" rx="4" fill="#fff"/><path d="M18 58 H72 Q72 74 45 74 Q18 74 18 58 Z" fill="#fff"/>',
  snow: '<path d="M45 8 V82 M13 26 L77 64 M13 64 L77 26" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M36 14 L45 22 L54 14 M36 76 L45 68 L54 76" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>',
  fridge: '<rect x="22" y="6" width="46" height="78" rx="6" fill="#fff"/><path d="M22 32 H68" stroke="rgba(0,0,0,.45)" stroke-width="5"/><rect x="58" y="14" width="5" height="12" fill="rgba(0,0,0,.45)"/><rect x="58" y="40" width="5" height="18" fill="rgba(0,0,0,.45)"/>',
  bolt: '<path d="M52 6 L18 52 H42 L34 84 L72 34 H48 Z" fill="#fff"/>',
  fire: '<path d="M45 6 Q70 34 66 58 A22 22 0 0 1 24 58 Q20 40 36 26 Q36 42 46 44 Q40 26 45 6 Z" fill="#fff"/>'
};
const k_end = k => k;
// moodle real do jogo: H.moodle(k, 'pz:Mood_Panicked', ...) ou 'pz:Status_Hunger' (arquivos em assets/moodles)
// fundo pela regra do jogo (MoodlesUI.render: cinza 0,5 → verde/vermelho puro, nível/4; mesma conta do moodle.js), revisão 09/12. Nível padrão 3.
const moodleCor = (bom, nv) => '#' + (bom ? [0, 1, 0] : [1, 0, 0]).map(v => Math.round((.5 + (v - .5) * Math.max(0, Math.min(4, nv)) / 4) * 255).toString(16).padStart(2, '0')).join('');
const pzMoodle = (n, ok, nv = 3) => `<i class="pzbg" style="background:${moodleCor(ok, nv)}"></i><img src="./assets/moodles/${n}.png"><img src="./assets/moodles/_Moodles_BGoutline.png">`;
const svgIcon = (k, s = 86) => `<svg width="${s}" height="${s}" viewBox="0 0 90 90">${ICON[k]}</svg>`;
// ---- cenas ----
const SC = EP.scenes.map((s, k) => {
  const sec = el('section', 'scene' + (s.red ? ' redbg onred' : ''), null, main); sec.id = 'sc' + k;
  if (s.lab) el('div', 'lab', s.lab, sec);
  return Object.assign({ sec, k, f0: C(s.at) }, s);
});
SC.forEach((s, k) => { s.f1 = k + 1 < SC.length ? SC[k + 1].f0 : 1e9; });
window.__CUTS = SC.map(s => s.f0);
window.__RED = SC.map(s => !!s.red);
const sceneOf = i => { let r = SC[0]; SC.forEach(s => { if (EP.scenes[s.k].at <= i) r = s; }); return r; };
// ---- título por frase ----
const titles = EP.titles.map(t => { const s = sceneOf(t.i); const a = el('div', 't t1', t.a, s.sec), b = el('div', 't t2' + (t.col === 'green' ? ' g' : ''), t.b || '', s.sec);
  a.id = nid('ta'); b.id = nid('tb'); if (t.col === 'bone') b.style.color = 'var(--bone)'; if (t.col === 'yellow') b.style.color = '#ffb020'; if (t.size) b.style.fontSize = t.size + 'px'; if (t.aSize) a.style.fontSize = t.aSize + 'px'; return Object.assign({}, t, { a, b, s }); });
const M = Motion.film({ fps: FPS, duration: DUR, width: 1080, height: 1920, clock: 'smooth' });
window.__M = M;
// portão da transição (21/12): nada da tela (dentro de uma cena) entra antes de TRANS (entrada adiada para TRANS), e a cena que começa
// antes disso fica com opacidade 0 até lá (garantia para o que não usa entrada: texto solto, barra, contador)
if (TRANS) { const naCena = s => { const e = typeof s === 'string' ? document.querySelector(s) : s && s.nodeType ? s : null; return !!(e && e.closest && e.closest('section.scene')); };
  const en = M.enter, wd = M.words, adia = (s, o) => ((o || {}).at ?? 0) < TRANS && naCena(s) ? Object.assign({}, o, { at: TRANS }) : o;
  M.enter = (s, o) => en(s, adia(s, o)); M.words = (s, o) => wd(s, adia(s, o));
  SC.forEach(s => { if (s.f0 < TRANS) M.kf('#' + s.sec.id, 'opacity', [[0, 0], [TRANS - 1, 0], [TRANS, 1]]); }); }
SC.forEach((s, k) => { if (k > 0) M.cut(s.f0, { hide: ['#sc' + (k - 1)], show: ['#sc' + k] }); });
// flash curto em cada corte (impacto de montagem)
const fl = el('div', null, null, main, 'position:absolute;inset:0;background:#fff;pointer-events:none;mix-blend-mode:overlay'); fl.id = 'cutflash';
// 21/12 (kit: sfxDaCena no cfg, o ep-core roda antes do tomada.js): no kit o clarão do corte é sutil (.15): o de .55 lia como luz pulando no corte do mesmo lugar (revisor de luz, EP60 T9|T10)
M.kf('#cutflash', 'opacity', [[0, 0]].concat(...SC.slice(1).map(s => [[s.f0 - 1, 0], [s.f0, s.red ? .0 : ((window.__JOGO || (window.EP && window.EP.sfxDaCena)) ? .15 : .55)], [s.f0 + 5, 0, 'softLand']])));
// vinheta de cor (perigo / infecção) controlada pelo episódio
const vg = el('div', null, null, main, 'position:absolute;inset:0;pointer-events:none;opacity:0'); vg.id = 'vig';
if (window.EP && window.EP.versao) { const v = el('div', 'ver', window.EP.versao, main); v.id = 'verselo';   // selo discreto da build do jogo
  // T25 (Klistro, 29/12; EP ≥ 73): nos 3 s do gancho só título, imagem e modal; o selo entra depois
  const e = +(/ep(\d+)\.html$/.exec(location.pathname)?.[1] || 0); if (e >= 73 && e < 900) M.kf('#verselo', 'opacity', [[89, 0], [96, .72, 'softLand']]); }
if (COM_ABERTURA) { const sc = el('div', null, null, main, 'position:absolute;inset:0;pointer-events:none;background:radial-gradient(110% 80% at 50% 50%,rgba(255,30,50,.0) 20%,rgba(200,0,20,.85) 100%)'); sc.id = 'scarefx';
  M.kf('#scarefx', 'opacity', [[0, 0], [8, 0], [9, 1], [24, .25, 'softLand'], [window.__INTRO, 0]]); const ifl = el('div', null, null, main, 'position:absolute;inset:0;background:#fff;pointer-events:none;mix-blend-mode:overlay;opacity:0'); ifl.id = 'introflash'; M.kf('#introflash', 'opacity', [[0, 0], [window.__INTRO - 1, 0], [window.__INTRO, .6], [window.__INTRO + 5, 0, 'softLand']]); }
SC.forEach((s, k) => { if (s.red) { M.hide('#shade', s.f0); if (k + 1 < SC.length) M.show('#shade', s.f1); } });
// ---- entrada do título (21/12, portão pipeline/tela.mjs; EP54–59: "BICHOS" saindo da tela, "NÃO" gigante sobre "LEITE DE", buraco duplo,
// palavra pulando de linha). O layout final sai UMA vez, com a frase inteira: cada palavra nasce no lugar dela (fixedSlots, sem re-centralizar);
// a linha que não cabe em x 40–1040 (já com a escala de entrada) reduz a fonte até 85% e depois quebra no espaço mais equilibrado (a 1ª linha
// quebrada empurra a 2ª para baixo); a 1ª linha cresce de 0,6 a 1 (nunca passa de 1); a 2ª desce de escala ≤ 1,15, menor quando o vão até a
// vizinha ou a borda não deixa (nenhuma palavra encosta em outra durante a entrada). Mede com a fonte carregada (antes do 1º quadro).
const TMARG = 40, TESC = 1.15, TQ = [];
const T1 = (a, b, at, o = {}, ja) => { TQ.push({ a, b, at: Math.max(at, TRANS), o, ja }); };
const tMede = (h, t, fs) => { const c = h.cloneNode(false); c.removeAttribute('id'); c.style.fontSize = fs + 'px'; c.style.visibility = 'hidden';
  t.split(/(\s+)/).filter(s => s.length).forEach(tk => { if (/^\s+$/.test(tk)) { c.appendChild(document.createTextNode(tk)); return; }
    const s = document.createElement('span'); s.textContent = tk; s.style.cssText = 'display:inline-block;white-space:pre'; c.appendChild(s); });
  h.parentElement.appendChild(c); const m = [...c.children].map(s => { const b = s.getBoundingClientRect(); return { l: b.left, r: b.right, w: b.width, top: Math.round(b.top) }; }); c.remove(); return m; };
const tLinhas = m => { const L = {}; m.forEach(w => { (L[w.top] = L[w.top] || []).push(w); }); return Object.values(L); };
const tCabe = (m, esc) => m.every(w => w.l - (esc - 1) * w.w / 2 >= TMARG - .5 && w.r + (esc - 1) * w.w / 2 <= 1080 - TMARG + .5);
const tEncaixa = (h, esc) => { let t = h.textContent.replace(/\s+/g, ' ').trim(); if (!t) return { extra: 0, m: [] };
  const fs0 = parseFloat(getComputedStyle(h).fontSize); let fs = fs0, m = tMede(h, t, fs), extra = 0;
  const encolhe = () => { while (!tCabe(m, esc) && fs > fs0 * .85 + .01) { fs = Math.max(fs0 * .85, fs - fs0 * .025); m = tMede(h, t, fs); } };
  encolhe();
  if (!tCabe(m, esc) && t.includes(' ')) { let best = null; fs = fs0;
    for (const x of t.matchAll(/ /g)) { const c = t.slice(0, x.index) + '\n' + t.slice(x.index + 1), w = Math.max(...tLinhas(tMede(h, c, fs)).map(l => l[l.length - 1].r - l[0].l)); if (!best || w < best.w) best = { c, w }; }
    t = best.c; m = tMede(h, t, fs); encolhe(); extra = fs; }
  h.style.fontSize = fs + 'px'; h.textContent = t; return { extra, m }; };
// escala de entrada por palavra: cresce (s − 1)·largura/2 de cada lado, no máximo metade do vão até a vizinha (que pode estar entrando junto) e o vão até a margem
const tEsc = (m, esc) => m.map(w => { const lin = tLinhas(m).find(l => l.includes(w)), j = lin.indexOf(w);
  const gl = j > 0 ? w.l - lin[j - 1].r : (w.l - TMARG) * 2, gr = j < lin.length - 1 ? lin[j + 1].l - w.r : (1080 - TMARG - w.r) * 2;
  return Math.max(1, Math.min(esc, Math.floor((1 + Math.min(gl, gr) / w.w) * 1000) / 1000)); });
let tPronto = false;
const montaTitulos = () => { if (tPronto) return; tPronto = true;
  TQ.forEach(q => { const A = tEncaixa(q.a, 1); if (A.extra) q.b.style.setProperty('top', (parseFloat(getComputedStyle(q.b).top) + A.extra) + 'px', 'important');
    if (!q.ja) M.words('#' + q.a.id, { at: q.at, mech: 'pop', gaps: 3, dist: .6, frames: 9, ease: 'snapSettle' });
    if (q.b.textContent.trim()) { const B = tEncaixa(q.b, TESC); if (!q.ja) M.words('#' + q.b.id, { at: q.at + (q.o.d || 6), mech: 'pop', gaps: 3, dist: tEsc(B.m, TESC), frames: 10, ease: 'crashIn' }); } }); };
const tFontes = (document.fonts ? Promise.all([document.fonts.load('900 100px "Inter"').catch(() => 0), document.fonts.ready]) : Promise.resolve()).then(montaTitulos);
{ const s0 = window.__seek; if (s0) window.__seek = t => { montaTitulos(); return s0(t); }; }
// h.cresce: linha ainda escondida (data-cresce) sai do fluxo em runtime/motion.js: visibility guardava o lugar dela e a caixa abria no tamanho final, com vazio preto (EP63, 23/12)
titles.forEach((t, n) => { const at = Math.max(TRANS, (n === 0 || titles[n - 1].s !== t.s) ? Math.max(t.s.f0, C(t.i)) + (t.delay || 0) : C(t.i));
  const nxt = titles.slice(n + 1).find(u => u.s === t.s); const end = nxt ? C(nxt.i) : null;
  if (n > 0 && titles[n - 1].s === t.s) { M.show('#' + t.a.id, at); M.show('#' + t.b.id, at); }
  T1(t.a, t.b, at, t, n === 0 && EP_N >= 70 && EP_N < 90);   // 27/12, Klistro: EP ≥ 70 o título do gancho já nasce inteiro no quadro 0
  if (end != null) { M.hide('#' + t.a.id, end); M.hide('#' + t.b.id, end); } });
// ---- helpers de HUD ----
const H = {
  F, C, M, el, svgIcon, sc: k => SC[k].sec,
  moodle(k, icon, tag, at, ok = false, off = null, top = 640, nivel = 3) { const k0 = k, s = SC[k].sec, id = nid('m'), tid = nid('mt');
    const pz = icon.startsWith('pz:'), m = el('div', 'moodle ' + (pz ? 'pz' : ok ? 'mood-ok' : 'mood-bad'), pz ? pzMoodle(icon.slice(3), ok, nivel) : svgIcon(icon), s, `top:${top}px`); m.id = id;
    const t = el('div', 'mtag', tag, s, `top:${top + 152}px;color:${ok ? 'var(--green)' : 'var(--red2)'}`); t.id = tid;
    if (at >= 0) { M.enter('#' + id, { at, frames: 9, ease: 'crashIn', from: { scale: 2.4, rotation: -12 } }); M.enter('#' + tid, { at: at + 4, frames: 8, from: { y: 20 } }); }   // at < 0: já aceso no quadro 0 (gancho)
    M.kf('#' + id, 'rotation', [[at + 12, 0], [at + 15, -6], [at + 18, 6], [at + 21, 0]]);
    { const k = [[at + 22, 1]]; const endF = off != null ? off : SC[k_end(k0)].f1; for (let f = at + 22; f < Math.min(endF, at + 400); f += 18) k.push([f + 9, 1.07, 'softInOut'], [f + 18, 1, 'softInOut']); M.kf('#' + id, 'scale', k); }
    if (off != null) { M.hide('#' + id, off); M.hide('#' + tid, off); } return id; },
  bar(k, label, keys, opt = {}) { const s = SC[k].sec, id = nid('bar'), pid = nid('pct');
    el('div', 'bartag', label, s, 'left:170px;top:1600px;color:var(--bone)');
    const p = el('div', 'bartag', '', s, 'left:690px;top:1600px;width:220px;text-align:right;color:var(--bone)'); p.id = pid;
    const b = el('div', 'bar', `<i id="${id}" style="background:${opt.color || 'var(--bone)'}"></i>`, s, 'top:1644px');
    M.kf('#' + id, 'scaleX', keys); if (opt.colorKeys) M.kf('#' + id, 'backgroundColor', opt.colorKeys);
    if (opt.count) M.count('#' + pid, opt.count); else p.textContent = opt.text || ''; return id; },
  // item do jogo (arte original, assets/items): quadro de inventário com o ícone e o nome. name = 'Item_Hammer'
  // name também pode ser o id do jogo ('Base.Hammer'): ícone do script do jogo e, com tag null/undefined, o nome PT-BR oficial (revisão 09/12)
  item(k, name, tag, at, o = {}) { const s = SC[k].sec, id = nid('it'), sz = o.size || 150;
    if (name.includes('.')) { const r = (window.PZ_ITENS || {})[name]; if (!r) throw new Error('item do jogo sem ícone em assets/items: ' + name); name = r[0]; if (tag == null) tag = r[1]; }
    const e = el('div', 'pzitem', `<img src="./assets/items/${name}.png" style="width:${sz - 26}px;height:${sz - 26}px">` + (tag ? `<b>${tag}</b>` : ''), s, `left:${o.left ?? 120}px;top:${o.top ?? 1380}px;width:${sz}px`); e.id = id;
    M.enter('#' + id, { at, frames: 8, ease: 'crashIn', from: { scale: 2.2, y: 30 } }); if (o.off != null) M.hide('#' + id, o.off); return id; },
  // fila de itens: list = [[name, tag, at], ...]
  items(k, list, o = {}) { const sz = o.size || 150, gap = o.gap || 26, w = list.length * sz + (list.length - 1) * gap, x0 = o.left ?? Math.round((960 - w) / 2 + 20);
    return list.map(([n, t, at], i) => H.item(k, n, t, at, Object.assign({}, o, { left: x0 + i * (sz + gap), size: sz }))); },
  stamp(k, text, at, top = 1430, ok = false) { const id = nid('st'); const e = el('div', 'stamp', text, SC[k].sec, `top:${top}px` + (ok ? ';border-color:var(--green);color:var(--green)' : '')); e.id = id;
    M.enter('#' + id, { at, frames: 8, ease: 'crashIn', from: { scale: 3, rotation: -20 } }); return id; },
  check(k, at, left = 445, top = 1440) { const id = nid('ck'); el('div', null, '<svg width="190" height="190" viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" fill="#8fe04a"/><path d="M55 104 L88 136 L148 70" stroke="#0d0b0b" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>', SC[k].sec, `position:absolute;left:${left}px;top:${top}px`).id = id;
    M.enter('#' + id, { at, frames: 9, ease: 'crashIn', from: { scale: 2.6 } }); return id; },
  cross(k, at, left = 445, top = 1440) { const id = nid('cx'); el('div', null, '<svg width="190" height="190" viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" fill="#e0263f"/><path d="M62 62 L138 138 M138 62 L62 138" stroke="#fff" stroke-width="20" stroke-linecap="round"/></svg>', SC[k].sec, `position:absolute;left:${left}px;top:${top}px`).id = id;
    M.enter('#' + id, { at, frames: 9, ease: 'crashIn', from: { scale: 2.6 } }); return id; },
  panel(k, title, rows, at, opt = {}) { const id = nid('pn'); const s = SC[k].sec;
    const p = el('div', 'panel inv', `<div class="ptitle">${title}</div>` + rows.map((r, i) => `<div id="${id}r${i}" class="row" style="${r[2] || ''}"><span>${r[0]}</span><span>${r[1] || ''}</span></div>`).join(''), s, opt.style || ''); p.id = id;
    M.enter('#' + id, { at, frames: 10, ease: 'snapSettle', from: { x: -300 } });
    rows.forEach((r, i) => M.enter(`#${id}r${i}`, { at: at + 6 + i * (opt.gap || 6), frames: 7, from: { x: -60 }, ease: 'softLand' })); return id; },
  chip(k, html, at, style) { const id = nid('cp'); el('div', 'chip', html, SC[k].sec, style).id = id; M.enter('#' + id, { at, frames: 9, ease: 'snapSettle', from: { y: 30, scale: 1.2 } }); return id; },
  pct(k, to, at, color = 'var(--red2)', frames = 26) { const id = nid('pc'); el('div', 'pct', '0%', SC[k].sec, `color:${color}`).id = id;
    M.enter('#' + id, { at, frames: 9, ease: 'snapSettle', from: { scale: 1.6 } }); M.count('#' + id, { at, from: 0, to, frames, round: true, format: v => v + '%' }); return id; },
  big(k, html, at, style, from = { scale: 3.5, blur: 14 }) { const id = nid('bg'); el('div', 'big', html, SC[k].sec, style).id = id; M.enter('#' + id, { at, frames: 10, ease: 'crashIn', from }); return id; },
  words(k, html, at, style, mech = 'rise') { const id = nid('w'); el('div', 't', html, SC[k].sec, style).id = id; M.words('#' + id, { at, mech, gaps: 3, dist: 60, frames: 8 }); return id; },
  died(k, text, at) { const id = nid('dd'); el('div', null, text, SC[k].sec, 'position:absolute;left:0;width:1080px;top:1660px;text-align:center;font:600 54px/1 Georgia,serif;font-style:italic;color:var(--bone);text-shadow:0 3px 14px #000').id = id; M.words('#' + id, { at, mech: 'focus', gaps: 4, frames: 10 }); return id; },
  follow(k, at) { const s = SC[k].sec; const b1 = el('div', 'btn', 'SEGUIR', s, 'top:1560px'), b2 = el('div', 'btn', 'SEGUINDO ✓', s, 'top:1560px;background:#2a2222;border:4px solid var(--bone)'), cu = el('div', null, '<svg width="80" height="110" viewBox="0 0 40 55"><path d="M2 2 L2 44 L13 34 L21 52 L28 49 L20 31 L36 31 Z" fill="#fff" stroke="#000" stroke-width="2.5"/></svg>', s, 'position:absolute;left:0;top:0');
    b1.id = nid('b'); b2.id = nid('b'); cu.id = nid('cu'); M.enter('#' + b1.id, { at, frames: 10, ease: 'snapSettle', from: { scale: 1.6, y: 40 } });
    M.cursor('#' + cu.id, { keys: [[at, 1100, 1900, 3, -20], [at + 16, 560, 1630, 1, 0]], ease: 'glide' }); M.press('#' + cu.id, '#' + b1.id, { at: at + 20, frames: 3, release: true });
    M.show('#' + b2.id, at + 25); M.hide('#' + b1.id, at + 25); M.kf('#' + b2.id, 'scale', [[at + 25, 1.12], [at + 34, 1, 'softLand']]); return { b2: b2.id, cu: cu.id }; },
  vig(color, keys) { M.kf('#vig', 'opacity', keys); document.getElementById('vig').style.background = `radial-gradient(120% 80% at 50% 55%, rgba(0,0,0,0) 35%, ${color} 100%)`; },
  VO_END
};
// ---- MODAIS NO PADRÃO DO EP46 (default desde 14/12, Bruno) ----
// Faixa y 1285–1545 (abaixo dos pés, acima da descrição do app), tudo centrado. Um só cartão (ícone do jogo 80 px com sombra ·
// rótulo 28 px mono · número 44 px ou texto 34 px), uma só fileira centrada com sinal (→ + = ✕) no vão, uma só barra de dias
// (mesma escala quando compara), uma só linha de conclusão, selo, ✕/✓ desenhados. Cor: verde = bom/fresco, âmbar = passando/normal,
// vermelho = ruim/perde. Entrada igual em tudo (snapSettle, 9 quadros). Tempo sempre em fração da fala: at = Q.fr(frase, 0..1).
// Uso no cfg:  extras(H) { const Q = H.modal; Q.fila(0, [{ n: 'Base.CannedTomato', lab: 'FECHADO', val: '730 DIAS', cor: Q.V, at: Q.fr(0, .1) }, ...]); }
// Os episódios antigos não chamam H.modal e ficam iguais. Exemplo completo: ep46.cfg.js (helpers locais, mesma conta).
Object.defineProperty(H, 'modal', { configurable: true, get() {
  const V = '#8fe04a', A = '#ffb020', R = '#e0263f', B = '#efe5cf', ICO = 80, TOPO = 1295, FUNDO = 1545;
  const fr = (i, k = 0) => Math.round(F[i] + (F[i + 1] !== undefined ? (F[i + 1] - F[i]) : 200) * k);
  const ico = n => { if (/^(Item_|trait_|profession_)/.test(n)) return n; const r = (window.PZ_ITENS || {})[n]; if (!r) throw new Error('item sem ícone: ' + n); return r[0]; };
  // n = item do jogo ('Base.X' / 'Item_X' / 'trait_X'), moodle do jogo ('Status_X' / 'Mood_X', assets/moodles; EP49) ou textura do jogo com
  // pasta ('weather/fog_0' = assets/weather/fog_0.png, recortada em círculo; EP49: a neblina não tem ícone no jogo)
  const src = n => n.includes('/') ? './assets/' + n : /^(Status|Mood)_/.test(n) ? './assets/moodles/' + n : './assets/items/' + ico(n);
  const img = (n, sz = ICO) => `<img src="${src(n)}.png" style="width:${sz}px;height:${sz}px;image-rendering:pixelated;display:block;margin:0 auto;filter:drop-shadow(0 4px 3px rgba(0,0,0,.6))${n.includes('/') ? ';border-radius:50%;border:2px solid rgba(239,229,207,.45);box-sizing:border-box' : ''}">`;
  const QUADRO = 'position:absolute;box-sizing:border-box;background:rgba(13,11,11,.88);border:3px solid rgba(239,229,207,.45);border-radius:10px;box-shadow:0 10px 26px rgba(0,0,0,.55);color:' + B + ';font:800 28px/1.1 var(--mono);letter-spacing:1px;text-align:center;white-space:nowrap;';
  // AGENDA DE ENTRADAS (21/12, portão pipeline/tela.mjs; EP54–59: modal só com o cabeçalho, última linha < 2 s ou entrando no fade, seta apontando
  // para o vazio). A entrada de cada peça do kit só vira tween depois do extras(H) (flushModal), quando a saída já é conhecida (Q.esconde ou o
  // corte da cena). Regras: nada antes do fim da transição (TRANS) nem do começo da cena; o corpo entra junto ou até 0,5 s depois do cabeçalho
  // (o cabeçalho espera o 1º item); toda peça fica ≥ 2 s na tela antes da saída (se a fala não dá, entra antes da palavra); sinal (→ × + = ✕)
  // entra junto do elemento da direita (até 2 quadros depois). Chamada depois do flush (episódio que monta modal fora do extras) entra na hora.
  // T25 (EP ≥ 73): a caixa da modal não fica vazia na tela (cabeçalho no máximo 4 quadros antes do 1º item)
  const AG = [], SAI = {}, QMIN = 60, QVAZ = +(/ep(\d+)\.html$/.exec(location.pathname)?.[1] || 0) >= 73 ? 4 : 15; let agora = false;
  const agenda = e => { e.pedido = e.at; if (agora) e.fn(Math.max(e.at ?? 0, TRANS)); else AG.push(e); return e; };
  flushModal = () => { if (agora) return; agora = true;
    const fimCena = k => (SC[k].f1 < 1e8 ? SC[k].f1 : Math.round(DUR * FPS)), saida = e => Math.min(SAI[e.grupo] ?? 1e9, fimCena(e.k)), lo = e => Math.max(SC[e.k].f0, TRANS);
    const segura = e => { e.at = Math.max(e.at ?? 0, lo(e)); const s = saida(e); if (s - e.at < QMIN) e.at = Math.max(lo(e), s - QMIN); };
    AG.filter(e => e.tipo === 'item' || e.tipo === 'caixa').forEach(segura);
    AG.filter(e => e.tipo === 'cab').forEach(h => { segura(h); const corpo = AG.filter(e => e.grupo === h.grupo && e.tipo === 'item'); if (!corpo.length) return;
      const c0 = Math.min(...corpo.map(e => e.at)); h.at = Math.min(Math.max(h.at, c0 - QVAZ), c0); });
    AG.filter(e => e.tipo === 'sinal').forEach(s => { s.at = Math.max(s.at ?? 0, lo(s)); if (s.dir) s.at = Math.min(Math.max(s.at, s.dir.at), s.dir.at + 2); });
    const aj = window.__TELA_AJUSTES = [];   // o que a agenda mexeu (o portão tela.mjs lista como INFO): [id, tipo, quadro pedido, quadro usado]
    AG.forEach(e => { if (Math.abs((e.pedido ?? e.at) - e.at) > 2) aj.push([e.id, e.tipo, e.pedido, e.at]); e.fn(e.at); }); };
  if (extrasFeito) flushModal();   // kit aberto depois do extras: entra na hora
  // caixa: quadro solto do kit (cartão, linha, barra de dias, ficha, receita). depois(a): o que anda junto da entrada (contador, barra)
  const caixa = (k, html, at, st, from = { y: 30, scale: 1.15 }, depois = null) => { const id = nid('mq');
    const e = el('div', null, html, SC[k].sec, QUADRO + st); e.id = id; e.dataset.tela = 'modal';
    caixa.ult = agenda({ id, k, at, grupo: id, tipo: 'caixa', fn: a => { M.enter('#' + id, { at: a, frames: 9, ease: 'snapSettle', from }); if (depois) depois(a); } }); return id; };
  const conta = (sel, at, de, ate, fmt, n = 22) => M.count(sel, { at, from: de, to: ate, frames: n, format: fmt });
  // texto que não cabe na largura do cartão encolhe só na horizontal até o corpo efetivo de 28 px (e no máximo 20%); passou disso, quebra a
  // linha dentro da caixa (21/12: "MANTEIGA DE AMENDOIM" chegou a ~18 px no EP57). Nunca vaza (portão tela.mjs: TEXTO PEQUENO, TEXTO FORA DA CAIXA)
  const cabe = (html, id) => `<span${id ? ` id="${id}"` : ''} data-cabe style="display:inline-block;transform-origin:center">${html}</span>`;
  // mede também o que ainda está escondido (19/12, EP57: a ficha da cena final nascia escondida, ficava sem ajuste e o texto vazava da caixa)
  const ajusta = () => document.querySelectorAll('[data-cabe]').forEach(e => { const abre = [];
    for (let p = e; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).display === 'none') { abre.push([p, p.style.display]); p.style.display = 'block'; }
    e.style.transform = ''; e.style.whiteSpace = ''; e.style.width = '';
    const w = e.parentElement.clientWidth, lim = Math.max(.8, Math.min(1, 28 / (parseFloat(getComputedStyle(e).fontSize) || 28))); let n = e.scrollWidth;
    if (n > w && w > 0 && w / n < lim) { e.style.whiteSpace = 'normal'; e.style.width = w + 'px'; n = e.scrollWidth; }
    abre.forEach(([p, d]) => { p.style.display = d; });
    e.style.transform = n > w && w > 0 ? `translateX(${((w - n) / 2).toFixed(1)}px) scaleX(${(w / n).toFixed(3)})` : ''; });   // translate: o texto largo começa na borda esquerda; volta ao centro da caixa
  // ficha/receita lateral na zona fixa (x 40–300, y 560–960): alta demais, tira o opcional ('+' entre ingredientes, depois o ícone do resultado)
  const ajustaFicha = () => document.querySelectorAll('[data-tela="ficha"]').forEach(f => { f.querySelectorAll('[data-opc]').forEach(o => { o.style.display = ''; });
    for (const n of ['1', '2']) if (f.offsetHeight > 400) f.querySelectorAll(`[data-opc="${n}"]`).forEach(o => { o.style.display = 'none'; });
    if (f.offsetHeight > 400) console.warn(`TELA: ficha/receita ${f.id} com ${f.offsetHeight} px de altura (zona 400): cortar ingrediente ou requisito`); });
  // bloco com linha didática (lados, muda, conta, lista) cabe na faixa y 1285–1545
  const altoDid = () => document.querySelectorAll('[data-did]').forEach(b => { if (b.offsetHeight > 262) console.warn(`TELA: modal ${b.id} com ${b.offsetHeight} px de altura (faixa y 1285–1545): encurtar lab/val da linha didática`); });
  // T25 (EP ≥ 73): texto da modal maior no celular: amplia até 1,2× o que ainda cabe na faixa (262 px de altura, 750 de largura)
  const amplia = () => { if (!(EPN >= 73 && EPN < 900)) return; document.querySelectorAll('[data-tela="modal"]').forEach(b => { if (b.dataset.z || !b.offsetHeight) return;
    const linhas = [...b.querySelectorAll('div')].filter(d => d.style.justifyContent === 'center' && d.style.display === 'flex');
    const larg = Math.max(1, ...linhas.map(d => [...d.children].reduce((a, c) => a + c.offsetWidth, 0)));
    const z = Math.min(1.2, 258 / b.offsetHeight, 750 / larg); b.dataset.z = z.toFixed(3); if (z < 1.04) return;
    const w = document.createElement('div'); w.style.zoom = z.toFixed(3); while (b.firstChild) w.appendChild(b.firstChild); b.appendChild(w); }); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { amplia(); ajusta(); ajustaFicha(); altoDid(); });
  { const s0 = window.__seek; let ok = 0; if (s0) window.__seek = t => { if (!ok) { ok = 1; amplia(); ajusta(); ajustaFicha(); } return s0(t); }; }   // de novo no 1º quadro: modais criados depois das fontes (ficha do EP57) também cabem
  // cartão: { n: id do item ('Base.X') ou ícone ('Item_X'), lab, val (número ou texto; ou Q.SIM/Q.NAO), cor, lcor, borda, img, at, de/ate/fmt/fr (contador) }
  const card = (k, c, left, top, w) => { const vid = nid('mv'), txt = typeof c.val === 'string' && !/^[\d.,–]+( DIAS?| H| XP)?$/.test(c.val);
    const id = caixa(k, (c.n ? img(c.n, c.img) : '') + (c.lab ? `<div style="margin-top:6px;color:${c.lcor || B}">${cabe(c.lab)}</div>` : '') +   // sem rótulo: sem a linha vazia (Bruno 15/12)
      (c.val != null ? `<div style="font:900 ${txt ? 34 : 44}px/1 Inter,sans-serif;margin-top:8px;color:${c.cor || B}">${cabe(c.val, vid)}</div>` : ''),
      c.at, `left:${left}px;top:${top}px;width:${w}px;padding:10px 8px 12px` + (c.borda ? `;border-color:${c.borda}` : ''), { scale: 1.15, y: 30 },
      a => { if (c.de != null) conta('#' + vid, a + 8, c.de, c.ate, c.fmt, c.fr || 24); }); return id; };
  const sinal = (k, txt, at, cx, top, cor = B) => { const id = nid('ms');
    el('div', null, txt, SC[k].sec, `position:absolute;left:${cx - 40}px;top:${top}px;width:80px;text-align:center;font:900 56px/1 Inter,sans-serif;color:${cor};text-shadow:0 4px 14px #000`).id = id;
    sinal.ult = agenda({ id, k, at, tipo: 'sinal', fn: a => M.enter('#' + id, { at: a, frames: 8, ease: 'crashIn', from: { scale: 1.15 } }) }); return id; };
  // fileira: cartões e sinais ({ s: '→', at }) na ordem, centrada em x 140–940 (largura útil 800: à direita ficam os botões do app,
  // x > 940; o EP46 usava 960 e encostava neles nas fileiras de 3+); devolve os ids
  const fila = (k, itens, top = TOPO, max = 400) => { const nc = itens.filter(c => !c.s).length, vaos = itens.filter(c => c.s).length, cola = Math.max(0, nc - 1 - vaos);
    const w = Math.min(max, Math.floor((800 - vaos * 76 - cola * 20) / nc)), tot = nc * w + vaos * 76 + cola * 20; let x = 540 - tot / 2, ant = null; const ids = [];
    const alto = itens.some(c => c.val != null) ? 186 : 136;
    let pend = null;
    itens.forEach(c => { if (c.s) { ids.push(sinal(k, c.s, c.at, x + 38, top + alto / 2 - 30, c.cor)); pend = sinal.ult; x += 76; ant = 's'; return; }
      if (ant === 'c') x += 20; ids.push(card(k, c, Math.round(x), top, w)); if (pend) { pend.dir = caixa.ult; pend = null; } x += w; ant = 'c'; });
    return ids; };
  // linha de conclusão centrada
  const linha = (k, html, at, top, cor = B) => caixa(k, html, at, `left:0;right:0;margin:0 auto;width:max-content;top:${top}px;padding:14px 24px;font-size:32px;color:${cor}`);
  // barra de dias: segs = [[dias, cor, texto], ...] proporcionais, crescem da esquerda; ícone n à esquerda. Comparar = mesmo total (seg transparente)
  const dias = (k, rot, segs, at, top, n) => { const w = 600, tot = segs.reduce((a, s) => a + s[0], 0), b = nid('mb');
    const id = caixa(k, `<div style="display:flex;align-items:center;gap:16px">${n ? img(n) : ''}<div><div style="margin-bottom:8px;text-align:left">${rot}</div><div style="display:flex;height:38px;width:${w}px;border-radius:6px;overflow:hidden;background:#0d0b0b">` +
      segs.map(([d, cor, t], i) => `<i id="${b}s${i}" style="display:block;flex:none;width:${Math.max(4, Math.round(w * d / tot))}px;background:${cor};transform-origin:left center;font:800 28px/38px Inter,sans-serif;color:#0d0b0b;text-align:center;font-style:normal;overflow:hidden">${t || ''}</i>`).join('') + '</div></div></div>',
      at, `left:0;right:0;margin:0 auto;width:max-content;top:${top}px;padding:10px 22px 12px`, { y: 30, scale: 1.1 },
      a => segs.forEach((s, i) => M.kf(`#${b}s${i}`, 'scaleX', [[a + 4 + i * 8, 0], [a + 16 + i * 8, 1, 'softLand']]))); return id; };
  // BLOCO (Bruno 15/12, EP49: "modais com títulos e estruturas padronizadas e harmônicas em posição, margem, padding e fontes"): o mesmo quadro
  // em toda fala: largura 800 (x 140–940), topo 1285 (começo da faixa; até ~1540); CABEÇALHO = ícone do jogo 40 px + TÍTULO (mono 28 px, osso) + selo opcional à direita
  // (tag, fundo na cor do bloco); filete na cor do bloco; CORPO em linhas, 12 px entre elas:
  //   { cel: [células e sinais] } célula = ícone 56 · rótulo mono 28 · valor Inter 40 (número) ou 30 (texto), fundo e borda finos, mesma
  //     largura na linha (borda colorida = a célula que importa); sinal { s: '→', at } 56 px no vão
  //   { barra: [[valor, cor, texto], ...], rot, n, at } rótulo (ícone 36 opcional) à esquerda + barra de 500 px; comparar = mesmo total
  //   { frase: html, cor, at } uma linha de conclusão, Inter 34
  // LINHAS DIDÁTICAS (22/12, regras-de-cena D17, T19, T20: o exemplo da fala à vista na palavra). Uma por bloco (a altura da faixa não dá duas):
  //   { lados: [{ certo: false, n, lab, val, at }, { certo: true, n, lab, val, at }] } certo × errado: dois cartões iguais, faixa "✕ ERRADO" vermelha e
  //     "✓ CERTO" verde, cada lado na sua palavra (faixa: 'SEM ISCA' troca o texto da faixa)
  //   { muda: [{ n, lab, val, at }, { n, lab, val, at, cor }] } antes × depois: faixas "ANTES" e "DEPOIS"; a seta entra com o 2º cartão e o 1º apaga
  //     para 55% nessa hora (o olho fica no resultado)
  //   { conta: [{ n, lab, de, ate, un, cor, at }] } número grande que anda de "de" (0 ou o valor já dito) até "ate" (o número da voz) em meio
  //     segundo a partir da palavra e pulsa ao chegar; 1 ou 2 por linha; caixa do tamanho do número final (não reflui)
  //   { lista: [{ n, txt, ok, at }] } recapitulação: 2 ou 3 linhas, cada uma na sua palavra, com ✓ (ok: false = ✕)
  // Padding 12/22/14, cantos 12 (quadro) e 10 (célula); nenhum texto abaixo de 28 px. Tudo entra na palavra: o quadro e o cabeçalho em h.at, cada célula/barra/frase no seu at
  // (snapSettle 9 quadros). Devolve o id do quadro (Q.esconde tira tudo junto).
  // peça do corpo do bloco: entra com a mesma mola das células; depois(a) = o que anda junto (contador, apagar o "antes")
  const peca = (pid, k, at, grupo, depois) => ({ id: pid, k, at, grupo, tipo: 'item', fn: a => { M.enter('#' + pid, { at: a, frames: 9, ease: 'snapSettle', from: { y: 20, scale: 1.1 } }); if (depois) depois(a); } });
  const par = (k, L, grupo, h, ent) => { const cs = L.lados || L.muda, muda = !!L.muda, w = muda ? 347 : 369, dentro = cs.map(() => nid('mw'));
    if (cs.length !== 2) throw new Error(`Q.bloco ${muda ? 'muda' : 'lados'}: precisa de 2 lados, veio ${cs.length}`);
    let html = '<div style="display:flex;justify-content:center;align-items:stretch">', seta = null;
    cs.forEach((c, i) => { const cid = nid('mkc'), certo = c.certo ?? i === 1, cor = c.cor || (muda ? (i ? A : B) : certo ? V : R), faixa = c.faixa || (muda ? (i ? 'DEPOIS' : 'ANTES') : certo ? 'CERTO' : 'ERRADO');
      const marca = muda ? '' : `<div style="flex:none;width:30px">${MARCA(certo ? 'M8 24L19 35L38 11' : 'M11 11L35 35M35 11L11 35', '#0d0b0b').replace(/width="38" height="38"/, 'width="30" height="30"')}</div>`;
      if (i && muda) { const sid = nid('mks'); html += `<div id="${sid}" style="flex:none;align-self:center;width:56px;text-align:center;font:900 48px/1 Inter,sans-serif;color:${cor};text-shadow:0 4px 14px #000">→</div>`;
        seta = { id: sid, k, at: c.at ?? h.at, grupo, tipo: 'sinal', fn: a => M.enter('#' + sid, { at: a, frames: 8, ease: 'crashIn', from: { scale: 1.15 } }) }; ent.push(seta); }
      else if (i) html += '<div style="flex:none;width:12px"></div>';
      html += `<div id="${cid}" style="flex:none;box-sizing:border-box;width:${w}px;border:2px solid ${cor};border-radius:10px;background:rgba(239,229,207,.05);overflow:hidden"><div id="${dentro[i]}">` +
        `<div style="display:flex;align-items:center;justify-content:center;gap:10px;height:38px;padding:0 8px;background:${cor};color:#0d0b0b;font:900 28px/1 Inter,sans-serif">${marca}<div style="min-width:0">${cabe(faixa)}</div></div>` +
        `<div style="display:flex;align-items:center;gap:12px;min-height:92px;padding:8px 10px">${c.n ? `<div style="flex:none">${img(c.n, 64)}</div>` : ''}<div style="flex:1;min-width:0;text-align:${c.n ? 'left' : 'center'}">` +
        (c.lab ? `<div style="font:800 28px/1 var(--mono);color:${c.lcor || B}">${cabe(c.lab)}</div>` : '') +
        (c.val != null ? `<div style="margin-top:${c.lab ? 6 : 0}px;font:900 ${EP_N >= 63 && muda && String(c.val).length < 4 ? 76 : 36}px/1 Inter,sans-serif;color:${cor}">${cabe(c.val)}</div>` : '') + '</div></div></div></div>';
      const e = peca(cid, k, c.at ?? h.at, grupo, i && muda ? a => M.kf('#' + dentro[0], 'opacity', [[a, 1], [a + 9, .55, 'softLand']]) : null);
      ent.push(e); if (seta && i) seta.dir = e; });
    return html + '</div>'; };
  const contador = (k, L, grupo, h, ent) => { const cs = L.conta, w = Math.floor((750 - 12 * (cs.length - 1)) / cs.length), fs = cs.length > 1 ? 56 : 76;
    return '<div style="display:flex;justify-content:center;gap:12px">' + cs.map(c => { const cid = nid('mkc'), vid = nid('mv'), cor = c.cor || B, dec = (String(c.ate).split('.')[1] || '').length, fmt = c.fmt || (v => v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec })), fr = c.fr || 15;
      const larg = Math.max(String(fmt(c.ate)).length, String(fmt(c.de || 0)).length);
      ent.push(peca(cid, k, c.at ?? h.at, grupo, a => { conta('#' + vid, a, c.de || 0, c.ate, fmt, fr); M.kf('#' + vid, 'scale', [[a + fr, 1], [a + fr + 4, 1.12, 'softLand'], [a + fr + 11, 1, 'softLand']]); }));
      return `<div id="${cid}" style="flex:none;box-sizing:border-box;width:${w}px;min-height:112px;display:flex;align-items:center;justify-content:center;gap:16px;padding:10px 14px;border:2px solid ${cor};border-radius:10px;background:rgba(239,229,207,.05)">` +
        `${c.n ? `<div style="flex:none">${img(c.n, 64)}</div>` : ''}${c.lab ? `<div style="flex:0 1 auto;min-width:0;text-align:left;white-space:normal;font:800 28px/1.1 var(--mono);color:${c.lcor || B}">${c.lab}</div>` : ''}` +
        `<div style="flex:none;display:flex;align-items:baseline;gap:10px;font:900 ${fs}px/1 Inter,sans-serif;font-variant-numeric:tabular-nums;color:${cor}"><span id="${vid}" style="display:inline-block;min-width:${(larg * .62).toFixed(2)}em;text-align:right">${fmt(c.de || 0)}</span>${c.un ? `<span style="font-size:36px">${c.un}</span>` : ''}</div></div>`; }).join('') + '</div>'; };
  const lista = (k, L, grupo, h, ent) => { if (L.lista.length > 3) throw new Error(`Q.bloco lista: no máximo 3 linhas, veio ${L.lista.length}`);
    return L.lista.map((c, i) => { const fid = nid('mkf'); ent.push(peca(fid, k, c.at ?? h.at, grupo));
      return `<div id="${fid}" style="display:flex;align-items:center;gap:14px;height:46px${i ? ';margin-top:8px' : ''}">${c.n ? `<div style="flex:none">${img(c.n, 44)}</div>` : ''}` +
        `<div style="flex:1;min-width:0;text-align:left;font:900 32px/1 Inter,sans-serif;color:${c.cor || B}">${cabe(c.txt)}</div><div style="flex:none;width:38px">${c.ok === false ? MARCA('M11 11L35 35M35 11L11 35', R) : MARCA('M8 24L19 35L38 11', V)}</div></div>`; }).join(''); };
  const bloco = (k, h, linhas, top = TOPO - 10) => { const id = nid('mk'), cor = h.cor || B, IN = 750, ent = [];
    let html = `<div style="display:flex;align-items:center;gap:14px;height:42px">${h.n ? `<div style="flex:none">${img(h.n, 40)}</div>` : ''}` +
      `<div style="flex:1;min-width:0;text-align:left;font:800 28px/1 var(--mono);letter-spacing:2px;color:${B}">${cabe(h.titulo)}</div>` +
      (h.tag ? `<div style="flex:none;font:900 28px/1 Inter,sans-serif;color:#0d0b0b;background:${cor};border-radius:8px;padding:7px 12px">${h.tag}</div>` : '') +
      `</div><div style="height:3px;margin:8px 0 10px;background:${cor};opacity:.6;border-radius:2px"></div>`;
    const LIN = [];   // h.cresce (EP62, Bruno 23/12: "refinamento das modais"): cada linha depois da 1ª só ocupa espaço na sua palavra, sem caixa preta vazia
    const cresce = () => { while (LIN.length) { const [wid, de, ate] = LIN.shift(); ent.slice(de, ate ?? ent.length).forEach(e => { const f = e.fn; e.fn = a => { M.hide('#' + wid, 0); M.show('#' + wid, a); f(a); }; }); } };
    linhas.forEach((L, li) => { if (h.cresce && li) { const wid = nid('mkl'); if (LIN.length) LIN[LIN.length - 1][2] = ent.length; else if (html.endsWith('<!--l-->')) html += '</div>'; html += `${li > 1 ? '</div>' : ''}<div id="${wid}" data-cresce="1">`; LIN.push([wid, ent.length]); }
      if (li) html += '<div style="height:12px"></div>';
      if (L.barra) { const rid = nid('mkb'), tot = L.barra.reduce((a, s) => a + s[0], 0), BW = 500;
        html += `<div id="${rid}" style="display:flex;align-items:center;gap:14px"><div style="flex:1;min-width:0;display:flex;align-items:center;gap:10px;text-align:left;font:800 28px/1.1 var(--mono);white-space:normal">` +
          `${L.n ? `<div style="flex:none">${img(L.n, 36)}</div>` : ''}<div>${L.rot}</div></div><div style="flex:none;display:flex;height:${L.alt || 42}px;width:${BW}px;border-radius:6px;overflow:hidden;background:#0d0b0b;border:2px solid rgba(239,229,207,.2);box-sizing:border-box">` +
          L.barra.map(([d, c, t], i) => `<i id="${rid}s${i}" style="display:block;flex:none;width:${Math.max(4, Math.round((BW - 4) * d / tot))}px;background:${c};transform-origin:left center;font:800 ${L.alt > 50 ? 34 : 28}px/${(L.alt || 42) - 4}px Inter,sans-serif;color:#0d0b0b;text-align:center;font-style:normal;overflow:hidden">${t || ''}</i>`).join('') + '</div></div>';
        ent.push({ id: rid, k, at: L.at ?? h.at, grupo: id, tipo: 'item', fn: a => { M.enter('#' + rid, { at: a, frames: 9, ease: 'snapSettle', from: { y: 20, scale: 1.08 } });
          L.barra.forEach((_, i) => M.kf(`#${rid}s${i}`, 'scaleX', [[a + 4 + i * 8, 0], [a + 16 + i * 8, 1, 'softLand']])); } }); return; }
      if (L.frase != null) { const fid = nid('mkf'); html += `<div id="${fid}" style="font:900 ${L.fs || 34}px/1.1 Inter,sans-serif;color:${L.cor || B}">${cabe(L.frase)}</div>`;
        ent.push({ id: fid, k, at: L.at ?? h.at, grupo: id, tipo: 'item', fn: a => M.enter('#' + fid, { at: a, frames: 9, ease: 'snapSettle', from: { y: 20, scale: 1.1 } }) }); return; }
      if (L.lados || L.muda) { html += par(k, L, id, h, ent); return; }
      if (L.conta) { html += contador(k, L, id, h, ent); return; }
      if (L.lista) { html += lista(k, L, id, h, ent); return; }
      const cs = L.cel, nc = cs.filter(c => !c.s).length, vs = cs.filter(c => c.s).length; let cola = 0, a = null;
      cs.forEach(c => { if (!c.s && a === 'c') cola++; a = c.s ? 's' : 'c'; });
      const w = Math.min(L.max || 250, Math.floor((IN - vs * 56 - cola * 12) / nc)); a = null; let pend = null; html += '<div style="display:flex;justify-content:center;align-items:center">';
      cs.forEach(c => { if (c.s) { const sid = nid('mks'); html += `<div id="${sid}" style="flex:none;width:56px;text-align:center;font:900 48px/1 Inter,sans-serif;color:${c.cor || B};text-shadow:0 4px 14px #000">${c.s}</div>`;
          pend = { id: sid, k, at: c.at ?? h.at, grupo: id, tipo: 'sinal', fn: a => M.enter('#' + sid, { at: a, frames: 8, ease: 'crashIn', from: { scale: 1.15 } }) }; ent.push(pend); a = 's'; return; }
        const cid = nid('mkc'), vid = nid('mv'), txt = typeof c.val === 'string' && !/^[\d.,–×÷%+−-]+( DIAS?| H| XP| °C)?$/.test(c.val);
        html += (a === 'c' ? '<div style="flex:none;width:12px"></div>' : '') + `<div id="${cid}" style="flex:none;box-sizing:border-box;width:${w}px;padding:8px 6px 10px;border:2px solid ${c.borda || 'rgba(239,229,207,.18)'};border-radius:10px;background:rgba(239,229,207,.05)">` +
          `<div style="height:56px;display:flex;align-items:center;justify-content:center">${c.icone || (c.n ? img(c.n, 56) : '')}</div>` +
          (c.lab ? `<div style="margin-top:6px;font:800 28px/1 var(--mono);color:${c.lcor || B}">${cabe(c.lab)}</div>` : '') +
          (c.val != null ? `<div style="margin-top:6px;font:900 ${txt ? 30 : 40}px/1 Inter,sans-serif;color:${c.cor || B}">${cabe(c.val, vid)}</div>` : '') + '</div>';
        const ce = { id: cid, k, at: c.at ?? h.at, grupo: id, tipo: 'item', fn: a => { M.enter('#' + cid, { at: a, frames: 9, ease: 'snapSettle', from: { y: 20, scale: 1.1 } }); if (c.de != null) conta('#' + vid, a + 6, c.de, c.ate, c.fmt, c.fr || 24); } };
        ent.push(ce); if (pend) { pend.dir = ce; pend = null; } a = 'c'; });
      html += '</div>'; });
    if (h.cresce && linhas.length > 1) html += '</div>'; cresce();
    (window.__CARTOES ||= []).push({ id, k, h, linhas });   // cartão único (cartao.js, EP74 em diante)
    el('div', null, html, SC[k].sec, QUADRO + `left:140px;top:${top}px;width:800px;padding:12px 22px 14px;border-radius:12px;border-color:${h.cor ? cor + '99' : 'rgba(239,229,207,.45)'}`).id = id;
    if (k === 0 && EPN >= 73 && EPN < 900) document.getElementById(id).style.setProperty('display', 'none', 'important');   // T26 (Klistro, 29/12): gancho sem modal, a cena usa a tela
    document.getElementById(id).dataset.tela = 'modal'; if (linhas.some(L => L.lados || L.muda || L.conta || L.lista)) document.getElementById(id).dataset.did = '1';
    agenda({ id, k, at: h.at, grupo: id, tipo: 'cab', fn: a => M.enter('#' + id, { at: a, frames: 9, ease: 'snapSettle', from: { y: 30, scale: 1.1 } }) }); ent.forEach(agenda); return id; };
  // número que conta dentro de um texto: Q.num(id) no html + Q.conta('#'+id, at, de, ate)
  const num = (id, cor) => `<b id="${id}"${cor ? ` style="color:${cor}"` : ''}>0</b>`;
  const selo = (k, txt, at, top) => { const id = H.stamp(k, txt, at, top, false); document.getElementById(id).style.cssText += ';font-size:52px;white-space:nowrap;width:max-content;left:0;right:0;margin:0 auto;padding:14px 30px'; return id; };
  // saída padrão (Bruno, 15/12): fade de 6 quadros terminando em at; canal/qualidade-de-take.md §4
  const esconde = (ids, at, q = 6) => [].concat(ids).forEach(id => { SAI[id] = Math.min(SAI[id] ?? 1e9, at - q); M.kf('#' + id, 'opacity', [[at - q, 1], [at, 0, 'softLand']]); M.hide('#' + id, at); });
  const MARCA = (d, cor) => `<svg width="38" height="38" viewBox="0 0 46 46" style="position:static;display:block;margin:0 auto"><path d="${d}" fill="none" stroke="${cor}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // título 45 px mais alto (mais vão para a cena 3D quando a câmera chega perto); opcional, como no EP46
  const tituloAlto = () => el('style', null, '.lab{top:141px!important}.t1{top:205px!important}.t2{top:317px!important}', document.head);
  // RECEITA LATERAL (EP52, ok do Bruno 16/12): craft na coluna da esquerda — ingredientes somados, seta e o item feito embaixo, com os requisitos.
  //   receita(k, { ing: [[ícone, quantidade, NOME]], res: ícone, nome: 'ARMADILHA<br>DE CAIXA', req: ['SERRA + MARTELO', 'ARMADILHAS 2'], at, ate })
  // 21/12 (portão tela.mjs, FICHA FORA DA ZONA): zona fixa x 40–300, y 560–960; ingrediente numa linha (ícone ×N NOME); alta demais, some o '+'
  // e depois o ícone do resultado (ajustaFicha); ainda alta = aviso TELA no console e erro no portão (cortar ingrediente ou requisito no cfg)
  const receita = (k, r) => { const quando = [], em = (at, h) => { if (at == null) return h; at = limpo(k, at); const i = nid('mr'); quando.push([i, at]); return `<div id="${i}">${h}</div>`; };   // cada peça pode ter a palavra dela: [ícone, n, NOME, at] e resAt
    const um = ([ic, q, n]) => `<div style="display:grid;grid-template-columns:46px 1fr;column-gap:10px;align-items:center;height:50px;padding:0 4px">${img(ic, 44)}<div style="min-width:0;text-align:left;font:800 28px/1 var(--mono)">${cabe(`<b style="font:900 34px/1 Inter,sans-serif">×${q}</b> ${n}`)}</div></div>`;
    const req = (r.req || []).map(t => `<div style="margin-top:6px;font:800 28px/1 var(--mono)">${cabe(t)}</div>`).join('');
    const id = caixa(k, `<div style="margin-bottom:6px;font:800 28px/1 var(--mono);color:${A}">RECEITA</div>` + r.ing.map((g, i) => em(g[3], (i ? '<div data-opc="1" style="font:900 28px/24px Inter,sans-serif">+</div>' : '') + um(g))).join('') +
      em(r.resAt, `<div style="margin:0 0 2px;font:900 30px/1 Inter,sans-serif;color:${V}">↓</div><div style="margin:0 6px;padding:6px 4px 8px;border:3px solid ${V};border-radius:10px"><div data-opc="2">${img(r.res, 48)}</div><div style="margin-top:4px;font:900 28px/1.1 Inter,sans-serif;color:${V}">${cabe(r.nome)}</div></div>`) + req,
      limpo(k, r.at), `left:40px;top:560px;width:260px;padding:10px 6px;border-color:${V}`); document.getElementById(id).dataset.tela = 'ficha'; quando.forEach(([i, at]) => M.kf('#' + i, 'opacity', [[at, 0], [at + 7, 1, 'softLand']])); if (r.ate != null) esconde(id, r.ate); return id; };
  // FICHA LATERAL (EP51/52): ícone + rótulo + valor. No máximo 1 ficha na tela junto da modal: a ficha nova tira a anterior do mesmo take.
  const fichas = {}, EPN = +(/ep(\d+)\.html$/.exec(location.pathname)?.[1] || 0);
  // GANCHO LIMPO (Klistro, 29/12; EP ≥ 71; D26): na T0 a ficha lateral só entra aos 3 s; antes disso, só título e imagem (e a modal de baixo)
  const limpo = (k, at) => k === 0 && EPN >= 71 && EPN < 900 ? Math.max(at, 90) : at;
  const ficha = (k, f) => { f = { ...f, at: limpo(k, f.at) }; const ic = /^(Mood|Status)_/.test(f.n) ? `<div style="width:74px;margin:0 auto;padding:6px 0;background:url(./assets/moodles/_Moodles_BGsolid.png) center/contain no-repeat">${img(f.n, 62)}</div>` : img(f.n, 62);
    const id = caixa(k, `${ic}<div style="margin-top:6px">${cabe(f.lab)}</div>${f.val ? `<div style="margin-top:6px;font:900 ${f.nota ? 34 : 30}px/1 Inter,sans-serif;color:${f.cor}">${cabe(f.val)}</div>` : ''}${(f.nota || []).map((t, i) => `<div style="margin-top:${i ? 4 : 8}px;font:800 28px/1.1 var(--mono)">${cabe(t)}</div>`).join('')}`,   // nota: linhas curtas com o dado extra da tomada (Bruno, 25/12)
      f.at, `left:40px;top:560px;width:260px;padding:10px 6px 12px;border-color:${f.cor}`); document.getElementById(id).dataset.tela = 'ficha'; if (fichas[k]) esconde(fichas[k], f.at); fichas[k] = id; if (f.ate != null) esconde(id, f.ate); return id; };
  // NOTAS LATERAIS (Bruno 25/12, EP66: "modais laterais com mais dicas/dados de cada take"): título + 2 a 4 linhas (ícone · rótulo · valor) na zona da
  // ficha; completa a fala com dado validado que a voz não diz, nunca repete a modal de baixo. Uma por tomada, no lugar da ficha/receita.
  //   notas(k, { titulo: 'PODRE EM', cor: A, itens: [[ícone, 'FRANGO', '4 DIAS', cor, at?]], at, ate })
  const notas = (k, n) => { (window.__NOTAS ||= []).push(k);   // T16: o portão da casa confere uma por tomada
    if (k === 0 && EPN >= 73 && EPN < 900) return nid('mq');   // T25: gancho sem nota lateral (um foco por vez)
    n = { ...n, at: limpo(k, n.at) };
    // T25 (Klistro, 29/12; EP ≥ 73): um dado por nota, em letra grande (2 a 4 linhas miúdas não são lidas no celular)
    const grande = EPN >= 73 && EPN < 900; if (grande) n.itens = n.itens.slice(0, 1);
    const cor = n.cor || A, ps = n.itens.map(() => nid('mn'));
    const id = caixa(k, `<div style="padding:0 0 6px;font:800 28px/1 var(--mono);color:${cor}">${cabe(n.titulo)}</div>` + n.itens.map(([ic, lab, val, c], i) =>
      `<div id="${ps[i]}" style="display:grid;grid-template-columns:${grande ? '1fr' : '44px 1fr'};column-gap:7px;align-items:center;padding:7px 0;border-top:2px solid rgba(239,229,207,.18)">${!ic ? '<i></i>' : /^(Mood|Status)_/.test(ic) ? `<div style="width:44px;padding:3px 0;background:url(./assets/moodles/_Moodles_BGsolid.png) center/contain no-repeat">${img(ic, 38)}</div>` : img(ic, 44)}<div style="min-width:0;text-align:${grande ? 'center' : 'left'}">` +
      (lab ? `<div style="font:800 ${grande ? 30 : 28}px/1.05 var(--mono);color:${B}">${cabe(lab)}</div>` : '') + (val ? `<div style="margin-top:${lab ? 5 : 0}px;font:900 ${grande ? 42 : 30}px/1 Inter,sans-serif;color:${c || cor}">${cabe(val)}</div>` : '') + '</div></div>').join(''),
      n.at, `left:40px;top:560px;width:260px;padding:10px 8px 6px;border-color:${cor}`); document.getElementById(id).dataset.tela = 'ficha';
    (window.__CARTOES ||= []).push({ id, k, nota: n });
    ps.forEach((p, i) => { const a = limpo(k, n.itens[i][4] ?? n.at + 5 + i * 7); M.kf('#' + p, 'opacity', [[a, 0], [a + 7, 1, 'softLand']]); }); if (n.ate != null) esconde(id, n.ate); return id; };
  // traço do personagem com os pontos ao lado (Bruno 24/12, T22): −N vermelho = custa, +N verde = devolve. Uso: { frase: Q.traco('trait_herbalist', 'HERBALISTA', -4), at }
  const traco = (n, nome, pts, un = 'PONTOS') => `<div style="display:flex;align-items:center;gap:14px">${n ? img(n, 50) : ''}<div style="color:${B}">${nome}</div><div style="color:${pts < 0 ? R : V}">${pts < 0 ? '−' : '+'}${Math.abs(pts)}${un ? ' ' + un : ''}</div></div>`;
  const Q = { traco, V, A, R, B, ICO, receita, ficha, notas, TOPO, FUNDO, fr, img, caixa, conta, card, sinal, fila, linha, dias, bloco, num, selo, esconde, tituloAlto,
    NAO: MARCA('M11 11L35 35M35 11L11 35', R), SIM: MARCA('M8 24L19 35L38 11', V), nid: () => nid('mn') };
  Object.defineProperty(H, 'modal', { value: Q }); return Q; } });
let flushModal = null, extrasFeito = false;   // H.modal (21/12): as entradas do kit viram tween depois do extras, quando a saída de cada peça já é conhecida
if (EP.extras) EP.extras(H);
extrasFeito = true; if (flushModal) flushModal();
window.__worldReady = new Promise(r => window.__resolveWorld = r);
window.__ready = Promise.all([Motion.loaded(), window.__worldReady, document.fonts ? document.fonts.ready : 0, tFontes]);   // fontes: H.modal mede o texto; tFontes: título montado com a fonte certa
})();
