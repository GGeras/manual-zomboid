// EDIÇÃO (29/12, Klistro: "mais variações de edições além da modal, seja criativo"): camada por cima do quadro 3D, tudo função do tempo.
//   tarja: barras de cinema nas lutas e na abertura        soco: empurrão de zoom no número grande e no golpe
//   chicote: borrão lateral na troca de lugar              clarão e vinheta vermelha: no golpe e na mordida
//   rebobinar: tm.rebobina (o motor volta o tempo; aqui entra o visual de fita)
//   etiquetas: tm.aponta = [[objeto | [i, altura, j], título, dado, entra (fração da tomada)]] presas ao objeto na cena
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };

const CSS = `
#main { background: #000; }
#gl { transform-origin: 50% 50%; }
.ed { position: absolute; inset: 0; pointer-events: none; }
#ed-fita { z-index: 6; opacity: 0; mix-blend-mode: screen; background: repeating-linear-gradient(180deg, rgba(255,255,255,.09) 0 2px, rgba(0,0,0,0) 2px 7px); }
#ed-risco { position: absolute; left: 0; width: 100%; height: 38px; background: linear-gradient(180deg, rgba(255,255,255,0), rgba(235,240,255,.34), rgba(255,255,255,0)); }
#ed-clarao { z-index: 7; opacity: 0; background: #fff6e4; }
#ed-dano { z-index: 7; opacity: 0; background: radial-gradient(62% 62% at 50% 50%, rgba(150,0,0,0) 45%, rgba(140,6,6,.92) 100%); }
#ed-cima, #ed-baixo { position: absolute; left: 0; width: 100%; height: 0; background: #000; z-index: 8; }
#ed-cima { top: 0; } #ed-baixo { bottom: 0; }
#ed-volta { position: absolute; z-index: 9; right: 70px; top: 130px; opacity: 0; font: 900 54px/1 Inter, sans-serif; color: #fff; letter-spacing: 4px; text-shadow: 0 3px 0 rgba(0,0,0,.6), 3px 0 0 rgba(255,40,40,.7), -3px 0 0 rgba(40,160,255,.7); }
#ed-marcas { z-index: 9; }
#ed-item { position: absolute; z-index: 11; left: 0; top: 0; width: 620px; height: 620px; display: none; image-rendering: pixelated; filter: drop-shadow(0 0 40px rgba(0,0,0,.75)) drop-shadow(-60px 0 30px rgba(0,0,0,.45)); }
#ed-marcas svg { position: absolute; inset: 0; width: 1920px; height: 1080px; }
.ed-etq { position: absolute; box-sizing: border-box; padding: 12px 20px 14px; border-radius: 12px; border: 2px solid rgba(239,229,207,.5); background: rgba(16,13,12,.9); box-shadow: 0 10px 26px rgba(0,0,0,.5); white-space: nowrap; }
.ed-etq b { display: block; font: 800 22px/1.2 Inter, sans-serif; color: #cfc2a3; letter-spacing: 1px; }
.ed-etq i { display: block; margin-top: 4px; font: 900 34px/1.1 Inter, sans-serif; font-style: normal; color: #fff1cf; }
/* aviso de estado como no jogo (moodle), na lateral direita */
#ed-estado { position: absolute; right: 44px; top: 150px; z-index: 10; display: flex; flex-direction: column; align-items: flex-end; gap: 14px; }
#ed-estado > div { display: flex; align-items: center; gap: 14px; }
#ed-estado b { font: 800 30px/1.1 Inter, sans-serif; color: #fff; background: rgba(12,10,9,.82); border-radius: 10px; padding: 10px 16px; white-space: nowrap; }
#ed-estado canvas { width: 132px; height: 132px; filter: drop-shadow(0 6px 12px rgba(0,0,0,.55)); }
`;

