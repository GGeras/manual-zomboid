# Lugares de gravação

Regra do Jose (27/11/2026). Vale para todo episódio.

## Regra
- Cada lugar é fixo e reaproveitado. Repetiu tema: **mesmo lugar, melhorado**. Nunca trocar o visual para variar.
- Meta: ficar o mais parecido possível com o jogo.
- É um processo: o lugar evolui episódio a episódio.
- Aprovado pelo Jose = **TRAVADO. Nunca trocar.**

## Como melhorar
- Referência: pasta `media` do jogo ou print do Jose. Sem referência, o detalhe não entra.
- Sprites e modelos originais. Forma genérica é a primeira a sair.
- Um lugar = uma função em `projeto/cenarios.js`. Não alterar código de episódio publicado.
- Mudou o lugar: atualizar o registro (episódio e o que entrou).
- Detalhe pedido pelo Jose vira **herança**: entra abaixo na mesma entrega e já vem ligado no próximo rascunho. Só sai se o roteiro exigir.
- Ao travar: anotar data, commit e foto em `referencias/lugares/`.
- Premissa a confirmar: luz, clima, câmera e personagens seguem o roteiro; cenário e objetos ficam fixos.

## Registro
| lugar | código atual | episódios | status | próximo passo |
|---|---|---|---|---|
| horta | `horta()` (EP28: casa de madeira, cerca de estacas com mourões nos cantos e no portão, 4 canteiros 3×2 simétricos (tomate, batata, repolho, cenoura; 6 quadrados cada, estágios em degradê) separados por caminhos de laje clara, sulco inteiro (placa puxada para a frente), mato, galpão, barril de chuva, compostor, espantalho, capim alto; versão inverno). Sem zumbis | 12, 28, 35 | em construção (v4 29/11; EP35 reusa sem mudar) | ajustes do Jose na prévia |
| fazenda | `fazenda()` (04/12: padrão = produção do EP29, 2 cochos inteiros por cercado, feno e galinheiro inteiros; `{ producao: false }` = EP16 antigo); `fazenda(x, z, { producao: true })` (EP29: cercado C com cocho de ração + cocho de água separados e feno; EP16 intacto) Revisão 04/12 (2ª): galinheiro encostado no canto NE do cercado C, cochos do cercado C girados (desenho espelhado = outro eixo), abrigo `location_farm_accesories_01_114` + cocho `_14` nos cercados A e B e sal no B. Revisão 05/12 (Jose): portinholas nos 3 vãos (folha de estacas `fencing_01_4`/`_5`; a de metal segue pendente), saíram o cocho `_14` extra dos cercados A e B e o feno em caixa cortado da porta do celeiro. Pendente: porteira de metal do jogo (sprite não extraído). | 16, 29, 38 | em construção (EP29 rascunho v1, sem foto ainda) | galinheiro com sprite do jogo (nenhum `hutch`/`coop` em `projeto/assets/tiles`: pedir ao Jose o nome do sprite), balde no chão |
| lago | `lago()` (EP30: margem de terra e relva, capim e plantas da beira, pedras/galhos, arbustos, mata fechada em 2 fileiras na margem de lá, bolsa de viagem no chão, lago estreito (margem de lá à vista), margem com lama molhada e espuma (luz acompanha a hora do dia/clima), água com textura (ondas, raso claro, reflexo da mata, brilho que corre), bancos de névoa sob demanda e 3 ondulações fixas no ponto de pesca; touceiras, pedras e plantas ao redor do ponto; ponto fixo do pescador em (0, 1)) Revisão 04/12 (2ª): cabana com telhado de duas águas (tábua escura; `roofs_*` do jogo ainda não extraído) e lenha (`camping_01_32`/`_25`) inteira, junta na parede leste. | 30 (09 e 12 usaram `river()` genérico, publicados) | em construção (rodada 2 de ajustes, 29/11) | ajustes do Jose na foto; píer e juncos só com sprite original; vara: malha FishingRod do jogo; caixa de pesca do jogo (malha `Tacklebox`, textura `Tacklebox1`) no ponto (0,1; 1,2), `{ caixaPesca: false }` tira (revisão 04/12) |
| casa | `casaDentro()` (04/12, revisão do catálogo: padrão = herança — completa, estante cheia, rack de TV em i = 4 longe da cozinha, pia dupla de bancada, 2 janelas barricadas —, geladeira de frente para o cômodo (`_0`), mesa da cozinha inteira (`furniture_tables_high_01_12`), quarto ao sul (i 0..5, j 8..11: cama de madeira, criado-mudo, guarda-roupa, tapete, quadro) e paredes do lado da câmera cortadas baixas; `{ completa: false }`, `{ barricadas: false }`, `{ quarto: false }` desligam) Revisão 04/12 (2ª): mesa de jantar de 2 ladrilhos do jogo (`furniture_tables_high_01_0`+`_1`) com 6 cadeiras; 1 poltrona na parede W (j 4, 1 ladrilho da de leitura) e a solta saiu; mesa de centro no centro do tapete; sanca do rodapé por cima dos vãos de porta (`parede(..., { de })`); quarto com cômoda no lugar da cristaleira e tapete 3×2. Revisão 05/12 (Jose): tapete da sala 4×2 centrado, mesa de centro maior, cadeiras da mesa viradas para ela (`_58` = frente O, `_59` = frente N: estavam trocadas em `orient.js`), saíram o poste e o piso de pedra de fora da porta, quarto com 1 linha a mais (j 8..12) e tapete 4×2 centrado, TV assentada no tampo do rack, encosto da poltrona com o comprimento do assento (quina do braço), abajur aceso por padrão. Pendente: exaustor e mesa de centro de vidro (sprites não extraídos). | 14, 15, 17–20, 22–27, 31–33, 35 | em construção | armários de parede da cozinha (`fixtures_counters_01_26`, mesma madeira da bancada, `{ armarios: false }` tira) e tapete 4×3 do jogo na sala com a mesa de centro em cima (revisão 04/12) |
| quarto | `quarto()` | 20, 22, 24, 25 | em construção | |
| rua | `rua()` | 15, 18, 20, 22–24 | em construção | |
| sobrado | `sobrado()` | 17 | em construção | |
| floresta | `floresta()` (05/12, EP36: **mata viva** ligada por padrão — folhas e capim no chão, samambaias, flores, tocos, árvores no fundo, vento, passarinho com `Item_Bird` em `EP.itens`, sol filtrado pela copa de dia, fachos frios e luar à noite; chamar `F.vida(f, k, noite)` a cada quadro e `F.luar(op)` se a cena pedir; `{ viva: false }` desliga, `{ corredor }` muda a faixa livre; EP21, 25 e 27 ficam como eram) | 21, 25, 27, 36 | em construção | sprite da ratoeira (usa o ícone) |

