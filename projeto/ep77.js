// EP 77 — Dormir no chão — cenas 3D. Esqueleto do novo_ep.py: já começa com o cenário base (chão, mato que balança, árvores ao fundo,
// ação no meio limpo) e a luz de dia forte. Trocar o lugar e as tomadas pelos da decupagem (ep77.tomadas.json).
import { THREE, PZ, S, scene, U, lamps } from './engine.js';
import { camOn, sombras, umaLuz, cenarioBase, PISO } from './cenarios.js';
import { cena } from './tiles.js';
import { cabeca } from './firme.js';
import { rodar, prepara, seq, hora, luz, cenario, sm, PLANO } from './tomada.js';
// golpe e sentar: acao(lf, de, ate, { contatos: [q] }) na tomada (sem close nem troca ali); antes de andar até um lugar: marcar(lf, de, ate, destino)
import { acao, marcar } from './edicao.js';
const { lerp } = U;
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_lootmid', 's_thumbsup');

// ---------- lugar ----------
const C = cena(500, 500);
C.chao(PISO.terra, -1, -1, 1, 1, { seed: 3, y: .002 });   // onde ele pisa
cenarioBase(C, [-3, -3, 3, 3], { seed: 7, pontos: [[0, 0], [.8, 0], [1.6, 0]] });   // pontos = onde há ação
umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g);
cenario(C.G); luz({ estacao: 'verão', sol: .72, solForte: true, ganho: 1.25 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });
(window.__MAPAS ??= []).push({ C, lugar: null, clima: '' });
const P = (i, j) => new THREE.Vector3(500 + i, 0, 500 + j);

// ---------- tomadas ----------
// no mesmo lugar (≤ 1,5 m) a tomada seguinte começa onde a anterior acabou: escrever a posição igual, senão o kit desloca o corpo
const FRENTE = Math.PI / 4;
const PARADO = [0, 's_idle', { loop: true }];
const TOMADAS = [
  (lf, f, len, c) => { hora(15, 15.05); seq(lf, f, P(0, 0), FRENTE, [PARADO]); camOn(c, 500, 500, PLANO.medio, .46); },
  (lf, f, len, c) => { hora(15.1, 15.15); const p = P(0, 0).lerp(P(1.6, 0), lf / len); seq(lf, f, p, Math.PI / 2, [[0, 's_walk', { loop: true, vel: .8 }]]); camOn(c, p.x, p.z, PLANO.aberto * 1.4, .46); },
  // fecho: ação, polegar e a câmera volta ao enquadramento do 1º quadro (loop, G6). A ação de mãos à frente também calibra o lado do corpo no saltos
  (lf, f, len, c) => { hora(15.2, 15.25); seq(lf, f, P(1.6, 0), lerp(Math.PI / 2, FRENTE, sm(lf / 16)), [PARADO, [20, 's_lootmid'], [70, 's_thumbsup']]); camOn(c, 501.6, 500, lerp(PLANO.fechado * 1.25, PLANO.medio, sm(lf / (len - 8))), .46); },
];
// cabeça um pouco erguida (o idle do jogo olha o chão: rosto escondido); o motor esconde o cenário a cada quadro: a tomada mostra
rodar(TOMADAS.map(fn => (lf, f, len, c) => { C.show(); cabeca([{ de: -99, ate: 9999, cima: 6 }], lf); fn(lf, f, len, c); }));
