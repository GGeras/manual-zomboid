// EDIÇÃO DINÂMICA — padrão do canal (Klistro, 29/12; canal/edicao-dinamica.md). Liga só em episódio com EP.edicao no epNN.cfg.js; sem isso nada muda.
// Planos, etiquetas, troca com item e "segue o manual" vêm do cfg; golpe, sentar e marcação vêm da cena (acao e marcar), no quadro exato.
// O close é da câmera do jogo (setViewOffset na ortográfica): o 3D é redesenhado em resolução cheia, a interface fica parada.
import { THREE, cam, cv, S, scene } from './engine.js';
import { cartao, cartoes, quadroCartoes, doKit } from './cartao.js';

let ACAO = null, MARCA = null;
// AÇÃO EM CENA (golpe, empurrão, sentar): de/ate/contatos em quadros da tomada. Dentro dela não há corte nem close: quadro aberto, quem age e o alvo inteiros e nítidos; o contato dá um soco curto de câmera
export function acao(lf, de, ate, o = {}) { if (lf >= de && lf < ate) ACAO = { lf, z: Math.min(1.25, o.z ?? 1), alvo: o.alvo ?? 'quadro', contatos: o.contatos || [] }; }
// MARCAÇÃO NO CHÃO (o quadrado do cursor do jogo) no ladrilho de destino, ANTES da ação: some antes do contato
export function marcar(lf, de, ate, pos) { if (lf >= de && lf < ate) MARCA = { u: (lf - de) / 30, falta: (ate - lf) / 30, pos }; }