### Revisão do catálogo 07/12 (Jose) — o que mudou (aguarda prévia e ok do Jose; lugar aprovado = avisar antes de usar em vídeo)
- **casa** (`casaDentro`): tapete centralizado no quarto (`RT`), mesa de centro grande do jogo (`furniture_tables_high_01_0/_1`); quarto preparado: escopetas e machado encostados, pistola e faca no tapete, mochila ALICE, bolsa de viagem, galão e garrafas (`{ preparado: false }` = como era).
- **fazenda**: mais vida — faixas de terra, capim/plantas em manchas, mata nas bordas, lenha/caixote/barril/toras/pedras; cochos cheios (1 ração + 1 água por cercado); vacas, ovelhas e galinhas paradas nos cercados (`{ vida: false }`, `{ animais: false }`). **Portão de metal pendente**: sprite não está no repo (extrair do `.pack` do jogo).
- **floresta**: `densa` (padrão fora de EP21/25/27): árvores JUMBO, folhas no chão, pedras grandes, sombra mais escura (`{ densa: false }` = como era).
- **horta**: casa rústica (telhado de duas águas, porta, janela inteira), lenha, barril, mesa de piquenique, canteiro de flores, trilhas de terra, pás e machado encostados, mais fileiras de plantio, mata nas bordas (`{ rustica: false }`). **Enxada pendente**: sem sprite/malha no repo.
- **lago**: `imersivo` — trilha da cabana ao ponto, fogueira apagada com tora, pedras grandes e juncos na beira, folhas na mata, capim em manchas, mata nas bordas (`{ imersivo: false }`).
- **academia**: sem mudança — sprites `recreational_sports_01_*` e `walls_commercial_03_*` não estão no repo (o lugar nem monta). Extrair do `.pack` com `projeto/pipeline/pz/unpack.py` antes de refazer.
- **fazenda · pátio do couro/abate** (EP39, 07/12, Jose): faixa ao lado do celeiro (`projeto/ep39.js`, ladrilhos i −6…−1, j 0…10), sem capim; estrado de madeira. Linha de trabalho na ordem do processo, estações a 2,6 ladrilhos (i −3): gancho `crafted_04_120` (j 1,0, sprite em 1,5× para a vaca `cow_onhook` pendurar pelas patas) → cavalete `crafted_05_76` (3,6) → barril `crafted_05_73` (6,2) → suporte `crafted_05_74` (8,8). Mesas `furniture_tables_high_01_8` entre elas, um ladrilho atrás (i −4,1; j 2,3 · 4,9 · 7,5), com malhas do jogo em cima: **mesa 1 abate** (tábua de corte, crânio de vaca, ossos, osso afiado, pedra de amolar), **mesa 2 raspar/mistura** (raspadeiras de metal e de osso, tigela de mistura, cérebro, tigela), **mesa 3 acabamento** (tiras, tesoura, sovela, agulha, barbante, pele enrolada). Gancho = placa do sprite com o poste na altura da vaca e ponto do gancho de ferro calculado (método do EP38); vaca `Cow_OnHook` no quadro 1 (pose final). Personagem: nas estações do lado −j, virado para +j (três quartos para a câmera, que fica em +i+j); na vaca, 0,9 a −j dela; nas mesas, do lado −j. Lugar fixo dos próximos takes de esquartejar, esfolar e ossos (aguarda prévia e ok do Jose).
- Fora do catálogo (ruído, revisão do Jose): casaFora, centro, cercado, condominio, praca, quarto, sobrado (código mantido: episódios publicados usam).

## Herança (já vem ligado)
- **floresta** (EP36): mata viva (vento, passarinho, luz da copa, luar). Armadilhas e bichos: `armadilhaJogo`, `bichoVem`, `sombraBicho`, `iconeChao` em `animacoes.js`. Referência: `projeto/ep36.js`.
- **casa** (EP25, EP26): `casaDentro({ completa: true, estanteCheia: true })`, janelas barricadas (`carpentry_01_12`/`_13`) e `luzInterior({ frestas: true })`. Referência: `projeto/ep26.js`.

Lugares que só existem em outra cópia do código entram aqui quando chegarem ao repo.
