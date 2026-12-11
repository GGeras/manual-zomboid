// texturas.js — TEXTURAS DE CENÁRIO do jogo (categoria 'textura' do catálogo, revisão 07/12, regra 14).
// Um item por tipo de ladrilho do jogo que o projeto tem em assets/tiles (11/12: sem os que os cenario.base_* de paletas.js já cobrem) (extraídos dos .pack com pipeline/pz/unpack.py e extrair_cenario.py):
// pisos interior/exterior, paredes exterior/interior, telhados (topo e águas), empenas, grama/terra/areia/argila, água, neve e estrada.
// p + ids = nomes dos sprites do jogo (arquivo assets/tiles/<p><id>.png). tipo: 'chao' = ladrilho deitado (prévia: o ladrilho repetido num plano);
// 'parede' / 'telhado' = desenho em pé (prévia: as peças lado a lado, como o jogo desenha). fonte = de onde vem o nome do grupo no jogo.
// Uma linha por item (o catalogo.py lê com regex: não quebrar a linha). Lugar novo usa daqui ou de cenarios.js PISO.
export const TEXTURAS = {
  areia: { nome: 'Areia', grupo: 'grama/terra/areia/argila', tipo: 'chao', p: 'blends_natural_01_', ids: [0, 5, 6, 7], fonte: 'media/lua/server/WorldGen/features/ground (sand)' },
  grama_media: { nome: 'Grama média', grupo: 'grama/terra/areia/argila', tipo: 'chao', p: 'blends_natural_01_', ids: [32, 37, 38, 39], fonte: 'WorldGen/features/ground (medium_grass)' },
  grama_clara: { nome: 'Grama clara', grupo: 'grama/terra/areia/argila', tipo: 'chao', p: 'blends_natural_01_', ids: [48, 53, 54, 55], fonte: 'WorldGen/features/ground (light_grass)' },
  terra_grama: { nome: 'Terra com grama', grupo: 'grama/terra/areia/argila', tipo: 'chao', p: 'blends_natural_01_', ids: [80, 85, 86, 87], fonte: 'WorldGen/features/ground (dirt_grass)' },
  argila: { nome: 'Argila', grupo: 'grama/terra/areia/argila', tipo: 'chao', p: 'blends_natural_01_', ids: [96, 101, 102, 103], fonte: 'WorldGen/features/ground (clay)' },
  grama_overlay: { nome: 'Capim por cima do chão', grupo: 'grama/terra/areia/argila', tipo: 'chao', p: 'blends_grassoverlays_01_', ids: [8, 9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 21], fonte: 'Tiles2x.floor.pack' },
  folhas_chao: { nome: 'Folhas no chão', grupo: 'grama/terra/areia/argila', tipo: 'chao', p: 'd_floorleaves_1_', ids: [0, 1, 2, 4, 5, 6, 8, 9], fonte: 'Tiles2x.pack' },
  agua: { nome: 'Água', grupo: 'água', tipo: 'chao', p: 'blends_natural_02_', ids: [0, 5, 6, 7], fonte: 'WorldGen/features/ground/water.lua' },
  neve_grama: { nome: 'Neve sobre a grama', grupo: 'neve', tipo: 'chao', p: 'e_newgrassbase_snow_1_', ids: [16, 21, 22, 23], fonte: 'Tiles2x.floor.pack' },
  neve_chao: { nome: 'Neve no chão', grupo: 'neve', tipo: 'chao', p: 'e_newsnow_ground_1_', ids: [40, 41, 42, 43, 44, 45, 46, 47], fonte: 'FBORenderSnow (projectzomboid.jar)' },
  neve_telhado: { nome: 'Neve no telhado', grupo: 'neve', tipo: 'telhado', p: 'e_roof_snow_1_', ids: [0, 1, 2, 3, 4, 5, 22, 23], fonte: 'Tiles2x.pack / Tiles2x.floor.pack' },
  estrada_borda: { nome: 'Borda do asfalto', grupo: 'estrada', tipo: 'chao', p: 'blends_street_01_', ids: [0, 5], fonte: 'Tiles2x.floor.pack' },
  piso_natural: { nome: 'Piso exterior natural', grupo: 'piso exterior', tipo: 'chao', p: 'floors_exterior_natural_01_', ids: [8, 9, 10, 11, 16, 17], fonte: 'Tiles2x.floor.pack' },
  piso_queimado: { nome: 'Piso queimado', grupo: 'piso exterior', tipo: 'chao', p: 'floors_burnt_01_', ids: [1, 2, 8, 13, 14, 15], fonte: 'Tiles2x.floor.pack' },
  piso_carpete: { nome: 'Carpete', grupo: 'piso interior', tipo: 'chao', p: 'floors_interior_carpet_01_', ids: [32, 34, 36, 37], fonte: 'Tiles2x.floor.pack' },
  tapetes: { nome: 'Tapetes', grupo: 'piso interior', tipo: 'chao', p: 'floors_rugs_01_', ids: [0, 1, 2, 3, 4, 5, 6, 7, 60], fonte: 'Tiles2x.pack' },
  parede_madeira: { nome: 'Muro de tábuas', grupo: 'parede exterior', tipo: 'parede', p: 'walls_exterior_wooden_01_', ids: [0, 1, 2, 24, 25, 26], fonte: 'Tiles2x.pack' },
  parede_toras: { nome: 'Parede de toras', grupo: 'parede exterior', tipo: 'parede', p: 'walls_logs_', ids: [0, 1, 2, 8, 9, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29], fonte: 'Tiles2x.pack' },
  parede_comercial_01: { nome: 'Parede comercial (01)', grupo: 'parede exterior', tipo: 'parede', p: 'walls_commercial_01_', ids: [1, 17, 33, 65, 81], fonte: 'Tiles2x.pack' },
  parede_comercial_03: { nome: 'Parede comercial (03)', grupo: 'parede exterior', tipo: 'parede', p: 'walls_commercial_03_', ids: [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84, 88, 92], fonte: 'Tiles2x.pack (1 a cada 4 das 96 peças do repo)' },
  parede_banheiro: { nome: 'Parede de banheiro', grupo: 'parede interior', tipo: 'parede', p: 'walls_interior_bathroom_01_', ids: [0, 1, 2, 32, 33, 34], fonte: 'Tiles2x.pack' },
  empena: { nome: 'Empena do telhado (siding e tijolo)', grupo: 'telhado', tipo: 'parede', p: 'walls_exterior_roofs_01_', ids: [0, 1, 2, 3, 4, 5, 8, 9, 10, 11, 72, 73, 74, 75, 76, 77, 80, 81, 82, 83], fonte: 'Tiles2x.pack' },
  telhado_01: { nome: 'Telhado roofs_01', grupo: 'telhado', tipo: 'telhado', p: 'roofs_01_', ids: [0, 1, 2, 3, 4, 5, 22, 23, 32, 33, 34, 35, 36, 37, 54, 55], fonte: 'Tiles2x.pack (águas) / Tiles2x.floor.pack (topo plano)' },
  telhado_02: { nome: 'Telhado roofs_02', grupo: 'telhado', tipo: 'telhado', p: 'roofs_02_', ids: [0, 1, 2, 3, 4, 5, 22, 23, 32, 33, 34, 35, 36, 37, 54, 55], fonte: 'Tiles2x.pack (águas) / Tiles2x.floor.pack (topo plano)' },
  telhado_03: { nome: 'Telhado roofs_03', grupo: 'telhado', tipo: 'telhado', p: 'roofs_03_', ids: [0, 1, 2, 3, 4, 5, 22, 23, 32, 33, 34, 35, 36, 37, 54, 55], fonte: 'Tiles2x.pack (águas) / Tiles2x.floor.pack (topo plano)' },
  telhado_04: { nome: 'Telhado roofs_04', grupo: 'telhado', tipo: 'telhado', p: 'roofs_04_', ids: [0, 1, 2, 3, 4, 5, 22, 23, 32, 33, 34, 35, 36, 37, 54, 55], fonte: 'Tiles2x.pack (águas) / Tiles2x.floor.pack (topo plano)' },
  telhado_05: { nome: 'Telhado roofs_05', grupo: 'telhado', tipo: 'telhado', p: 'roofs_05_', ids: [0, 1, 2, 3, 4, 5, 22, 23, 32, 33, 34, 35, 36, 37, 54, 55], fonte: 'Tiles2x.pack (águas) / Tiles2x.floor.pack (topo plano)' },
  telhado_raso: { nome: 'Telhado raso', grupo: 'telhado', tipo: 'telhado', p: 'roofs_shallow_01_', ids: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23], fonte: 'Tiles2x.pack' },
};
export const spritesDe = t => t.ids.map(i => t.p + i);
