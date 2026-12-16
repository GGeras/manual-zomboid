---
ep: 55
tema: Abate: o relógio do corpo
responsavel: bruno
status: rascunho
nicho: Abate e esquartejar
build: B42.22
fatos: [aba-faca, aba-tempo, aba-tempo-metade, aba-atropelado, aba-gancho-quem, aba-gancho-fator, aba-gancho-receita]
luz: manhã → noite → manhã (o relógio é o assunto; muda só no corte); noite com lantern_hurricane
acao: esquartejar de perfil com a Faca de Caça (clipe do EP47)
destaque: nível A na fala 4 (26 H = METADE DA METADE, vermelho) e na fala 7 (ATROPELADO, vermelho)
variacoes: animal.deer, animal.doe, animal.fawn, animal.deerpodre, animal.deerskel, objeto.huntingknife, objeto.meatcleaver
---

# EP55 — O relógio do corpo · ROTEIRO v1 (rascunho, 16/12/2026)

Formato: `canal/processo/17-roteiro-profissional.md` (receita do v1).

**Gancho:** "Deixou o cervo pra amanhã? Com vinte e seis horas, metade sumiu, e a que sobrou vale metade."
**Virada (capa):** 26 HORAS.
**Regra prática:** esquarteje antes de 12 h, no gancho.

**Lugares:** `floresta` (a caça) → `fazenda` (gancho e relógio) → `estrada` (atropelado), todos mapas do Sandbox.
**Elenco:** `PZ.SOBREVIVENTE`, sem mochila.

## Revisão
- **Conteúdo passado:** EP38 disse só "depois de 12 h rende menos" e "atropelado: metade"; EP47 foi corte e XP. O inédito é a **curva** (26 h, 39 h), o efeito duplo (pedaços e carne) e a chance de corte.
- **Craft:** receita lateral do Gancho de Açougueiro (Carpintaria 3, martelo, 2 Tábuas, 2 Pregos, 1 Gancho Grande).
- **Custo-benefício no jogo:** a mesma caça, no chão e atrasada, rende uma fração do que rende no gancho e no dia.
- **Custo-benefício do vídeo:** o mais barato em arte nova (malhas, clipes e carros no catálogo; molde de modal do EP47). Custa três lugares; se apertar, a caça vira um take na própria `fazenda`.

## Folha de takes
| # | fala | take | câmera | transição | objetos 3D (apoiados) | modal | som | fato |
|---|---|---|---|---|---|---|---|---|
| 0 | Deixou o cervo pra amanhã? Com vinte e seis horas, metade sumiu, e a que sobrou vale metade. | ao lado do cervo pendurado, faca na mão; dá de ombros → nega | close na cabeça → abre no gancho | — | deer_onhook, huntingknife, gancho (crafted_04_120) | A `cel`: 26 H → ½ × ½ | mosca/ambiente | aba-tempo-metade |
| 1 | Matou? O relógio começou. | floresta: cervo cai, ele chega | atrás dele → o cervo | corte (volta no tempo) | deer_alert → deer_death → deer_dead; huntingrifle | ficha: RELÓGIO 0 H | tiro, pássaros | aba-tempo |
| 2 | Até doze horas, não perde nada. | fazenda, manhã: esquarteja (clipe do EP47) | perfil, na ponta do corpo | corte | deer_onhook, huntingknife, mesa com bifes (beef/venison) | B `barra`: 0 a 12 H cheia, verde | faca | aba-tempo-metade |
| 3 | Passou disso, cada hora tira um pouco. | noite: lampião aceso, ele olha o corpo | close no lampião → no cervo | corte (passa o tempo) | deer_dead, lantern_hurricane | mesma barra descendo | grilos | aba-tempo |
| 4 | Com vinte e seis, são metade dos pedaços, e cada um com metade da carne. | manhã seguinte: confere a mesa, polegar para baixo | de cima, a mesa: metade dos bifes some | corte | 8 bifes → 4 menores | A `cel`: PEDAÇOS ½ · CARNE ½ | — | aba-tempo-metade |
| 5 | Com trinta e nove, um terço. E a chance de corte bom cai junto. | nega (s_emoteno) | close nos pedaços | mistura | bifes 4 → 3 | B `barra`: 12 H 100 · 26 H ½ · 39 H ⅓; ficha: CORTE NOBRE ↓ | — | aba-tempo-metade |
| 6 | Se apodreceu, a carne sai podre. | tapa o nariz (s_emotesmellbad) | perto do corpo | passagem | deerpodre, beefrotten | C `cel`: PODRE → CARNE PODRE ✕ | moscas | aba-tempo |
| 7 | E o atropelado? Metade dos pedaços, com carne bem pior. | estrada: carro amassado, cervo no asfalto | aberta → rente ao para-choque | corte (muda o lugar) | car_pickup (batida), doe ou fawn_dead, sangue no chão | A `cel`: ATROPELADO = ½ + CARNE PIOR | motor, pancada | aba-atropelado |
| 8 | Então caça com tiro, leva pra casa e pendura no gancho: rende cerca de quatro vezes e meia mais. | fazenda: ergue o cervo no gancho, joinha | média, gancho inteiro | corte | deer_onhook, car_livestocktrailer ao fundo | B `fila`: CHÃO ✕ → GANCHO ✓ ×4,7 | corrente | aba-gancho-fator, aba-gancho-quem |
| 9 | O gancho: Carpintaria três, martelo, duas tábuas, dois pregos e um gancho grande. | prega (s_hammer) | close nas mãos | passagem | hammer, plank ×2, nails | receita lateral | martelada | aba-gancho-receita |
| 10 | Esquarteja no mesmo dia. Manda pra quem deixa a caça pra amanhã. | de frente com a faca: confirma e acena | volta a ele | giro | cervo ao fundo | `selo`: ANTES DE 12 H | — | — |

**Blocos (`pausas`):** gancho 0 · relógio 1–6 · atropelado 7 · solução 8–10.

## Voz (ElevenLabs)
Deixou o cervo pra amanhã? Com vinte e seis horas, metade sumiu, e a que sobrou vale metade.

Matou? O relógio começou. Até doze horas, não perde nada. Passou disso, cada hora tira um pouco. Com vinte e seis, são metade dos pedaços, e cada um com metade da carne. Com trinta e nove, um terço. E a chance de corte bom cai junto. Se apodreceu, a carne sai podre.

E o atropelado? Metade dos pedaços, com carne bem pior.

Então caça com tiro, leva pra casa e pendura no gancho: rende cerca de quatro vezes e meia mais. O gancho: Carpintaria três, martelo, duas tábuas, dois pregos e um gancho grande. Esquarteja no mesmo dia. Manda pra quem deixa a caça pra amanhã.

## Cuidados
- Os bifes na mesa são exemplo de proporção, não quantidade do jogo: sem número neles.
- Conferir no código antes da prévia como o corpo transportado conta as horas; o vídeo não promete que a geladeira ou o frio param o relógio.
- Sangue e corpo: estilo do jogo, sem close de ferida.

## Precisa do ok do Jose
- Três mapas do Sandbox, itens `*`, música e a capa (grupo CAÇA EP52–54 não cobre o 55).
