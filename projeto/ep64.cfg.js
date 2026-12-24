// EP 64 — Cogumelo venenoso: 4 em 10 (B42.22). Roteiro: roteiros/ep64-cogumelo-venenoso.md (v4, 24/12).
// Fatos (info-validada): cog-veneno-chance, cog-tipos-iguais, cog-veneno-sorteio, cog-nome, cog-herbalista-fontes, cog-veneno-efeito, cog-prato-caveira, col-xp-achado, cog-fruto-veneno.
// Modais só pelo kit H.modal (Q.bloco): entram na palavra (PAL da voz) e saem quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>FLORESTA</b>';
const TXT = [
  "No começo, de cada dez vezes que você acha cogumelo, quatro vêm com veneno.",
  "E olhar não ajuda. Os sete tipos de cogumelo da mata têm o mesmo risco.",
  "É que o mesmo tipo pode ser bom ou venenoso. O jogo sorteia o veneno a cada achado.",
  "E se comer um com bastante veneno? Aparece o Mal-estar, um aviso de doença, e sua vida começa a cair.",
  "Então, como saber qual é qual? O inventário, sua lista de itens, mostra só Cogumelo Desconhecido.",
  "Para descobrir, leia a Revista: Sobrevivência na Natureza. Ela pode aparecer em livraria, biblioteca e loja de camping.",
  "Depois de ler, o venenoso aparece como Cogumelo Venenoso, com caveira. Vale até para os já guardados.",
  "Não tem a revista? Monte uma salada com o cogumelo numa tigela. Se aparecer caveira nela, não coma.",
  "Quer achar menos veneno? Suba a Coleta, a habilidade de procurar na mata: cada achado treina. Mas o risco nunca zera.",
  "Quer começar já sabendo? Pegue a profissão Guarda Florestal. Ou um traço, característica do personagem: Herbalista ou Sobrevivencialista. Eles revelam cogumelo e baga com veneno.",
  "Resumindo: leia a revista antes de comer cogumelo. Você arriscaria um? Manda pra quem já passou mal."
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // roupa de mata no outono (P20): touca, gola alta clara, colete de caça laranja, jeans e bota de trilha; terra nos joelhos
  visual: { itens: ['Hat_Beany', 'Jumper_PoloNeck', 'Vest_Hunting_Orange', 'Trousers_Denim', 'Shoes_HikingBoots'],
    gasto: { sujeira: .5 } },
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.15, contraste: 1.04, brilho: 1.95 },
  OFF: 2.0, cauda: 30,
  pausas: [0.9, 0.8, 1.1, 1.2, 0.8, 0.8, 1.1, 1.2, 1.2, 1.2],
  T: [0.0, 5.73, 10.99, 17.15, 24.66, 31.69, 39.71, 47.09, 54.24, 63.02, 74.98], END: 82.61,
  PAL: [[0, 0.16, 0.92, 1.02, 1.22, 1.64, 2.04, 2.22, 2.44, 2.66, 3.56, 3.9, 4.2, 4.32], [0, 0.51, 0.79, 0.99, 1.87, 2.05, 2.41, 2.65, 2.81, 3.23, 3.41, 3.67, 3.93, 4.03, 4.25], [0.33, 0.47, 0.59, 0.67, 0.85, 1.19, 1.45, 1.65, 1.97, 2.31, 3.33, 3.45, 3.67, 4.15, 4.23, 4.57, 4.67, 4.97], [0.35, 0.51, 0.57, 0.83, 1.05, 1.21, 1.59, 2.49, 2.93, 3.11, 3.99, 4.05, 4.35, 4.49, 4.99, 5.33, 5.49, 5.75, 6.07, 6.27], [0.38, 0.92, 1.16, 1.5, 1.74, 1.9, 2.14, 2.38, 3.54, 3.68, 3.92, 4.12, 4.72, 4.92, 5.36, 5.8], [0.27, 0.51, 1.43, 1.59, 1.73, 2.15, 3.19, 3.35, 4.31, 4.45, 4.65, 5.03, 5.25, 6.01, 6.63, 6.87, 7.13, 7.25], [0.33, 0.61, 0.81, 1.31, 1.35, 1.73, 2.07, 2.45, 3.09, 3.93, 4.05, 4.83, 5.11, 5.43, 5.59, 5.91, 6.1], [0.11, 0.53, 0.67, 0.77, 1.55, 1.71, 1.89, 2.35, 2.44, 2.51, 3.01, 3.17, 3.93, 4.05, 4.41, 4.95, 5.59, 5.75], [0, 0.48, 0.82, 1.08, 1.84, 2.22, 2.36, 3.12, 3.14, 3.62, 3.76, 4.12, 4.3, 4.9, 5.16, 5.6, 6.32, 6.54, 6.66, 6.98, 7.36], [0.22, 0.5, 0.88, 1.12, 1.92, 2.1, 2.18, 2.64, 3.14, 4.0, 4.2, 4.3, 4.9, 5.5, 5.62, 6.48, 7.12, 7.44, 8.96, 9.12, 9.52, 10.08, 10.25, 10.68, 10.86], [0.28, 1.24, 1.54, 1.68, 2.12, 2.54, 2.7, 2.9, 3.74, 3.94, 4.34, 4.98, 5.29, 5.36, 5.52, 5.68, 6.04]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'ACHOU COGUMELO?', b: 'PODE TER VENENO', col: 'red', size: 88 },
    { i: 1, a: 'OLHAR', b: 'NÃO AJUDA', col: 'red', size: 100 },
    { i: 2, a: 'É SORTEIO', b: 'A CADA ACHADO', col: 'yellow', size: 96 },
    { i: 3, a: 'MUITO VENENO?', b: 'SUA VIDA CAI', col: 'red', size: 92 },
    { i: 4, a: 'QUAL É QUAL?', b: 'O NOME ESCONDE', col: 'yellow', size: 92 },
    { i: 5, a: 'PARA DESCOBRIR', b: 'LEIA A REVISTA', col: 'green', size: 88 },
    { i: 6, a: 'DEPOIS DE LER', b: 'A CAVEIRA APARECE', col: 'green', size: 88 },
    { i: 7, a: 'SEM REVISTA?', b: 'FAÇA UMA SALADA', col: 'green', size: 92 },
    { i: 8, a: 'MENOS VENENO', b: 'SUBA A COLETA', col: 'green', size: 92 },
    { i: 9, a: 'JÁ COMECE', b: 'SABENDO', col: 'green', size: 100 },
    { i: 10, a: 'LEIA A REVISTA', b: 'ANTES DE COMER', col: 'green', size: 92 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, { M } = H;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL; sem PAL, proporção do texto na parte falada)
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const X = '#C77DFF', COG = 'Item_MushroomGeneric1', CAV = 'ui-jogo/saude/SkullPoison', REV = 'Item_Magazine_Survival1';   // roxo = veneno
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lista || [p])[0]; if (c0.at != null) { if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; } h.cresce = true; return Q.bloco(k, h, linhas); };
    const tira = (k, id) => { if (k + 1 < NF) esconde(id, fr(k + 1, 0)); };
    // ícone do jogo com a caveira do veneno por cima (canto de baixo, como no inventário); id: a caveira entra depois
    const comCaveira = (n, sz, id) => `<div style="position:relative;width:${sz}px;height:${sz}px">${Q.img(n, sz)}<div${id ? ` id="${id}"` : ''} style="position:absolute;right:-4px;bottom:-4px">${Q.img(CAV, Math.round(sz * .5))}</div></div>`;
    // barra sem escala: rótulo à esquerda, enchimento que anda
    const barra = (id, rot, cor) => `<div style="display:flex;align-items:center;gap:14px;width:750px"><div style="flex:none;width:176px;text-align:left;font:800 28px/1 var(--mono);color:${B}">${rot}</div><div style="flex:1;height:44px;border-radius:6px;overflow:hidden;background:#0d0b0b;border:2px solid rgba(239,229,207,.2);box-sizing:border-box"><i id="${id}" style="display:block;height:100%;background:${cor};transform-origin:left center"></i></div></div>`;

    // T0 gancho (A): dez achados numa fila; em "quatro", quatro acendem em roxo com a caveira, um a um, e o contador anda junto
    const t4 = na(0, 'quatro');
    tira(0, b(0, { n: COG, titulo: 'NO COMEÇO, A CADA 10 ACHADOS', cor: X, at: na(0, 'dez') }, [{ at: na(0, 'dez'), frase: `<div style="display:flex;gap:8px">${Array.from({ length: 10 }, (_, k) =>
      `<div style="position:relative;width:67px;height:50px;border:2px solid rgba(239,229,207,.2);border-radius:8px;box-sizing:border-box;display:flex;align-items:center;justify-content:center">${k < 4 ? `<div id="e64f${k}" style="position:absolute;inset:-2px;border:3px solid ${X};border-radius:8px;background:rgba(199,125,255,.35)"></div>` : ''}<div style="position:relative">${Q.img(COG, 44)}</div>${k < 4 ? `<div id="e64c${k}" style="position:absolute;right:-4px;bottom:-6px">${Q.img(CAV, 28)}</div>` : ''}</div>`).join('')}</div>` },
      { conta: [{ n: COG, lab: 'COM VENENO', de: 0, ate: 4, un: 'EM 10', cor: X, fr: 10, at: na(0, 'quatro') }] }]));
    [0, 1, 2, 3].forEach(k => { const a = t4 + k * 2; ['f', 'c'].forEach(p => { M.hide('#e64' + p + k, 0); M.show('#e64' + p + k, a); }); M.kf('#e64c' + k, 'scale', [[a, 1.7], [a + 8, 1, 'softLand']]); });
    // T1 (B): os sete tipos na mesma linha; em "têm" (o mesmo risco) os sete acendem iguais em roxo (o risco é um só)
    tira(1, b(1, { n: COG, titulo: '7 TIPOS DE COGUMELO', cor: B, at: na(1, 'sete') }, [{ at: na(1, 'sete'), frase: `<div style="display:flex;gap:14px">${['Item_MushroomGeneric1', 'Item_MushroomGeneric2', 'Item_MushroomGeneric3', 'Item_MushroomGeneric4', 'Item_MushroomGeneric5', 'Item_MushroomGeneric6', 'Item_MushroomGeneric7'].map((ic, i) => `<div style="position:relative;width:88px;height:88px;border:2px solid rgba(239,229,207,.5);border-radius:10px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:rgba(239,229,207,.08)"><div id="e64r1${i + 1}" style="position:absolute;inset:-2px;border:4px solid ${X};border-radius:10px;background:rgba(199,125,255,.35)"></div><div style="position:relative">${Q.img(ic, 64)}</div></div>`).join('')}</div>` }]));
    [1, 2, 3, 4, 5, 6, 7].forEach(n => { M.hide('#e64r1' + n, 0); M.show('#e64r1' + n, na(1, 'têm') + n - 1); M.kf('#e64r1' + n, 'scale', [[na(1, 'têm') + n - 1, 1.3], [na(1, 'têm') + n + 6, 1, 'softLand']]); });
    // T2 (B): o mesmo tipo, dois resultados
    tira(2, b(2, { n: COG, titulo: 'O MESMO TIPO', cor: A, at: na(2, 'bom') }, [{ cel: [
      { icone: Q.img(COG, 64), lab: 'PODE SER', val: 'BOM', cor: V, borda: V, at: na(2, 'bom') }, { s: '<span style="font-size:30px">OU</span>', at: na(2, 'venenoso') - 3 },
      { icone: comCaveira(COG, 64), lab: 'PODE SER', val: 'VENENOSO', cor: X, borda: X, at: na(2, 'venenoso') }], max: 340 }]));
    // T3 (B): entra o aviso, com o ícone do jogo, e a vida desce (sem escala)
    const tv = na(3, 'sua vida');
    tira(3, b(3, { n: CAV, titulo: 'O QUE ACONTECE', cor: R, at: na(3, 'Mal-estar') }, [{ cel: [{ n: 'Mood_Nauseous', lab: 'AVISO DE DOENÇA', val: 'MAL-ESTAR', cor: X, borda: X, at: na(3, 'Mal-estar') }], max: 340 },
      { rot: 'VIDA', at: na(3, 'sua vida'), frase: barra('e64v', 'VIDA', R) }]));
    M.kf('#e64v', 'scaleX', [[tv, 1], [tv + 8, 1], [tv + 30, .3, 'softLand']]);
    // T4 (C): o inventário e o nome que o jogo mostra
    tira(4, b(4, { n: 'ui-jogo/hud/Inventory_On_128', titulo: 'INVENTÁRIO', cor: A, at: na(4, 'sua lista') }, [{ frase: 'SUA LISTA DE ITENS', cor: B, fs: 34, at: na(4, 'sua lista') }, { frase: `<div style="display:flex;align-items:center;gap:18px">${Q.img(COG, 64)}<div>COGUMELO DESCONHECIDO</div></div>`, cor: A, fs: 42, at: na(4, 'só Cogumelo') }]));
    // T5 (B): a revista e onde ela aparece, um lugar por palavra
    tira(5, b(5, { n: REV, titulo: 'REVISTA: SOBREVIVÊNCIA NA NATUREZA', cor: V, at: na(5, 'Revista') }, [{ frase: `<div style="position:relative;width:750px;height:38px"><div id="mk64l0" style="position:absolute;inset:0">MOSTRA QUAL TEM VENENO</div><div id="mk64l1" style="position:absolute;inset:0;color:${V}">ONDE PROCURAR</div></div>`, cor: B, fs: 34, at: na(5, 'Revista') }, { cel: [
      { n: REV, lab: 'LIVRARIA', at: na(5, 'livraria') }, { n: REV, lab: 'BIBLIOTECA', at: na(5, 'livraria') + 3 }, { n: REV, lab: 'CAMPING', at: na(5, 'livraria') + 6 }] }]));
    M.hide('#mk64l1', 0); M.hide('#mk64l0', na(5, 'Ela')); M.show('#mk64l1', na(5, 'Ela'));
    // T6 (B): o nome muda
    const i6 = b(6, { n: REV, titulo: 'NOME NO INVENTÁRIO', cor: X, at: na(6, 'ler') }, [{ muda: [{ n: COG, lab: 'COGUMELO', val: 'DESCONHECIDO', at: na(6, 'ler') }, { n: CAV, lab: 'COGUMELO', val: 'VENENOSO', cor: X, at: na(6, 'Cogumelo') }] }, { frase: 'VALE PARA OS JÁ GUARDADOS', cor: X, fs: 36, at: na(6, 'Vale') }]); tira(6, i6);
    { const im = [...document.querySelectorAll('#' + i6 + ' img')].filter(e => /SkullPoison/.test(e.src)).pop(); im.closest('div').innerHTML = comCaveira(COG, 64); }   // a caveira fica sobre o cogumelo, como no inventário
    // T7 (A): cogumelo → salada (a tigela está na cena); a caveira cai em cima da salada e denuncia
    const tc = na(7, 'caveira');
    tira(7, b(7, { n: 'Item_TZ_CraftSalat', titulo: 'TESTE SEM REVISTA', cor: X, at: na(7, 'cogumelo') }, [{ cel: [
      { n: COG, lab: 'COGUMELO', val: 'NA TIGELA', at: na(7, 'cogumelo') }, { s: '→', cor: X, at: na(7, 'caveira') - 3 },
      { icone: comCaveira('Item_TZ_CraftSalat', 64, 'e64sal'), lab: 'SE TEM CAVEIRA', val: 'NÃO COMA', cor: X, borda: X, at: na(7, 'caveira') }], max: 340 }]));
    M.hide('#e64sal', 0); M.show('#e64sal', tc); M.kf('#e64sal', 'scale', [[tc, 2.4], [tc + 9, 1, 'softLand']]);
    // T8 (B): Coleta sobe, veneno desce e para antes do fim
    const tk = na(8, 'Coleta');
    tira(8, b(8, { n: COG, titulo: 'HABILIDADE: COLETA', cor: V, at: na(8, 'Coleta') }, [{ frase: barra('e64k', 'COLETA', V), at: na(8, 'Coleta') }, { frase: barra('e64r', 'RISCO', X), at: tk + 14 }, { frase: `<span style="position:relative;display:inline-block"><span id="mk64l2" style="display:inline-block">CADA ACHADO TREINA</span><span id="mk64l3" style="position:absolute;top:0;left:-40px;right:-40px;text-align:center;color:${X}">O RISCO NUNCA ZERA</span></span>`, cor: V, fs: 36, at: na(8, 'cada') }]));
    const nz = na(8, 'Mas'); M.hide('#mk64l3', 0); M.hide('#mk64l2', nz); M.show('#mk64l3', nz); M.kf('#mk64l3', 'scale', [[nz, 1.15], [nz + 9, 1, 'softLand']]);   // a barra para antes do fim e o texto diz por quê
    const sobe = na(8, 'cada'); M.kf('#e64k', 'scaleX', [[tk, .06], [tk + 16, .06], [sobe + 34, .92, 'softLand']]); M.kf('#e64r', 'scaleX', [[tk, .8], [tk + 16, .8], [sobe + 34, .22, 'softLand']]);
    // T9 (B): quem já começa sabendo: a profissão e os dois traços, um por palavra, com o ícone do jogo; no fim os dois venenosos
    tira(9, b(9, { n: 'profession_parkranger2', titulo: 'AO CRIAR O PERSONAGEM', cor: V, at: na(9, 'Pegue') }, [
      { frase: `<div style="display:flex;align-items:center;gap:16px">${Q.img('profession_parkranger2', 52)}<div>PROFISSÃO GUARDA FLORESTAL</div></div>`, cor: V, fs: 36, at: na(9, 'Guarda') },
      { frase: 'OU UM TRAÇO (CARACTERÍSTICA)', cor: B, fs: 30, at: na(9, 'traço') },
      { frase: Q.traco('trait_herbalist', 'HERBALISTA', -4), fs: 34, derivado: 'pontos do traço, regra T22', at: na(9, 'Herbalista') },
      { frase: Q.traco('trait_wildernessknowledge', 'SOBREVIVENCIALISTA', -8), fs: 34, derivado: 'pontos do traço, regra T22', at: na(9, 'Sobrevivencialista') },
      { frase: `<div style="display:flex;align-items:center;gap:12px">${comCaveira(COG, 52)}<div>COGUMELO E</div>${comCaveira('Item_HollyBerries', 52)}<div>FRUTO VENENOSO</div></div>`, cor: X, fs: 34, at: na(9, 'cogumelo') }]));
    // T10 (C): a regra
    b(10, { n: REV, titulo: 'COGUMELO DA MATA', cor: V, at: na(10, 'leia') }, [{ cel: [{ n: REV, lab: 'PRIMEIRO', val: 'LEIA', cor: V, borda: V, at: na(10, 'leia') }, { s: '→', cor: V, at: na(10, 'comer') - 3 }, { n: COG, lab: 'SEM CAVEIRA', val: 'COMA', at: na(10, 'comer') }], max: 340 }, { frase: 'VOCÊ ARRISCARIA UM?', cor: B, fs: 40, at: na(10, 'Você') }]);
  },
};
