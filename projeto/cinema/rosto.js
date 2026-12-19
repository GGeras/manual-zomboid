// cinema/rosto.js — ROSTO FALANDO para personagem do jogo (rascunho; vai para animacoes.js quando aprovado, skill cinema-3d).
// O modelo do jogo não tem osso de mandíbula: boca, piscada e sobrancelha são pintadas na própria textura do corpo (1024 px; mesmas UVs em
// malebody01/02/04), como no curta-site (epsite.js 15/12, UVs medidas na malha): boca (512, 190), olhos (492 e 532, 139), sobrancelhas y 118–132.
// Uso:  const R = rosto(h);  a cada quadro: R({ boca: 0..1, olho: 0..1 (fechado), sob: 0..1 (sobe: medo/surpresa), raiva: 0..1 (desce e fecha), sorri: 0..1 (cantos da boca sobem, olho aperta; 19/12) })
//       boca pelo volume da voz: bocaDe(json, falas)(voz, f) → 0..1 (json = { id: [volume a 30 quadros/s] }, gerado na trilha do curta)
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sino = u => Math.sin(Math.PI * clamp(u));
export const piscar = (f, fase = 0) => { const p = (f + fase) % 97, q = (f + fase + 41) % 151; return Math.max(sino(p / 5), sino(q / 5)); };   // ~3 s, às vezes dupla

export function rosto(h) {
  const T = h.pz.meshes.body.material.map, PC = T.image, PX = PC.getContext('2d'), kx = PC.width / 1024;
  const BASE = document.createElement('canvas'); BASE.width = PC.width; BASE.height = PC.height; BASE.getContext('2d').drawImage(PC, 0, 0);
  const RX = [456, 100, 112, 124].map(v => v * kx);   // região do rosto refeita a cada mudança
  const cor = (x, y) => { const d = BASE.getContext('2d').getImageData(x * kx, y * kx, 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; };
  const C_PALP = cor(512, 112), C_LABIO = '#6e352e', C_BOCA = '#2a0b0c', C_DENTE = '#e9e2d2';
  let ultimo = '';
  return r => { const k = [r.boca || 0, r.olho || 0, r.sob || 0, r.raiva || 0, r.sorri || 0].map(v => Math.round(v * 20)).join(); if (k === ultimo) return; ultimo = k;
    const X = PX; X.drawImage(BASE, ...RX, ...RX); X.save(); X.scale(kx, kx);
    const sob = r.sob || 0, raiva = r.raiva || 0;
    if (sob || raiva) { const dy = -sob * 6;   // sobrancelha: sobe (medo, surpresa) ou desce e fecha no meio (decisão, raiva)
      X.fillStyle = C_PALP; X.fillRect(468, 117, 88, 16);
      for (const [x0, lado] of [[468, -1], [514, 1]]) { X.save(); X.translate(x0 + 21, 125 + dy + raiva * 3); X.rotate(lado * (-raiva * .35 + sob * .12));
        X.drawImage(BASE, x0 * kx, 117 * kx, 42 * kx, 16 * kx, -21, -8, 42, 16); X.restore(); } }
    const so = r.sorri || 0, o = Math.max(r.olho || 0, so * .3); if (o > .05) for (const ox of [492, 532]) { X.fillStyle = C_PALP; X.beginPath(); X.ellipse(ox, 139 - 4 + 4 * o, 8.5, 4.5 * o + .5, 0, 0, 7); X.fill();
      X.strokeStyle = 'rgba(40,20,15,.8)'; X.lineWidth = 1.2; X.beginPath(); X.moveTo(ox - 8, 139 + 3 * o - 1); X.lineTo(ox + 8, 139 + 3 * o - 1); X.stroke(); }
    if (so > .05) { X.strokeStyle = '#3a1612'; X.lineWidth = 1.8 + 1.4 * so; X.lineCap = 'round'; const cw = 11 + 4 * so;   // sorriso: lábio em arco, cantos para cima
      X.beginPath(); X.moveTo(512 - cw, 188 - 6 * so); X.quadraticCurveTo(512, 192 + 4 * so, 512 + cw, 188 - 6 * so); X.stroke(); }
    const a = r.boca || 0; if (a > .04) { const w = 9 + 2.5 * a + 3 * so, hh = .8 + 7 * a, cy = 190 + hh * .35;
      X.fillStyle = C_LABIO; X.beginPath(); X.ellipse(512, cy, w + 1.6, hh + 1.4, 0, 0, 7); X.fill();
      X.fillStyle = C_BOCA; X.beginPath(); X.ellipse(512, cy, w, hh, 0, 0, 7); X.fill();
      if (a > .3) { X.save(); X.beginPath(); X.ellipse(512, cy, w, hh, 0, 0, 7); X.clip(); X.fillStyle = C_DENTE; X.fillRect(512 - w, cy - hh, w * 2, hh * .45); X.restore(); } }
    X.restore(); T.needsUpdate = true; };
}

// volume da voz no quadro f (30 fps), só nas falas da voz pedida; sílabas: abre e fecha ~4,5 vezes/s por cima do volume
export function bocaDe(json, falas) { const L = falas.map(x => [x.voz, x.id, x.t]);
  return (voz, f) => { const s = f / 30 + .04; let v = 0;
    for (const [vz, id, t] of L) { const e = json[id]; if (vz !== voz || !e || s < t) continue; const i = (s - t) * 30, a = Math.floor(i);
      if (a < e.length - 1) v = Math.max(v, e[a] + (e[a + 1] - e[a]) * (i - a)); }
    return clamp(v * 1.2) * (.35 + .65 * Math.abs(Math.sin(f * .48))); }; }
