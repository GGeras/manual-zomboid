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
  OFF: 0.1, cauda: 36,
  pausas: [0.6, 0.35, 0.35, 0.35, 0.8, 0.35, 0.7, 0.8, 0.35, 0.7, 0.35, 0.1],
  T: [0.0, 3.13, 8.24, 14.03, 21.35, 26.3, 32.92, 39.59, 44.96, 52.85, 63.07, 71.31], END: 74.15,
  PAL: [[0.17, 0.63, 1.09, 1.41, 1.89, 2.08, 2.24], [0.32, 0.65, 0.8, 1.28, 1.6, 2.22, 2.48, 2.53, 2.96, 2.97, 3.52, 3.57, 3.85, 4.01, 4.58], [0.3, 0.56, 0.9, 1.11, 1.45, 2.05, 2.41, 2.45, 2.65, 2.98, 3.1, 3.83, 4.32, 4.58, 5.0], [0.31, 0.62, 0.91, 1.29, 1.55, 1.81, 1.93, 2.04, 2.6, 2.9, 3.63, 4.15, 4.71, 4.92, 5.17, 5.58, 6.3, 6.41, 6.74], [0.27, 0.41, 0.64, 0.75, 1.18, 1.49, 1.6, 1.94, 2.34, 2.59, 2.98, 3.43, 3.86], [0.25, 0.57, 0.92, 1.09, 1.61, 2.46, 2.63, 3.02, 3.18, 3.38, 3.74, 4.37, 4.59, 4.89, 5.24, 5.53], [0.3, 0.81, 0.98, 1.33, 1.38, 1.91, 2.04, 2.27, 2.76, 2.98, 3.45, 3.78, 4.42, 4.81, 5.25, 5.42, 5.74], [0.31, 0.64, 0.8, 1.44, 1.71, 2.23, 2.32, 2.42, 3.09, 3.31, 3.96, 4.05], [0.3, 0.99, 1.23, 2.27, 2.53, 2.95, 3.26, 3.52, 4.43, 4.75, 5.0, 5.91, 6.12, 6.4, 6.71], [0.32, 0.51, 0.74, 1.49, 1.81, 1.94, 2.53, 3.3, 3.65, 4.04, 4.8, 5.9, 6.53, 6.68, 6.93, 7.23, 7.48, 7.88, 8.08, 8.45, 8.74, 8.99], [0.58, 2.18, 2.66, 2.92, 3.26, 3.32, 3.88, 4.47, 4.68, 5.04, 5.98, 6.3, 6.65, 7.0, 7.38, 7.51], [0.29, 0.46, 0.52, 0.63, 0.95, 1.3, 1.46, 1.87, 2.23]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "ESSE ÍCONE:", b: "METADE DO GOLPE", col: "red", size: 96 },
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
  // edição dinâmica (canal/edicao-dinamica.md). Golpe e sentar mandam na câmera (acao, na cena); aqui ficam os closes parados entre as ações
  edicao({ T, plano, troca, seguir, cartao, sobe }) {
    sobe(0, T(1), 180); sobe(T(11), this.END + 1, 180);
    const P = (k, i, fim, alvo, z) => plano(T(k, i), fim, alvo, z);
    // closes: poucos, moderados e com entrada e saída suaves (Klistro, 29/12: cortes secos e fortes davam tontura)
    P(1, 7, T(2) - .1, 'rosto', 1.45);
    troca(T(2), 'Item_CannedCorn');
    P(3, 9, T(4) - .1, 'corpo', 1.45);
    P(4, 8, T(5) - .1, 'corpo', 1.4);
    troca(T(5), 'Mood_Sleepy');
    troca(T(8), 'Item_Pillow'); P(8, 3, T(8, 8), 'rosto', 1.4);
    troca(T(10), 'Item_BaseballBat'); plano(T(10) + .4, T(11) - .2, 'corpo', 1.45);
    P(11, 3, this.END + .1, 'rosto', 1.45);

    const FO = 'Status_DifficultyBreathing', SO = 'Mood_Sleepy', FM = 'Status_Hunger', SD = 'Status_Thirst', CG = 'Status_HeavyLoad';
    const fim = k => (k < 11 ? T(k + 1) : this.END) - .2;
    const C = (k, o, a = T(k) + .2, b = fim(k)) => cartao(a, b, o);   // o cartão entra com a fala da tomada
    const barra = (lab, t, frac, val, cor, base = 1) => ({ lab, base, passos: [{ t, frac, val, cor }] });
    C(0, { ic: 'Item_BaseballBat', titulo: 'FORÇA DO SEU GOLPE', cor: 'r', linhas: [{ lab: 'GOLPE', base: 1, passos: [{ t: .15, frac: 1, val: 'INTEIRO', cor: 'b' }, { t: T(0, 3), frac: .5, val: 'METADE', cor: 'r' }] }], notas: [{ ic: FO, lab: 'ACENDE COM FÔLEGO', val: '75% OU MENOS' }, { ic: FO, lab: 'EXAUSTÃO EM', val: '10% OU MENOS' }] }, .15, T(1, 3) - .1);
    C(1, { ic: FO, titulo: 'SEM FÔLEGO', cor: 'a', linhas: [{ t: T(1, 3), ic: FO, val: 'É UM MOODLE' }, { t: T(1, 9), val: 'AVISA COMO VOCÊ ESTÁ', cor: 'b' }], notas: [{ ic: FO, lab: 'ESFORÇO INTENSO: DANO CAI A', val: '20%' }, { ic: FO, lab: 'EXAUSTÃO: DANO CAI A', val: '5%' }] }, T(1, 3));
    C(2, { ic: FM, titulo: 'FOME', cor: 'a', linhas: [{ t: T(2, 1), ic: FM, val: 'SEM COMER → ÍCONE' }, { quadros: 4, lab: 'NÍVEIS', passos: [{ t: T(2, 13), on: 4, val: '4' }] }], notas: [{ ic: FM, lab: 'SEM COMER: FOME LEVE EM', val: '≈4,7 H' }, { ic: SD, lab: 'SEM BEBER: SEDE LEVE EM', val: '≈4,2 H' }] });
    C(3, { ic: FM, titulo: 'FOME E SEDE LEVE', cor: 'v', linhas: [{ quadros: 4, lab: 'NÍVEL', passos: [{ t: T(3), on: 1, val: '1º' }, { t: T(3, 11), on: 1, val: 'MESMO PESO' }] }, { t: T(3, 15), ok: true, val: 'COMA E BEBA LOGO', cor: 'v' }], notas: [{ ic: SD, lab: 'COM ÁGUA LIMPA NA MOCHILA', val: 'BEBE SOZINHO' }, { ic: FM, lab: 'COM SACIADO', val: 'FOME NÃO SOBE' }] });
    C(4, { ic: CG, titulo: 'FOME OU SEDE: NÍVEL 2', cor: 'r', linhas: [{ quadros: 4, lab: 'NÍVEL', passos: [{ t: T(4), on: 2, val: '2º' }] }, barra('PESO QUE VOCÊ CARREGA', T(4, 10), .65, 'MENOS', 'r')], notas: [{ ic: CG, lab: 'CAPACIDADE NO NÍVEL 2', val: '−1' }, { ic: CG, lab: 'CAPACIDADE NO NÍVEL 3', val: '−2' }] });
    C(5, { ic: 'Item_BaseballBat', titulo: 'GOLPE FRACO JÁ NO 1º', cor: 'r', linhas: [{ colunas: [{ t: T(5, 1), ic: FO, lab: 'SEM FÔLEGO', cor: 'r' }, { t: T(5, 15), ic: SO, lab: 'SONOLÊNCIA', cor: 'r' }] }, barra('DANO DO GOLPE', T(5, 4), .5, 'CAI', 'r')], notas: [{ ic: SO, lab: 'SONO E FÔLEGO NO TIRO', val: 'PIORA' }, { ic: SO, lab: 'SENTADO, O SONO SOBE', val: '1,5× MAIS LENTO' }] });
    C(6, { ic: 'Item_BaseballBat', titulo: 'DANO DO GOLPE', cor: 'r', linhas: [barra('UM DOS DOIS ÍCONES', T(6, 4), .5, 'METADE', 'a'), barra('OS DOIS JUNTOS', T(6, 16), .25, '1/4', 'r')], notas: [{ ic: SO, lab: 'NÍVEL 2 + NÍVEL 2: CAI A', val: '4%' }, { ic: FO, lab: 'ESFORÇO EXCESSIVO: CAI A', val: '10%' }] }, T(6, 4) - .3);
    seguir(T(7) + .5, T(8) - .25, { ic: 'Item_Bandage', texto: 'ARRANHÃO OU MORDIDA?' });
    C(8, { ic: SO, titulo: 'COMO TIRAR O SONO', cor: 'v', linhas: [{ colunas: [{ t: T(8, 4), ic: SO, lab: 'SONO' }, { t: T(8, 6), ic: 'Item_Pillow', lab: 'SÓ DORMINDO', cor: 'v', seta: true }] }, { t: T(8, 9), ok: true, val: 'CAMA CONFORTÁVEL É MELHOR', cor: 'v' }], notas: [{ ic: SO, lab: 'ZUMBI PERTO', val: 'NÃO DEIXA DORMIR' }, { ic: SO, lab: 'DORMINDO (SOLO), VIDA VOLTA', val: '10× MAIS' }] });
    C(9, { ic: FO, titulo: 'FÔLEGO VOLTA', cor: 'v', linhas: [barra('EM PÉ, PARADO', T(9, 6), .2, 'DEVAGAR', 'a', 0), barra('SENTADO', T(9, 11), 1, '5× MAIS RÁPIDO', 'v', 0)], notas: [{ ic: SO, lab: 'COM SONO', val: 'VOLTA MENOS' }, { ic: CG, lab: 'SOBRECARGA ALTA: SENTAR', val: 'PARA O DANO' }] }, T(9, 6) - .3);
    C(10, { titulo: 'O QUE FAZER', cor: 'v', linhas: [{ t: T(10, 1), ok: true, ic: FM, val: 'COMA E BEBA' }, { t: T(10, 7), ok: true, ic: FO, val: 'SEM FÔLEGO: DESCANSE' }, { t: T(10, 10), ok: true, ic: SO, val: 'COM SONO: DURMA' }], notas: [{ ic: FO, lab: 'CHANCE DE CRÍTICO, POR NÍVEL', val: '−5' }, { ic: CG, lab: 'CARGA PESADA TAMBÉM', val: '−5' }] }, T(10, 1) - .2);
    cartao(T(11) + .2, this.END + .9, { ic: 'Item_BaseballBat', titulo: 'TAMBÉM CORTA O GOLPE', cor: 'a', juntas: true, linhas: [{ t: T(11) + .2, ok: false, ic: 'Mood_Panicked', val: 'PÂNICO NÍVEL 2: −0,2' }, { t: T(11) + .2, ok: false, ic: 'Mood_Stressed', val: 'ESTRESSE NÍVEL 2: −0,2' }] });
  },
  // modais e notas do kit: a fonte do dado (os portões leem daqui). Na tela aparecem no cartão de edicao(), acima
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
    b(0, { n: 'Item_BaseballBat', titulo: 'FORÇA DO GOLPE', cor: R, at: na(0, 'golpe') - 20 }, [{ muda: [{ n: 'Item_BaseballBat', lab: 'GOLPE', val: 'INTEIRA', at: na(0, 'golpe') - 20 }, { n: 'Item_BaseballBat', lab: 'GOLPE', val: 'METADE', cor: R, at: na(0, 'metade') }] }]);
    b(1, { n: 'Item_BaseballBat', titulo: 'SEM FÔLEGO', cor: A, at: na(1, 'Sem Fôlego') }, [{ frase: 'MOODLE: COMO O PERSONAGEM ESTÁ', cor: A, fs: 34, at: na(1, 'aviso') }]);
    b(2, { n: 'Item_BeansOpen', titulo: 'FOME', cor: A, at: na(2, 'ícone') }, [{ frase: 'SEM COMER → ÍCONE', cor: A, at: na(2, 'ícone') }, { frase: '4 NÍVEIS', cor: A, at: na(2, 'quatro') }]);
    b(3, { n: 'Item_WaterBottle', titulo: 'FOME E SEDE LEVE', cor: V, at: na(3, 'primeiro') }, [{ frase: '1º NÍVEL: CARGA IGUAL', cor: V, at: na(3, 'mesmo') }]);
    b(4, { n: 'Item_BeansOpen', titulo: 'SEGUNDO NÍVEL', cor: R, at: na(4, 'segundo') }, [{ frase: 'CARGA ↓', cor: R, at: na(4, 'peso') }]);
    b(5, { n: 'Item_BaseballBat', titulo: 'JÁ NO 1º NÍVEL', cor: R, at: na(5, 'golpe') }, [{ frase: 'SEM FÔLEGO + SONOLÊNCIA', cor: R, fs: 34, at: na(5, 'Sonolência') }]);
    b(6, { n: 'Item_BaseballBat', titulo: 'GOLPE CORPO A CORPO', cor: R, at: na(6, 'golpe') }, [{ lados: [{ certo: false, faixa: 'UM ÍCONE', lab: 'GOLPE', val: 'METADE', cor: A, at: na(6, 'metade') }, { certo: false, faixa: 'OS DOIS', lab: 'GOLPE', val: '1/4', at: na(6, 'quarto') }] }]);
    b(7, { n: 'Item_BaseballBat', titulo: 'ANTES QUE SEJA TARDE', cor: A, at: na(7, 'próximo') }, [{ frase: 'ARRANHÃO', cor: A, at: na(7, 'arranhão') }, { frase: 'OU MORDIDA?', cor: R, at: na(7, 'mordida') }]);
    b(8, { n: 'Item_BaseballBat', titulo: 'SONOLÊNCIA', cor: V, at: na(8, 'sono') }, [{ frase: 'SÓ SAI DORMINDO', cor: V, at: na(8, 'dormindo') }]);
    b(9, { n: 'Item_BaseballBat', titulo: 'FÔLEGO', cor: V, at: na(9, 'Em pé') }, [{ muda: [{ lab: 'EM PÉ', val: 'DEVAGAR', at: na(9, 'Em pé') }, { lab: 'SENTADO', val: '5×', cor: V, at: na(9, 'cinco') }] }]);
    b(10, { n: 'Item_BeansOpen', titulo: 'A REGRA', cor: V, at: na(10, 'coma') }, [{ lista: [{ n: 'Item_BeansOpen', txt: 'COMA E BEBA', ok: true, at: na(10, 'ícone') }, { n: 'Item_WaterBottle', txt: 'SEM FÔLEGO, DESCANSE', ok: true, at: na(10, 'descanse') }, { n: 'Item_BaseballBat', txt: 'COM SONO, DURMA', ok: true, at: na(10, 'durma') }] }]);
  },
};
