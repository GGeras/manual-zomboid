---
ep: 43
tema: Mochila
responsavel: bruno
status: aprovado
nicho: Interior da casa
build: B42.22
fatos: [moc-exemplo-20, carga-equipada, moc-peso-equipada, moc-tabela, moc-cheia, moc-lentidao, moc-armacao-receita, moc-armacao-aprender, moc-extras, moc-espacos, armcc-velocidade, moc-organizado]
video: final (11/12): voz real ElevenLabs (105 s), tempos em projeto/audio/n43.tempos.txt, capa v5 (grupo EQUIPAMENTO); prévia aprovada (Bruno confirmou o ok, 11/12)
---

# EP 43 — Mochila · ROTEIRO v1 (rascunho, 11/12/2026)

**Arco:** "Equipamento certo" (EP43 mochila → EP44 roupa → EP45 arma), plano em `rascunho/plano-ep43-45.md`.
**Ideia-guia:** não existe a melhor mochila; existe a melhor para o que você faz: aliviar, carregar ou começar.
**Gancho:** perda concreta (`moc-exemplo-20` + `carga-equipada`): a mesma carga pesa 3,6 nas costas e 20 guardada no inventário.
**Números:** só de `info-validada/mochila.md`, `carga.md` e `armcc-velocidade`.
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `casaDentro()` (aprovado), cômodo da frente: mesa grande com as mochilas abertas, porta de saída ao fundo. **Luz:** `interior-tarde` (facho da janela sobre a mesa).
**Estrutura:** gancho (0–1) · base: como o peso conta (2–3) · as duas campeãs e a troca (4–8) · fazer a de Armação (9–10) · a do meio (11) · espaço no corpo (12–14) · saco na mão (15) · Organizado (16) · fecho (17).

## Narração

| # | lugar / take | fala | fato |
|---|---|---|---|
| 0 | abertura padrão; corte para a mesa: pilha de latas, garrafas e curativos ao lado da Mochila Militar | Vinte de peso. Na mochila nas costas, pesam três vírgula seis. | moc-exemplo-20 |
| 1 | mesma pilha; personagem abre o inventário, mochila guardada dentro; chip "20" vermelho | Com a mochila guardada no inventário, pesam vinte. | moc-exemplo-20, carga-equipada |
| 2 | personagem veste a mochila; chip "equipada ✓"; depois segura um saco na mão, chip "✓" | Mochila só alivia equipada: vestida, ou segurada na mão. | moc-peso-equipada |
| 3 | cartão com a conta: barra do conteúdo encolhendo + mochila "× 0,3" | O jogo tira a redução do que vai dentro, e a mochila em si pesa só trinta por cento. | moc-peso-equipada |
| 4 | mesa: Mochila Militar aberta, chips 28 · 85% | Mochila Militar: cabe vinte e oito e reduz oitenta e cinco por cento. A que mais alivia. | moc-tabela |
| 5 | mesa: Mochila Grande com Armação ao lado, chips 35 · 75% | Mochila Grande com Armação: cabe trinta e cinco. A que mais carrega. | moc-tabela |
| 6 | as duas cheias na balança da tela: 4,8 × 9,95 | Só que, cheia, a de Armação pesa mais que o dobro da Militar no corpo. | moc-cheia |
| 7 | personagem andando com cada uma; barra de velocidade sem escala, mais curta com a Militar cheia | Toda mochila te deixa mais lento, e mais ainda quando está cheia. | moc-lentidao |
| 8 | mesma barra: a de Armação perde menos | Nisso, a de Armação pesa menos que a Militar. É a troca. | moc-lentidao, moc-tabela |
| 9 | bancada da casa: tábuas, pregos, martelo e serra → Armação Grande de Mochila; depois couros, tiras e linha | Ela você mesmo faz: Carpintaria seis para a armação; Costura sete para montar, com dois couros grandes, oito tiras de couro e oito linhas grossas. | moc-armacao-receita |
| 10 | três cartões: Alfaiate · Costureiro · Revista: Exploradores Alpinos; botão "Pesquisar Receita" | A receita precisa ser aprendida: Alfaiate e Costureiro já começam sabendo. Ou a revista Exploradores Alpinos, ou Pesquisar Receita numa armação. | moc-armacao-aprender |
| 11 | mesa: Mochila Grande de Trilha, chips 22 · 80%; balança 4,85 × 4,8 | No meio, a Mochila Grande de Trilha: vinte e dois e oitenta por cento. Cheia, pesa quase o mesmo que a Militar, levando seis a menos. | moc-tabela, moc-cheia |
| 12 | personagem veste por cima: Bornal de Couro na transversal, Colete de Carga no peito | E não são só as costas. Dá para somar uma bolsa transversal, um colete no peito e as duas mãos. | moc-espacos |
| 13 | chips nos itens: Bornal 13 · 65% / Colete 5 · 85% | Bornal de Couro: treze. Colete de Carga: cinco, reduzindo oitenta e cinco. | moc-extras |
| 14 | cartões com ✗: colete × pochete, colete × Casaco de Couro, colete × Jaqueta Acolchoada, mochila × ombreira | Só que o colete não vai com pochete, Casaco de Couro nem Jaqueta Acolchoada. E mochila não vai com ombreira. | moc-espacos |
| 15 | porta da casa: Saco de Lixo cheio no chão; personagem pega na mão; chip 20 · 50%; chip "golpe −5%" | Saco de Lixo na mão: cabe vinte e reduz cinquenta. Bom para a volta do saque, mas com ele na outra mão você bate cinco por cento mais devagar. | moc-extras, armcc-velocidade |
| 16 | cartão do traço Organizado; chip da Militar 28 → 36; Desorganizado em vermelho | Com o traço Organizado, tudo cabe trinta por cento a mais: a Militar vai a trinta e seis, mais que a de Armação. Desorganizado: trinta por cento a menos. | moc-organizado |
| 17 | as três mochilas lado a lado na mesa, personagem com a Militar nas costas | Militar para aliviar, Armação para carregar, Trilha Grande no meio. Qual vai nas suas costas? Comenta. | — |