export function criaEdicao({ THREE, main, gl, camera }) {
  const est = document.createElement('style'); est.textContent = CSS; document.head.appendChild(est);
  const cria = (id, cls = 'ed') => { const d = document.createElement('div'); d.id = id; if (cls) d.className = cls; main.appendChild(d); return d; };
  const fita = cria('ed-fita'), risco = document.createElement('div'); risco.id = 'ed-risco'; fita.appendChild(risco);
  const clarao = cria('ed-clarao'), dano = cria('ed-dano'), cima = cria('ed-cima', ''), baixo = cria('ed-baixo', ''), volta = cria('ed-volta', ''), marcas = cria('ed-marcas');
  volta.textContent = '◀◀ ANTES DE SAIR';
  // troca de capítulo (31/12, Klistro: transições variadas): o item do capítulo atravessa a tela e leva o corte junto
  const voa = document.createElement('img'); voa.id = 'ed-item'; main.appendChild(voa);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); marcas.appendChild(svg);
  // moodle do jogo: fundo na cor do nível (cinza → vermelho, como o cliente), borda e ícone
  const estado = cria('ed-estado', ''), avisos = new Map(), ARTE = new Map();
  const arte = n => { if (!ARTE.has(n)) { const i = new Image(); i.src = `./assets/moodles/${n}.png`; ARTE.set(n, i); } return ARTE.get(n); };
  for (const n of ['_Moodles_BGsolid', '_Moodles_BGoutline', 'Status_HeavyLoad']) arte(n);
  const aviso = icone => { if (!avisos.has(icone)) { const d = document.createElement('div'); d.innerHTML = '<b></b><canvas width="132" height="132"></canvas>'; estado.appendChild(d); avisos.set(icone, d); arte(icone); } return avisos.get(icone); };
  function poeAviso(m, idade) { const d = aviso(m.icone), c = d.lastChild.getContext('2d'), k = m.nivel / 4, cor = `rgb(${[.5 + .5 * k, .5 - .5 * k, .5 - .5 * k].map(v => Math.round(v * 255)).join(',')})`;
    d.firstChild.textContent = m.nome || ''; d.firstChild.style.display = m.nome ? '' : 'none';
    c.clearRect(0, 0, 132, 132); c.globalCompositeOperation = 'source-over';
    const fundo = arte('_Moodles_BGsolid'); if (fundo.complete && fundo.naturalWidth) { c.drawImage(fundo, 0, 0, 132, 132); c.globalCompositeOperation = 'source-in'; c.fillStyle = cor; c.fillRect(0, 0, 132, 132); c.globalCompositeOperation = 'source-over'; }
    for (const a of [arte('_Moodles_BGoutline'), arte(m.icone)]) if (a.complete && a.naturalWidth) c.drawImage(a, 0, 0, 132, 132);
    const pulo = idade < .45 ? 1 + .3 * Math.exp(-idade * 9) * Math.cos(idade * 26) : 1; d.style.display = 'flex'; d.lastChild.style.transform = `scale(${pulo.toFixed(3)})`; d.style.opacity = sm(idade / .2); }
  const feitas = [];   // etiquetas e traços reaproveitados
  const etiqueta = i => {
    if (!feitas[i]) {
      const d = document.createElement('div'); d.className = 'ed-etq'; d.innerHTML = '<b></b><i></i>'; marcas.appendChild(d);
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'path'); l.setAttribute('fill', 'none'); l.setAttribute('stroke', '#fff1cf'); l.setAttribute('stroke-width', '4');
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); p.setAttribute('r', '9'); p.setAttribute('fill', '#fff1cf'); p.setAttribute('stroke', '#16120f'); p.setAttribute('stroke-width', '3');
      svg.append(l, p); feitas[i] = { d, l, p };
    }
    return feitas[i];
  };
  const pulso = d => d < 0 || d > .42 ? 0 : d < .07 ? d / .07 : (1 - (d - .07) / .35) ** 2;
  const v = new THREE.Vector3();
  return {
    // q = { t, s, dur, socos: [s], golpes: [s], mordidas: [s], chicote: -1..1, tarja: 0..1, rebobina: bool, etiquetas: [{ p: Vector3, titulo, dado, s0 }] }
    quadro(q) {
      const { t, s } = q;
      const soco = Math.max(0, ...(q.socos || []).map(x => pulso(s - x)), ...(q.golpes || []).map(x => pulso(s - x) * .8));
      const ch = q.chicote || 0, ach = Math.abs(ch), escala = 1 + .018 * soco + .035 * ach, desl = ch * 36;
      gl.style.transform = soco || ach ? `translateX(${desl.toFixed(1)}px) scale(${escala.toFixed(4)})` : '';
      const filtros = []; if (ach > .02) filtros.push(`blur(${(ach * 5).toFixed(1)}px)`); if (q.rebobina) filtros.push('saturate(.3) contrast(1.22) brightness(1.08)');
      gl.style.filter = filtros.join(' ');
      clarao.style.opacity = Math.max(0, ...(q.golpes || []).map(x => s >= x && s < x + .14 ? .2 * (1 - (s - x) / .14) : 0)).toFixed(3);
      dano.style.opacity = Math.max(0, ...(q.mordidas || []).map(x => s >= x ? .95 * Math.exp(-(s - x) * 2.2) : 0)).toFixed(3);
      const h = Math.round(86 * sm(q.tarja || 0)); cima.style.height = baixo.style.height = h + 'px';
      fita.style.opacity = q.rebobina ? 1 : 0; const rot = q.rotulo || '◀◀ ANTES DE SAIR'; if (volta.textContent !== rot) volta.textContent = rot; volta.style.opacity = q.rebobina && Math.floor(t * 4) % 4 < 3 ? 1 : 0;
      if (q.rebobina) { risco.style.top = ((t * 1730) % 1180 - 60).toFixed(0) + 'px'; volta.style.transform = `translateX(${(Math.sin(t * 61) * 3).toFixed(1)}px)`; }
      const it = q.item;
      if (it) { const src = `./assets/items/${it.ic}.png`; if (voa.getAttribute('src') !== src) voa.src = src; const p = it.q, ida = it.n % 2 ? 1 : -1;
        const x = 960 + ida * (p - .5) * 2700 - 310, y = 540 - 310 + Math.sin(p * Math.PI) * (it.n % 3 - 1) * 130;
        voa.style.display = 'block'; voa.style.transform = `translate(${x.toFixed(0)}px, ${y.toFixed(0)}px) rotate(${(ida * (p - .5) * 50).toFixed(1)}deg) scale(${(.8 + Math.sin(p * Math.PI) * 1.1).toFixed(3)})`; }
      else voa.style.display = 'none';
      for (const d of avisos.values()) d.style.display = 'none';
      for (const m of q.moodles || []) poeAviso(m, s - m.em);
      // etiquetas: ponto no objeto, traço e cartão acima; nunca atrás do painel nem uma em cima da outra
      const usadas = [];
      let n = 0;
      for (const e of q.etiquetas || []) {
        const a = sm((s - e.s0) / .28); if (a <= 0) continue;
        v.copy(e.p).project(camera); if (v.z > 1) continue;
        const x = 960 + ((v.x + 1) * 960 - 960) * escala + desl, y = 540 + ((1 - v.y) * 540 - 540) * escala;
        if (x < 40 || x > 1880 || y < 60 || y > 1020) continue;
        const o = etiqueta(n++); o.d.children[0].textContent = e.titulo; o.d.children[1].textContent = e.dado; o.d.children[1].style.display = e.dado ? '' : 'none';
        o.d.style.display = 'block'; const w = o.d.offsetWidth, alt = o.d.offsetHeight;
        let bx = clamp(x - w / 2, q.texto ? 60 : 610, 1900 - w), by = clamp(y - 170 - alt / 2, 110, 940);
        if (q.texto && bx < 800 && by < 320) by = 320;   // o letreiro fica em cima à esquerda
        for (let k = 0; k < 8 && usadas.some(u => bx < u.x + u.w + 14 && bx + w + 14 > u.x && by < u.y + u.h + 12 && by + alt + 12 > u.y); k++) by = by - alt - 16 > 110 ? by - alt - 16 : by + (alt + 16) * (k + 2);
        usadas.push({ x: bx, y: by, w, h: alt });
        o.d.style.left = bx + 'px'; o.d.style.top = (by + (1 - a) * 22) + 'px'; o.d.style.opacity = a * (e.apagada ? .62 : 1);
        o.l.setAttribute('d', `M${x.toFixed(1)} ${y.toFixed(1)} L${(bx + w / 2).toFixed(1)} ${(by + alt).toFixed(1)}`); o.l.setAttribute('opacity', (a * .85).toFixed(2)); o.p.setAttribute('cx', x.toFixed(1)); o.p.setAttribute('cy', y.toFixed(1)); o.p.setAttribute('opacity', a.toFixed(2));
      }
      for (let i = n; i < feitas.length; i++) { feitas[i].d.style.display = 'none'; feitas[i].l.setAttribute('opacity', 0); feitas[i].p.setAttribute('opacity', 0); }
    },
  };
}