// do EP74 em diante a camada liga sozinha só para o cartão (as modais do kit viram cartão); closes, trocas e "segue" só com EP.edicao
const EPN = +(/ep(\d+)\.html$/.exec(location.pathname)?.[1] || 0);
if (window.EP?.edicao || (EPN >= 74 && EPN < 900)) {
  const L = 1080, A = 1920;
  const lerp = (a, b, t) => a + (b - a) * t;
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), suave = v => { v = lim(v); return v * v * (3 - 2 * v); };
  const mola = f => f <= 0 ? 0 : f >= 1 ? 1 : 1 + 2.7 * (f - 1) ** 3 + 1.7 * (f - 1) ** 2;
  const decai = (s, t, v) => s >= t ? Math.exp(-(s - t) * v) : 0;
  const el = (css, html = '') => { const e = document.createElement('div'); e.style.cssText = css; e.innerHTML = html; document.body.append(e); return e; };
  const osso = n => () => S.pz.bones[n].getWorldPosition(new THREE.Vector3());
  const ALVO = { rosto: osso('Bip01_Head'), maos: osso('Bip01_R_Hand'), corpo: osso('Bip01_Pelvis'), chao: () => S.g.position.clone().add(new THREE.Vector3(0, .1, 0)) };
  const tela = p => { const v = p.clone().project(cam); return [(v.x + 1) / 2 * L, (1 - v.y) / 2 * A]; };
  const T = (k, w) => window.__CUTS[k] / 30 + (w == null ? 0 : window.EP.PAL[k][w]);

  const planos = [], palavras = [], trocas = [], seguir = [];
  const BONE = '#efe5cf', RED = '#e0263f', BLK = '#0d0b0b';
  const COR = { v: '#8fe04a', a: '#ffb020', r: '#ff4257', b: BONE };
  const arte = n => `./assets/${/^(Mood|Status)_/.test(n) ? 'moodles' : 'items'}/${n}.png`;
  const icone = (n, px) => `<img src="${arte(n)}" style="width:${px}px;height:${px}px;image-rendering:pixelated;vertical-align:middle">`;
  // API do cfg. plano(k, i, fim, alvo, z): da palavra i da tomada k até "fim" (segundos)
  const ALT = { rosto: 760, maos: 900, corpo: 860, quadro: 960 };   // o assunto fica acima do cartão
  const subidas = [];
  const API = { T,
    sobe: (a, b, px) => subidas.push({ a, b, px }),   // tomada de perto com cartão: o quadro sobe (fixo na tomada) e o assunto fica inteiro
    plano: (a, b, alvo = 'corpo', z = 1.6) => planos.push({ a, b, z: Math.min(1.55, z), alvo, y: ALT[alvo], x: 540 }),
    etiqueta: (t, texto, { ic, cor = RED, y = 1090, dur = 1.3 } = {}) => palavras.push({ t, dur, e: el(`position:fixed;left:50%;top:${y}px;z-index:30;display:none;white-space:nowrap;background:rgba(14,12,12,.9);border:3px solid rgba(239,229,207,.4);border-left:18px solid ${cor};padding:16px 36px 16px 26px;font:900 100px/1 Inter,sans-serif;color:${BONE};letter-spacing:-1px`, (ic ? icone(ic, 100) + '<span style="display:inline-block;width:20px"></span>' : '') + `<span style="vertical-align:middle">${texto}</span>`) }),
    troca: (t, ic) => trocas.push({ t, ic }),
    seguir: (a, b, o) => seguir.push({ a, b, ...o }),
    cartao };   // cartão único: cartao.js
  let convite, cursor, escondidos = [];
  const monta = () => {
    window.EP.edicao?.(API);
    const kit = window.__CARTOES || [];
    if (EPN >= 74 || !cartoes.length) doKit(kit, T, window.EP.END, window.__CUTS.length);
    // "segue o manual" liga sozinho na fala do convite (30/12): o cfg só declara seguir() para trocar o texto ou o tempo
    const k = (window.TXT || []).findIndex(t => /^Segue o Manual/i.test(t));
    if (!seguir.length && k >= 0) { const texto = window.TXT[k].replace(/^Segue o Manual:?\s*(no próximo,?\s*)?/i, '').replace(/[.!]+$/, '').toUpperCase();
      API.seguir(T(k) + .5, (k + 1 < window.__CUTS.length ? T(k + 1) : window.EP.END) - .25, { ic: kit.find(r => r.k === k && r.h)?.h.n || 'Item_Book', texto }); }
    escondidos = kit.map(r => document.getElementById(r.id)).filter(Boolean);   // o cartão é a cara das modais do kit
    if (palavras.length > 2) console.warn(`EDIÇÃO: ${palavras.length} etiquetas (máximo 2)`);
    if (trocas.length > 4) console.warn(`EDIÇÃO: ${trocas.length} trocas com item (máximo 4)`);
    planos.forEach(p => { if (p.b - p.a < .7) console.warn(`EDIÇÃO: plano curto em ${p.a.toFixed(2)} s`); });
    const q = seguir[0]; if (!q) return;
    convite = el('position:fixed;left:130px;top:1110px;width:820px;box-sizing:border-box;min-height:380px;z-index:31;display:none;background:#0e0c0c;border:3px solid rgba(239,229,207,.4);border-top:10px solid #e0263f;padding:28px 24px 30px;text-align:center;color:#efe5cf;font:900 52px/1.15 Inter,sans-serif', `<img src="./assets/logo/icone-132.png" style="height:110px"><div style="font:800 28px/1 var(--mono);letter-spacing:4px;color:#e0263f;margin-top:8px">MANUAL ZOMBOID</div><div style="margin-top:14px;font-size:72px">SEGUE O MANUAL</div><div style="margin-top:12px;font:800 34px/1.2 var(--mono)"><img src="${arte(q.ic)}" style="height:54px;vertical-align:middle;margin-right:12px">A SEGUIR: ${q.texto}</div><div class="bt" style="display:inline-block;margin-top:22px;padding:18px 60px;background:#d8283f;border:4px solid #0b0806;font:900 56px/1 Inter,sans-serif">SEGUIR</div>`);
    cursor = el('position:fixed;z-index:32;display:none;width:84px;height:84px', '<svg viewBox="0 0 10 10" width="84" height="84"><path d="M1 0.5L8.5 5.2L5.2 5.9L7 9L5.4 9.7L3.8 6.5L1 8.6Z" fill="#fff" stroke="#0b0806" stroke-width=".55"/></svg>');
  };
  // chicote: borrão só de lado
  el('position:absolute', '<svg width="0" height="0"><filter id="chic" x="-20%" y="0" width="140%" height="100%"><feGaussianBlur stdDeviation="0 0"/></filter></svg>');
  // foco: em close, o entorno desfoca (fica entre o 3D e a interface)
  const foco = document.createElement('canvas'); foco.width = L; foco.height = A; foco.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;pointer-events:none;display:none'; cv.after(foco); const fc = foco.getContext('2d');
  let onde = null;   // depois do draw(): copia o 3D desfocado em volta do assunto
  window.__edicaoDepois = () => { foco.style.display = onde ? 'block' : 'none'; if (!onde) return; const [x, y] = onde;
    fc.globalCompositeOperation = 'source-over'; fc.clearRect(0, 0, L, A); fc.filter = 'blur(7px) brightness(.82)'; fc.drawImage(cv, -24, -24, L + 48, A + 48); fc.filter = 'none';
    fc.globalCompositeOperation = 'destination-in'; fc.save(); fc.translate(x, y); fc.scale(1, 1.25);
    const m = fc.createRadialGradient(0, 0, 290, 0, 0, 640); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, '#000'); fc.fillStyle = m; fc.fillRect(-2 * L, -2 * A, 4 * L, 4 * A); fc.restore(); };
  // passagem: o item do próximo assunto atravessa a lente e a cena troca por trás dele
  const voa = el('position:fixed;left:0;top:0;width:540px;height:540px;z-index:28;display:none;image-rendering:pixelated;background:center/contain no-repeat;filter:drop-shadow(0 30px 40px rgba(0,0,0,.65))');
  // marcação no chão (no lugar da seta): o quadrado do cursor do jogo, em 3D, no ladrilho em que ele mexe; o personagem passa por cima
  const quad = new THREE.Group(), mat = op => new THREE.MeshBasicMaterial({ color: 0x8fe04a, transparent: true, opacity: op, depthWrite: false });
  const chapa = (w, d, x, z, op) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(op)); m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); m.renderOrder = 5; m.userData.base = op; quad.add(m); };
  chapa(.96, .96, 0, 0, .22);   // miolo
  for (const [i, j] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { chapa(.34, .08, i * .33, j * .46, 1); chapa(.08, .34, i * .46, j * .33, 1); }   // quinas
  quad.visible = false; scene.add(quad);
  const marca = () => { const q = MARCA; MARCA = null; quad.visible = !!q; if (!q) return;
    const f = mola(q.u / .3); quad.position.set(Math.floor(q.pos.x) + .5, .05, Math.floor(q.pos.z) + .5);
    quad.scale.setScalar(1.7 - .7 * f); quad.children.forEach(c => { c.material.opacity = c.userData.base * Math.min(1, q.u / .12) * suave(q.falta / .25) * (.82 + .18 * Math.sin(q.u * 10)); }); };
  let pronto = false;

  window.__edicaoIni = () => { MARCA = null; ACAO = null; };   // a preparação da página roda tomadas sem desenhar
  window.__edicao = s => {
    if (!pronto) { monta(); pronto = true; }
    cv.style.filter = '';
    const ac = ACAO; ACAO = null;
    let soco = 0;
    const q = planos.find(q => s >= q.a - 1e-4 && s < q.b - 1e-4); let z = 1, ax = 540, ay = 960, ox = 540, oy = 960, k = 0;
    if (ac) { ac.contatos.forEach(c => { const d = (ac.lf - c) / 30; if (d >= 0) soco = Math.max(soco, Math.exp(-d * 6)); });
      z = ac.z * (1 + .025 * soco); if (ac.alvo !== 'quadro') { cam.updateMatrixWorld(true); S.g.updateMatrixWorld(true); [ax, ay] = tela(ALVO[ac.alvo]()); oy = ALT[ac.alvo]; k = suave((z - 1) / .25); } }
    else if (q) { if (!q.ponto) { cam.updateMatrixWorld(true); S.g.updateMatrixWorld(true); q.ponto = ALVO[q.alvo]().clone(); }   // alvo parado: seguir o osso tremia o quadro
      k = Math.min(suave((s - q.a) / .45), suave((q.b - s) / .45)); z = 1 + (q.z - 1) * k + .02 * suave((s - q.a) / (q.b - q.a)) * k;
      cam.updateMatrixWorld(true); [ax, ay] = tela(q.ponto); oy = q.y; }
    const sobe = subidas.find(u => s >= u.a && s < u.b)?.px || 0;
    if (z > 1.001 || sobe) {
      const w = L / z, h = A / z, x = lim(ax - (lerp(ax, 540, k) ) / z, 0, L - w), y = lim(ay - lerp(ay, oy, k) / z, 0, A - h) + sobe / z;
      cam.setViewOffset(L, A, x, y, w, h); cam.updateProjectionMatrix();
    }
    onde = null;   // sem desfoque do entorno: ligava e desligava a cada close   // desfoque do entorno só em close parado
    let n = -1, f = 0; trocas.forEach(({ t }, i) => { const v = (s - t + .19) / .38; if (v > 0 && v < 1) { n = i; f = v; } });
    voa.style.display = n < 0 ? 'none' : 'block';
    if (n >= 0) { const u = f - .5, x = 270 - u * 2300 * (0.35 + 2.2 * u * u), esc = 1.55 - 1.6 * u * u; voa.style.backgroundImage = `url(${arte(trocas[n].ic)})`; voa.style.transform = `translate(${x}px, ${690 + u * 260}px) rotate(${-40 * u}deg) scale(${esc})`; }
    marca();
    escondidos.forEach(x => { x.style.visibility = 'hidden'; });   // o conteúdo delas está no cartão
    quadroCartoes(s);
    palavras.forEach(q => { const d = s - q.t, on = d >= 0 && d < q.dur; q.e.style.display = on ? 'block' : 'none'; if (on) { q.e.style.opacity = suave((q.dur - d) / .12); q.e.style.transform = `translateX(-50%) scale(${.4 + .6 * mola(d / .22)})`; } });
    seguir.forEach(q => { const on = s >= q.a && s < q.b, d = s - q.a; convite.style.display = cursor.style.display = on ? 'block' : 'none'; if (!on) return;
      convite.style.transform = `translateY(${(1 - mola(d / .4)) * 120}px) scale(${.7 + .3 * mola(d / .4)})`; convite.style.opacity = Math.min(1, d / .15) * suave((q.b - s) / .25);
      const f = suave((d - .5) / .8), clique = decai(s, q.a + 1.35, 10); cursor.style.left = (900 - 340 * f + 60 * Math.sin(Math.PI * f)) + 'px'; cursor.style.top = (1750 - 360 * f) + 'px';
      const bt = convite.querySelector('.bt'); bt.style.transform = `scale(${1 - .14 * clique})`; if (d >= 1.45) { bt.style.background = '#3f9b33'; bt.textContent = 'SEGUINDO ✓'; cursor.style.display = 'none'; } else { bt.style.background = '#d8283f'; bt.textContent = 'SEGUIR'; } });
  };
}
