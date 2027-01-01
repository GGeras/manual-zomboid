// EP 77 — Dormir no chão. Esqueleto do novo_ep.py: trocar falas, tempos (saem da voz) e títulos.
const TXT = ["Gancho do vídeo.", "A virada com o dado do jogo.", "E você, sabia disso?"];
window.TXT = TXT;
window.EP = {
  pz: true, versao: 'BUILD 42',
  sfxDaCena: true, itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.12 },
  OFF: 0.1, cauda: 36, semAbertura: true,
  pausas: [1.1, 0.7, 0.1],
  T: [0.0, 3.0, 6.0], END: 9.0,
  PAL: [[0.1, 0.6, 1.1], [0.3, 0.6, 0.9, 1.2, 1.5, 1.8], [0.3, 0.6, 0.9, 1.2]],
  scenes: TXT.map((_, k) => ({ at: k, lab: 'PROJECT ZOMBOID · <b>DICAS</b>' })),
  titles: [{ i: 0, a: "TÍTULO", b: "DO GANCHO", col: 'red', size: 104 }],
  // edição dinâmica, padrão do canal (canal/edicao-dinamica.md; modelo: ep73.cfg.js). Sozinhos: cartão (das modais do kit) e "segue o manual".
  // Escrever aqui, depois da voz: closes entre as ações e troca com item quando o assunto muda. T(k, i) = palavra i da tomada k
  edicao({ T, plano, troca, sobe }) {
    // plano(T(1, 3), T(2) - .1, 'rosto', 1.45);   // close parado, até 1,55 (chão perto: até 1,08)
    // troca(T(2), 'Item_CannedCorn');             // máximo 4
  },
};
