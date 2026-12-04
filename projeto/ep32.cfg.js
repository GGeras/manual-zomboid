// EP 32 — Fogo e Incêndio (B42.22) — rascunho v3 (03/12): cenas à mão em ep32.js.
// T/END são ESCRITOS pelo .bat (ferramentas/aplicar_tempos.py) a partir da voz provisória; troque pela voz do ElevenLabs depois (check_vo.py).
// Fatos: info-validada/fogo.md. W(i, 'trecho') = quadro em que a voz chega ao trecho (proporção de letras).
const LAB = 'PROJECT ZOMBOID · <b>FOGO</b>';
const TXT = [
  "Um fogão esquecido aceso pode queimar sua base inteira.",
  "No modo Apocalipse, o fogo se espalha depois que começa.",
  "O próprio jogo avisa: desliga o fogão quando terminar, a menos que queira cozinhar sua casa também.",
  "Gente e zumbi pegam fogo. E zumbi em chamas espalha o fogo por onde anda.",
  "O extintor apaga incêndio em construção e em pessoa. Clica com o botão direito: Apagar Fogo.",
  "Sem extintor? Saco de areia, de cascalho ou de terra também apagam. E água, mas de balde: um gole de garrafa não adianta.",
  "Fogueira, na quarenta e dois, é com três pedras, pelo menu de construção. E, no modo Apocalipse, ela guarda no máximo oito horas de combustível.",
  "Fogueira longe da casa, fogão desligado e um extintor ou saco de areia sempre perto."
];
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_Bucket_Water", "Item_Extinguisher", "Item_Gravelbag", "Item_Rock", "Item_Sandbag", "Item_WaterBottle"],
  OFF: 1.3,
  T: [0.0, 4.15, 7.74, 13.55, 18.35, 23.84, 31.71, 39.78], END: 44.83,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7 }],
  titles: [
    { i: 0, a: "Fogão aceso", b: "queima a base", aSize: 104, size: 118 },
    { i: 1, a: "O fogo", b: "se espalha", aSize: 110, size: 128 },
    { i: 2, a: "Terminou?", b: "Desliga", col: 'green', aSize: 110, size: 128 },
    { i: 3, a: "Zumbi em chamas", b: "espalha fogo", aSize: 96, size: 120 },
    { i: 4, a: "Extintor", b: "apaga", col: 'green', aSize: 110, size: 128 },
    { i: 5, a: "Sem extintor?", b: "Também apaga", col: 'yellow', aSize: 100, size: 116 },
    { i: 6, a: "Fogueira:", b: "3 pedras", col: 'yellow', aSize: 110, size: 128 },
    { i: 7, a: "Longe", b: "da casa", col: 'green', aSize: 110, size: 128 }
  ],
  extras(H) {
    const { F, C, M } = H;
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i)));
    const W = (i, frag) => P(i, Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length);
    const Y = '#ffb020', RD = '#ff3d55', G = '#8fe04a', B = '#efe5cf';
    // um chip por vez: cada um sai quando o próximo entra
    const seq = (k, lista, top = 1420, fs = 44) => lista.forEach(([txt, col, at, end]) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;text-align:center;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:18px 30px;border-color:${col}`); if (end != null) M.hide('#' + id, end); });
    const item = (k, n, t, at, off) => H.item(k, n, t, at, { left: k === 7 ? 700 : 425, top: 1130, size: 220, off });   // fecho: item à direita, sem cobrir ele e a fogueira
    seq(0, [["FOGÃO ESQUECIDO", Y, W(0, 'fogão'), W(0, 'pode')], ["PODE QUEIMAR TUDO", RD, W(0, 'pode'), null]]);
    seq(1, [["MODO APOCALIPSE", B, W(1, 'No modo'), W(1, 'o fogo')], ["PROPAGAÇÃO: LIGADA", RD, W(1, 'o fogo'), null]]);
    seq(2, [["AVISO DO PRÓPRIO JOGO", Y, W(2, 'O próprio'), W(2, 'desliga')], ["DESLIGA O FOGÃO", G, W(2, 'desliga'), W(2, 'a menos')], ["\"COZINHAR SUA CASA\"", B, W(2, 'a menos'), null]], 1420, 38);
    seq(3, [["EM CHAMAS", RD, W(3, 'Gente'), W(3, 'E zumbi')], ["ESPALHA POR ONDE ANDA", RD, W(3, 'E zumbi'), null]]);
    item(4, 'Item_Extinguisher', 'EXTINTOR', W(4, 'extintor'));
    seq(4, [["CONSTRUÇÃO E PESSOA", B, W(4, 'em construção'), W(4, 'Clica')], ["BOTÃO DIREITO", Y, W(4, 'Clica'), W(4, 'Apagar')], ["APAGAR FOGO", G, W(4, 'Apagar'), null]]);
    // materiais: um ícone por vez, na palavra que o nomeia
    item(5, 'Item_Sandbag', 'AREIA ✓', W(5, 'Saco de areia'), W(5, 'de cascalho'));
    item(5, 'Item_Gravelbag', 'CASCALHO ✓', W(5, 'de cascalho'), W(5, 'ou de terra'));
    item(5, 'Item_Sandbag', 'TERRA ✓', W(5, 'ou de terra'), W(5, 'E água'));
    item(5, 'Item_Bucket_Water', 'BALDE ✓', W(5, 'E água'), W(5, 'um gole'));
    item(5, 'Item_WaterBottle', 'GOLE ✗', W(5, 'um gole'));
    item(6, 'Item_Rock', '3 PEDRAS', W(6, 'três'));
    seq(6, [["MENU DE CONSTRUÇÃO", Y, W(6, 'menu'), W(6, 'E, no modo')], ["APOCALIPSE: ATÉ 8H", Y, W(6, 'E, no modo'), null]], 1420, 40);
    item(7, 'Item_Extinguisher', 'EXTINTOR', W(7, 'um extintor'), W(7, 'ou saco'));
    item(7, 'Item_Sandbag', 'AREIA', W(7, 'ou saco'));
    seq(7, [["FOGUEIRA LONGE", G, W(7, 'Fogueira'), W(7, 'fogão')], ["FOGÃO DESLIGADO", G, W(7, 'fogão'), W(7, 'um extintor')], ["SALVA E COMENTA", Y, P(7, .85), null]]);
  }
};
