---
ep: 51
tema: Curativo Sujo
responsavel: bruno
status: aprovado
nicho: Interior da casa
build: B42.22
fatos: [med-dano-ferida, med-curativo-cura, med-curativo-sujo-pior, med-sujo-ou-nada, med-antibiotico, med-esterilizar, med-pano-dura, med-vida-curativo]
luz: noite, interior, fonte: lampião na mesa de cabeceira; na cozinha, a luz do cômodo
acao: enfaixar o braço (s_band_larm)
destaque: nível A na fala 5 (SEM CURATIVO = 15× MAIS TEMPO ABERTA, vermelho) e na fala 7 (ESTERILIZADO = RISCO 0, verde)
variacoes: objeto.bandage, objeto.bandagedirty, objeto.rippedsheets, objeto.rippedsheetsdirty
---

# EP51 — Curativo Sujo · ROTEIRO v4 (texto aprovado pelo Jose, 15/12/2026)

Formato: `canal/processo/17-roteiro-profissional.md` (receita do v1). v3 em `versoes/ep51-curativo-sujo-roteiro-v3.md`.

**Por que a v3 caiu:** ela mandava arrancar o curativo sujo na hora. O código mostra que isso piora: o curativo sujo ainda zera o dano e fecha o arranhão 15× mais rápido. Sem outro limpo, tirar é o erro.

**Ideia-guia:** curativo sujo é ruim, ficar sem é pior, e água quente resolve os dois.
**Diferencial (o que muda o jogo):** um pano limpo e meio litro de água quente viram um curativo que não deixa a ferida infeccionar.
**Gancho:** "Curativo sujo infecciona mais. Mas arrancar e ficar sem nada é pior."
**Virada (capa):** NÃO ARRANQUE O CURATIVO SUJO (selo: ÁGUA QUENTE = RISCO 0).
**Regra prática:** só tire para trocar, e troque por um esterilizado.
**Diferença do EP15:** ele disse que curativo suja e que é para trocar ou lavar. Aqui: o que acontece se você não tem outro, e como zerar o risco.

**Lugar:** `casaDentro` (ok do Jose, 15/12): quarto, sentado, e cozinha para a água quente.
**Abertura:** `aberturaFogueira`, `OFF: 2.0`. **Elenco:** `PZ.SOBREVIVENTE`, sem mochila.

## Folha de takes
Modais em `Q.bloco`, entrando na palavra e saindo no início da fala seguinte.

| # | fala | take | câmera | transição | luz | objetos 3D | modal | som | fato |
|---|---|---|---|---|---|---|---|---|---|
| 0 | Curativo sujo infecciona mais. Mas arrancar e ficar sem nada é pior. | quarto: segura o braço com dor (`s_painarm`) | aberta do quarto → chega no braço | — | lampião no braço | bandagem suja na cabeceira | B `cel`: CURATIVO SUJO (âmbar) · SEM NADA ✕ (vermelho) | noite, interior | med-curativo-sujo-pior, med-sujo-ou-nada |
| 1 | Toda ferida aberta tira a sua vida aos poucos. No arranhão e no corte, o curativo para essa perda. | enfaixa o braço (`s_band_larm`) | perto do braço | mistura | lampião no braço | bandagem | B `cel`: SEM CURATIVO PERDE VIDA → COM CURATIVO PAROU | enfaixar | med-dano-ferida |
| 2 | E a ferida fecha muito mais rápido: o arranhão, quinze vezes. O corte, cinquenta. | termina de enfaixar, baixa o braço | média | mistura | lampião | bandagem, kit de primeiros socorros | B `cel`: ARRANHÃO ×15 · CORTE ×50, contando | — | med-curativo-cura |
| 3 | Só que o curativo suja com o tempo. E sujo, o risco de infecção no arranhão fica quatro vezes maior que com um limpo. | corte: outro momento, olha o braço; sem ação: só confere | de cima da cabeceira, desce aos dois curativos | corte (passa o tempo) | lampião nos itens | bandagem e bandagem suja lado a lado | B `cel`: LIMPO ×1 → SUJO ×4 (vermelho) | — | med-curativo-sujo-pior |
| 4 | Calma: essa é a infecção da ferida, não a do zumbi. Essa tem tratamento. | sem ação: de frente, a fala separa as duas infecções | média, de frente | giro | lampião | antibióticos, desinfetante | B `cel`: DA FERIDA · TEM TRATAMENTO ✓ / DO ZUMBI · SEM CURA ✕ | — | med-antibiotico |
| 5 | Agora o erro: arrancar o sujo e não pôr outro. O arranhão volta a tirar vida e fica aberto quinze vezes mais tempo. | braço sem curativo, dor (`s_painarm`) | chega rápido no braço | corte (muda o estado) | lampião no braço | bandagem suja na cabeceira | **A** `barra`: COM CURATIVO (1 parte) × SEM NADA (15 partes, vermelho) | — | med-sujo-ou-nada |
| 6 | Então, se você não tem outro limpo, deixa o sujo. Ele ainda protege e ainda cura. | enfaixa de novo (`s_band_larm`) | média | mistura | lampião | bandagem suja | `frase`: SEM OUTRO LIMPO? DEIXA O SUJO (âmbar) | enfaixar | med-sujo-ou-nada |
| 7 | E tem um curativo que não deixa infeccionar: o esterilizado. Enquanto ele não suja, o risco é zero. | cozinha: em pé junto à bancada | aberta da cozinha → perto da bancada | corte (muda o lugar) | luz da cozinha na bancada | pano, bandagem, panela | **A** `cel`: LIMPO ×1 → ESTERILIZADO 0 (verde), contador até 0 | cozinha | med-esterilizar |
| 8 | Você faz em casa: um pano limpo e meio litro de água quente. Álcool isopropílico, vodka ou uísque também servem. | enche a panela na pia (`s_fillpot`) | perto da panela | deslocamento | luz da cozinha | panela, pano, vodka*, uísque | B `cel`: PANO + ÁGUA QUENTE 0,5 L = PANO (ESTERILIZADO); depois ÁLCOOL, VODKA, UÍSQUE, um por vez | água | med-esterilizar |
| 9 | Pano sujo não serve direto. Lave com água primeiro, e só depois esterilize. | esfrega o pano (`s_making`) junto à pia | de cima da pia | mistura | luz da cozinha | pano sujo, pano | B `cel`: SUJO → LAVAR → ÁGUA QUENTE → PRONTO | esfregar | med-esterilizar, med-vida-curativo |
| 10 | E um pano só costuma não bastar: no começo do jogo, ele suja antes de o arranhão fechar. A bandagem dura mais. | quarto: pano e bandagem na cabeceira; sem ação: compara os dois | perto dos dois itens | corte (muda o lugar) | lampião nos itens | pano, bandagem | B `barra`: ARRANHÃO × PANO × BANDAGEM, mesma escala, sem número | — | med-pano-dura |
| 11 | No painel de saúde apareceu curativo sujo? Troque por um esterilizado. | troca o curativo (`s_band_larm`) | chega no braço | mistura | lampião no braço | bandagem | B `cel`: texto do jogo "Curativo Sujo" → Bandagem (Esterilizada) | enfaixar | med-pano-dura, med-esterilizar |
| 12 | Resumindo: deixe panos esterilizados prontos, e só tire o sujo pra trocar. | de pé junto à cabeceira com três panos | abre para o quarto | corte | lampião | três panos, bandagem | `frase`: SÓ TIRE PARA TROCAR ✓ | — | med-sujo-ou-nada, med-esterilizar |
| 13 | Manda pra quem arranca o curativo e sai andando. | de frente, joinha (`s_thumbsup`) | volta a ele | mistura | lampião | — | sem modal: chamada | — | — |

