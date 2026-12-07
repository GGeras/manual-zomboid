// EP 39 — Couro (B42.22) — v4 APROVADO para o final (07/12): voz real do ElevenLabs (audio/n39_elevenlabs.mp3), tempos em audio/n39.tempos.txt (alinhados com tools/align.py).
// Fatos: info-validada/couro.md. Número só os da tabela. W(i, 'trecho') = quadro em que a voz chega ao trecho.
const LAB = 'PROJECT ZOMBOID · <b>COURO</b>';
const TXT = [
  "Esquartejou o animal no chão? Perdeu o couro.",
  "A pele só sai do animal no gancho de açougueiro.",
  "Daí são quatro passos: remover carne, remover pelo, curtir e secar. Cada passo transforma a pele.",
  "A pele vem em três tamanhos: grande, de vaca e touro; média, de ovelha, porco e cervo; pequena, de coelho e guaxinim.",
  "Cada passo tem sua estação: o cavalete, o barril de tanino e o suporte de secagem.",
  "Cavalete e barril se constroem com martelo, duas tábuas e dois pregos cada. O suporte pede varas longas e barbante.",
  "No cavalete, a raspadeira tira a carne e depois o pelo. E ela gasta.",
  "A de osso sai com Entalhe dois, uma faca e um osso. A de metal pede Ferraria três.",
  "Para curtir, precisa de cérebro. Ele vem da cabeça do animal, se ela não estiver podre.",
  "Cérebro numa tigela com água vira a mistura.",
  "Curtir pede a tigela de mistura. O couro sai curtido e molhado, e a tigela volta vazia.",
  "Molhado não serve. Pendura no suporte e espera.",
  "Sete dias de jogo, com vinte graus ou mais. A quarenta graus, metade. A dez graus, vinte e oito dias. A zero, não seca.",
  "E chuva sobre o suporte ao ar livre molha o couro e para a secagem.",
  "Seco, vira tiras, com faca afiada ou tesoura: vinte e cinco do grande, doze do médio, seis do pequeno.",
  "Agora as peças: saco de pele com Costura um, jaqueta com quatro, mochila com cinco.",
  "Luvas e calça de couro pedem Costura seis, e só aceitam couro sem pelo.",
  "O saco leva vinte de capacidade e corta metade do peso. A mochila leva quatorze, vai nas costas e corta sessenta e cinco por cento.",
  "A jaqueta defende dez de mordida e vinte de arranhão. As luvas, quinze e trinta. A calça, vinte e quarenta.",
  "E isso é só uma parte. O couro tem dezenas de receitas: botas, chapéu, casaco, cinto, cantil e até saco de dormir. Para quem vive no mato, o animal vira roupa, bolsa e cama.",
  "Qual peça você faria primeiro?"
];
window.TXT = TXT;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_Boots_Hide", "Item_Sunhat_Hide", "Item_JacketLong_Hide", "Item_Belt", "Item_Wineskin", "Item_SleepingbagCrafted_Rolled", "Item_AnimalPelt", "Item_LeatherHide_Crude", "Item_FleshingTool", "Item_Bone_FleshingTool", "Item_Bone", "Item_HuntingKnife", "Item_Head_CowFemale_Brown", "Item_Head_CowFemaleRotten", "Item_Skull_CowFemale", "Item_BrainLarge", "Item_BowlFull_Water", "Item_BrainTan", "Item_Bowl", "Item_HideLarge_Rolled", "Item_HideSmall_Rolled", "Item_LeatherHide_SheepWhite", "Item_LeatherHide_CowBlack", "Item_Scissors", "Item_LeatherStrips", "Item_LeatherStripsBundle", "Item_Sack_StitchedHide", "Item_Jacket_Hide", "Item_BackpackCrafted", "Item_Hammer", "Item_Plank", "Item_Nails", "Item_Twine", "Item_Charcoal", "Item_GlovesLeatherBrown", "Item_Trousers_BrownLeather", "Item_Needle", "Item_Thread"],
  OFF: 1.3, cauda: 45,   // CTA curto na voz real (1,4 s): 1,5 s de respiro no fim
  luz: { padrao: 'exterior-dia', 13: 'chuva', 15: 'interior-tarde', 16: 'interior-tarde', 17: 'interior-tarde', 18: 'interior-tarde', 20: 'interior-tarde' },
  T: [0.0, 3.84, 6.87, 14.51, 23.15, 28.82, 36.88, 41.74, 47.93, 53.31, 56.27, 62.2, 66.04, 73.92, 80.15, 87.73, 93.76, 98.67, 107.58, 115.36, 128.53], END: 129.94,
  scenes: [{ at: 0 }].concat(Array.from({ length: 19 }, (_, k) => ({ at: k + 1, lab: LAB }))).concat([{ at: 20 }]),
  titles: [
    { i: 0, a: "No chão:", b: "sem couro", aSize: 110, size: 120 },
    { i: 1, a: "Pele só", b: "no gancho", aSize: 110, size: 120, col: 'green' },
    { i: 2, a: "4 passos", b: "da pele ao couro", aSize: 110, size: 96, col: 'green' },
    { i: 3, a: "3 tamanhos", b: "de pele", aSize: 110, size: 110, col: 'yellow' },
    { i: 4, a: "3 estações", b: "", aSize: 110, size: 120, col: 'yellow' },
    { i: 5, a: "Construir", b: "as estações", aSize: 110, size: 110, col: 'green' },
    { i: 6, a: "Raspadeira", b: "gasta", aSize: 110, size: 120, col: 'yellow' },
    { i: 7, a: "Raspadeira:", b: "osso ou metal", aSize: 100, size: 100, col: 'green' },
    { i: 8, a: "Cérebro", b: "da cabeça", aSize: 110, size: 120 },
    { i: 9, a: "Tigela +", b: "água", aSize: 110, size: 120, col: 'green' },
    { i: 10, a: "Curtir no", b: "barril", aSize: 110, size: 120, col: 'green' },
    { i: 11, a: "Molhado:", b: "não serve", aSize: 110, size: 120 },
    { i: 12, a: "Secar:", b: "7 dias", aSize: 110, size: 120, col: 'yellow' },
    { i: 13, a: "Chuva", b: "para tudo", aSize: 110, size: 120 },
    { i: 14, a: "Tiras:", b: "25 · 12 · 6", aSize: 110, size: 120, col: 'green' },
    { i: 15, a: "Costura", b: "1 · 4 · 5", aSize: 110, size: 120, col: 'yellow' },
    { i: 16, a: "Costura 6:", b: "luvas e calça", aSize: 100, size: 100, col: 'yellow' },
    { i: 17, a: "Saco ou", b: "mochila?", aSize: 110, size: 120, col: 'green' },
    { i: 18, a: "Defesa:", b: "mordida · arranhão", aSize: 110, size: 84, col: 'yellow' },
    { i: 19, a: "Dezenas", b: "de receitas", aSize: 110, size: 120, col: 'yellow' },
    { i: 20, a: "Qual peça", b: "primeiro?", aSize: 110, size: 120, col: 'green' }
  ],
  extras(H) {
    const { F, C, M } = H, G = '#8fe04a', RD = '#ff3d55', Y = '#ffb020', B = '#efe5cf';
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i)));
    const W = (i, frag) => P(i, Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length);
    // um chip por vez: cada um sai quando o próximo entra
    const seq = (k, lista, top = 1420, fs = 44) => lista.forEach(([txt, col, at, end]) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;text-align:center;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:18px 30px;border-color:${col}`); if (end != null) M.hide('#' + id, end); });
    // chip que fica até o fim da cena (empilhados: cada um no seu top)
    const fica = (k, lista, top0 = 1300, passo = 105, fs = 38) => lista.forEach(([txt, col, at], n) => H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:980px;text-align:center;top:${top0 + n * passo}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:14px 26px;border-color:${col}`));
    const item = (k, nome, t, at, off) => H.item(k, nome, t, at, { left: 425, top: 560, size: 220, off });
    seq(0, [["NO CHÃO: SEM COURO", RD, W(0, 'Perdeu'), null]], 1420, 42);
    seq(1, [["PELE: SÓ NO GANCHO", Y, W(1, 'gancho'), null]], 1420, 42);
    item(1, 'Item_AnimalPelt', 'PELE (NÃO PROCESSADA)', W(1, 'pele'), null);
    seq(2, [["REMOVER CARNE", G, W(2, 'remover carne'), W(2, 'remover pelo')], ["REMOVER PELO", G, W(2, 'remover pelo'), W(2, 'curtir')], ["CURTIR", G, W(2, 'curtir'), W(2, 'secar')], ["SECAR", G, W(2, 'secar'), W(2, 'Cada')], ["CADA PASSO TRANSFORMA A PELE", Y, W(2, 'Cada'), null]], 1420, 40);
    H.items(3, [["Item_LeatherHide_CowBlack", "GRANDE", W(3, 'grande')], ["Item_LeatherHide_SheepWhite", "MÉDIA", W(3, 'média')], ["Item_HideSmall_Rolled", "PEQUENA", W(3, 'pequena')]], { top: 560, size: 170, gap: 40 });
    seq(3, [["GRANDE: VACA · TOURO", G, W(3, 'grande'), W(3, 'média')], ["MÉDIA: OVELHA · PORCO · CERVO", Y, W(3, 'média'), W(3, 'pequena')], ["PEQUENA: COELHO · GUAXINIM", B, W(3, 'pequena'), null]], 1420, 36);
    seq(4, [["CAVALETE PARA AMACIAR COURO", B, W(4, 'cavalete'), W(4, 'barril')], ["BARRIL DE TANINO", B, W(4, 'barril'), W(4, 'suporte')], ["SUPORTE PARA SECAGEM DE COURO", B, W(4, 'suporte'), null]], 1420, 36);
    H.items(5, [["Item_Hammer", "MARTELO", W(5, 'martelo')], ["Item_Plank", "2 TÁBUAS", W(5, 'duas tábuas')], ["Item_Nails", "2 PREGOS", W(5, 'dois pregos')]], { top: 560, size: 170, gap: 40 });
    seq(5, [["CAVALETE E BARRIL: CADA UM", G, W(5, 'martelo'), W(5, 'suporte')], ["SUPORTE: VARAS LONGAS + BARBANTE", Y, W(5, 'suporte'), null]], 1420, 36);
    item(6, 'Item_FleshingTool', 'RASPADEIRA', W(6, 'raspadeira'), W(6, 'E ela'));
    seq(6, [["REMOVER CARNE → REMOVER PELO", G, W(6, 'tira'), W(6, 'E ela')], ["GASTA COM O USO", Y, W(6, 'E ela'), null]], 1420, 38);
    H.items(7, [["Item_Bone_FleshingTool", "DE OSSO", W(7, 'A de osso')], ["Item_HuntingKnife", "FACA", W(7, 'faca')], ["Item_Bone", "OSSO", W(7, 'um osso')]], { top: 560, size: 170, gap: 40 });
    seq(7, [["OSSO: ENTALHE 2", Y, W(7, 'Entalhe'), W(7, 'A de metal')], ["METAL: FERRARIA 3", Y, W(7, 'A de metal'), null]], 1420, 42);
    item(8, 'Item_Head_CowFemale_Brown', 'CABEÇA', W(8, 'cabeça'), W(8, 'se ela'));
    H.items(8, [["Item_Skull_CowFemale", "CRÂNIO", W(8, 'se ela')], ["Item_BrainLarge", "CÉREBRO DE ANIMAL", W(8, 'se ela')]], { top: 560, size: 170, gap: 60 });
    seq(8, [["DESCARNAR CABEÇA DE ANIMAL", G, W(8, 'Ele vem'), W(8, 'se ela')], ["CABEÇA PODRE: SEM CÉREBRO", RD, W(8, 'se ela'), null]], 1420, 38);
    H.items(9, [["Item_BowlFull_Water", "ÁGUA", W(9, 'tigela')], ["Item_BrainLarge", "CÉREBRO", W(9, 'Cérebro')], ["Item_BrainTan", "MISTURA", W(9, 'vira')]], { top: 560, size: 170, gap: 40 });
    seq(9, [["TIGELA DE MISTURA PARA CURTIMENTO", G, W(9, 'vira'), null]], 1420, 36);
    H.items(10, [["Item_BrainTan", "MISTURA", W(10, 'tigela')], ["Item_LeatherHide_Crude", "COURO (BRUTO, MOLHADO)", W(10, 'O couro')], ["Item_Bowl", "TIGELA VAZIA", W(10, 'volta')]], { top: 560, size: 170, gap: 40 });
    seq(10, [["CURTIR: PRECISA DA MISTURA", G, W(10, 'Curtir'), W(10, 'O couro')], ["SAI CURTIDO E MOLHADO", Y, W(10, 'O couro'), W(10, 'volta')], ["A TIGELA VOLTA VAZIA", B, W(10, 'volta'), null]], 1420, 38);
    seq(11, [["MOLHADO NÃO SERVE", RD, W(11, 'Molhado'), W(11, 'Pendura')], ["PENDURA NO SUPORTE", Y, W(11, 'Pendura'), null]], 1420, 42);
    seq(12, [["20 °C OU MAIS: 7 DIAS", G, W(12, 'Sete'), W(12, 'A quarenta')], ["40 °C: METADE DO TEMPO", G, W(12, 'A quarenta'), W(12, 'A dez')], ["10 °C: 28 DIAS", Y, W(12, 'A dez'), W(12, 'A zero')], ["0 °C OU MENOS: NÃO SECA", RD, W(12, 'A zero'), null]], 1420, 38);
    seq(13, [["CHUVA: COURO MOLHA", RD, W(13, 'chuva'), W(13, 'para')], ["SECAGEM PARADA", RD, W(13, 'para'), null]], 1420, 40);
    item(14, 'Item_LeatherStripsBundle', 'TIRAS DE COURO', W(14, 'tiras'), W(14, 'vinte'));
    seq(14, [["FACA AFIADA OU TESOURA", B, W(14, 'faca'), W(14, 'vinte')], ["GRANDE 25 · MÉDIO 12 · PEQUENO 6", G, W(14, 'vinte'), null]], 1420, 38);
    H.items(15, [["Item_Sack_StitchedHide", "SACO DE PELE · 1", W(15, 'saco')], ["Item_Jacket_Hide", "JAQUETA · 4", W(15, 'jaqueta')], ["Item_BackpackCrafted", "MOCHILA · 5", W(15, 'mochila')]], { top: 560, size: 170, gap: 40 });
    seq(15, [["COSTURA 1 · 4 · 5", Y, W(15, 'Costura'), null]], 1420, 44);
    H.items(16, [["Item_GlovesLeatherBrown", "LUVAS DE COURO", W(16, 'Luvas')], ["Item_Trousers_BrownLeather", "CALÇA DE COURO", W(16, 'calça')]], { top: 560, size: 190, gap: 70 });
    seq(16, [["COSTURA 6", Y, W(16, 'Costura'), W(16, 'e só')], ["SÓ COURO SEM PELO", RD, W(16, 'e só'), null]], 1420, 44);
    fica(17, [["SACO: CAPACIDADE 20 · −50% DE PESO", G, W(17, 'vinte')], ["MOCHILA: CAPACIDADE 14 · −65% DE PESO", Y, W(17, 'quatorze')], ["MOCHILA VAI NAS COSTAS", B, W(17, 'nas costas')]], 1290);
    fica(18, [["JAQUETA: MORDIDA 10 · ARRANHÃO 20", G, W(18, 'dez')], ["LUVAS: MORDIDA 15 · ARRANHÃO 30", Y, W(18, 'luvas')], ["CALÇA: MORDIDA 20 · ARRANHÃO 40", RD, W(18, 'calça')]], 1290);
    // 19 — muitas criações: seis peças do jogo, uma por palavra (cou-muitas-pecas)
    H.items(19, [["Item_Boots_Hide", "BOTAS", W(19, 'botas')], ["Item_Sunhat_Hide", "CHAPÉU", W(19, 'chapéu')], ["Item_JacketLong_Hide", "CASACO", W(19, 'casaco')], ["Item_Belt", "CINTO", W(19, 'cinto')], ["Item_Wineskin", "CANTIL", W(19, 'cantil')], ["Item_SleepingbagCrafted_Rolled", "SACO DE DORMIR", W(19, 'saco de dormir')]], { top: 540, size: 128, gap: 18 });
    seq(19, [["DEZENAS DE RECEITAS DE COURO E PELE", Y, W(19, 'dezenas'), W(19, 'Para quem')], ["NO MATO: ROUPA · BOLSA · CAMA", G, W(19, 'Para quem'), null]], 1420, 36);
    H.items(20, [["Item_Sack_StitchedHide", "SACO", P(20, .05)], ["Item_BackpackCrafted", "MOCHILA", P(20, .1)], ["Item_Jacket_Hide", "JAQUETA", P(20, .15)], ["Item_GlovesLeatherBrown", "LUVAS", P(20, .2)], ["Item_Trousers_BrownLeather", "CALÇA", P(20, .25)]], { top: 520, size: 140, gap: 22 });
    seq(20, [["COMENTA AÍ", G, P(20, .6), null]], 1420, 44);
  }
};
