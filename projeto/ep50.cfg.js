// EP 50 — Couro no frio (B42.22) — v2 (15/12/2026, roteiro v4). Roteiro: roteiros/ep50-couro-frio.md. Refeito do zero (o v1 era o roteiro v3).
// Fatos (info-validada): cou-secar, cou-estacoes, cou-secar-prazo, cou-secar-comodo, cou-secar-chuva, cou-secar-longe, cou-mochila, cou-jaqueta, cou-luvas-calca.
// Lugar: fazenda (pátio do couro, neve → chuva) + cômodo da casaDentro. Modais só pelo kit H.modal (Q.bloco): entram na palavra, saem por Q.esconde.
// Voz provisória: T e END são estimados por caracteres; o previa.bat refaz com a voz. Ícones: Item_LeatherHide_CowBrown, Item_Lantern_Hurricane, Item_Generator, Item_AlarmClock, Status_Wet, Status_TemperatureLow/Hot.
const LAB = 'PROJECT ZOMBOID · <b>COURO</b>';
const TXT = [
  "A zero grau, couro pendurado na rua não seca. Dentro de casa, pode secar em menos de uma semana.",
  "Couro vira mochila, jaqueta e luva. Mas a pele tratada, que o jogo chama de couro curtido, sai molhada e ainda não serve.",
  "Pra secar, pendure num suporte de secagem. São três tamanhos, um pra cada tamanho de couro.",
  "Quem manda no tempo é a temperatura. Com vinte graus ou mais, seca em sete dias de jogo.",
  "Com dez graus, vinte e oito dias: metade do calor, quatro vezes a espera. E a zero grau, não seca.",
  "Agora o truque: enquanto a cidade tem energia, todo cômodo fica a vinte e dois graus. Mesmo com neve lá fora.",
  "Então monte o suporte dentro de casa. Lá, o couro seca em menos de sete dias, no verão ou no inverno.",
  "Quando a energia da cidade acaba, a casa esfria. E gerador não resolve: ele liga aparelho, mas não aquece o ar.",
  "Mesmo assim, dentro ganha. Com zero grau na rua, o cômodo fica perto de dez. Demora, mas seca.",
  "Lá fora ainda tem a chuva. Ela para a contagem, mas não apaga os dias que já passaram.",
  "Só que o couro precisa perder essa água antes. A vinte graus, pode levar quase uma hora e meia de jogo pra voltar a contar.",
  "E um detalhe: os vinte e dois graus só valem com você por perto. Longe, o jogo usa a temperatura da rua.",
  "Resumindo: suporte dentro da casa onde você mora, e nada de deixar couro na neve.",
  "Manda pra quem pendura couro na neve."
];
window.TXT = TXT;
// quando(fala, trecho) = segundos desde o começo da fala em que o trecho é dito: pausas medidas no áudio (ep50.voz.js, pipeline/ancoras.py);
// sem o arquivo, estima pelas letras. Modais (na) e cortes do ep50.js usam a mesma conta.
window.quando = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
  const v = window.VOZ && window.VOZ[i]; if (v) { for (let k = 1; k < v.length; k++) if (p <= v[k][0]) { const [p0, t0] = v[k - 1], [p1, t1] = v[k]; return t0 + (t1 - t0) * (p - p0) / Math.max(1, p1 - p0); } return v[v.length - 1][1]; }
  const E = window.EP, d = (i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]; return p / t.length * Math.max(.5, d - (E.pausas[i] || 0)); };
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  pausas: [1.1, 0.75, 0.75, 0.75, 1.1, 0.75, 0.75, 0.75, 1.1, 0.75, 1.1, 0.75, 0.75, 0.6],  // = "pausas" do ep50.ep.json
  T: [0.0, 6.33, 14.44, 20.09, 25.44, 31.69, 37.73, 45.99, 52.52, 59.11, 64.32, 71.35, 77.54, 82.66], END: 84.69,
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'RUA 0 °C', b: 'NÃO SECA', col: 'red' },
    { i: 1, a: 'COURO CURTIDO', b: 'SAI MOLHADO', col: 'bone', size: 100 },
    { i: 2, a: 'SUPORTE', b: '3 TAMANHOS', col: 'bone', size: 100 },
    { i: 3, a: '20 °C', b: '7 DIAS', col: 'green' },
    { i: 4, a: '10 °C', b: '28 DIAS', col: 'red' },
    { i: 5, a: 'CÔMODO', b: '22 °C', col: 'green' },
    { i: 6, a: 'DENTRO DE CASA', b: '< 7 DIAS', col: 'green', size: 100 },
    { i: 7, a: 'SEM ENERGIA', b: 'A CASA ESFRIA', col: 'red', size: 100 },
    { i: 8, a: 'RUA 0 °C', b: 'CÔMODO ~10 °C', col: 'yellow', size: 100 },
    { i: 9, a: 'CHUVA PARA', b: 'A CONTAGEM', col: 'yellow', size: 100 },
    { i: 10, a: 'PERDE A ÁGUA', b: 'ATÉ 1 H 23', col: 'yellow', size: 100 },
    { i: 11, a: 'LONGE', b: 'USA A RUA', col: 'red', size: 100 },
    { i: 12, a: 'SUPORTE', b: 'DENTRO DE CASA', col: 'green', size: 100 },
    { i: 13, a: 'MANDA PRA QUEM', b: 'PENDURA NA NEVE', col: 'bone', size: 90 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, R, A, esconde } = Q;
    const na = (i, frag) => fr(i, 0) + Math.round(window.quando(i, frag) * 30);
    // o quadro da modal entra junto com o primeiro elemento (sem caixa vazia esperando a palavra)
    const bl = (k, h, linhas) => { const p = linhas[0], a1 = p.cel ? p.cel[0].at : p.at; return Q.bloco(k, { ...h, at: Math.max(h.at, a1 - 4) }, linhas); };
    const COURO = 'Item_LeatherHide_CowBrown', RELOGIO = 'Item_AlarmClock', LAMP = 'Item_Lantern_Hurricane', GER = 'Item_Generator', CALCA = 'Item_Trousers_Leather';
    const FRIO = 'Status_TemperatureLow', QUENTE = 'Status_TemperatureHot', MOLHADO = 'Status_Wet';
    const XIS = '<svg width="58" height="58" viewBox="0 0 46 46"><path d="M11 11L35 35M35 11L11 35" fill="none" stroke="#e0263f" stroke-width="8" stroke-linecap="round"/></svg>';
    const OK = '<svg width="58" height="58" viewBox="0 0 46 46"><path d="M9 24L19 34L38 11" fill="none" stroke="#8fe04a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const ESC = 28, dias = n => Math.round(n) + ' DIAS';   // escala comum das barras: 28 dias
    // 0 gancho (B): RUA 0 °C ✕ em "não seca"; CASA ✓ em "Dentro"
    const b0 = bl(0, { n: FRIO, titulo: 'ONDE O COURO SECA', at: na(0, 'zero') }, [{ cel: [
      { n: FRIO, lab: 'RUA 0 °C', val: 'NÃO SECA', cor: R, borda: R, at: na(0, 'não seca') }, { s: '→', at: na(0, 'Dentro') - 2 },
      { n: QUENTE, lab: 'EM CASA', val: 'SECA', cor: V, borda: V, at: na(0, 'Dentro') }] },
      { frase: 'EM MENOS DE 1 SEMANA', cor: V, at: na(0, 'menos') }]);
    esconde(b0, fr(1, 0));
    // 1 (C): o que o couro vira (nível de Costura) → o couro curtido sai molhado
    const b1 = bl(1, { n: COURO, titulo: 'O QUE O COURO VIRA', at: na(1, 'Couro vira') }, [{ cel: [
      { n: 'Base.Bag_CrudeLeatherBag', lab: 'MOCHILA', val: 'COSTURA 5', at: na(1, 'mochila') }, { n: 'Base.Jacket_Hide', lab: 'JAQUETA', val: 'COSTURA 4', at: na(1, 'jaqueta') },
      { n: 'Base.Gloves_LeatherGlovesBrown', lab: 'LUVAS', val: 'COSTURA 6', at: na(1, 'luva') }] },
      { frase: 'MAS SAI MOLHADO: SEQUE ANTES', cor: A, at: na(1, 'molhada') }]);
    esconde(b1, fr(2, 0));
    // 2 (B): os três tamanhos do suporte, um por vez, com o desenho de cada um
    const sup = (t, h) => `<img src="./assets/ep50/suporte_${t}.png" style="height:${h}px;display:block;margin:0 auto;filter:brightness(1.8)">`;
    const b2 = bl(2, { n: COURO, titulo: 'SUPORTE PARA SECAGEM', at: na(2, 'suporte') }, [{ cel: [
      { icone: sup('p', 40), lab: 'PEQUENO', at: na(2, 'três') }, { icone: sup('m', 48), lab: 'MÉDIO', at: na(2, 'três') + 14 }, { icone: sup('g', 56), lab: 'GRANDE', at: na(2, 'um pra') }] },
      { frase: 'UM PARA CADA TAMANHO DE COURO', at: na(2, 'um pra') + 8 }]);
    esconde(b2, fr(3, 0));
    // 3 (B): 20 °C · 7 dias, escala de 28
    const b3 = bl(3, { n: RELOGIO, titulo: 'TEMPO PARA SECAR', at: na(3, 'Com vinte') }, [{ barra: [[7, V, ''], [ESC - 7, 'transparent', '']], rot: '20 °C · <b id="n50a" style="color:' + V + '">0</b> DIAS', at: na(3, 'Com vinte') }, { frase: 'A 40 °C: METADE DO TEMPO', cor: A, at: na(3, 'sete') }]);
    Q.conta('#n50a', na(3, 'sete'), 0, 7, null, 12);
    // 4 (A): 10 °C · 28 dias contando 7→28; depois 0 °C ✕ (vermelho). O bloco da 3 sai no início da 4.
    esconde(b3, fr(4, 0));
    const b4 = bl(4, { n: RELOGIO, titulo: '10 °C · METADE DO CALOR', tag: '4× A ESPERA', cor: R, at: na(4, 'Com dez') }, [{ barra: [[ESC, R, '']], rot: '<b id="n50b" style="color:' + R + '">7</b> DIAS', at: na(4, 'Com dez') }]);
    Q.conta('#n50b', na(4, 'vinte e oito'), 7, 28, null, 22);
    esconde(b4, na(4, 'E a zero') - 1);
    const b4b = bl(4, { n: FRIO, titulo: 'A ZERO GRAU', tag: 'NÃO SECA', cor: R, at: na(4, 'E a zero') }, [{ cel: [
      { n: FRIO, lab: 'RUA 0 °C', val: 'NÃO SECA', cor: R, borda: R, at: na(4, 'não seca') }] }]);
    esconde(b4b, fr(5, 0));
    // 5 (A): RUA 0 °C ✕ × CÔMODO 22 °C ✓ em "vinte e dois" (verde)
    const b5 = bl(5, { n: QUENTE, titulo: 'COM ENERGIA DA CIDADE', tag: 'O TRUQUE', cor: V, at: na(5, 'enquanto') }, [{ cel: [
      { icone: XIS, lab: 'RUA 0 °C', val: 'NÃO SECA', cor: R, at: na(5, 'tem energia') }, { s: '×', at: na(5, 'vinte e dois') - 2 },
      { icone: OK, lab: 'CÔMODO 22 °C', val: 'SECA', cor: V, borda: V, at: na(5, 'vinte e dois') }] }]);
    esconde(b5, fr(6, 0));
    // 6 (B): dentro de casa, menos de 7 dias
    const b6 = bl(6, { n: RELOGIO, titulo: 'DENTRO DE CASA', at: na(6, 'Lá') }, [{ barra: [[7, V, '< 7'], [ESC - 7, 'transparent', '']], rot: 'SECA', at: na(6, 'menos de sete') }, { cel: [
      { n: QUENTE, lab: 'VERÃO', val: '22 °C', cor: V, at: na(6, 'menos de sete') + 8 }, { n: FRIO, lab: 'INVERNO', val: '22 °C', cor: V, at: na(6, 'menos de sete') + 22 }] }]);
    esconde(b6, fr(7, 0));
    // 7 (B): energia da cidade 22 °C ✓ · gerador ✕
    const b7 = bl(7, { n: GER, titulo: 'ENERGIA × GERADOR', at: na(7, 'Quando') }, [{ cel: [
      { n: QUENTE, lab: 'CIDADE', val: '22 °C', cor: V, borda: V, at: na(7, 'Quando') }, { s: '×', at: na(7, 'gerador') - 2 },
      { n: GER, lab: 'GERADOR', val: 'NÃO AQUECE', cor: R, borda: R, at: na(7, 'gerador') }] }]);
    esconde(b7, fr(8, 0));
    // 8 (B): RUA 0 °C ✕ → CÔMODO ~10 °C ✓
    const b8 = bl(8, { n: FRIO, titulo: 'SEM ENERGIA', at: na(8, 'Com zero') }, [{ cel: [
      { icone: XIS, lab: 'RUA 0 °C', val: 'NÃO SECA', cor: R, at: na(8, 'Com zero') }, { s: '→', at: na(8, 'o cômodo') - 2 },
      { icone: OK, lab: 'CÔMODO ~10 °C', val: 'SECA', cor: A, borda: A, at: na(8, 'perto de dez') }] }]);
    esconde(b8, fr(9, 0));
    // 9 (B): 4 dias congelada, parado · não perde (exemplo)
    const b9 = bl(9, { n: MOLHADO, titulo: 'CHUVA (EXEMPLO)', at: na(9, 'chuva') }, [{ cel: [
      { n: RELOGIO, lab: 'CONTAGEM', val: '4 DIAS', cor: A, at: na(9, 'Ela para') }, { s: '→', at: na(9, 'Ela para') + 12 },
      { n: MOLHADO, lab: 'CHUVA', val: 'PARADA', cor: A, borda: A, at: na(9, 'Ela para') + 16 }] },
      { frase: 'NÃO PERDE OS DIAS', cor: V, at: na(9, 'não apaga') }]);
    esconde(b9, fr(10, 0));
    // 10 (B): depois da chuva, até 1 h 23 min
    const b10 = bl(10, { n: RELOGIO, titulo: 'DEPOIS DA CHUVA', at: na(10, 'perder') }, [{ cel: [
      { n: MOLHADO, lab: 'COURO', val: 'ENCHARCADO', cor: A, at: na(10, 'perder') }, { s: '→', at: na(10, 'A vinte') - 2 },
      { n: RELOGIO, lab: 'ATÉ', val: '1 H 23 MIN', cor: A, borda: A, at: na(10, 'uma hora') }] },
      { frase: 'A 10 °C: ATÉ 4× MAIS', cor: R, at: na(10, 'de jogo') }]);
    esconde(b10, fr(11, 0));
    // 11 (B): perto 22 °C ✓ · longe = rua (âmbar)
    const b11 = bl(11, { n: QUENTE, titulo: 'SÓ COM VOCÊ POR PERTO', at: na(11, 'só valem') }, [{ cel: [
      { icone: OK, lab: 'PERTO', val: '22 °C', cor: V, borda: V, at: na(11, 'por perto') }, { s: '×', at: na(11, 'Longe') - 2 },
      { n: FRIO, lab: 'LONGE', val: 'TEMP. DA RUA', cor: A, borda: A, at: na(11, 'Longe') }] },
      { frase: 'CHUVA SÓ MOLHA SUPORTE NA RUA', at: na(11, 'o jogo usa') }]);
    esconde(b11, fr(12, 0));
    // 12: regra prática
    const b12 = bl(12, { n: COURO, titulo: 'REGRA PRÁTICA', cor: V, at: na(12, 'suporte') }, [{ cel: [
      { icone: OK, lab: 'EM CASA', val: 'SECA', cor: V, borda: V, at: na(12, 'suporte') + 4 }, { icone: XIS, lab: 'NA NEVE', val: 'NÃO SECA', cor: R, at: na(12, 'nada') }] },
      { frase: 'SUPORTE DENTRO DE CASA', cor: V, at: na(12, 'onde') }]);
    esconde(b12, fr(13, 0));
    // 13: chamada, sem modal
  },
};
