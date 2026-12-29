// EP 73 — Dois ícones, um quarto do golpe (B42.22). Roteiro: roteiros/ep73-moodle-limiar.md.
// Fatos (info-validada): os do cabeçalho do roteiro. Modais só pelo kit (Q.bloco): entram na palavra e saem na fala seguinte.
const LAB = 'PROJECT ZOMBOID · <b>MOODLES</b>';
const TXT = ["Esse ícone rouba metade do seu golpe.",
  "Ele se chama Sem Fôlego. É um moodle: um aviso de como o personagem está.",
  "A fome só vira ícone depois de um tempo sem comer. Ela tem quatro níveis.",
  "Fome Leve e Sede Leve são o primeiro nível. Nele, você carrega o mesmo peso. Coma e beba logo.",
  "Só que no segundo nível de fome ou sede, você carrega menos peso.",
  "Mas fôlego e sono enfraquecem o golpe já no primeiro nível. O do sono é Sonolência.",
  "Cada um dos dois corta o golpe corpo a corpo pela metade. Juntos, sobra só um quarto.",
  "Segue o Manual: no próximo, o que decide entre arranhão e mordida.",
  "Agora, como resolver. O sono só sai dormindo. Uma cama confortável dá o melhor resultado.",
  "Para o fôlego, pare de lutar. Em pé, ele volta devagar. Sentado no chão ou num banco, volta cinco vezes mais rápido.",
  "Resumindo: coma e beba no primeiro ícone. Sem fôlego, descanse. Com sono, durma antes do golpe.",
  "E na sua última luta, qual ícone estava aceso?"];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // noite de outono na mata (P20): jaqueta verde, jeans e bota marrom; sem mochila e sem chapéu
  visual: { itens: ['Jacket_ArmyOliveDrab', 'Tshirt_DefaultTEXTURE_TINT', 'Trousers_Denim', 'Shoes_WorkBoots'], gasto: { sujeira: .25 } },
  sfxDaCena: true,
  mundo: true,
  itens: [],
  vivo: { cor: 1.08, contraste: 1.04, brilho: 1.3 },
  OFF: 0.1, cauda: 24,
  pausas: [1.1, 0.6, 0.6, 0.6, 1.1, 0.6, 1.1, 1.1, 0.6, 1.1, 0.6, 0.1],
  T: [0.0, 3.63, 8.99, 15.03, 22.6, 27.85, 34.72, 41.79, 47.46, 55.6, 66.22, 74.71], END: 77.55,
  PAL: [[0.17, 0.68, 1.09, 1.37, 1.89, 2.08, 2.23], [0.31, 0.67, 0.8, 1.09, 1.2, 1.77, 1.93, 2.15, 2.42, 2.54, 2.97, 3.27, 3.57, 3.76, 4.48], [0.3, 0.56, 0.9, 1.11, 1.45, 2.02, 2.21, 2.45, 2.65, 2.99, 3.12, 3.83, 4.32, 4.58, 5.03], [0.3, 0.61, 0.76, 1.07, 1.41, 1.7, 1.78, 2.13, 2.8, 3.63, 4.0, 4.37, 4.92, 5.04, 5.38, 5.92, 6.29, 6.42, 6.74], [0.29, 0.64, 0.75, 0.95, 1.3, 1.6, 1.81, 2.01, 2.33, 2.6, 3.0, 3.43, 3.86], [0.25, 0.61, 1.09, 1.37, 1.69, 2.46, 2.63, 3.04, 3.19, 3.38, 3.71, 4.37, 4.59, 4.88, 5.24, 5.53], [0.3, 0.7, 0.82, 0.97, 1.33, 1.68, 1.92, 2.26, 2.78, 2.99, 3.45, 3.77, 4.43, 4.92, 5.26, 5.32, 5.42], [0.33, 0.63, 0.8, 1.44, 1.71, 2.22, 2.32, 2.53, 3.08, 3.31, 3.97, 4.09], [0.3, 1.0, 1.25, 2.26, 2.57, 2.95, 3.24, 3.52, 4.43, 4.75, 5.22, 5.91, 6.11, 6.4, 6.71], [0.32, 0.63, 0.74, 1.5, 1.8, 1.89, 2.53, 2.88, 3.3, 3.93, 4.78, 5.9, 6.53, 6.7, 6.92, 7.23, 7.44, 7.63, 8.01, 8.45, 8.73, 9.0], [0.57, 2.18, 2.66, 2.93, 3.23, 3.31, 3.85, 4.48, 4.67, 5.04, 5.97, 6.19, 6.65, 6.99, 7.38, 7.52], [0.3, 0.42, 0.62, 0.75, 1.12, 1.44, 1.46, 1.82, 2.22]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "ESSE ÍCONE", b: "ROUBA O GOLPE", col: "red", size: 96 },
    { i: 1, a: "SEM", b: "FÔLEGO", col: "yellow", size: 104 },
    { i: 2, a: "A FOME", b: "TEM LIMITE", col: "yellow", size: 100 },
    { i: 3, a: "PRIMEIRO", b: "NÍVEL", col: "green", size: 104 },
    { i: 4, a: "SEGUNDO", b: "NÍVEL", col: "red", size: 104 },
    { i: 5, a: "SONO E", b: "FÔLEGO", col: "red", size: 104 },
    { i: 6, a: "OS DOIS:", b: "UM QUARTO", col: "red", size: 104 },
    { i: 7, a: "O PRÓXIMO:", b: "A MORDIDA", col: "yellow", size: 100 },
    { i: 8, a: "O SONO:", b: "DORMINDO", col: "green", size: 104 },
    { i: 9, a: "O FÔLEGO:", b: "SENTADO", col: "green", size: 104 },
    { i: 10, a: "A REGRA", b: "DO GOLPE", col: "green", size: 104 },
    { i: 11, a: "QUAL ÍCONE", b: "ESTAVA ACESO?", col: "yellow", size: 88 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); const ats = [h.at]; (function v(o) { if (Array.isArray(o)) o.forEach(v); else if (o && typeof o === 'object') { if (o.at != null) ats.push(o.at); Object.values(o).forEach(v); } })(linhas); if (k + 1 < NF) esconde(id, Math.max(fr(k + 1, 0), Math.max(...ats) + 62)); return id; };
    const nota = (k, titulo, itens, at) => Q.notas(k, { titulo, cor: A, itens, at: Math.min(at ?? ini(k) + 12, fr(k, 0) + Math.max(14, dur(k) - 140)), ate: k + 1 < NF ? fr(k + 1, 0) : null });
    nota(0, "ACENDE COM", [["Status_DifficultyBreathing", "FÔLEGO", "75% OU MENOS"], ["Status_DifficultyBreathing", "EXAUSTÃO EM", "10% OU MENOS"]].map((v, j) => [...v, j ? V : B]), na(0, "golpe"));
    nota(1, "NÍVEIS SEGUINTES", [["Status_DifficultyBreathing", "ESFORÇO INTENSO", "GOLPE ×0,2"], ["Status_DifficultyBreathing", "EXAUSTÃO", "GOLPE ×0,05"]].map((v, j) => [...v, j ? V : B]), na(1, "aviso"));
    nota(2, "DA FOME ZERO", [["Status_Hunger", "FOME LEVE", "≈4,7 H"], ["Status_Thirst", "SEDE LEVE", "≈4,2 H"]].map((v, j) => [...v, j ? V : B]), na(2, "níveis"));
    nota(3, "PARA SABER", [["Status_Thirst", "ÁGUA LIMPA NO INVENTÁRIO", "BEBE SOZINHO"], ["Status_Hunger", "COM SACIADO", "FOME NÃO SOBE"]].map((v, j) => [...v, j ? V : B]), na(3, "beba"));
    nota(4, "CAPACIDADE", [["Status_HeavyLoad", "NÍVEL 2", "−1"], ["Status_HeavyLoad", "NÍVEL 3", "−2"]].map((v, j) => [...v, j ? V : B]), na(4, "carrega"));
    nota(5, "TAMBÉM CONTA", [["Mood_Sleepy", "SONO E FÔLEGO", "PIORAM O TIRO"], ["Mood_Sleepy", "SENTADO, SONO SOBE", "÷1,5"]].map((v, j) => [...v, j ? V : B]), na(5, "enfraquecem"));
    nota(6, "PIOR AINDA", [["Mood_Sleepy", "NÍVEL 2 + NÍVEL 2", "GOLPE ×0,04"], ["Status_DifficultyBreathing", "ESFORÇO EXCESSIVO", "GOLPE ×0,1"]].map((v, j) => [...v, j ? V : B]), na(6, "Juntos"));
    nota(7, "EMPURRÃO", [["Status_DifficultyBreathing", "CHANCE DE DERRUBAR", "−5 POR NÍVEL DE FÔLEGO"], ["", "TECLA", "ESPAÇO"]].map((v, j) => [...v, j ? V : B]), na(7, "Segue"));
    nota(8, "ANTES DE DEITAR", [["Mood_Sleepy", "ZUMBI PERTO", "NÃO DEIXA DORMIR"], ["Mood_Sleepy", "DORMINDO, JOGANDO SOZINHO", "VIDA 10×"]].map((v, j) => [...v, j ? V : B]), na(8, "cama"));
    nota(9, "ATENÇÃO AO SONO", [["Mood_Sleepy", "COM SONO", "FÔLEGO VOLTA MENOS"], ["Status_HeavyLoad", "SOBRECARGA ALTA", "SENTAR INTERROMPE O DANO"]].map((v, j) => [...v, j ? V : B]), na(9, "devagar"));
    nota(10, "CRÍTICO", [["Status_DifficultyBreathing", "SEM FÔLEGO", "−5 DE CHANCE"], ["Status_HeavyLoad", "CARGA PESADA", "−5 DE CHANCE"]].map((v, j) => [...v, j ? V : B]), na(10, "descanse"));
    nota(11, "OUTRO QUE CORTA", [["Mood_Panicked", "PÂNICO NÍVEL 2", "−0,2 NO GOLPE"], ["Mood_Stressed", "ESTRESSE NÍVEL 2", "−0,2 NO GOLPE"]].map((v, j) => [...v, j ? V : B]), na(11, "ícone"));
    const FO = 'Status_DifficultyBreathing', SO = 'Mood_Sleepy', FM = 'Status_Hunger', SD = 'Status_Thirst';
    H.moodle(0, 'pz:' + FO, '', -40, false, null, 620, 1);
    H.moodle(11, 'pz:' + FO, '', fr(11, 0), false, null, 620, 1);
    b(0, { n: 'Item_BaseballBat', titulo: 'FORÇA DO GOLPE', cor: R, at: na(0, 'metade') }, [{ muda: [{ n: 'Item_BaseballBat', lab: 'GOLPE', val: 'INTEIRA', at: na(0, 'metade') }, { n: 'Item_BaseballBat', lab: 'GOLPE', val: 'METADE', cor: R, at: na(0, 'metade') + 10 }] }]);
    b(1, { n: 'Item_BaseballBat', titulo: 'SEM FÔLEGO', cor: A, at: na(1, 'Sem Fôlego') }, [{ frase: 'MOODLE: COMO O PERSONAGEM ESTÁ', cor: A, fs: 34, at: na(1, 'aviso') }]);
    b(2, { n: 'Item_BeansOpen', titulo: 'FOME', cor: A, at: na(2, 'ícone') }, [{ frase: 'SEM COMER → ÍCONE', cor: A, at: na(2, 'ícone') }, { frase: '4 NÍVEIS', cor: A, at: na(2, 'quatro') }]);
    b(3, { n: 'Item_WaterBottle', titulo: 'FOME E SEDE LEVE', cor: V, at: na(3, 'primeiro') }, [{ frase: '1º NÍVEL: CARGA IGUAL', cor: V, at: na(3, 'mesmo') }]);
    b(4, { n: 'Item_BeansOpen', titulo: 'SEGUNDO NÍVEL', cor: R, at: na(4, 'segundo') }, [{ frase: 'CARGA ↓', cor: R, at: na(4, 'peso') }]);
    b(5, { n: 'Item_BaseballBat', titulo: 'JÁ NO 1º NÍVEL', cor: R, at: na(5, 'golpe') }, [{ frase: 'SEM FÔLEGO + SONOLÊNCIA', cor: R, fs: 34, at: na(5, 'Sonolência') }]);
    b(6, { n: 'Item_BaseballBat', titulo: 'GOLPE CORPO A CORPO', cor: R, at: na(6, 'golpe') }, [{ lados: [{ certo: false, faixa: 'UM ÍCONE', lab: 'GOLPE', val: 'METADE', cor: A, at: na(6, 'metade') }, { certo: false, faixa: 'OS DOIS', lab: 'GOLPE', val: '1/4', at: na(6, 'quarto') }] }]);
    b(7, { n: 'Item_BaseballBat', titulo: 'ANTES QUE SEJA TARDE', cor: A, at: na(7, 'próximo') }, [{ frase: 'ARRANHÃO OU MORDIDA?', cor: A, at: na(7, 'arranhão') }]);
    b(8, { n: 'Item_BaseballBat', titulo: 'SONOLÊNCIA', cor: V, at: na(8, 'sono') }, [{ frase: 'SÓ SAI DORMINDO', cor: V, at: na(8, 'dormindo') }]);
    b(9, { n: 'Item_BaseballBat', titulo: 'FÔLEGO', cor: V, at: na(9, 'Em pé') }, [{ muda: [{ lab: 'EM PÉ', val: 'DEVAGAR', at: na(9, 'Em pé') }, { lab: 'SENTADO', val: '5×', cor: V, at: na(9, 'cinco') }] }]);
    b(10, { n: 'Item_BeansOpen', titulo: 'A REGRA', cor: V, at: na(10, 'coma') }, [{ lista: [{ n: 'Item_BeansOpen', txt: 'COMA E BEBA', ok: true, at: na(10, 'coma') }, { n: 'Item_WaterBottle', txt: 'SEM FÔLEGO, DESCANSE', ok: true, at: na(10, 'descanse') }, { n: 'Item_BaseballBat', txt: 'COM SONO, DURMA', ok: true, at: na(10, 'durma') }] }]);
  },
};
