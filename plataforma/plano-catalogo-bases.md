# Plano: catálogo com todos os itens "base" do jogo (texturas + 3D para a Sandbox)

Revisado com as decisões do Jose (12/12, seção 4). Nada daqui foi executado ainda.
Prioridade sempre pelo **uso real no jogo**: quanto o mapa usa cada sprite e quanto cada item aparece no loot. O genérico entra antes do específico.

## 1. Onde estamos (medido em 12/12)
| medida | hoje | fonte |
|---|---|---|
| Itens do catálogo | 6.218 (todos "a revisar") | `catalogo.py --resumo` |
| Texturas | 150 (8 peças por folha) | `texturas.js` |
| **Uso do mapa coberto** | **31,8 %** dos ladrilhos colocados (5.814 de 25.957 sprites) | `.lotheader` de Muldraugh (4.065 células) × catálogo |
| Móveis do jogo (tipos "Group + Custom") | 869 de 1.174 tipos com ao menos 1 sprite | `newtiledefinitions` (IsMoveAble) |
| Itens 3D (modelo de chão) | 3.859 itens com malha; faltam 491 modelos únicos (424 aparecem no loot) | `itens.json` × `onde-encontrar.json` |
| Sons | 212 de 3.595 eventos | `sons.json` |

### Achados que mudam a ordem
1. **A Sandbox não usa as 150 texturas.** Piso e parede vêm só das paletas (`paletas.js`: 32 pisos, 29 paredes). Aprovar textura hoje não muda nada na Sandbox.
2. **O `grupos.json` da Sandbox está atrasado**: tem 1.716 objetos, e o catálogo tem 3.107. O `catalogo.py --gerar` regera o arquivo, mas a versão nova não foi commitada.
3. **Faltam famílias inteiras muito usadas no mapa**: cobertura do chão (`vegetation_groundcover_01`), árvores do mapa (`vegetation_trees_01`), corrimão (`fixtures_railings_01`), poste de luz (`electricity_pylon`), batente de porta (`fixtures_doors_frames_01`), pedras (`boulders`), trailer (`location_trailer_01`), detalhe de parede (`walls_detailing_01`).
4. **Cerca de 90 pisos com nome oficial** (Moveables: "Oakwood Floor", "Beige Tiles", "Blue Carpet"…) ainda não estão no catálogo. São a base certa de piso para a Sandbox, porque já vêm com o nome do jogo.
5. **Item 3D**: poucos modelos cobrem muita coisa. Livro, revista, folha e jornal (cerca de 10 modelos) cobrem mais de 1.000 itens. Roupa no chão (`*_Ground`, cerca de 80 modelos) cobre quase todas as 481 roupas.

## 2. Ondas (ordem proposta)

### Onda 0 — ligar o que já existe (custo baixo, sem item novo) — FEITA 12/12
Resultado: `cobertura_catalogo.py` criado (mapa 47,4 % contando as direções dos móveis, loot 64,1 %); 19 chãos + 16 paredes das texturas aprovadas na Sandbox; emendas de piso/parede conferidas e as dos móveis corrigidas (`moveis3d.py --reacabar`); `grupos.json` já estava em dia na main.
- Script `ferramentas/cobertura_catalogo.py`: mede o uso do mapa coberto por família e o loot coberto por item, e gera a lista de prioridade. Vira o número de acompanhamento deste plano.
- **Todo elemento aprovado alimenta os dois estilos de vídeo, 2D e 3D** (decisão 1): texturas aprovadas viram piso e parede na Sandbox (`tiles_bases.py` lê `texturas.js` aprovado → `paletas.js`), e o que tem 3D vale para a Sandbox e para os takes.
- Commitar o `grupos.json` regerado e rodar `sandbox_modelos.py`.

