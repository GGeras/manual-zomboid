// EDIÇÃO DOS SHORTS — padrão do canal (Klistro, 29/12; canal/edicao-dinamica.md). Liga só em episódio com EP.edicao no epNN.cfg.js; sem isso nada muda.
// Um cartão só (mesmo lugar, tamanho e tipografia), troca com item no salto de assunto, "segue o manual" e a marcação no chão. A câmera é da cena:
// um enquadramento parado por tomada. Aqui não há zoom, tremor, borrão nem etiqueta solta (Klistro, 29/12: "transições causando tontura", "modal muito ruim").
import { THREE, scene } from './engine.js';

let MARCA = null;
// MARCAÇÃO NO CHÃO (o quadrado do cursor do jogo) no ladrilho de destino, ANTES de sentar: some antes do contato
export function marcar(lf, de, ate, pos) { if (lf >= de && lf < ate) MARCA = { u: (lf - de) / 30, falta: (ate - lf) / 30, pos }; }

if (window.EP?.edicao) {
  const lim = v => Math.min(1, Math.max(0, v)), suave = v => { v = lim(v); return v * v * (3 - 2 * v); };
  const el = (css, html = '', pai = document.body) => { const e = document.createElement('div'); e.style.cssText = css; e.innerHTML = html; pai.append(e); return e; };
  const T = (k, w) => window.__CUTS[k] / 30 + (w == null ? 0 : window.EP.PAL[k][w]);
  const arte = n => `./assets/${/^(Mood|Status)_/.test(n) ? 'moodles' : 'items'}/${n}.png`;
  const img = (n, px) => `<img src="${arte(n)}" style="width:${px}px;height:${px}px;image-rendering:pixelated;flex:none">`;
  const BONE = '#efe5cf', COR = { v: '#8fe04a', a: '#ffb020', r: '#ff4257', b: BONE };
  // CAIXA ÚNICA: x 120–960, y 1330–1550, abaixo do personagem e acima dos textos do app
  const CAIXA = 'position:fixed;left:120px;top:1330px;width:840px;height:220px;box-sizing:border-box;z-index:30;display:none;background:rgba(14,12,12,.93);border:3px solid rgba(239,229,207,.35);border-left-width:18px;border-radius:14px;box-shadow:0 14px 34px rgba(0,0,0,.6);color:' + BONE + ';overflow:hidden;white-space:nowrap';
  const cartoes = [], trocas = [], seguir = [];
  // API do cfg. cartao(a, b, { ic: [ícones], titulo, valor, cor }) ou { lista: [{ ic, txt, t }] }
  const API = { T,
    cartao: (a, b, o) => {
      const cor = COR[o.cor] || BONE, e = el(CAIXA + `;border-left-color:${cor}`);
      if (o.lista) o.linhas = o.lista.map((l, i) => ({ t: l.t, e: el(`position:absolute;left:28px;right:28px;top:${8 + i * 66}px;height:66px;display:flex;align-items:center;gap:20px;font:900 50px/1 Inter,sans-serif`, img(l.ic, 60) + `<span>${l.txt}</span>`, e) }));
      else e.innerHTML = `<div style="display:flex;align-items:center;gap:30px;height:100%;padding:0 34px"><div style="display:flex;flex:none;gap:10px">${o.ic.map(n => img(n, o.ic.length > 1 ? 108 : 132)).join('')}</div>` +
        `<div style="flex:1;min-width:0"><div style="font:800 38px/1 var(--mono);letter-spacing:2px;color:${BONE}">${o.titulo}</div><div class="v" style="margin-top:18px;font:900 74px/1 Inter,sans-serif;letter-spacing:-1px;color:${cor};transform-origin:left center">${o.valor}</div></div></div>`;
      cartoes.push({ a, b, e, ...o }); },
    troca: (t, ic) => trocas.push({ t, ic }),
    seguir: (a, b, o) => seguir.push({ a, b, ...o }) };
  let cv = null, cursor;
  const monta = () => {
    window.EP.edicao(API);
    cartoes.sort((x, y) => x.a - y.a).forEach((c, i) => { if (cartoes[i + 1] && c.b > cartoes[i + 1].a) console.warn(`EDIÇÃO: dois cartões juntos em ${cartoes[i + 1].a.toFixed(2)} s`); if (c.b - c.a < 1.2) console.warn(`EDIÇÃO: cartão curto em ${c.a.toFixed(2)} s`); });
    const q = seguir[0]; if (!q) return;
    cv = el('position:fixed;left:120px;top:1150px;width:840px;box-sizing:border-box;z-index:31;display:none;background:rgba(14,12,12,.95);border:3px solid rgba(239,229,207,.35);border-top:12px solid #e0263f;border-radius:14px;padding:24px 24px 30px;text-align:center;color:#efe5cf;font:900 72px/1 Inter,sans-serif', `<img src="./assets/logo/icone-132.png" style="height:104px"><div style="margin-top:14px">SEGUE O MANUAL</div><div style="margin-top:18px;font:800 38px/1.2 var(--mono)">A SEGUIR: ${q.texto}</div><div class="bt" style="display:inline-block;margin-top:24px;padding:18px 70px;border-radius:10px;background:#d8283f;font:900 52px/1 Inter,sans-serif">SEGUIR</div>`);
    cursor = el('position:fixed;z-index:32;display:none;width:84px;height:84px', '<svg viewBox="0 0 10 10" width="84" height="84"><path d="M1 0.5L8.5 5.2L5.2 5.9L7 9L5.4 9.7L3.8 6.5L1 8.6Z" fill="#fff" stroke="#0b0806" stroke-width=".55"/></svg>');
  };
  // passagem: o item do próximo assunto atravessa a lente e a cena troca por trás dele
  const voa = el('position:fixed;left:0;top:0;width:540px;height:540px;z-index:28;display:none;image-rendering:pixelated;background:center/contain no-repeat;filter:drop-shadow(0 30px 40px rgba(0,0,0,.65))');
  // marcação no chão: o quadrado do cursor do jogo, em 3D; o personagem passa por cima
  const quad = new THREE.Group(), mat = op => new THREE.MeshBasicMaterial({ color: 0x8fe04a, transparent: true, opacity: op, depthWrite: false });
  const chapa = (w, d, x, z, op) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(op)); m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); m.renderOrder = 5; m.userData.base = op; quad.add(m); };
  chapa(.96, .96, 0, 0, .18);
  for (const [i, j] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { chapa(.34, .07, i * .33, j * .46, .9); chapa(.07, .34, i * .46, j * .33, .9); }
  quad.visible = false; scene.add(quad);
  const marca = () => { const q = MARCA; MARCA = null; quad.visible = !!q; if (!q) return;
    quad.position.set(Math.floor(q.pos.x) + .5, .05, Math.floor(q.pos.z) + .5);
    quad.children.forEach(c => { c.material.opacity = c.userData.base * suave(q.u / .25) * suave(q.falta / .25); }); };
  let pronto = false;

  window.__edicaoIni = () => { MARCA = null; }; // a preparação da página roda tomadas sem desenhar: sem isto a marcação sobra no primeiro quadro
  window.__edicao = s => {
    if (!pronto) { monta(); pronto = true; }
    let n = -1, f = 0; trocas.forEach(({ t }, i) => { const v = (s - t + .24) / .48; if (v > 0 && v < 1) { n = i; f = v; } });
    voa.style.display = n < 0 ? 'none' : 'block';
    if (n >= 0) { const u = f - .5, x = 270 - u * 2300 * (.35 + 2.2 * u * u), esc = 1.55 - 1.6 * u * u; voa.style.backgroundImage = `url(${arte(trocas[n].ic)})`; voa.style.transform = `translate(${x}px, ${690 + u * 200}px) rotate(${-24 * u}deg) scale(${esc})`; }
    marca();
    cartoes.forEach(c => { const on = s >= c.a && s < c.b; c.e.style.display = on ? 'block' : 'none'; if (!on) return;
      const i = suave((s - c.a) / .22); c.e.style.opacity = i * suave((c.b - s) / .15); c.e.style.transform = `translateY(${(1 - i) * 36}px)`;
      c.linhas?.forEach(l => { const k = suave((s - l.t) / .22); l.e.style.opacity = k; l.e.style.transform = `translateX(${(1 - k) * -30}px)`; });
      const v = c.e.querySelector('.v'); if (v) { const cabe = v.parentElement.clientWidth, w = v.scrollWidth; v.style.transform = w > cabe ? `scaleX(${cabe / w})` : ''; } });
    seguir.forEach(q => { const on = s >= q.a && s < q.b, d = s - q.a; cv.style.display = cursor.style.display = on ? 'block' : 'none'; if (!on) return;
      const i = suave(d / .3); cv.style.transform = `translateY(${(1 - i) * 60}px)`; cv.style.opacity = i * suave((q.b - s) / .2);
      const m = suave((d - .5) / .8), clique = d >= 1.35 ? Math.exp(-(d - 1.35) * 10) : 0; cursor.style.left = (900 - 340 * m) + 'px'; cursor.style.top = (1760 - 190 * m) + 'px';
      const bt = cv.querySelector('.bt'); bt.style.transform = `scale(${1 - .12 * clique})`; if (d >= 1.45) { bt.style.background = '#3f9b33'; bt.textContent = 'SEGUINDO ✓'; cursor.style.display = 'none'; } else { bt.style.background = '#d8283f'; bt.textContent = 'SEGUIR'; } });
  };
}
