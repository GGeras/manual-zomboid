// longo/edicao.js (kit) — MONTAGEM além da modal (29/12: "início muito fraco, mais variações de edição, seja criativo").
// Efeitos de edição como dados, tudo função pura do tempo da tomada (o render em pedaços dá o mesmo quadro):
//   { k: 'palavra', em, txt, cor?, x?, y?, tam?, sai? }   palavra gigante que bate na tela
//   { k: 'carimbo', em, txt, cor?, x?, y? }               carimbo torto (erro, morto)
//   { k: 'passos', itens: [...], i }                       trilha de passos embaixo (o i-ésimo aceso)
//   { k: 'seta', em, alvo, txt, cor?, dx?, dy? }           etiqueta presa num ponto do mundo (alvo: 'mochila' | 'cabeca' | 'pes' | prop)
//   { k: 'mira', em, alvo }                                colchetes que travam no objeto
//   { k: 'ondas', em, alvo, cor? }                         ondas de som saindo do ponto, no chão
//   { k: 'compara', em, titulo, itens: [[rótulo, valor, texto, cor]] }   barras que crescem
//   { k: 'conta', em, de, para, txt, cor? }                número que cai/sobe de um valor a outro
//   { k: 'soco' | 'treme' | 'flash' | 'chicote' | 'glitch' | 'vermelho', em, f? }   golpes de câmera/imagem
//   { k: 'cinema' }                                        barras de cinema
// em: segundos na tomada, ou a PALAVRA da fala em que o efeito bate.
import { THREE } from '../engine.js';
import { quandoDito } from './modal.js';

const clamp = v => Math.max(0, Math.min(1, v)), sm = v => { v = clamp(v); return v * v * (3 - 2 * v); };
const mola = v => { v = clamp(v); return v >= 1 ? 1 : 1 - Math.pow(2, -9 * v) * Math.cos(v * 9.5); };
const COR = { R: '#ff5a64', V: '#8fe04a', A: '#ffb020', B: '#efe5cf' };
const ruido = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

