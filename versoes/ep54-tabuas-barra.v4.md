---
ep: 54
tema: Barricada: qual segura mais e quanto custa
responsavel: bruno
status: rascunho
nicho: Interior da casa
build: B42.22
fatos: [barr-ferr, barr-custo-tabua, barr-resistencia, barr-tabuas-soma, barr-vida, barr-custo-metal, barr-ordem, barr-barras-visao]
luz: noite, interior; fonte: lampião do cenário aceso e luar pela janela; maçarico ilumina ao soldar
acao: pregar tábua (s_hammer) e soldar (s_idlewelding)
destaque: nível A na fala 5 (4 TÁBUAS 4.000 > BARRA 3.000, verde) e na fala 9 (CHAPA 5.000)
variacoes: tábua 1 a 4, barras de metal, chapa de metal; objeto.hammer, objeto.hammerforged, objeto.clubhammer
---

# EP54 — Barricada · ROTEIRO v4 (rascunho, 16/12/2026)

Formato: `canal/processo/17-roteiro-profissional.md` (receita do v1). v3 em `versoes/ep54-luz-janela.v3.md`.

**Gancho:** "Quatro tábuas seguram mais que barra de metal."
**Virada (capa):** 4 TÁBUAS > BARRA.
**Regra prática:** sem maçarico, quatro tábuas; com chapa, chapa.

**Lugar:** `casaDentro` do Sandbox (sala, quarto, cozinha e quintal): 3 janelas lado a lado ou em cômodos vizinhos (tábuas, barras, chapa) e o lado de fora com zumbis. Escolha feita com o ok do Bruno; o nicho "barricada" não tem cenário marcado na Central.
**Elenco:** `PZ.SOBREVIVENTE`, sem mochila; 3 a 4 `zumbi.*` diferentes do lado de fora.

## Revisão
- **Conteúdo passado:** EP17 cobriu vida, ferramenta, lados, ordem sem números, visão, luz e Corda de Lençol. O v4 não repete a luz: é **força × custo**, com números do código.
- **Correção do v3:** dizia só "4 tábuas passam a barra". A chapa (5.000) passa as quatro tábuas; sem ela o vídeo ficava incompleto.
- **Craft:** tábua = martelo + 1 Tábua + 2 Pregos; barras = Maçarico de Solda + 3 Haste de Aço; chapa = Maçarico de Solda + 1 Chapa de Aço.
- **Custo-benefício no jogo:** 4 tábuas (4 Tábuas + 8 Pregos) dão 4.000; barras (3 hastes) dão 3.000; chapa (1 peça) dá 5.000.
- **Custo-benefício do vídeo:** um cenário só. Novo: os desenhos das três barricadas na janela, da malha do jogo (tábua: `carpentry_01_8` a `15`, já em `projeto/assets/tiles`; barras e chapa: extrair e conferir o sprite). É o item mais caro dos três EPs; uma vez no catálogo, serve à Sandbox.

