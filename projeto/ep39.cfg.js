// EP 39 — Couro (B42.22) — RASCUNHO v1 (06/12): roteiro de cenas em roteiros/ep39-couro.md; voz provisória; T/END são estimados e o previa.bat reaplica os tempos.
// Fatos: info-validada/couro.md. Número só os da tabela. W(i, 'trecho') = quadro em que a voz chega ao trecho.
const LAB = 'PROJECT ZOMBOID · <b>COURO</b>';
const TXT = [
  "Esquartejou o animal no chão? Perdeu o couro.",
  "A pele só sai no gancho. Daí são quatro passos: remover carne, remover pelo, curtir e secar.",
  "Cada passo tem sua estação: o cavalete, o barril de tanino e o suporte de secagem.",
  "No cavalete, a raspadeira tira a carne e depois o pelo. E ela gasta.",
  "A de osso sai com Entalhe dois, uma faca e um osso.",
  "Para curtir, precisa de cérebro. Ele vem da cabeça do animal, se ela não estiver podre.",
  "Cérebro numa tigela com água vira a mistura. No barril, o couro sai curtido e molhado.",
  "Molhado não serve. Pendura no suporte: sete dias de jogo, com vinte graus ou mais. Chuva para tudo.",
  "Seco, vira tiras: vinte e cinco do grande, doze do médio, seis do pequeno.",
  "E as peças: saco de pele com Costura um, jaqueta com quatro, mochila com cinco.",
  "Qual peça você faria primeiro?"
];
window.TXT = TXT;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_AnimalPelt", "Item_LeatherHide_Crude", "Item_FleshingTool", "Item_Bone_FleshingTool", "Item_Bone", "Item_HuntingKnife", "Item_Head_CowFemale_Brown", "Item_Head_CowFemaleRotten", "Item_Skull_CowFemale", "Item_BrainLarge", "Item_BowlFull_Water", "Item_BrainTan", "Item_Bowl", "Item_HideLarge_Rolled", "Item_Scissors", "Item_LeatherStrips", "Item_LeatherStripsBundle", "Item_Sack_StitchedHide", "Item_Jacket_Hide", "Item_BackpackCrafted"],
  OFF: 1.3,
  luz: { padrao: 'exterior-dia', 7: 'chuva', 9: 'interior-tarde' },
  T: [0.0, 3.46, 11.31, 17.35, 22.8, 28.36, 34.59, 41.32, 49.42, 54.7, 62.58], END: 64.76,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8, lab: LAB }, { at: 9, lab: LAB }, { at: 10 }],
  titles: [
    { i: 0, a: "No chão:", b: "sem couro", aSize: 110, size: 120 },
    { i: 1, a: "Gancho +", b: "4 passos", aSize: 110, size: 120, col: 'green' },
    { i: 2, a: "3 estações", b: "", aSize: 110, size: 120, col: 'yellow' },
    { i: 3, a: "Raspadeira", b: "gasta", aSize: 110, size: 120, col: 'yellow' },
    { i: 4, a: "De osso:", b: "Entalhe 2", aSize: 110, size: 120, col: 'green' },
    { i: 5, a: "Cérebro", b: "da cabeça", aSize: 110, size: 120 },
    { i: 6, a: "Tigela +", b: "barril", aSize: 110, size: 120, col: 'green' },
    { i: 7, a: "Secar:", b: "7 dias", aSize: 110, size: 120, col: 'yellow' },
    { i: 8, a: "Tiras:", b: "25 · 12 · 6", aSize: 110, size: 120, col: 'green' },
    { i: 9, a: "Costura", b: "1 · 4 · 5", aSize: 110, size: 120, col: 'yellow' },
    { i: 10, a: "Qual peça", b: "primeiro?", aSize: 110, size: 120, col: 'green' }
  ],
  extras(H) {
    const { F, C, M } = H, G = '#8fe04a', RD = '#ff3d55', Y = '#ffb020', B = '#efe5cf';
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i)));
    const W = (i, frag) => P(i, Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length);
    // um chip por vez: cada um sai quando o próximo entra
    const seq = (k, lista, top = 1420, fs = 44) => lista.forEach(([txt, col, at, end]) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;text-align:center;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:18px 30px;border-color:${col}`); if (end != null) M.hide('#' + id, end); });
    const item = (k, nome, t, at, off) => H.item(k, nome, t, at, { left: 425, top: 560, size: 220, off });
    seq(0, [["NO CHÃO: SEM COURO", RD, W(0, 'Perdeu'), null]], 1420, 42);
    seq(1, [["SÓ NO GANCHO", Y, W(1, 'gancho'), W(1, 'remover carne')], ["REMOVER CARNE", G, W(1, 'remover carne'), W(1, 'remover pelo')], ["REMOVER PELO", G, W(1, 'remover pelo'), W(1, 'curtir')], ["CURTIR", G, W(1, 'curtir'), W(1, 'secar')], ["SECAR", G, W(1, 'secar'), null]], 1420, 42);
    item(1, 'Item_AnimalPelt', 'PELE', W(1, 'pele'), W(1, 'remover carne'));
    seq(2, [["CAVALETE PARA AMACIAR COURO", B, W(2, 'cavalete'), W(2, 'barril')], ["BARRIL DE TANINO", B, W(2, 'barril'), W(2, 'suporte')], ["SUPORTE PARA SECAGEM DE COURO", B, W(2, 'suporte'), null]], 1420, 36);
    item(3, 'Item_FleshingTool', 'RASPADEIRA', W(3, 'raspadeira'), W(3, 'E ela'));
    seq(3, [["REMOVER CARNE → REMOVER PELO", G, W(3, 'tira'), W(3, 'E ela')], ["GASTA COM O USO", Y, W(3, 'E ela'), null]], 1420, 38);
    H.items(4, [["Item_Bone_FleshingTool", "RASPADEIRA DE OSSO", W(4, 'A de osso')], ["Item_HuntingKnife", "FACA", W(4, 'faca')], ["Item_Bone", "OSSO", W(4, 'um osso')]], { top: 560, size: 170, gap: 40 });
    seq(4, [["ENTALHE 2", Y, W(4, 'Entalhe'), null]], 1420, 44);
    item(5, 'Item_Head_CowFemale_Brown', 'CABEÇA', W(5, 'cabeça'), W(5, 'se ela'));
    H.items(5, [["Item_Skull_CowFemale", "CRÂNIO", W(5, 'se ela')], ["Item_BrainLarge", "CÉREBRO DE ANIMAL", W(5, 'se ela')]], { top: 560, size: 170, gap: 60 });
    seq(5, [["DESCARNAR CABEÇA DE ANIMAL", G, W(5, 'Ele vem'), W(5, 'se ela')], ["CABEÇA PODRE: SEM CÉREBRO", RD, W(5, 'se ela'), null]], 1420, 38);
    H.items(6, [["Item_BowlFull_Water", "ÁGUA", W(6, 'tigela')], ["Item_BrainLarge", "CÉREBRO", W(6, 'Cérebro')], ["Item_BrainTan", "MISTURA", W(6, 'vira')]], { top: 560, size: 170, gap: 40 });
    seq(6, [["TIGELA DE MISTURA PARA CURTIMENTO", G, W(6, 'vira'), W(6, 'No barril')], ["COURO (BRUTO, MOLHADO)", Y, W(6, 'No barril'), null]], 1420, 36);
    seq(7, [["MOLHADO NÃO SERVE", RD, W(7, 'Molhado'), W(7, 'sete')], ["7 DIAS · 20 °C OU MAIS", Y, W(7, 'sete'), W(7, 'Chuva')], ["CHUVA: SECAGEM PARADA", RD, W(7, 'Chuva'), null]], 1420, 40);
    item(8, 'Item_LeatherStripsBundle', 'TIRAS DE COURO', W(8, 'tiras'), W(8, 'vinte'));
    seq(8, [["GRANDE 25 · MÉDIO 12 · PEQUENO 6", G, W(8, 'vinte'), null]], 1420, 38);
    H.items(9, [["Item_Sack_StitchedHide", "SACO DE PELE · 1", W(9, 'saco')], ["Item_Jacket_Hide", "JAQUETA DE PELE · 4", W(9, 'jaqueta')], ["Item_BackpackCrafted", "MOCHILA · 5", W(9, 'mochila')]], { top: 560, size: 170, gap: 40 });
    seq(9, [["COSTURA 1 · 4 · 5", Y, W(9, 'Costura'), null]], 1420, 44);
    seq(10, [["COMENTA AÍ", G, P(10, .6), null]], 1420, 44);
  }
};