## Cenário e catálogo (itens apoiados, nunca flutuando)
- **Mesa grande** (`movel.furniture_tables_high_01_8`, aprovado; variantes `furniture_tables_high_01_*` a revisar): Mochila Militar (`objeto.bag_alice`), Mochila Grande de Trilha (`objeto.bag_bighiking`), Mochila de Trilha (`objeto.bag_hiking`) **deitadas e abertas**, com latas, garrafas e curativos espalhados no tampo saindo delas.
- **Chão perto da porta:** Saco de Lixo cheio (`objeto.garbagebag_ground`), Saco de Juta (`objeto.bag_gunny_ground`).
- **Bancada** (`movel.fixtures_counters_01_26/45`): Bornal de Couro (`objeto.satchel_leather_ground`), Colete de Carga (`objeto.chestrig_ground`), Mochila Pequena de Couro (`objeto.crudeleatherbag_ground`); couro esticado (`movel.crafted_05_132`) encostado.
- **Prateleira** (`movel.furniture_shelving_01_40`): Bolsa de Viagem (`objeto.bag_duffel`), Mochila Pequena (`objeto.bag_school`).
- **Vestida:** `modelo.M_hikingbag` (aprovado) para a cena 7; **criar** (malha + textura do jogo): Mochila Militar vestida, Mochila Grande com Armação (chão e vestida), Armação Grande de Mochila, Bornal vestido, Colete de Carga vestido.
- **Sons:** `som.itens_e_comida_pz_openbag_wav`, `som.itens_e_comida_pz_putinbag_wav` (a revisar).
- **Personagem:** `PZ.SOBREVIVENTE` (jaqueta verde, camiseta clara, jeans, bota e mochila marrom); troca só a mochila.

## Pendências
- Telas: inventário e cartão de traço sem print da B42 → chip/ícone (regra 4.1).
- Voz provisória (Piper) → prévia pelo `ferramentas\previa.bat 43`.