## Folha de takes
| # | fala | take | câmera | transição | objetos 3D (apoiados) | modal | som | fato |
|---|---|---|---|---|---|---|---|---|
| 0 | Quatro tábuas seguram mais que barra de metal. | entre as duas janelas, aponta para as tábuas; dá de ombros → joinha | aberta → chega nas tábuas | — | janela A (4 tábuas), janela B (barras), lantern_hurricane | A `cel`: 4 TÁBUAS > BARRA | batida do zumbi do lado de fora | barr-tabuas-soma |
| 1 | Zumbi bate, a barricada gasta. Zerou, ele entra. | recua um passo, alerta (s_emotestop) | da janela, por cima do ombro | deslocamento | zumbis com z_doorbang | B `barra`: vida descendo | plank_hit* | barr-vida |
| 2 | Pra tábua: martelo na mão, uma tábua e dois pregos. | pega da mesa e levanta o martelo | close na mesa → mãos | giro | hammer, plank, nails, nailsbox na mesa | receita: Martelo + Tábua + Pregos ×2 → 1 TÁBUA | — | barr-ferr, barr-custo-tabua |
| 3 | Cada uma vale mil, e cabem quatro por lado. | prega as quatro (s_hammer), uma por palavra | perto da janela, sobe a cada tábua | passagem | plank na mão, hammer | B contador 1.000 → 4.000 (placa na janela) | hammernail* ×4 | barr-resistencia |
| 4 | O zumbi quebra uma por vez: acabou a de fora, a próxima segura. | olha a janela; a tábua de fora cai, ele nega | de fora, rente ao zumbi | corte (muda o lado) | tábuas 4→3, plank_broken no chão | C `cel`: UMA POR VEZ | plank_break* | barr-tabuas-soma |
| 5 | Então quatro tábuas dão quatro mil. A barra de metal, três mil. | entre as duas, compara com as mãos; bate palmas | aberta, simétrica | deslocamento | janelas A e B | A `barra`: TÁBUAS 4.000 · BARRA 3.000 | — | barr-resistencia, barr-tabuas-soma |
| 6 | E a barra pede maçarico de solda e três hastes de aço. | acende o maçarico e solda (s_idlewelding) | close nas faíscas | passagem | blowtorch, steelrod ×3 | receita: Maçarico + Haste de Aço ×3 → BARRAS DE METAL | welding_loop* | barr-custo-metal |
| 7 | A vantagem da barra é a fresta: dá pra ver lá fora. | olha pela fresta, alerta | de dentro, pelas barras: zumbi do outro lado | mistura | barras, zumbi | C `cel`: VÊ LÁ FORA ✓ | grunhido | barr-barras-visao |
| 8 | Agora a que ganha de todas. | caminha até a terceira janela com a chapa | acompanha | deslocamento | metalsheet (nas mãos) | sem modal: suspense de 1 s | passos | — |
| 9 | Chapa de metal: cinco mil, com uma só chapa de aço. | solda a chapa, comemora (s_emoteclap) | baixa, chapa cobre a janela | passagem | metalsheet, blowtorch | A `barra`: 1.000 · 3.000 · 4.000 · 5.000 + receita da chapa | welding_end* | barr-resistencia, barr-custo-metal |
| 10 | Só que chapa fecha a vista, e tudo que é metal pede maçarico. | de frente, "tanto faz" (s_emoteundecided) | média | giro | as três janelas | `fila`: custo das três lado a lado | — | barr-ordem, barr-custo-metal |
| 11 | Sem maçarico, quatro tábuas. Manda pra quem só põe uma. | prega a última, joinha e acena | volta à janela A | deslocamento | janela A | `selo`: PONHA AS QUATRO | martelada | barr-tabuas-soma |

**Blocos (`pausas`):** gancho 0 · como gasta 1 · tábua 2–5 · barra 6–7 · chapa 8–10 · regra 11.

## Voz (ElevenLabs)
Quatro tábuas seguram mais que barra de metal.

Zumbi bate, a barricada gasta. Zerou, ele entra.

Pra tábua: martelo na mão, uma tábua e dois pregos. Cada uma vale mil, e cabem quatro por lado. O zumbi quebra uma por vez: acabou a de fora, a próxima segura. Então quatro tábuas dão quatro mil. A barra de metal, três mil.

E a barra pede maçarico de solda e três hastes de aço. A vantagem da barra é a fresta: dá pra ver lá fora.

Agora a que ganha de todas. Chapa de metal: cinco mil, com uma só chapa de aço. Só que chapa fecha a vista, e tudo que é metal pede maçarico.

Sem maçarico, quatro tábuas. Manda pra quem só põe uma.

## Cuidados
- Números só os de `barr-resistencia` e a soma. Nada de tempo de ação nem de XP na fala.
- "Chapa fecha a vista": conferir no código antes da prévia e virar fato; sem isso, trocar por "e tudo que é metal pede maçarico".
- "Três hastes": o menu chama "Barras de Metal"; o item é **Haste de Aço**. A modal mostra o nome do item.

## Precisa do ok do Jose
- Números na tela (o EP17 foi sem números), o cenário, barricadas novas no catálogo, itens `*` e música.
