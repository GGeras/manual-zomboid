// VÍDEO LONGO — MODELO (3 tomadas, 1 modal, ~15 s). Serve de prova do caminho e de ponto de partida: python longo/novo.py <id>.
// Aqui só entram DADOS; o motor é longo/motor.js (todos os campos de video() estão em longo/README.md).
import { video, poe, fica, vai, COR } from './longo/motor.js';

const { V: Verde, R: Vermelho, B: Azul } = COR;   // cor da modal: verde ✓ · vermelho ✕ · B (dica) · A (atenção)

// uma tomada por fala, na ordem das falas (audio/longo-modelo/falas.json)
// l mapa · h hora · a ator (fica/vai) · c câmera [[rumo°, altura°, distância], [fim]] · al alvo · p objetos em cena · n linhas da modal [ícone, rótulo, valor, cor, momento 0..1]
const TOM = [
  { l: 'horta', h: 8, a: fica([22, 28.15], Math.PI, 's_dig_trowel', { mao: 'pa' }), c: [[22, 24, 4.4], [44, 20, 3.5]], al: ['a', .45], p: ['boa'], n: [['Item_Potato', 'PLANTA', 'A própria batata', Verde, .5]] },
  { l: 'horta', h: 8.4, c: [[14, 44, 2.2], [40, 36, 1.7]], al: [[22.62, .1, 28.2]], p: ['boa', 'podre'] },
  { l: 'horta', h: 9, a: vai([19.2, 28.1], [21.4, 28.1], { clip: 's_lootlow', ry: Math.PI }), c: [[50, 32, 6.4], [36, 30, 5]], al: ['a', .5], p: ['boa'] },
];

await video({
  id: 'modelo',
  lugares: { horta: 500 },                                  // posição de cada mapa no mundo (afaste uns dos outros: 200)
  mapas: [{ nome: 'horta' }],                               // assets/sandbox/<nome>.cena.json
  itens: ['potato_ground', 'potato_groundrotten'],          // malhas do jogo usadas
  monta() {                                                 // objetos do cenário: poe(chave, malha, mapa, i, j)
    poe('boa', 'potato_ground', 'horta', 22.3, 28.2);
    poe('podre', 'potato_groundrotten', 'horta', 22.95, 28.25, { ry: .8 });
  },
  tomadas: TOM,
  capitulos: [['A BATATA', 'Item_Potato']],                 // [nome, ícone] por capítulo (0 = abertura)
});