export function criaEdicao({ gl, camera, W, H }) {
  const raiz = document.createElement('div'); raiz.id = 'ed'; document.getElementById('grande').before(raiz);
  const V = new THREE.Vector3();
  const tela = p => { V.copy(p).applyMatrix4(camera.matrixWorldInverse); if (V.z > -.2) return null; V.copy(p).project(camera); return [(V.x + 1) * W / 2, (1 - V.y) * H / 2]; };

  // golpes: somam num transform só do canvas 3D
  function camera2d(fx, s) {
    let zoom = 1, x = 0, y = 0, blur = 0, bri = 1, sat = 1, hue = 0, con = 1;
    for (const e of fx) { const d = s - e.t, f = e.f ?? 1; if (d < -.1 && e.k !== 'chicote') continue;
      if (e.k === 'soco' && d >= 0) zoom += .13 * f * Math.exp(-d * 3.2) * sm(d / .07);
      if (e.k === 'treme' && d >= 0 && d < .55) { const a = (1 - d / .55) ** 2 * 26 * f; x += (ruido(Math.floor(s * 30) + 1) - .5) * a * 2; y += (ruido(Math.floor(s * 30) + 9) - .5) * a; zoom += .05 * (1 - d / .55); }
      if (e.k === 'chicote' && d >= 0 && d < .28) { const a = 1 - sm(d / .28), lado = e.f ?? 1; x += lado * 230 * a; blur += 16 * a; zoom += .26 * a; }
      if (e.k === 'glitch' && d >= 0 && d < (e.dur || .5)) { const q = Math.floor(s * 24); x += (ruido(q) - .5) * 90; hue += (ruido(q + 3) - .5) * 120; con += .5; sat *= .35; zoom += .08; }
      if (e.k === 'flash' && d >= 0 && d < .25) bri += 1.6 * (1 - d / .25) ** 2 * f;
      if (e.k === 'vermelho' && d >= 0 && d < .7) sat += .3 * (1 - d / .7);
    }
    gl.style.transform = zoom > 1.001 || x || y ? `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${Math.max(zoom, 1 + Math.abs(x) * 2.1 / W, 1 + Math.abs(y) * 2.1 / H).toFixed(4)})` : '';
    gl.style.filter = blur || bri !== 1 || sat !== 1 || hue || con !== 1 ? `blur(${blur.toFixed(1)}px) brightness(${bri.toFixed(3)}) saturate(${sat.toFixed(3)}) hue-rotate(${hue.toFixed(1)}deg) contrast(${con.toFixed(2)})` : '';
  }

  const corDe = c => COR[c] || c || COR.B;
  const DESENHA = {
    cinema: () => '<div class="ed-cinema c"></div><div class="ed-cinema b"></div>',
    vermelho: (e, d) => d < 0 || d > .9 ? '' : `<div class="ed-sangue" style="opacity:${(1 - d / .9) * (e.f ?? 1)}"></div>`,
    glitch: (e, d, s) => d < 0 || d > (e.dur || .5) ? '' : Array.from({ length: 7 }, (_, i) => { const q = Math.floor(s * 24) * 7 + i; return `<div class="ed-fatia" style="top:${ruido(q) * H}px;height:${8 + ruido(q + 1) * 46}px;opacity:${.25 + ruido(q + 2) * .5};transform:translateX(${(ruido(q + 4) - .5) * 160}px)"></div>`; }).join(''),
    palavra: (e, d) => { if (d < 0 || e.sai && d > e.sai) return ''; const a = mola(d / .34), o = sm(d / .06) * (e.sai ? 1 - sm((d - e.sai + .18) / .18) : 1);
      return `<div class="ed-palavra" style="left:${e.x ?? 960}px;top:${e.y ?? 820}px;font-size:${e.tam ?? 150}px;color:${corDe(e.cor)};opacity:${o};transform:translate(-50%,-50%) rotate(${(1 - a) * -5}deg) scale(${1 + (1 - a) * 1.3 + d * .025})">${e.txt}<i style="background:${corDe(e.cor)};transform:scaleX(${sm((d - .12) / .3)})"></i></div>`; },
    carimbo: (e, d) => { if (d < 0) return ''; const a = sm(d / .16); return `<div class="ed-carimbo" style="left:${e.x ?? 1300}px;top:${e.y ?? 420}px;color:${corDe(e.cor || 'R')};opacity:${a};transform:translate(-50%,-50%) rotate(-9deg) scale(${1 + (1 - a) * 2.2})">${e.txt}</div>`; },
    passos: (e, d, s) => `<div class="ed-passos">${e.itens.map((t, i) => `<span class="${i < e.i ? 'feito' : i === e.i ? 'agora' : ''}" style="${i === e.i ? `transform:scale(${1.16 + .5 * (1 - mola(s / .3))})` : ''}">${t}</span>`).join('')}</div>`,
    seta: (e, d, s, p) => { if (d < 0 || !p) return ''; const a = sm(d / .25), dx = e.dx ?? 250, dy = e.dy ?? -200;
      const x = Math.max(120, Math.min(W - 260, p[0] + dx)), y = Math.max(90, Math.min(H - 90, p[1] + dy)), c = corDe(e.cor || 'A');
      return `<svg class="ed-svg"><line x1="${p[0]}" y1="${p[1]}" x2="${p[0] + (x - p[0]) * a}" y2="${p[1] + (y - p[1]) * a}" stroke="${c}" stroke-width="5"/><circle cx="${p[0]}" cy="${p[1]}" r="${10 + 5 * Math.sin(s * 7)}" fill="none" stroke="${c}" stroke-width="5"/></svg>` +
        `<div class="ed-etiqueta" style="left:${x}px;top:${y}px;border-color:${c};opacity:${sm((d - .15) / .15)};transform:translate(-50%,-50%) scale(${.8 + .2 * mola((d - .15) / .35)})">${e.txt}</div>`; },
    mira: (e, d, s, p) => { if (d < 0 || d > 1.8 || !p) return ''; const t = 90 + 190 * (1 - mola(d / .45)), o = 1 - sm((d - 1.4) / .4);
      return `<div class="ed-mira" style="left:${p[0] - t / 2}px;top:${p[1] - t / 2}px;width:${t}px;height:${t}px;opacity:${o};transform:rotate(${(1 - sm(d / .5)) * 45}deg)"><i></i><i></i><i></i><i></i></div>`; },
    ondas: (e, d, s, p, mundo) => { if (d < 0 || !mundo) return ''; const c = corDe(e.cor || 'A'); let out = '';
      for (let k = 0; k < 4; k++) { const q = (d * .9 - k * .25) % 1; if (d * .9 - k * .25 < 0) continue;
        const r = .35 + q * 4.5, pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.2832, xy = tela(V3.set(mundo.x + Math.cos(a) * r, .03, mundo.z + Math.sin(a) * r)); if (xy) pts.push(xy.map(n => n.toFixed(0)).join()); }
        out += `<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="${7 * (1 - q) + 1}" opacity="${(1 - q) * .9}"/>`; }
      return `<svg class="ed-svg">${out}</svg>`; },
    compara: (e, d) => { if (d < 0) return ''; const max = Math.max(...e.itens.map(i => i[1]));
      return `<div class="ed-compara" style="opacity:${sm(d / .2)};transform:translateX(${(1 - mola(d / .5)) * 420}px)"><b>${e.titulo}</b>${e.itens.map(([r, v, txt, cor], i) => { const q = sm((d - .15 - i * .22) / .6); return `<div class="l"><span>${r}</span><em><i style="width:${q * v / max * 100}%;background:${corDe(cor)}"></i></em><strong style="color:${corDe(cor)};opacity:${q}">${txt}</strong></div>`; }).join('')}</div>`; },
    conta: (e, d) => { if (d < 0) return ''; const q = sm((d - .5) / .8), v = e.de + (e.para - e.de) * q, casas = String(e.para).includes('.') ? 1 : 0;
      return `<div class="ed-conta" style="left:${e.x ?? 1430}px;top:${e.y ?? 330}px;color:${corDe(q >= 1 ? e.cor || 'V' : 'R')};opacity:${sm(d / .2)};transform:translate(-50%,-50%) scale(${1 + .9 * (1 - mola(d / .4)) + (q >= 1 ? .22 * Math.exp(-(d - 1.3) * 7) : 0)})">${v.toFixed(casas).replace('.', ',')}<small>${e.txt}</small></div>`; },
  };
  const V3 = new THREE.Vector3();

  return {
    // lista: efeitos já com t (segundos); ponto(alvo) -> Vector3 no mundo
    quadro(fx, s, ponto) {
      camera2d(fx, s);
      let html = '';
      for (const e of fx) { const f = DESENHA[e.k]; if (!f) continue; const mundo = e.alvo ? ponto(e.alvo) : null; html += f(e, s - (e.t || 0), s, mundo && tela(mundo), mundo); }
      raiz.innerHTML = html;
    },
    // resolve 'em' (segundos ou palavra dita)
    prepara(fx, fala, ini, dur) {
      return fx.map(e => { let t = e.em ?? 0; if (typeof t === 'string') { const q = quandoDito(fala, [t]); if (q == null) console.warn(`edicao: palavra "${t}" não está na fala`); t = q == null ? dur * .4 : Math.max(0, q - ini - .12); } return { ...e, t: Math.max(0, Math.min(t, Math.max(0, dur - .5))) }; });
    },
    // variação automática para quem não tem montagem própria: o corte entra diferente e a imagem bate junto com a fala
    auto({ k, tm, dur, quando, quandoG, abreCapitulo }) {
      if (tm.folha) return [];
      const fx = [], n = tm.n || [];
      if (!abreCapitulo) { const v = k % 4; if (v === 1) fx.push({ k: 'chicote', t: 0, f: k % 8 === 1 ? 1 : -1 }); else if (v === 3) fx.push({ k: 'flash', t: 0, f: .35 }); }
      if (tm.g) fx.push({ k: 'soco', t: quandoG, f: 1.2 }, { k: 'flash', t: quandoG, f: .45 });
      n.forEach((x, i) => { const t = quando[i], cor = x[3];
        if (cor === COR.R) fx.push({ k: 'treme', t, f: .55 }, { k: 'vermelho', t, f: .6 });
        else fx.push({ k: 'soco', t, f: cor === COR.V ? .55 : .4 });
        const p = Array.isArray(tm.p) ? tm.p : []; if (p.length) fx.push({ k: 'mira', t, alvo: p.length === n.length ? p[i] : p[0] }); });
      return fx;
    },
  };
}
