// EP 99 (promo, fora da série) — Sorteio de 2 Project Zomboid. Roteiro: roteiros/promo-sorteio.md. Tempos estimados (sem voz).
const LAB = 'MANUAL ZOMBOID · <b>SORTEIO</b>';
const TXT = ["Um Zomboid pra você, outro pro amigo.",
  "Vou sortear dois na Steam, e entrar é de graça.",
  "Primeiro: você e seu amigo seguem o Manual Zomboid.",
  "Depois, um dos dois comenta aqui, marcando o outro.",
  "Se a dupla ganhar, cada um leva o seu.",
  "O sorteio é dia vinte de janeiro.",
  "Então, quem você chama pra sobreviver com você?"];
window.TXT = TXT;
const T0S = [0.0, 3.0, 7.0, 11.2, 15.4, 18.4, 21.4], FIM_S = 25.0;
window.EP = {
  pz: true, versao: 'BUILD 42',
  visual: { itens: ['Jacket_ArmyOliveDrab', 'Tshirt_DefaultTEXTURE_TINT', 'Trousers_Denim', 'Shoes_WorkBoots'], gasto: { sujeira: .25 } },
  sfxDaCena: true, mundo: true, itens: [], semAbertura: true,
  vivo: { cor: 1.1, contraste: 1.05, brilho: 1.32 },
  OFF: 0.1, cauda: 24,
  pausas: [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
  T: T0S, END: FIM_S,
  // palavras espalhadas na fala (trocar pelos tempos da voz)
  PAL: TXT.map((t, i) => { const n = t.split(/\s+/).length, d = (i < 6 ? T0S[i + 1] : FIM_S) - T0S[i] - .5; return Array.from({ length: n }, (_, w) => +(.15 + d * w / n).toFixed(2)); }),
  scenes: TXT.map((_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "2 ZOMBOID", b: "NA STEAM", col: "red", size: 120 },
    { i: 1, a: "SORTEIO", b: "DE GRAÇA", col: "green", size: 116 },
    { i: 2, a: "PASSO 1:", b: "OS DOIS SEGUEM", col: "yellow", size: 90 },
    { i: 3, a: "PASSO 2:", b: "COMENTE E MARQUE", col: "yellow", size: 84 },
    { i: 4, a: "UM PRA VOCÊ,", b: "UM PRO AMIGO", col: "green", size: 92 },
    { i: 5, a: "SORTEIO", b: "DIA 20/01", col: "red", size: 112 },
    { i: 6, a: "QUEM VOCÊ", b: "VAI CHAMAR?", col: "yellow", size: 100 },
  ],
  edicao({ T, cartao }) {
    const FIM = k => (k < 6 ? T(k + 1) : this.END) - .15;
    const C = (k, o, a = T(k) + .25) => cartao(a, FIM(k), o);
    C(1, { ic: 'Item_BaseballBat', titulo: '2 PROJECT ZOMBOID', cor: 'v', linhas: [{ t: T(1, 2), ok: true, val: 'DOIS JOGOS NA STEAM', cor: 'v' }, { t: T(1, 6), ok: true, val: 'PARTICIPAR É DE GRAÇA', cor: 'v' }] });
    C(2, { ic: 'Item_CannedCorn', titulo: 'PASSO 1', cor: 'a', linhas: [{ t: T(2, 1), ok: true, val: 'VOCÊ SEGUE', cor: 'v' }, { t: T(2, 3), ok: true, val: 'SEU AMIGO SEGUE', cor: 'v' }] });
    C(3, { ic: 'Item_CannedCorn', titulo: 'PASSO 2', cor: 'a', linhas: [{ t: T(3, 4), ok: true, val: 'UM DOS DOIS COMENTA', cor: 'v' }, { t: T(3, 6), ok: true, val: 'MARCANDO O OUTRO: @AMIGO', cor: 'v' }] });
    C(4, { ic: 'Item_CannedCorn', titulo: 'A DUPLA GANHA', cor: 'v', linhas: [{ colunas: [{ t: T(4, 4), ic: 'Item_BaseballBat', lab: 'VOCÊ: 1 JOGO', cor: 'v' }, { t: T(4, 7), ic: 'Item_BaseballBat', lab: 'AMIGO: 1 JOGO', cor: 'v' }] }] });
    C(5, { ic: 'Item_CannedCorn', titulo: 'DATA', cor: 'r', linhas: [{ t: T(5, 2), val: '20/01' }, { t: T(5, 4), val: 'REGRAS NA LEGENDA', cor: 'b' }] });
    C(6, { ic: 'Item_BaseballBat', titulo: 'COMENTE MARCANDO', cor: 'a', linhas: [{ t: T(6, 2), ok: true, val: '@SEU AMIGO', cor: 'v' }] });
  },
};