**Blocos (`pausas`):** gancho 0 · para que serve 1–2 · sujo × sem nada 3–6 · esterilizar 7–9 · quanto dura e regra 10–13. 1,1 s entre blocos, 0,75 s dentro.

## Voz (ElevenLabs)
Curativo sujo infecciona mais. Mas arrancar e ficar sem nada é pior.

Toda ferida aberta tira a sua vida aos poucos. No arranhão e no corte, o curativo para essa perda. E a ferida fecha muito mais rápido: o arranhão, quinze vezes. O corte, cinquenta.

Só que o curativo suja com o tempo. E sujo, o risco de infecção no arranhão fica quatro vezes maior que com um limpo. Calma: essa é a infecção da ferida, não a do zumbi. Essa tem tratamento. Agora o erro: arrancar o sujo e não pôr outro. O arranhão volta a tirar vida e fica aberto quinze vezes mais tempo. Então, se você não tem outro limpo, deixa o sujo. Ele ainda protege e ainda cura.

E tem um curativo que não deixa infeccionar: o esterilizado. Enquanto ele não suja, o risco é zero. Você faz em casa: um pano limpo e meio litro de água quente. Álcool isopropílico, vodka ou uísque também servem. Pano sujo não serve direto. Lave com água primeiro, e só depois esterilize.

E um pano só costuma não bastar: no começo do jogo, ele suja antes de o arranhão fechar. A bandagem dura mais. No painel de saúde apareceu curativo sujo? Troque por um esterilizado. Resumindo: deixe panos esterilizados prontos, e só tire o sujo pra trocar. Manda pra quem arranca o curativo e sai andando.

## Cuidados com os fatos
- "É pior": a cada instante, o risco sem curativo é metade do sujo (2× contra 4×), mas a ferida fica aberta 15× mais tempo e tirando vida. Não dizer que sem curativo "infecciona mais" por instante.
- Os números 4× e 15× são do **arranhão**; 50× é do corte.
- "Risco zero" vale para a infecção da **ferida** e só enquanto o curativo está limpo. Nunca sugerir que evita a infecção zumbi.
- "Costuma não bastar": Primeiros Socorros 0, sem sangramento; com Cicatrização Rápida pode bastar.
- Água quente: o recipiente precisa estar quente; a panela vai ao fogo antes.

## Precisa do ok do Jose
Já aprovado (15/12): texto e a nova regra prática ("só tire para trocar"). Falta:
1. Item `*` (Vodka): no catálogo como "anotado"; Pano e Pano (Sujo) também.

## Pendências
- O jogo não mostra curativo no corpo dentro do catálogo: conferir se dá para vestir a faixa do jogo no braço. Sem ela, o braço fica sem faixa e a modal diz o estado.

## Ideias para outros vídeos
- Roupa suja ou com sangue em cima da ferida também aumenta o risco (`med-infeccao-sorteio`).
