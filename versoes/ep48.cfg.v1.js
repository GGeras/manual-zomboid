// EP 48 — Sementes: o pacote rende cinco quadrados (B42.22) — RASCUNHO v1 (15/12/2026). Roteiro v3: roteiros/ep48-semente-ponto.md.
// Lugar: horta() do EP28/EP34 (cenarios.js), canteiro de repolho. Fatos: info-validada/sementes.md. Voz provisória (Piper): o previa.bat refaz T e END.
// Modais só pelo kit H.modal (ep-core.js): entram na palavra (Q.fr) e saem por Q.esconde (fade de 6 quadros) antes da frase seguinte.
// Ícones do jogo: pacote de sementes de repolho = Item_Seeds_Lettuce (CabbageBagSeed2/_Empty, Icon = Seeds_Lettuce), semente = Item_Seeds_Generic
// (CabbageSeed, Icon = Seeds_Generic), repolho = Item_Cabbage. Sem nome escrito do pacote/semente até entrarem em nomes-ptbr.md.
const LAB = 'PROJECT ZOMBOID · <b>SEMENTES</b>';
const TXT = [
  "Um pacote de semente de repolho rende só cinco quadrados.",
  "Abriu, são cinco sementes. Cada quadrado gasta uma.",
  "E repolho não se planta com a comida: só com a semente dele.",
  "Sobrou semente? Junta cinco com o pacote vazio: vira pacote de novo.",
  "E guarda sem medo: semente de repolho não estraga.",
  "Pra encher o pacote de novo, deixa um quadrado passar do ponto.",
  "Manda pra quem planta o pacote inteiro de uma vez.",
];
window.TXT = TXT;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  T: [0.0, 4.54, 8.98, 13.29, 18.54, 23.08, 27.73], END: 31.16,
  scenes: Array.from({ length: 7 }, (_, k) => ({ at: k, lab: k > 0 && k < 6 ? LAB : undefined })),
  titles: [
    { i: 0, a: '1 PACOTE', b: '5 QUADRADOS' },
    { i: 1, a: 'CADA QUADRADO', b: 'GASTA 1', col: 'bone', size: 100 },
    { i: 2, a: 'REPOLHO', b: 'SÓ COM SEMENTE', col: 'red', size: 100 },
    { i: 3, a: 'SOBROU?', b: 'VOLTA PRO PACOTE', col: 'green', size: 100 },
    { i: 4, a: 'SEMENTE', b: 'NÃO ESTRAGA', col: 'green' },
    { i: 5, a: 'PASSA', b: 'DO PONTO', col: 'yellow' },
    { i: 6, a: 'MANDA PRA', b: 'QUEM PLANTA', col: 'bone' },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, R } = Q;
    const na = (i, frag) => { const t = TXT[i]; return fr(i, Math.max(0, t.indexOf(frag)) / t.length); };   // quadro em que a voz chega à palavra
    const PAC = 'Item_Seeds_Lettuce', SEM = 'Item_Seeds_Generic';
    // 1: pacote → cinco sementes (sem texto: nomes ainda fora de nomes-ptbr.md)
    const s0 = na(0, 'cinco');
    const m0 = Q.fila(0, [{ n: PAC, lab: '', at: na(0, 'pacote') }, { s: '→', at: s0 - 2 },
      ...[0, 1, 2, 3, 4].map(k => ({ n: SEM, lab: '', at: s0 + k * 3 }))]);
    Q.esconde(m0, fr(1, 0));
    // 2 (B): "Abriu, são cinco sementes" = a família (variações *: pacote de repolho, cenoura e batata; sem-pacote vale para todo pacote) → sai em "Cada quadrado"
    const CEN = 'Item_Seeds_Carrot', BAT = 'Item_Seeds_Potato';   // ícones do jogo de CarrotBagSeed2 / PotatoBagSeed2 (sem nome escrito: fora de nomes-ptbr.md)
    const s1 = na(1, 'cinco sementes');
    const m1a = Q.fila(1, [PAC, CEN, BAT].map((n, k) => ({ n, lab: '', val: '5', de: 0, ate: 5, fmt: v => Math.round(v), fr: 12, at: s1 + k * 4 })), Q.TOPO, 200);
    Q.esconde(m1a, na(1, 'Cada quadrado'));
    // 2 (B): cada quadrado gasta uma → 1 PACOTE = 5 QUADRADOS (o número conta na palavra "gasta")
    const nid = Q.nid();
    const m1 = Q.linha(1, `1 PACOTE = ${Q.num(nid, V)} QUADRADOS`, na(1, 'gasta'), Q.TOPO + 40);
    document.getElementById(nid).textContent = '1';
    Q.conta('#' + nid, na(1, 'gasta') + 2, 1, 5, v => Math.round(v), 18);
    Q.esconde(m1, fr(2, 0));
    // 3: repolho (comida) não planta
    // 3 (B, certo × errado): repolho (comida) ✕ → só a semente dele ✓
    const m2 = Q.fila(2, [{ n: 'Item_Cabbage', lab: 'REPOLHO', val: Q.NAO, cor: R, borda: R, at: na(2, 'comida') }, { s: '→', at: na(2, 'semente') - 2 },
      { n: SEM, lab: '', val: Q.SIM, cor: V, borda: V, at: na(2, 'semente') }], Q.TOPO, 260);
    Q.esconde(m2, fr(3, 0));
    // 4 (A, a virada): cinco sementes (contando) + pacote vazio → pacote cheio, tudo em verde; o pacote cheio entra maior
    const m3 = Q.fila(3, [{ n: SEM, lab: '', val: '5', de: 0, ate: 5, fmt: v => Math.round(v), fr: 14, cor: V, borda: V, at: na(3, 'Junta') }, { s: '+', at: na(3, 'pacote vazio') - 2 },
      { n: PAC, lab: 'VAZIO', at: na(3, 'pacote vazio') }, { s: '→', at: na(3, 'vira') - 2 },
      { n: PAC, lab: '', val: Q.SIM, cor: V, borda: V, img: 104, at: na(3, 'vira') }], Q.TOPO, 230);
    document.getElementById(m3[m3.length - 1]).style.cssText += ';box-shadow:0 0 34px rgba(143,224,74,.55),0 10px 26px rgba(0,0,0,.55);border-width:5px';
    Q.esconde(m3, fr(4, 0));
    // 5 (B, conclusão): não estraga
    // linha de conclusão (o selo do H.stamp atravessa a tela e cobria o personagem)
    const m4 = Q.linha(4, 'NÃO ESTRAGA', na(4, 'não estraga'), Q.TOPO + 40, V);
    document.getElementById(m4).style.cssText += ';font-size:52px;border-color:' + V;
    Q.esconde(m4, fr(5, 0));
    // 6 e 7: sem modal (6: seta no mundo sobre o quadrado que passou do ponto, no ep48.js; 7: chamada falada)
  },
};
