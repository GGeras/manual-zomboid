// EP 900 — LABORATÓRIO DE MOVIMENTO (22/12): não é episódio. Cenas curtas com as emendas mais comuns, para medir o kit (pipeline/medir_emendas.mjs).
// ep900.html?fluido=0 roda do jeito antigo (comparação). Teste novo de emenda entra em ep900.js como mais uma tomada.
window.TXT = ['Anda e para.', 'Corre e para.', 'Senta e levanta.', 'Parado no frio.', 'Anda comendo.', 'Com o taco na mão.', 'Cai, levanta e sai.'];
window.EP = { pz: true, versao: 'TESTE', itens: [], OFF: 0, cauda: 0, fluido: !/fluido=0/.test(location.search), sfxDaCena: true,
  T: [0.1, 6.1, 11.1, 21.1, 31.1, 37.1, 44.1], END: 51.1, scenes: window.TXT.map((_, k) => ({ at: k })), titles: [], hud() {}, tela() {} };
