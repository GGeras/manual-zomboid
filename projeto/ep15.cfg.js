// EP 15 — Medicina (B42.22) — formato v4 (método do EP13)
// Nomes PT-BR do jogo (IG_UI/ItemName/ContextMenu): Arranhado, Corte, Ferida Profunda, Queimado, Fratura, Cacos de Vidro Alojados, Bala Alojada,
// Curativo Sujo, Infeccionado, Pinça, Agulha, Linha, Tala, Pano, Antibióticos, Frasco de Desinfetante, Lenços Umedecidos com Álcool, Suturar, Colocar Tala.
// Chances da infecção zumbi (7/25/100) e regras de tratamento: pindrop.gg injuries (B42.22).
const LAB = 'PROJECT ZOMBOID · <b>MEDICINA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ['Item_Bandage', 'Item_BandageDirty', 'Item_Alcohol', 'Item_AlcoholWipes', 'Item_Antibiotics', 'Item_Needle', 'Item_Thread', 'Item_SutureNeedle', 'Item_Splint', 'Item_Rag', 'Item_Plank', 'Item_Branch', 'Item_Tweezers'],
  OFF: 1.3,
  T: [0.0, 7.57, 16.75, 22.8, 30.75, 38.15, 41.71, 51.51, 57.95, 67.11, 73.28], END: 77.87,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8, lab: LAB }, { at: 9, lab: LAB }, { at: 10 }],
  titles: [
    { i: 0, a: 'Arranhão', b: 'quase nunca vira', aSize: 100, size: 104 },
    { i: 1, a: 'Duas', b: 'infecções', size: 140 },
    { i: 2, a: 'Infecção', b: 'da ferida', col: 'green', size: 130 },
    { i: 3, a: 'Painel', b: 'de saúde', col: 'green', size: 136 },
    { i: 4, a: 'Cada ferida', b: 'um tratamento', aSize: 96, size: 108 },
    { i: 5, a: 'Fratura:', b: 'tala', size: 150 },
    { i: 6, a: 'Vidro:', b: 'pinça primeiro', aSize: 100, size: 112 },
    { i: 7, a: 'Bala:', b: 'pinça e sutura', aSize: 100, size: 112 },
    { i: 8, a: 'Curativo sujo', b: 'infecciona', aSize: 92, size: 120 },
    { i: 9, a: 'Infeccionou?', b: 'trata', col: 'green', aSize: 96, size: 140 },
    { i: 10, a: 'Mordida', b: 'ninguém cura', aSize: 100, size: 116 }
  ],
  extras(H) {
    const { F, C, M, el } = H, G = '#8fe04a', RD = '#ff3d55', B = '#efe5cf', Y = '#ffb020';
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? F[i + 1] : window.__VO_END) - F[i]));
    const tag = (k, txt, col, at, end, top = 1100) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;top:${top}px;color:${col};font:800 50px/1 var(--mono);padding:18px 34px;border-color:${col}`); if (end != null) M.hide('#' + id, end); return id; };
    const row = (k, list, o = {}) => H.items(k, list, Object.assign({ top: 860, size: 190, gap: 22 }, o));
    let n = 0; const nid = p => 'k' + p + (n++);
    el('style', null, `
      .ui{position:absolute;background:rgba(16,14,13,.94);border:3px solid rgba(239,229,207,.45);border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.7);overflow:hidden;color:var(--bone)}
      .ui .hd{height:66px;font:800 28px/66px var(--mono);letter-spacing:4px;padding-left:24px;background:rgba(239,229,207,.08);border-bottom:2px solid rgba(239,229,207,.25)}
      .ui img{image-rendering:pixelated}
      .card{position:absolute;width:300px;height:330px;text-align:center;font:800 34px/1 var(--mono)}
      .card img{width:150px;height:150px;margin:40px auto 24px;display:block}
      .bar{position:absolute;height:46px;border-radius:8px;background:rgba(255,255,255,.08);border:2px solid rgba(239,229,207,.3);overflow:hidden}
      .bar i{position:absolute;left:0;top:0;bottom:0;width:100%;transform-origin:left center}
      .slot{position:absolute;width:120px;height:120px;border:3px dashed rgba(239,229,207,.35);border-radius:10px}
      .slot img{width:96px;height:96px;margin:9px}
      .sq{position:absolute;width:62px;height:62px;border-radius:6px;background:rgba(255,255,255,.08);border:2px solid rgba(239,229,207,.3)}
      .tip{font:700 40px/1.35 var(--mono);padding:26px 30px}`, document.head);
    const panel = (k, head, at, style) => { const p = el('div', 'ui', head ? `<div class="hd">${head}</div>` : '', H.sc(k), style); p.id = nid('p'); M.enter('#' + p.id, { at, frames: 12, ease: 'snapSettle', from: { y: 100, scale: .92, opacity: 0 } }); return p; };
    const card = (par, x, icon, name, at, col = B) => { const c = el('div', 'card ins', `${icon ? `<img src="./assets/items/${icon}.png">` : ''}<div style="color:${col}">${name}</div>`, par, `left:${x}px;top:80px`); c.id = nid('c'); M.enter('#' + c.id, { at, frames: 8, ease: 'snapSettle', from: { y: 50, opacity: 0 } }); return c.id; };

    const line = (par, y, left, right, colR, at) => { const e = el('div', 'ins', `<span>${left}</span><span style="margin-left:auto;color:${colR}">${right}</span>`, par, `position:absolute;left:30px;right:30px;top:${y}px;display:flex;font:800 38px/1 var(--mono)`); e.id = nid('l'); M.enter('#' + e.id, { at, frames: 8, ease: 'snapSettle', from: { x: 60, opacity: 0 } }); return e.id; };
    // RÉPLICA da janela do personagem, aba Saúde (layout do print do jogo; textos de IG_UI/ContextMenu PTBR 42.22)
    el('style', null, `
      .hp{position:absolute;left:252px;top:470px;width:480px;height:560px;transform:scale(1.2);transform-origin:0 0;background:#080808;border:1px solid #5a5a5a;font-family:'Noto Sans','DejaVu Sans',Arial,sans-serif;color:#fff}
      .hp .tb{height:26px;border-bottom:1px solid #333;position:relative}
      .hp .tb i{position:absolute;top:4px;width:16px;height:16px;border:1.5px solid #ddd;border-radius:50%;font:700 11px/16px Arial;text-align:center;font-style:normal;color:#ddd}
      .hp .tabs{display:flex;height:28px;border-bottom:1px solid #444}
      .hp .tabs span{padding:0 9px;font-size:13px;line-height:28px;color:#ddd;border-right:1px solid #333}
      .hp .tabs .on{background:#3a3a3a;color:#fff}
      .hp .ex{position:absolute;left:227px;top:62px;width:139px;height:27px;border:1.5px solid #ddd;font:400 16px/27px 'Noto Sans','DejaVu Sans',Arial;text-align:center}
      .hp .lb{position:absolute;left:227px;font-size:16px;font-weight:400}
      .hp .pt{position:absolute;left:227px;width:214px;background:#2c2c2c;padding:4px 6px 6px;font-size:14px;font-weight:600}
      .hp .pt div{color:#e0405a;padding-left:16px}
      .hp .ft{position:absolute;left:10px;bottom:12px;font-size:14px;color:#ddd}`, document.head);
    // revisão 04/12, 2ª (Jose: "replicar o print aba-saude-ok"): contorno do corpo RASTREADO do próprio print do jogo (124×300 px do print,
    // miolo #0c0c0c como no jogo) e o resto da aba nas medidas do print × 1,39 (largura do painel 480 / 345 do print)
    const BX = 3, BY = 70, SC = 1.39;
    const BODY = `<svg width="${124 * SC}" height="${300 * SC}" viewBox="0 0 124 300" style="position:absolute;left:${BX}px;top:${BY}px"><path d="M57.3 2.0 62.5 2.0 65.9 2.5 67.6 3.5 69.0 4.5 70.0 5.7 70.8 6.9 71.5 8.2 71.8 10.4 71.8 13.4 72.3 15.4 73.3 16.4 73.8 19.1 73.8 23.7 73.0 26.9 71.5 28.9 70.8 31.1 70.8 33.7 70.5 35.5 70.0 36.3 69.8 38.2 70.0 41.1 70.5 43.1 71.7 44.4 73.7 46.0 76.7 47.8 79.6 49.3 82.4 50.5 84.3 51.0 85.5 51.0 86.9 51.3 88.6 51.9 90.8 53.4 93.2 55.8 95.1 58.0 96.2 59.8 96.8 61.3 96.8 62.5 97.0 63.5 97.5 64.3 97.8 69.6 97.8 79.2 97.5 84.5 97.0 85.3 96.8 86.1 96.8 86.7 97.0 87.5 97.5 88.3 97.8 92.8 97.8 101.0 98.0 105.5 98.5 106.3 98.8 107.3 98.8 108.5 99.3 110.5 100.3 113.3 100.8 117.6 100.8 123.2 101.0 126.5 101.5 127.3 101.8 130.1 101.8 134.7 102.0 137.4 102.5 138.4 102.8 139.4 102.8 140.4 103.0 141.4 103.5 142.4 103.8 143.1 103.8 143.7 104.0 144.2 104.5 144.8 106.0 145.5 108.3 146.5 111.6 149.2 115.7 153.6 117.8 156.4 117.8 157.4 117.6 158.2 117.2 158.6 116.0 158.8 113.8 158.8 112.5 159.1 112.0 159.6 111.8 160.4 111.8 161.4 112.3 163.4 113.3 166.4 113.8 168.9 113.8 170.9 113.5 172.4 112.8 173.4 112.1 174.1 111.4 174.6 109.5 174.8 106.3 174.8 103.9 174.5 102.1 173.8 100.7 173.0 99.7 172.0 98.9 170.9 98.3 169.6 98.0 168.4 98.0 167.4 97.8 166.4 97.2 165.4 96.8 163.9 96.2 161.9 95.8 160.4 95.2 159.4 94.5 155.9 93.5 149.9 92.0 144.6 90.0 140.2 89.0 137.7 89.0 137.1 88.2 134.9 86.8 130.9 86.0 128.4 86.0 127.3 85.5 125.6 84.5 123.2 84.0 117.2 84.0 107.6 83.8 102.3 83.2 101.5 83.0 99.6 82.8 96.9 82.6 95.5 82.2 95.5 81.5 96.8 80.3 99.5 79.8 104.8 79.8 113.0 80.3 118.2 81.3 120.6 81.8 122.3 81.8 123.5 82.5 125.7 84.0 129.1 84.8 131.9 84.8 133.9 85.0 135.4 85.5 136.4 85.8 137.9 85.8 139.9 86.0 141.4 86.5 142.4 86.8 153.1 86.8 173.7 86.5 184.4 86.0 185.4 85.8 187.6 85.8 191.2 85.5 193.4 85.0 194.4 84.8 195.9 84.8 197.9 83.8 201.7 81.8 207.1 80.8 212.6 80.8 218.2 81.3 222.4 82.3 225.4 82.8 231.4 82.8 240.4 82.5 245.4 82.0 246.4 81.8 247.4 81.8 248.4 81.3 250.2 80.3 252.6 79.8 254.4 79.8 255.4 79.5 256.4 79.0 257.4 78.8 258.9 78.8 260.9 78.5 262.4 78.0 263.4 77.8 265.4 77.8 268.4 78.3 271.2 79.3 273.6 79.6 276.6 79.4 280.1 79.6 282.6 80.4 284.1 80.8 285.1 80.8 285.7 81.3 286.4 82.3 287.4 82.8 288.9 82.8 290.9 82.6 292.2 82.2 292.6 78.0 292.8 69.8 292.8 65.1 292.1 63.7 290.7 63.0 287.7 63.0 283.1 63.2 280.4 63.8 279.4 64.0 276.9 64.0 272.9 64.5 269.6 65.5 267.2 66.0 264.4 66.0 261.4 65.8 259.4 65.2 258.4 65.0 256.4 65.0 253.4 64.8 251.4 64.2 250.4 64.0 248.2 64.0 244.6 63.8 242.4 63.2 241.4 63.0 237.2 63.0 229.6 63.2 225.4 63.8 224.4 64.0 223.4 64.0 222.4 64.5 220.6 65.5 218.2 66.0 216.4 66.0 215.4 65.5 213.6 64.5 211.2 64.0 208.7 64.0 206.1 63.8 204.4 63.2 203.4 63.0 201.9 63.0 199.9 62.8 198.4 62.2 197.4 62.0 196.2 62.0 194.6 61.8 193.4 61.2 192.4 61.0 190.9 61.0 188.9 60.8 187.6 60.4 187.2 59.9 187.2 59.1 187.6 58.8 188.9 58.8 190.9 58.5 192.4 58.0 193.4 57.8 194.6 57.8 196.2 57.5 197.4 57.0 198.4 56.8 199.9 56.8 201.9 56.5 203.4 56.0 204.4 55.8 206.1 55.8 208.7 55.3 211.2 54.3 213.6 53.8 215.4 53.8 216.4 54.0 217.4 54.5 218.4 54.8 219.1 54.8 219.7 55.0 220.4 55.5 221.4 55.8 222.4 55.8 223.4 56.0 224.4 56.5 225.4 56.8 229.6 56.8 237.2 56.5 241.4 56.0 242.4 55.8 244.6 55.8 248.2 55.5 250.4 55.0 251.4 54.8 253.4 54.8 256.4 54.5 258.4 54.0 259.4 53.8 261.4 53.8 264.4 54.3 267.2 55.3 269.6 55.8 272.9 55.8 276.9 56.0 279.4 56.5 280.4 56.8 283.1 56.8 287.7 56.1 290.7 54.7 292.1 50.0 292.8 41.8 292.8 37.6 292.6 37.2 292.2 37.0 290.9 37.0 288.9 37.5 287.4 38.5 286.4 39.0 285.7 39.0 285.1 39.4 284.1 40.1 282.6 40.4 280.1 40.1 276.6 40.5 273.6 41.5 271.2 42.0 268.4 42.0 265.4 41.8 263.4 41.2 262.4 41.0 260.9 41.0 258.9 40.8 257.4 40.2 256.4 40.0 255.4 40.0 254.4 39.8 253.4 39.2 252.4 39.0 251.7 39.0 251.1 38.8 250.4 38.2 249.4 38.0 248.4 38.0 247.4 37.8 246.4 37.2 245.4 37.0 240.4 37.0 231.4 37.5 225.4 38.5 222.4 39.0 218.2 39.0 212.6 38.0 207.1 36.0 201.7 35.0 197.9 35.0 195.9 34.8 194.4 34.2 193.4 34.0 191.2 34.0 187.6 33.8 185.4 33.2 184.4 33.0 173.7 33.0 153.1 33.2 142.4 33.8 141.4 34.0 139.9 34.0 137.9 34.2 136.4 34.8 135.4 35.0 133.9 35.0 131.9 35.8 129.1 37.2 125.7 38.0 123.5 38.0 122.3 38.5 120.6 39.5 118.2 40.0 113.0 40.0 104.8 39.5 99.5 38.3 96.8 37.6 95.5 37.2 95.5 37.0 96.9 36.8 99.6 36.5 101.5 36.0 102.3 35.8 107.6 35.8 117.2 35.3 123.2 34.3 125.6 33.8 127.3 33.8 128.4 33.5 129.4 33.0 130.4 32.3 132.6 31.3 136.2 29.8 140.2 27.8 144.6 26.3 149.9 25.3 155.9 24.6 159.4 24.1 160.4 23.8 161.1 23.8 161.7 23.3 163.2 22.3 165.6 21.8 167.4 21.8 168.4 21.5 169.6 20.8 170.9 20.0 172.0 19.0 173.0 17.6 173.8 15.9 174.5 13.3 174.7 9.9 174.6 7.6 173.9 6.5 172.6 6.0 170.9 6.0 168.9 6.2 167.4 6.8 166.4 7.2 164.4 7.8 161.4 7.8 159.6 7.2 159.1 6.0 158.8 3.8 158.8 2.6 158.6 2.2 158.2 2.0 157.4 2.0 156.4 2.3 155.4 2.9 154.4 5.0 152.2 8.4 148.8 11.4 146.5 13.8 145.5 15.2 144.8 15.8 144.2 16.0 143.7 16.0 143.1 16.2 142.4 16.8 141.4 17.0 140.4 17.0 139.4 17.2 138.4 17.8 137.4 18.0 134.7 18.0 130.1 18.2 127.3 18.8 126.5 19.0 123.2 19.0 117.6 19.2 114.3 19.8 113.5 20.0 112.5 20.0 111.3 20.5 109.3 21.5 106.5 22.0 101.0 22.0 92.8 22.2 88.3 22.8 87.5 23.0 86.7 23.0 86.1 22.8 85.3 22.2 84.5 22.0 79.2 22.0 69.6 22.2 64.3 22.8 63.5 23.0 62.5 23.0 61.3 23.6 59.8 24.6 58.0 26.4 55.8 28.9 53.4 32.4 51.7 36.8 50.5 40.9 49.0 44.6 46.8 47.3 45.0 49.0 43.3 49.8 41.1 50.0 38.2 49.8 36.3 49.2 35.5 49.0 33.7 49.0 31.1 48.2 28.9 46.8 26.9 46.0 23.7 46.0 19.1 46.5 16.4 47.5 15.4 48.0 13.4 48.0 10.4 48.3 8.2 48.9 6.9 49.7 5.7 50.7 4.5 52.0 3.5 53.7 2.7 54.6 2.2 54.7 2.0Z" fill="#0c0c0c" stroke="#f4f4f4" stroke-width=".9" stroke-linejoin="round"/></svg>`;
    const MK = { 'Braço Direito': [25, 93], 'Mão Direita': [12, 160], 'Antebraço Esquerdo': [93, 124], 'Coxa Direita': [44, 198] };   // pontos no contorno do print (124×300)
    // parts: [[parte, [ferimentos], de, até]]  (de/até = frames em que a linha aparece)
    const healthPanel = (k, at, status, parts) => { const p = el('div', 'hp', `<div class="tb"><i style="left:6px">×</i><i style="left:28px">i</i><b style="position:absolute;right:8px;top:3px;font:700 14px/18px Arial;color:#ddd">⊤</b></div><div class="tabs"><span>Informações</span><span>Habilidades</span><span class="on">Saúde</span><span>Proteção</span><span>Temperatura</span></div>${BODY}
        <div style="position:absolute;left:180px;top:95px;width:24px;height:236px;background:linear-gradient(#fff,#d8d8d8 30%,#6a6a6a 70%,#141414);border:1px solid #555"></div>
        <svg width="36" height="33" viewBox="0 0 26 24" style="position:absolute;left:174px;top:341px"><path d="M13 22 C2 14 0 8 4 4 C8 0 12 3 13 6 C14 3 18 0 22 4 C26 8 24 14 13 22 Z" fill="#9a3f74" stroke="#e7a6c8" stroke-width="1.3"/></svg>
        <div class="ex">Exercitar-se</div><div class="lb" style="top:104px">Estado Geral do Corpo</div><div class="lb" style="top:126px;color:#ff9fae">${status}</div>
        <div class="ft">Clique com o botão direito para exibir o menu Tratamento</div>`, H.sc(k)); p.id = nid('hp');
      M.enter('#' + p.id, { at, frames: 12, ease: 'snapSettle', from: { y: 80, opacity: 0 } });
      let y = 160; parts.forEach(([part, inj, a, b], pi) => { const e = el('div', 'pt ins', `${part}${inj.map(t => `<div>- ${t}</div>`).join('')}`, p, `top:${y}px`); e.id = nid('pt'); M.hide('#' + e.id, 0); M.show('#' + e.id, a ?? at + 8); if (b) M.hide('#' + e.id, b);
        const [mx, my] = MK[part] || [100, 200]; const m = el('div', null, '', p, `position:absolute;left:${BX + mx * SC - 6}px;top:${BY + my * SC - 6}px;width:12px;height:12px;border:2px solid #e0405a;border-radius:50%`); m.id = nid('mk'); M.hide('#' + m.id, 0); M.show('#' + m.id, a ?? at + 8); if (b) M.hide('#' + m.id, b);
        if (!(parts[pi + 1] && parts[pi + 1][0] === part)) y += 30 + inj.length * 20; });
      return p; };
    // 0 — gancho
    tag(0, 'ARRANHÃO DE ZUMBI', B, P(0, .12), P(0, .5), 1000);
    tag(0, 'O PERIGO É A FERIDA', Y, P(0, .55), null, 1000);
    // 1 — infecção zumbi: chance sorteada pelo tipo do ataque
    const p1 = panel(1, 'INFECÇÃO ZUMBI · CHANCE', C(1) + 2, 'left:60px;top:480px;width:960px;height:560px');
    [['ARRANHADO', .07, '7%', P(1, .30)], ['CORTE', .25, '25%', P(1, .45)], ['MORDIDO', 1, '100%', P(1, .60)]].forEach(([t, v, txt, at], i) => {
      line(p1, 110 + i * 150, t, txt, i === 2 ? RD : Y, at);
      const br = el('div', 'bar', `<i style="background:${i === 2 ? RD : Y}"></i>`, p1, `left:30px;top:${160 + i * 150}px;width:900px;height:36px`); br.id = nid('b');
      M.kf('#' + br.id + ' i', 'scaleX', [[0, 0], [at, 0], [at + 14, v, 'softInOut']]); });
    tag(1, 'SEM CURA', RD, P(1, .86), null, 1060);
    // 2 — infecção da ferida
    row(2, [['Item_BandageDirty', 'CURATIVO SUJO', P(2, .35)]], { size: 240, top: 780, left: 420 });
    tag(2, 'ESSA TEM TRATAMENTO', G, P(2, .75), null, 1100);
    // 3 — painel de saúde (tela do corpo)
    healthPanel(3, C(3) + 2, 'Dano leve', [['Antebraço Esquerdo', ['Arranhado'], P(3, .18)], ['Coxa Direita', ['Corte', 'Sangrando'], P(3, .28)], ['Mão Direita', ['Cacos de Vidro Alojados'], P(3, .38)]]);
    tag(3, 'ZUMBI NÃO APARECE', RD, P(3, .50), P(3, .78), 1160);
    tag(3, 'TIPO = TRATAMENTO', G, P(3, .80), null, 1160);
    // 4 — tratamentos
    H.item(4, 'Item_Alcohol', 'DESINFETAR', P(4, .12), { left: 230, top: 800, size: 200, off: P(4, .58) });
    H.item(4, 'Item_Bandage', 'CURATIVO', P(4, .24), { left: 650, top: 800, size: 200, off: P(4, .58) });
    tag(4, 'ARRANHÃO, CORTE, QUEIMA', B, P(4, .30), P(4, .55), 1100);
    H.item(4, 'Item_Needle', 'AGULHA', P(4, .62), { left: 230, top: 800, size: 200 });
    H.item(4, 'Item_Thread', 'LINHA', P(4, .70), { left: 650, top: 800, size: 200 });
    tag(4, 'PROFUNDA: SUTURAR', Y, P(4, .82), null, 1100);
    // 5 — fratura
    row(5, [['Item_Rag', 'PANO', P(5, .25)], ['Item_Plank', 'TÁBUA', P(5, .45)], ['Item_Branch', 'GALHO', P(5, .60)]], { size: 180, gap: 60, top: 820 });
    tag(5, 'COLOCAR TALA', G, P(5, .80), null, 1100);
    // 6 — vidro: pinça primeiro
    healthPanel(6, C(6) + 2, 'Dano muito leve', [['Mão Direita', ['Cacos de Vidro Alojados'], C(6) + 10, P(6, .42)], ['Mão Direita', ['Corte'], P(6, .42) + 1]]);
    H.item(6, 'Item_Tweezers', 'PINÇA', P(6, .30), { left: 850, top: 600, size: 150, off: P(6, .74) });
    tag(6, 'COM VIDRO NÃO FECHA', RD, P(6, .50), P(6, .74), 1160);
    tag(6, 'DESINFETA + CURATIVO', G, P(6, .78), null, 1160);
    // 7 — bala
    healthPanel(7, C(7) + 2, 'Dano leve', [['Braço Direito', ['Bala Alojada'], C(7) + 10, P(7, .40)], ['Braço Direito', ['Ferida Profunda'], P(7, .40) + 1]]);
    H.item(7, 'Item_Tweezers', 'PINÇA', P(7, .22), { left: 850, top: 600, size: 150, off: P(7, .55) });
    tag(7, 'VIRA FERIDA PROFUNDA', Y, P(7, .45), P(7, .62), 1160);
    tag(7, 'SUTURAR + CURATIVO', G, P(7, .66), null, 1160);
    // 8 — curativo sujo
    row(8, [['Item_Bandage', 'LIMPO', C(8) + 8], ['Item_BandageDirty', 'SUJO', P(8, .20)]], { size: 200, gap: 160, top: 800 });
    H.cross(8, P(8, .45), 720, 800);
    tag(8, 'O QUE MAIS INFECCIONA', RD, P(8, .52), P(8, .73), 1100);
    tag(8, 'TROCA OU LAVA', G, P(8, .75), null, 1100);
    // 9 — tratar a infecção da ferida
    row(9, [['Item_Alcohol', 'DESINFETANTE', P(9, .15)], ['Item_AlcoholWipes', 'LENÇO C/ ÁLCOOL', P(9, .28)], ['Item_Antibiotics', 'ANTIBIÓTICOS', P(9, .42)]], { size: 250, gap: 20, top: 800 });
    tag(9, 'SÓ A DA FERIDA', Y, P(9, .75), null, 1110);
    // 10 — mordida
    tag(10, 'MORDIDO = SEM CURA', RD, C(10) + 10, null, 1000);
    tag(10, 'SALVA ESSE VÍDEO', G, P(10, .65), null, 1100);
  }
};
