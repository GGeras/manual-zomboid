// EP 50 — Couro no frio (B42.22) — RASCUNHO v1 (15/12/2026). Roteiro v3: roteiros/ep50-couro-frio.md (metade do calor = 4× a espera).
// Lugar: pátio do couro do EP39 (fazenda + patioAbate, sem mudar nada). Fatos: cou-secar, cou-estacoes, cou-secar-prazo. Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>COURO</b>';
const TXT = [
  "Dez graus não é metade do calor. Pro couro, é quatro vezes a espera.",
  "Todo couro curtido vai molhado pro suporte.",
  "Com vinte graus ou mais, seca em sete dias de jogo.",
  "Com dez graus, não dobra. São vinte e oito dias.",
  "Com zero grau ou menos, não seca.",
  "Então seque o couro com vinte graus ou mais.",
  "Quanto tempo seu couro ficou no suporte? Manda pra quem curte couro.",
];
window.TXT = TXT;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  T: [0.0, 5.31, 8.25, 12.97, 17.56, 20.61, 23.8], END: 28.4,
  scenes: Array.from({ length: 7 }, (_, k) => ({ at: k, lab: k > 0 && k < 6 ? LAB : undefined })),
  titles: [
    { i: 0, a: '10 °C', b: '4× A ESPERA' },
    { i: 1, a: 'COURO CURTIDO', b: 'VAI MOLHADO', col: 'bone', size: 100 },
    { i: 2, a: '20 °C', b: '7 DIAS', col: 'green' },
    { i: 3, a: '10 °C', b: '28 DIAS', col: 'yellow' },
    { i: 4, a: '0 °C', b: 'NÃO SECA', col: 'red' },
    { i: 5, a: 'SEQUE COM', b: '20 °C OU MAIS', col: 'green', size: 100 },
    { i: 6, a: 'QUANTO TEMPO', b: 'NO SUPORTE?', col: 'bone' },
  ],
  extras(H) {
    // modais no padrão H.modal (faixa y 1285–1545); saída pelo Q.esconde (6 quadros) no início da frase seguinte (qualidade-de-take §4)
    const Q = H.modal, { fr, V, A, R } = Q;
    const na = (i, frag) => { const t = TXT[i]; return fr(i, Math.max(0, t.indexOf(frag)) / t.length); };
    const VAZIO = 'rgba(0,0,0,0)';
    // 2–3: a mesma escala de 28 dias para as duas linhas (7 = 1/4 da barra de 28); a frase 3 completa a conta (exceção 1)
    const d20 = Q.dias(2, `<span style="color:${V}">20 °C</span> OU MAIS · <b id="n50a" style="color:${V}">0</b> DIAS`, [[7, V, ''], [21, VAZIO, '']], na(2, 'vinte graus'), 1290);
    Q.conta('#n50a', na(2, 'sete'), 0, 7, null, 12);
    const d10 = Q.dias(3, `<span style="color:${A}">10 °C</span> · <b id="n50b" style="color:${A}">0</b> DIAS`, [[28, A, '']], na(3, 'dez graus'), 1420);
    Q.conta('#n50b', na(3, 'vinte e oito'), 0, 28, null, 22);
    // a linha do 20 °C segue na cena 3 (cada frase é uma seção): a cópia já entra assentada antes do corte (entrada e barra terminam 1 quadro antes)
    const d20b = Q.dias(3, `<span style="color:${V}">20 °C</span> OU MAIS · <b style="color:${V}">7</b> DIAS`, [[7, V, ''], [21, VAZIO, '']], fr(3, 0) - 18, 1290);
    Q.esconde([d20b, d10], fr(4, 0));
    // 4: a virada (= capa)
    const s4 = Q.selo(4, `<span style="color:${R}">0 °C: NÃO SECA</span>`, na(4, 'não seca'), 1380);
    Q.esconde(s4, fr(5, 0));
    // 5: a regra prática (fica até o corte, exceção 2)
    Q.linha(5, `SEQUE COM <span style="color:${V}">20 °C OU MAIS</span>`, na(5, 'seque'), 1400);
    // 6: chamada
    Q.linha(6, 'MANDA PRA QUEM <span style="color:' + V + '">CURTE COURO</span>', na(6, 'Manda'), 1400);
  },
};
