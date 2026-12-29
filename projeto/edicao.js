// TESTE (29/12): "edição dinâmica" do Manual Minecraft (canal/regras-de-video.md de lá) aplicada por cima de um episódio pronto.
// Liga só com ?edi=<variante> na URL (abertura | cortes | guias | chicote | seguir). Sem o parâmetro nada muda em nenhum vídeo.
// O close é da câmera do jogo (setViewOffset na ortográfica): o 3D é redesenhado em resolução cheia, a interface fica parada.
import { THREE, cam, cv, S } from './engine.js';

const Q0 = new URLSearchParams(location.search), VAR = Q0.get('edi'), CANAL = Q0.has('canal');   // &canal = mesmas técnicas com a identidade do canal
if (VAR) {
  const L = 1080, A = 1920;
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), suave = v => { v = lim(v); return v * v * (3 - 2 * v); };
  const mola = f => f <= 0 ? 0 : f >= 1 ? 1 : 1 + 2.7 * (f - 1) ** 3 + 1.7 * (f - 1) ** 2;
  const decai = (s, t, v) => s >= t ? Math.exp(-(s - t) * v) : 0;
  const el = (css, html = '') => { const e = document.createElement('div'); e.style.cssText = css; e.innerHTML = html; document.body.append(e); return e; };
  const osso = n => () => S.pz.bones[n].getWorldPosition(new THREE.Vector3());
  const ALVO = { rosto: osso('Bip01_Head'), maos: osso('Bip01_R_Hand'), corpo: osso('Bip01_Pelvis'), chao: () => S.g.position.clone().add(new THREE.Vector3(0, .1, 0)) };
  const tela = p => { const v = p.clone().project(cam); return [(v.x + 1) / 2 * L, (1 - v.y) / 2 * A]; };
  const T = (k, w) => window.__CUTS[k] / 30 + (w == null ? 0 : window.EP.PAL[k][w]);

  // planos: { a, b, z (zoom), alvo, y (altura do alvo na tela), dx }
  const planos = [], tremores = [], claroes = [], impactos = [], palavras = [], setas = [], dicas = [], chicotes = [], seguir = [];
  const plano = (a, b, z, alvo = 'corpo', y = 830, x = 540) => planos.push({ a, b, z, alvo, y, x });
  const BONE = '#efe5cf', RED = '#e0263f', GREEN = '#8fe04a', BLK = '#0d0b0b';
  const icone = (n, px) => `<img src="./assets/items/${n}.png" style="width:${px}px;height:${px}px;image-rendering:pixelated;vertical-align:middle">`;
  const palavra = (t, dur, texto, o = {}) => palavras.push(CANAL ? { t, dur, gira: 0, e: el(`position:fixed;left:50%;top:1105px;z-index:30;display:none;white-space:nowrap;background:rgba(14,12,12,.9);border:3px solid rgba(239,229,207,.4);border-left:18px solid ${o.cor ?? RED};padding:16px 36px 16px 26px;font:900 ${Math.min(110, o.tam ?? 110)}px/1 Inter,sans-serif;color:${BONE};letter-spacing:-1px`, (o.ic ? icone(o.ic, 100) + '<span style="display:inline-block;width:20px"></span>' : '') + `<span style="vertical-align:middle">${texto}</span>`) } : { t, dur, e: el(`position:fixed;left:50%;top:${o.y ?? 1080}px;z-index:30;display:none;white-space:nowrap;font:900 ${o.tam ?? 150}px/1 Inter,sans-serif;color:${o.cor ?? '#ffd23f'};-webkit-text-stroke:14px #0b0806;paint-order:stroke fill;letter-spacing:-2px`, texto), gira: o.gira ?? -4 });
  const dica = (a, b, html, y = 700) => dicas.push(CANAL ? { a, b, e: el(`position:fixed;right:40px;top:560px;z-index:29;display:none;width:300px;background:rgba(14,12,12,.9);border:3px solid ${GREEN};padding:14px 16px 18px;text-align:center;color:${BONE};font:800 36px/1.15 Inter,sans-serif`, `<div style="font:800 26px/1 var(--mono);color:${GREEN};letter-spacing:2px;margin-bottom:10px">DICA DO MANUAL</div>${icone('Item_Radish', 88)}<div style="margin-top:8px">${html}</div>`) } : { a, b, e: el(`position:fixed;right:36px;top:${y}px;z-index:29;display:none;width:330px;background:#14100bf2;border:4px solid #e9a92b;padding:14px 18px 18px;color:#efe5cf;font:800 36px/1.15 Inter,sans-serif`, `<div style="font:800 28px/1 var(--mono);color:#e9a92b;margin-bottom:10px">DICA</div>${html}`) });
  const seta = (a, b, alvo, lado = 'cima') => setas.push({ a, b, alvo, lado, e: el('position:fixed;width:110px;height:110px;z-index:29;display:none;margin:-55px 0 0 -55px', '<svg viewBox="0 0 10 10" width="110" height="110"><path d="M3.3 0.4H6.7V5H9.4L5 9.6L0.6 5H3.3Z" fill="' + (CANAL ? '#8fe04a' : '#ffd23f') + '" stroke="#0b0806" stroke-width=".6"/></svg>') });
  const impacto = (t, alvo = 'maos') => { claroes.push(t); tremores.push(t); impactos.push({ t, alvo }); };

  const monta = () => {
    if (VAR === 'abertura') {   // T0: quadro 0 já em close; impacto antes de 0,5 s; close, aberto e rosto nos 2,5 s; palavra junto da fala
      plano(0, .5, 2.1, 'maos', 930); impacto(.28); plano(.5, 1.25, 1.45, 'corpo', 1000); plano(1.25, 1.75, .8, 'corpo', 800); plano(1.75, 2.9, 2.1, 'rosto', 860);
      palavra(T(0, 4), .75, 'MORRE', { cor: '#ff4a55', tam: 190, ic: 'Item_Potato' }); palavra(T(0, 6), .8, 'EM AGOSTO', { tam: 150, gira: 3, ic: 'Item_Potato' }); tremores.push(T(0, 4));
      plano(2.9, 3.9, 1.5, 'rosto', 800); plano(3.9, 5.4, .72, 'corpo', 820);
    }
    if (VAR === 'cortes') {   // T8: cada corte com motivo (o que a fala cita, reação, lugar); close e amplo alternados; câmera quase parada
      plano(T(8), T(8, 5), .75, 'corpo', 820); plano(T(8, 5), T(8, 8), 2.3, 'chao', 900); plano(T(8, 8), T(8, 11), 2.2, 'rosto', 860);
      plano(T(8, 11), T(8, 12), 1, 'corpo'); plano(T(8, 12), T(9), 2.6, 'maos', 980); plano(T(9), T(9) + 1.4, .7, 'corpo', 820); plano(T(9) + 1.4, T(10), 2.2, 'rosto', 860);
    }
    if (VAR === 'guias') {   // T8–T9: sem corte; palavra que estala, seta no que a fala cita e cartão DICA (fato da própria fala seguinte)
      palavra(T(8, 6), .8, 'ARAR', { gira: -5, ic: 'Item_HandShovel' }); seta(T(8, 6), T(8, 8), 'chao');
      palavra(T(8, 9), .7, 'SEMEAR', { gira: 4, ic: 'Item_Seeds_Radish' }); palavra(T(8, 12), .95, 'RABANETE', { cor: '#8fe04a', tam: 170, ic: 'Item_Radish' }); seta(T(8, 12), T(9), 'maos');
      dica(T(9) + .15, T(10), 'JULHO é o <span style="color:#8fe04a">Melhor Mês</span> do rabanete');
    }
    if (VAR === 'chicote') {   // troca de assunto (convite → o que fazer): borrão lateral de 0,3 s em cima do corte
      chicotes.push(T(8), T(9), T(10)); plano(T(8), T(9), 1.25, 'corpo'); plano(T(9), T(10), 2, 'rosto', 780); plano(T(10), T(10) + 2, .8, 'corpo', 820);
    }
    if (VAR === 'seguir') {   // convite falado (T7) ganha botão SEGUIR clicado; a fala e a cena continuam
      seguir.push({ a: T(7) + .4, b: T(7) + 3.6 });
    }
  };

  // chicote: borrão só de lado
  el('position:absolute', '<svg width="0" height="0"><filter id="chic" x="-20%" y="0" width="140%" height="100%"><feGaussianBlur stdDeviation="0 0"/></filter></svg>');
  const clarao = el('position:fixed;inset:0;z-index:2;background:' + (CANAL ? 'radial-gradient(circle,transparent 30%,#e0263f 100%)' : '#fff2d0') + ';pointer-events:none;display:none');
  const linhas = document.createElement('canvas'); linhas.width = L; linhas.height = A; linhas.style.cssText = 'position:fixed;left:0;top:0;z-index:2;pointer-events:none'; document.body.append(linhas);
  const g = linhas.getContext('2d');
  const cartao = el('position:fixed;left:130px;top:1170px;width:820px;box-sizing:border-box;min-height:380px;z-index:31;display:none;background:#14100bf5;border:5px solid #e9a92b;padding:28px 24px 30px;text-align:center;color:#efe5cf;font:900 52px/1.15 Inter,sans-serif', '<div class="tx">QUER MAIS HORTA<br>TESTADA ASSIM?</div><div class="bt" style="display:inline-block;margin-top:22px;padding:18px 60px;background:#d8283f;border:4px solid #0b0806;font:900 56px/1 Inter,sans-serif">SEGUIR</div>');
  const cursor = el('position:fixed;z-index:32;display:none;width:84px;height:84px', '<svg viewBox="0 0 10 10" width="84" height="84"><path d="M1 0.5L8.5 5.2L5.2 5.9L7 9L5.4 9.7L3.8 6.5L1 8.6Z" fill="#fff" stroke="#0b0806" stroke-width=".55"/></svg>');
  const cantos = el('position:fixed;inset:0;z-index:2;pointer-events:none;display:none', [['left:44px;top:470px', 'Top', 'Left'], ['right:44px;top:470px', 'Top', 'Right'], ['left:44px;top:1200px', 'Bottom', 'Left'], ['right:44px;top:1200px', 'Bottom', 'Right']].map(([p, v, h]) => `<i style="position:absolute;${p};width:70px;height:70px;border-${v.toLowerCase()}:7px solid #efe5cf;border-${h.toLowerCase()}:7px solid #efe5cf"></i>`).join(''));
  const faixa = el('position:fixed;left:0;top:880px;width:1080px;height:130px;z-index:28;display:none;background:#e0263f;border-top:6px solid #efe5cf;border-bottom:6px solid #efe5cf;font:800 46px/130px var(--mono);letter-spacing:8px;color:#efe5cf;text-align:center;white-space:nowrap', '<img src="./assets/logo/icone-132.png" style="height:96px;vertical-align:middle;margin-right:24px">MANUAL ZOMBOID');
  const TX = CANAL ? '<img src="./assets/logo/icone-132.png" style="height:110px"><div style="font:800 28px/1 var(--mono);letter-spacing:4px;color:#e0263f;margin-top:8px">MANUAL ZOMBOID</div><div style="margin-top:14px;font-size:72px">SEGUE O MANUAL</div><div style="margin-top:12px;font:800 34px/1.2 var(--mono)"><img src="./assets/items/Item_Leather.png" style="height:54px;vertical-align:middle;margin-right:12px">A SEGUIR: PELE DE BEZERRO</div>' : 'QUER MAIS HORTA<br>TESTADA ASSIM?';
  const TX2 = CANAL ? TX : 'VOCÊ É<br>DO TIME!';
  if (CANAL) { cartao.style.top = '1110px'; cartao.style.border = '3px solid rgba(239,229,207,.4)'; cartao.style.background = '#0e0c0c'; cartao.style.borderTop = '10px solid #e0263f'; cartao.querySelector('.tx').innerHTML = TX; }
  let pronto = false;

  window.__edicao = s => {
    if (!pronto) { monta(); pronto = true; }
    cv.style.filter = '';
    const p = planos.find(q => s >= q.a - 1e-4 && s < q.b - 1e-4);
    let ch = 0, dir = 1; chicotes.forEach((t, i) => { const d = Math.abs(s - t); if (d < .17) { ch = 1 - d / .17; dir = (s < t ? -1 : 1) * (i % 2 ? -1 : 1); } });
    let treme = 0; tremores.forEach(t => { treme += decai(s, t, 9) * Math.sin((s - t) * 55) * 26; });
    if (p || ch || treme) {
      cam.updateMatrixWorld(true); S.g.updateMatrixWorld(true);
      const z = p ? p.z * (1 + .045 * suave((s - p.a) / Math.max(.6, p.b - p.a))) : 1.02;   // aproximação de no máximo 4,5% dentro do plano
      const w = L / z, h = A / z, [ax, ay] = p ? tela(ALVO[p.alvo]()) : [540, 960];
      const x = p ? ax - p.x / z : (L - w) / 2, y = p ? ay - p.y / z : (A - h) / 2;
      cam.setViewOffset(L, A, x + dir * ch * ch * 260, y + treme / z, w, h); cam.updateProjectionMatrix();
    }
    if (ch > .02) { document.querySelector('#chic feGaussianBlur').setAttribute('stdDeviation', `${(70 * ch * ch).toFixed(1)} 0`); cv.style.filter = 'url(#chic)'; }
    if (CANAL) {
      cantos.style.display = p && p.z > 1.3 && VAR === 'cortes' ? 'block' : 'none';
      let fx = null; chicotes.forEach(t => { const f = (s - t + .2) / .4; if (f > 0 && f < 1) fx = f; });
      faixa.style.display = fx == null ? 'none' : 'block'; if (fx != null) faixa.style.transform = `translateX(${(fx < .3 ? (1 - suave(fx / .3)) : fx > .7 ? -suave((fx - .7) / .3) : 0) * L}px) skewY(-4deg)`;
    }
    // em close, a ficha lateral sai da frente
    document.querySelectorAll('[data-tela="ficha"]').forEach(e => { e.style.visibility = p && p.z > 1.3 || CANAL && dicas.some(d => s >= d.a && s < d.b) ? 'hidden' : ''; });
    const c = Math.max(0, ...claroes.map(t => decai(s, t, 9))); clarao.style.display = c > .03 ? 'block' : 'none'; clarao.style.opacity = .75 * c;
    g.clearRect(0, 0, L, A); impactos.forEach(({ t, alvo }) => { const f = (s - t) / .35; if (f < 0 || f > 1) return; const [x, y] = tela(ALVO[alvo]()); g.strokeStyle = CANAL ? '#efe5cf' : '#fff6da'; g.lineCap = 'round';
      for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + .2, r0 = 130 + 300 * f, r1 = r0 + 170 * (1 - f) * (i % 2 ? 1 : .6); g.lineWidth = 16 * (1 - f); g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); } });
    palavras.forEach(q => { const d = s - q.t, on = d >= 0 && d < q.dur; q.e.style.display = on ? 'block' : 'none'; if (on) { q.e.style.opacity = suave((q.dur - d) / .12); q.e.style.transform = `translateX(-50%) rotate(${q.gira}deg) scale(${.4 + .6 * mola(d / .22)})`; } });
    setas.forEach(q => { const on = s >= q.a && s < q.b; q.e.style.display = on ? 'block' : 'none'; if (on) { const [x, y] = tela(ALVO[q.alvo]()); q.e.style.left = x + 'px'; q.e.style.top = (y - 130 + 16 * Math.sin(s * 9)) + 'px'; q.e.style.transform = `scale(${mola((s - q.a) / .25)})`; } });
    dicas.forEach(q => { const on = s >= q.a && s < q.b; q.e.style.display = on ? 'block' : 'none'; if (on) q.e.style.transform = `translateX(${(1 - mola((s - q.a) / .35)) * 420}px)`; });
    seguir.forEach(q => { const on = s >= q.a && s < q.b, d = s - q.a; cartao.style.display = cursor.style.display = on ? 'block' : 'none'; if (!on) return;
      cartao.style.transform = `translateY(${(1 - mola(d / .4)) * 120}px) scale(${.7 + .3 * mola(d / .4)})`; cartao.style.opacity = Math.min(1, d / .15) * suave((q.b - s) / .25);
      const f = suave((d - .5) / .8), clique = decai(s, q.a + 1.35, 10); cursor.style.left = (900 - 340 * f + 60 * Math.sin(Math.PI * f)) + 'px'; cursor.style.top = (1750 - 360 * f) + 'px';
      const bt = cartao.querySelector('.bt'); bt.style.transform = `scale(${1 - .14 * clique})`; if (d >= 1.45) { bt.style.background = '#3f9b33'; bt.textContent = 'SEGUINDO ✓'; cartao.querySelector('.tx').innerHTML = TX2; cursor.style.display = 'none'; } else { bt.style.background = '#d8283f'; bt.textContent = 'SEGUIR'; cartao.querySelector('.tx').innerHTML = TX; } });
  };
}
