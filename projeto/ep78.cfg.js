// EP 78 — A fogueira na sala (amostra: 2 falas; o resto entra depois do ok). Tempos da voz provisória.
const TXT = ["Essa fogueira na sala pode virar incêndio.", "Pegou fogo? Com água na mão, escolha no menu Apagar Fogo: pega dois por dois quadrados.", "Cada quadrado em chamas gasta um litro de água, até contaminada."];
window.TXT = TXT;
window.EP = {
  pz: true, versao: 'BUILD 42',
  sfxDaCena: true, itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.12 },
  OFF: 0.1, cauda: 20, semAbertura: true,
  T: [0.0, 2.96, 6.69], END: 9.9,
  PAL: [[0.05, 0.32, 0.82, 0.98, 1.26, 1.53, 1.86], [0.08, 0.31, 0.55, 0.7, 0.9, 1.02, 1.21, 1.52, 1.64, 1.83, 2.11, 2.34, 2.54, 2.73, 2.89, 3.08], [0.08, 0.32, 0.76, 0.9, 1.24, 1.53, 1.67, 1.96, 2.11, 2.4, 2.59]],
  scenes: TXT.map((_, k) => ({ at: k, lab: 'PROJECT ZOMBOID · <b>DICAS</b>' })),
  titles: [{ i: 0, a: "FOGUEIRA NA SALA", b: "VIRA INCÊNDIO?", col: 'red', size: 92 }],
  extras(H) {
    const Q = H.modal, { fr, V, A, esconde } = Q;
    const p = (k, w) => { const t = TXT[k].split(' '), i = Math.max(0, t.findIndex(x => x.startsWith(w))); return Math.max(fr(k, 0) + 6, fr(k, 0) + Math.round((window.EP.PAL[k][i] || 0) * 30) - 2); };
    const b = (k, h, linhas) => { h.cresce = true; const id = Q.bloco(k, h, linhas); if (k === 1) esconde(id, fr(2, 0)); return id; };
    b(1, { n: 'Item_Bucket_Water', titulo: 'APAGAR FOGO', cor: V, at: p(1, 'Com') }, [{ frase: 'COM ÁGUA NA MÃO', cor: V, at: p(1, 'Com') + 4 }, { frase: 'ÁREA DOIS POR DOIS', cor: A, at: p(1, 'pega') }]);
    b(2, { n: 'Item_Bucket_Water', titulo: 'POR QUADRADO', cor: A, at: p(2, 'Cada') }, [{ frase: '1 L DE ÁGUA', cor: A, at: p(2, 'litro') }, { frase: 'CONTAMINADA SERVE', cor: V, at: p(2, 'contaminada') }]);
  },
};
