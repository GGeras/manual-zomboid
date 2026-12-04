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
| horta | `horta()` (EP28: casa de madeira, cerca de estacas com mourões nos cantos e no portão, 4 canteiros 3×2 simétricos (tomate, batata, repolho, cenoura; 6 quadrados cada, estágios em degradê) separados por caminhos de laje clara, sulco inteiro (placa puxada para a frente), mato, galpão, barril de chuva, compostor, espantalho, capim alto; versão inverno). Sem zumbis | 12, 28 | em construção (v4 29/11) | ajustes do Jose na prévia |
| fazenda | `fazenda()` (04/12: padrão = produção do EP29, 2 cochos inteiros por cercado, feno e galinheiro inteiros; `{ producao: false }` = EP16 antigo); `fazenda(x, z, { producao: true })` (EP29: cercado C com cocho de ração + cocho de água separados e feno; EP16 intacto) | 16, 29 | em construção (EP29 rascunho v1, sem foto ainda) | galinheiro com sprite do jogo (nenhum `hutch`/`coop` em `projeto/assets/tiles`: pedir ao Jose o nome do sprite), balde no chão |
| lago | `lago()` (EP30: margem de terra e relva, capim e plantas da beira, pedras/galhos, arbustos, mata fechada em 2 fileiras na margem de lá, bolsa de viagem no chão, lago estreito (margem de lá à vista), margem com lama molhada e espuma (luz acompanha a hora do dia/clima), água com textura (ondas, raso claro, reflexo da mata, brilho que corre), bancos de névoa sob demanda e 3 ondulações fixas no ponto de pesca; touceiras, pedras e plantas ao redor do ponto; ponto fixo do pescador em (0, 1)) | 30 (09 e 12 usaram `river()` genérico, publicados) | em construção (rodada 2 de ajustes, 29/11) | ajustes do Jose na foto; píer e juncos só com sprite original; vara: malha FishingRod do jogo; caixa de pesca do jogo (malha `Tacklebox`, textura `Tacklebox1`) no ponto (0,1; 1,2), `{ caixaPesca: false }` tira (revisão 04/12) |
| casa | `casaDentro()` (04/12, revisão do catálogo: padrão = herança — completa, estante cheia, rack de TV em i = 4 longe da cozinha, pia dupla de bancada, 2 janelas barricadas —, geladeira de frente para o cômodo (`_0`), mesa da cozinha inteira (`furniture_tables_high_01_12`), quarto ao sul (i 0..5, j 8..11: cama de madeira, criado-mudo, guarda-roupa, tapete, quadro) e paredes do lado da câmera cortadas baixas; `{ completa: false }`, `{ barricadas: false }`, `{ quarto: false }` desligam) | 14, 15, 17–20, 22–27, 31, 32 | em construção | armários de parede da cozinha (`fixtures_counters_01_26`, mesma madeira da bancada, `{ armarios: false }` tira) e tapete 4×3 do jogo na sala com a mesa de centro em cima (revisão 04/12) |
| quarto | `quarto()` | 20, 22, 24, 25 | em construção | |
| rua | `rua()` | 15, 18, 20, 22–24 | em construção | |
| sobrado | `sobrado()` | 17 | em construção | |
| floresta | `floresta()` | 21, 25 | em construção | |

## Herança (já vem ligado)
- **casa** (EP25, EP26): `casaDentro({ completa: true, estanteCheia: true })`, janelas barricadas (`carpentry_01_12`/`_13`) e `luzInterior({ frestas: true })`. Referência: `projeto/ep26.js`.

Lugares que só existem em outra cópia do código entram aqui quando chegarem ao repo.