### Onda 1 — chão e parede base (Sandbox monta qualquer casa)
| o quê | origem | itens aprox. |
|---|---|---|
| Pisos com nome oficial (madeiras, ladrilhos, carpetes, pisos de loja) | Moveables / `floors_*` | 90 |
| Paredes: **um item por folha** (decisão 2); completar as folhas que faltam e as peças principais de cada uma | `walls_*` | 30 |
| Cobertura do chão e blends completos (grama, terra, asfalto: hoje a parte coberta é pequena) | `vegetation_groundcover_01`, `blends_*` | 20 |
| Batentes, corrimão, escada completa, detalhe de parede | `fixtures_doors_frames_01`, `fixtures_railings_01`, `fixtures_stairs_01`, `walls_detailing_*` | 30 |

### Onda 2 — os móveis mais colocados no mapa (3D em caixa com sprite, regra 14)
Completar as famílias que lideram o uso e ainda têm muita peça faltando: cama (`furniture_bedding_01`), mesa, cadeira e sofá (`furniture_tables_*`, `furniture_seating_*`), armário e prateleira (`furniture_storage_*`, `furniture_shelving_01`), balcão e pia (`fixtures_counters_01`, `fixtures_sinks_01`), banheiro (`fixtures_bathroom_01`), eletrodoméstico (`appliances_*`), luminárias (`lighting_*`), cortina (`fixtures_windows_curtains_01`), escritório (`location_business_office_generic_01`). Em cada família: primeiro as 4 direções do item mais usado, depois as variantes.

### Onda 3 — rua e exterior genéricos
Cerca (`fencing_01`), poste e fiação (`electricity_pylon`), pedras, cerca viva, plantas e canteiro, cone, barreira, caixa de correio, parquímetro, orelhão, placa de pare e nome de rua, bandeira, feno, varal, banco de praça (`location_community_park_01`), decoração de rua (`street_decoration_01`), trilho (`industry_railroad_*`), árvores do mapa (`vegetation_trees_01`, conferir com as 11 `vegetacao.arvore_*`).

### Onda 4 — itens 3D mais achados (loot); roupa no chão por último dentro dela (decisão 3)
Por peso de spawn (`onde-encontrar.json`), modelo único por vez:
1. Papel e leitura: `Novel1`, `BookClosedGround`, `MagazineGround`, `Paperwork1`, `BookClosedTINT`, `SheetOfPaper`, `Newspaper_Ground`, `ComicBookGround`, `MenuCard`, `Receipt`, `Notepad`, `Brochure`.
2. Roupa no chão: `TShirt_Ground`, `Trousers_Ground`, `Shirt_Ground`, `Boots_Ground`, `Shoes_Ground`, `Gloves_Ground`, `Socks_*`, `Apron_Ground`, `BoilerSuit_Ground` e as demais `*_Ground` (cerca de 80).
3. Proteção, acessório e jardinagem (73 + 87 + 52 modelos).

### Onda 5 — específico (depois das bases, sem pressa)
Sobreposições (sujeira, sangue, grafite, rachadura) e sons por uso nos episódios.
Letreiros, placas de loja, pôsteres, avisos e neon (decisão 4): sem prioridade; entram poucos, um por tipo, sem catalogar variantes sem peso.
**Fica fora:** decoração de parede por loja e marca, quando não servir a nicho nenhum (`canal/cenarios-nichos.json`).

## 3. Regras de cada onda
- Malha e textura do jogo (regra 14); sem malha, caixa 3D com o sprite.
- Uma onda = uma branch e um PR. `catalogo.py --gerar`, `validar.py` com 0 erro(s), prévias pelo `catalogo.bat` (conferir 2 ou 3 quadros antes do lote).
- Itens novos entram "a revisar". A Sandbox só mostra o que tem 3D ou paleta.
- Meta medida pelo `cobertura_catalogo.py` (3D primeiro em toda onda): Onda 1 + 2 → cerca de 70 % do uso do mapa; Onda 3 → cerca de 85 %.

## 4. Decisões do Jose (12/12)
1. **Todos os elementos** servem aos dois estilos de vídeo, 2D e 3D. **Prioridade sempre 3D**, porque o 3D serve aos dois.
2. Parede (e textura): **um item por folha**, cada coisa bem separada.
3. Roupa no chão entra como objeto, mas depois do resto (fim da Onda 4).
4. Letreiros e pôsteres: sem prioridade; poucos, sem estender com variantes sem importância.
