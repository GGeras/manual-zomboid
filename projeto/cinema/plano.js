// Carrega o plano do vídeo (epNN.plano.json) ANTES do ep-core: tempos de cada plano (EP.T, EP.END, EP.scenes) e window.PLANO
// para a cena (cinema/cameras.js → takesDoPlano). Uso no cfg.js:  window.EP = { ... }; carregarPlano('epNN.plano.json');
window.carregarPlano = url => {
  const x = new XMLHttpRequest(); x.open('GET', url, false); x.send();   // síncrono de propósito: o ep-core lê EP.T logo em seguida
  if (x.status !== 200) throw new Error('plano não encontrado: ' + url);
  const P = JSON.parse(x.responseText); window.PLANO = P;
  const EP = window.EP || (window.EP = {});
  EP.T = P.planos.map(p => p.t); EP.END = P.fim; EP.scenes = P.planos.map((_, at) => ({ at }));   // at = índice do plano em EP.T
  window.__SUBQ = true;   // vídeo de cinema: o render sai a 120 fps (quarto de quadro, ep3d.js) e o pipeline/cinema.py faz 24, 30 ou 60 com desfoque
  return P;
};
