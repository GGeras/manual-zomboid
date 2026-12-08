---
tema: ferraria
status: validado
atualizado: 2026-12-08
---
# Ferraria — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

Nomes (PTBR oficial): habilidade **Ferraria**, **Forja Primitiva / Forja Simples / Forja Avançada**, **Poço de Carvão**, **Carvão Vegetal**, **Sucata de Ferro / Sucata de Aço**, **Pedaço de Ferro / Pedaço de Aço**, **Barra de Ferro**, **Quarto de Barra de Ferro**, **Bloco de Ferro**, **Pinça de Ferreiro**, **Pinça Simples de Madeira**, **Martelo de Garra**, **Marreta Pequena**, **Bigorna de Pedra**, **Bigorna de Ferreiro**, **Bloco de Pedra**, **Pedra**, **Tronco**, **Balde de Madeira**, **Fole Grande**, **Conhecimento em Ferraria**, **Ferreiro**. Não prometer quantidade de saída fora da tabela (o resultado de algumas receitas depende do metal da entrada).

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| fer-forjas | Há três forjas: Primitiva, Simples e Avançada. Cada uma faz as receitas das anteriores ("Forja Primitiva ou melhor", "Forja Simples ou melhor"); a Avançada é a dos trabalhos mais avançados, com armaduras, lâminas e cabeças de ferramentas de metal | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated/entities/blacksmith/workstations/entity_forge_i/ii/iii.txt (CraftBench Recipes = PrimitiveForge; PrimitiveForge;Forge; PrimitiveForge;Forge;AdvancedForge) + PTBR IG_UI IGUI_CraftingWindow_* e Tooltip_craft_forgeI/II/IIIDesc | 40 |
| fer-forja-primitiva | A Forja Primitiva se constrói com 10 Pedras e 1 Bigorna de Pedra (mais concreto); serve "para os trabalhos mais simples de forja" | B42.22 | arquivos do jogo B42.22 do Jose: entity_forge_i.txt (item 10 Base.Stone2, Base.StoneAnvil, tag concrete) + PTBR Tooltip_craft_forgeIDesc | 40 |
| fer-forja-simples | A Forja Simples se constrói com 30 Blocos de Pedra, 1 Bigorna de Ferreiro, 1 Balde de Madeira, 1 Tronco e concreto, com colher de pedreiro; a Avançada leva tudo isso e mais 1 Fole Grande | B42.22 | arquivos do jogo B42.22 do Jose: entity_forge_ii.txt e entity_forge_iii.txt (Base.StoneBlock, Base.BlacksmithAnvil, Base.BucketLargeWood, Base.Log, Base.LargeBellows) + nomes em ItemName | 40 |
| fer-receitas-forja | Na pasta de ferraria do jogo, 58 receitas pedem a Forja Primitiva, 56 a Simples e 25 a Avançada | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated/entities/blacksmith/craftRecipes/*.txt (contagem de Tags = PrimitiveForge / Forge / AdvancedForge) | 40 |
| fer-carvao | O Carvão Vegetal sai do Poço de Carvão ("uma pilha em chamas usada para queimar Troncos"): 2 Troncos viram 12 Carvões Vegetais. O poço se faz com uma ferramenta de cavar | B42.22 | arquivos do jogo B42.22 do Jose: recipes_blacksmith_woodcharcoal.txt (MakeWoodCharcoal: item 2 Base.Log → 12 Base.CharcoalCrafted) + entity_charcoal_pit.txt (tag diggrave) + PTBR Tooltip_craft_charcoalPitDesc | 40 |
| fer-sucata-pedaco | Sucata de Ferro vira Pedaço de Ferro (e Sucata de Aço vira Pedaço de Aço) na forja: 2 Carvões, a sucata, martelo e Pinça de Ferreiro; Ferraria 0 | B42.22 | arquivos do jogo B42.22 do Jose: recipes_blacksmith_bar.txt (ForgeScrapIntoChunk: Blacksmith:0, item 2 tags[base:charcoal], martelo mode:keep, tags[base:tongs] mode:keep) | 40 |
| fer-pedacos-barra | 4 Pedaços de Ferro e 4 Carvões, com martelo e Pinça de Ferreiro, fazem 1 Barra de Ferro; Ferraria 0 e a receita dá 10 de experiência | B42.22 | arquivos do jogo B42.22 do Jose: recipes_blacksmith_bar.txt (Forge_Bar_From_Chunk: time 500, Blacksmith:0, xpAward Blacksmith:10, item 4 carvão, item 4 pedaços) | 40 |
| fer-quartos | Para um metal menor: 1 Pedaço e 1 Carvão fazem 1 Quarto de Barra; 2 Pedaços e 2 Carvões fazem 1 Meia Barra. Aqui basta a Pinça Simples de Madeira | B42.22 | arquivos do jogo B42.22 do Jose: recipes_blacksmith_bar.txt (Forge_Bar_Quarter_From_Chunk, Forge_Bar_Half: tags[base:crudetongs / base:tongs]) + items/normal.txt (CrudeWoodenTongs tag crudetongs; Tongs tag tongs) | 40 |
| fer-pinca-madeira | A Pinça Simples de Madeira (tag crudetongs) serve só nas receitas de quarto e meia barra; Sucata → Pedaço e Pedaços → Barra pedem a Pinça de Ferreiro | B42.22 | arquivos do jogo B42.22 do Jose: items/normal.txt (CrudeWoodenTongs: Tags base:crudetongs) + recipes_blacksmith_bar.txt (ForgeScrapIntoChunk e Forge_Bar_From_Chunk exigem base:tongs) | 40 |
| fer-bloco | 4 Pedaços de Ferro e 2 Carvões fazem 1 Bloco de Ferro; Ferraria 0 | B42.22 | arquivos do jogo B42.22 do Jose: recipes_blacksmith_bar.txt (Forge_Block_From_Chunk: item 4 pedaços, item 2 carvão, Blacksmith:0) | 40 |
| fer-pinca-fazer | A Pinça de Ferreiro se forja: Ferraria 1 (a receita precisa ser aprendida e o jogo ensina sozinho no nível 3), 3 Carvões e 2 Quartos de Barra, com martelo; dá 25 de experiência | B42.22 | arquivos do jogo B42.22 do Jose: recipes_blacksmith_tools.txt (Forge_Tongs: Blacksmith:1, NeedToBeLearn, AutoLearnAll Blacksmith:3, xpAward Blacksmith:25, item 3 carvão, item 2 tags[base:barstockquarter]) | 40 |
| fer-chapa | Chapa de Aço: Ferraria 4 (aprende sozinho no 6), 1 Bloco de Aço, martelo de bola, pinça, cinzel e carvão; dá 45 de experiência. A Chapa Pequena de Aço pede 1 Pedaço de Aço, mesmo nível, e é a entrada das armaduras forjadas (ex.: Forge_Body_Armor leva 8 Chapas de Aço - Pequenas) | B42.22 | arquivos do jogo B42.22 do Jose: referencias/dados-do-jogo/receitas.md (Forge_Steel_Sheet, Forge_Small_Steel_Sheet: Blacksmith:4, aprender sozinho Blacksmith:6, XP 45) | 40, 42 |
| fer-livros | Os livros de Ferraria vão de I a V e cobrem do nível 1 ao 9 (I: "Práticas Elementares de Forja", V: "A Enciclopédia Completa da Metalurgia") | B42.22 | arquivos do jogo B42.22 do Jose: referencias/dados-do-jogo/livros-e-revistas.md (Base.BookBlacksmith1–5: a partir dos níveis 1, 3, 5, 7, 9) | 40 |
| fer-xp | Ferraria 10 pede 32.775 de experiência no total | B42.22 | arquivos do jogo B42.22 do Jose: referencias/dados-do-jogo/xp-por-nivel.md (jar PerkFactory, linha Ferraria) | 40 |
| fer-traco | O traço "Conhecimento em Ferraria" custa 6 pontos, dá Ferraria +2 e Manutenção +1 e "pode usar uma bigorna para criar itens de metal". A profissão Ferreiro dá Ferraria +4 | B42.22 | arquivos do jogo B42.22 do Jose: referencias/dados-do-jogo/tracos.md (base:blacksmith) e profissoes.md (base:smither) | 40 |

## Reserva / dúvida (não usar em vídeo)
- A Pinça Simples de Madeira tem a marca `breakonsmithing`: indica que quebra ao forjar, mas o efeito exato (desgaste ou quebra) não foi lido no jar. Não afirmar.
- Ferro → aço: o aço sai do ferro derretido no Cadinho Grande de Cerâmica com Carvão Coque e Calcário (`ExtractSteel*`, `CastSteel*`). Depende da cerâmica: fica para o EP41.
- A Bigorna de Ferreiro também se funde (`CastBlacksmithAnvil`: molde cerâmico, 10 Carvões, 32 cadinhos com ferro): idem EP41.
- De onde vem o primeiro item de ferro (sucata, minério, Lupa de Ferro) e onde se acha a Pinça de Ferreiro no mapa: sem fato validado.
- Armaduras (Ferraria 6+, Costura 3+): EP42.
- Tempos de receita (`time`) estão em unidades do jogo, não em minutos: não afirmar.
