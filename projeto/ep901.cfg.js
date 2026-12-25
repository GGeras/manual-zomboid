// EP 901 — LABORATÓRIO DO MUNDO (23/12): não é episódio. Junta, com a luz da hora do kit, o que só dava para ver num episódio novo:
// fogueira tremendo, item largado que continua, bicho que atravessa, rastro de sangue e (ep901.html?tv=1) TV ligada numa casa. ?h=13 muda a hora; ?nuvens=.4 liga a sombra das nuvens.
window.TXT = ['Larga a frigideira.', 'Ela continua ali.', 'Anda ferido.', 'O rastro ficou.'];
window.EP = { pz: true, versao: 'TESTE', itens: [], OFF: 0, cauda: 0, fluido: true, mundo: true, sfxDaCena: true,
  T: [0.1, 4.1, 14.1, 18.1], END: 22.1, scenes: window.TXT.map((_, k) => ({ at: k })), titles: [], hud() {}, tela() {} };
