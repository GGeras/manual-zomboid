---
ep: 53
tema: Batata: uma na terra vira até nove
responsavel: bruno
status: rascunho
nicho: Horta e plantio
build: B42.22
fatos: [sem-proprio, sem-inteiro, sem-uma, agr-mes-batata, bat-meses, agr-fora-do-mes, bat-agua, agr-chuva, agr-mato-dobro, bat-colheita, cons-vegetais]
luz: solBaixo de manhã na horta; lampião do cenário apagado (dia); na cozinha, luz da janela
acao: plantar de joelho no canteiro (s_dig_trowel) e regar (s_water_waterincan)
destaque: nível A na fala 1 (1 BATATA → ATÉ 9, verde) e na fala 9 (280 DIAS, verde)
variacoes: objeto.potato_ground, objeto.potato_groundrotten, vegetacao.plantio_Potatoes, vegetacao.plantio_SweetPotato, objeto.sweetpotato_ground
---

# EP53 — Batata · ROTEIRO v4 (rascunho, 16/12/2026)

Formato: `canal/processo/17-roteiro-profissional.md` (receita do v1). v3 em `versoes/ep53-plantar-batata.v3.md`.

**Gancho:** "Uma batata na terra pode virar nove."
**Virada (capa):** 1 → 9.
**Regra prática:** plante em março, cuide da água e separe umas cruas.

**Lugar:** `horta` do Sandbox (`projeto/assets/sandbox/horta.cena.json`): canteiro de batata, bancada de mudas, composteira, galinhas, casa de campo. Corte para a cozinha da `casaDentro` no bloco do estoque.
**Elenco:** `PZ.SOBREVIVENTE`, sem mochila.

## Revisão
- **Conteúdo passado:** EP28 (meses, água, mato), EP34 (planta a própria batata), EP48 (repolho, semente). O v3 repetia o EP34 e tinha um número só; o v4 é o **ciclo completo de uma batata**, com colheita (inédita).
- **Craft:** não há receita; o "kit de plantio" entra como receita lateral (colher de pedreiro, regador, 1 batata).
- **Custo-benefício do vídeo:** `horta` e catálogo prontos. Novo só: conferir os estágios de `plantio_Potatoes` e prender o item na mão. Montar no mesmo lote do EP48.
- **Custo-benefício no jogo:** gasta 1 batata e água; devolve 3 a 4, até 9 com a planta saudável.

## Folha de takes
| # | fala | take | câmera | transição | objetos 3D (apoiados) | modal | som | fato |
|---|---|---|---|---|---|---|---|---|
| 0 | Uma batata na terra pode virar nove. | de pé com uma batata na mão, na frente do canteiro cheio; joinha em "nove" | close na mão → abre no canteiro | — | potato_ground (mão), plantio_Potatoes ×16, gardenbasket_ground com batatas | A `cel`: 1 → ATÉ 9 | pássaros | bat-colheita |
| 1 | Não precisa de semente: a própria batata vai pra terra. | agacha (s_lootlow) junto do canteiro arado | perto, rente à terra | passagem | potato_ground, trowel | B `cel`: BATATA = MUDA | terra | sem-proprio |
| 2 | Só a podre, a cozida e a queimada não servem. | segura a boa; nega (s_emoteno) em "não servem" | de cima, as quatro lado a lado | levanta | potato_ground, potato_groundrotten, jarfoodbrown_open*, fries | B `fila`: inteira ✓ · podre ✕ · cozida ✕ · queimada ✕ | — | sem-inteiro |
| 3 | Cada quadrado gasta uma. | planta a primeira (s_dig_trowel) | alta, mostrando a fileira | ajoelha | potato_ground, plantio_Potatoes estágio inicial | receita: 1 BATATA → 1 QUADRADO | cavar | sem-uma |
| 4 | Mas olha o mês: fevereiro a abril. Março pode render mais. | de pé, olhando a fileira | média, bancada de mudas ao fundo | levanta | watering can, compostbag, fertilizer_ground na bancada | B `dias`: 12 meses; fev–abr acendem, março verde | vento | agr-mes-batata, bat-meses |
| 5 | Abril é arriscado, e fora da época a planta já nasce condenada. | ergue os ombros (s_emoteshrug) → nega | close na muda | mistura | plantio_Potatoes murcho | mesma `dias`: abril vermelho, resto ✕ | — | bat-meses, agr-fora-do-mes |
| 6 | Depois é água: setenta no começo, sessenta depois. Chuva ajuda. | rega (s_water_waterincan); clima com chuva no fim da fala | perto do regador → abre na chuva | corte (passa o tempo) | wateringcangroundx/na mão, bucket_ground_fluid, plantio_Potatoes médio | B `barra`: 70 · 60; ícone de chuva | água, chuva | bat-agua, agr-chuva |
| 7 | Arranca o mato. Numa planta condenada, ele dobra o estrago. | arranca (s_lootlow), mostra o mato | close no mato | passagem | d_plants no quadrado | C `cel`: MATO + CONDENADA = DANO ×2 | arrancar | agr-mato-dobro |
| 8 | E colhe: de três a quatro por pé. Planta bem saudável, até nove. | puxa a batata, comemora (s_emoteclap) | baixa, as batatas entram uma a uma no cesto | agacha | potato_ground ×9, gardenbasket_ground, plantio_Potatoes maduro, sweetpotato_ground na beira | A `cel`: contador 3→9 | colher | bat-colheita |
| 9 | Guarda umas cruas. Ela só apodrece em duzentos e oitenta dias. | cozinha da casa: põe 3 batatas na bancada, confirma (s_emoteyes) | média → close na bancada | corte (muda o lugar) | potato_ground ×3, armário e geladeira da casa | A `barra`: CRUA 280 DIAS (fresca 28) | porta de armário | cons-vegetais |
| 10 | Planta com quem joga com você: manda este vídeo. | de frente, acena (s_emotewavehi) | volta a ele | giro | cesto cheio | `selo`: PLANTE EM MARÇO | — | — |

**Blocos (`pausas`):** gancho 0 · muda 1–3 · calendário 4–5 · cuidado 6–7 · colheita e estoque 8–10.

## Voz (ElevenLabs)
Uma batata na terra pode virar nove.

Não precisa de semente: a própria batata vai pra terra. Só a podre, a cozida e a queimada não servem. Cada quadrado gasta uma.

Mas olha o mês: fevereiro a abril. Março pode render mais. Abril é arriscado, e fora da época a planta já nasce condenada.

Depois é água: setenta no começo, sessenta depois. Chuva ajuda. Arranca o mato. Numa planta condenada, ele dobra o estrago.

E colhe: de três a quatro por pé. Planta bem saudável, até nove. Guarda umas cruas. Ela só apodrece em duzentos e oitenta dias. Planta com quem joga com você: manda este vídeo.

## Cuidados
- "Até nove" pede saúde alta; não dizer que é o normal. Com a colheita extra pode passar: não citar.
- "Cozida e queimada": nas modais, só itens de batata que o catálogo tem; sem item certo, ícone com ✕.

## Precisa do ok do Jose
- Ângulo novo e sobreposição leve com EP34/EP48 (a muda é a própria batata).
- Sandbox `horta` e `casaDentro` (mapas de 15/12, revisão dele pendente).
- Itens não aprovados (`*`) e música.
