// EP @NN@ — @NOME@. Esqueleto do novo_ep.py: trocar falas, tempos (saem da voz) e títulos.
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
};
