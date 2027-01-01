---
ep: 77
tema: O preço de dormir no chão
responsavel: bruno
status: aprovado
nicho: Interior da casa
estacao: outono
build: B42.22
fatos: [sono-cama-mult, sono-onde-dormir, sono-duracao, sono-recupera, sono-limiar, sono-niveis, sono-pegar-no-sono, sono-bloqueio-regra, sono-tracos-mult, fogo-dentro-de-casa]
gancho_tipo: perda
serie: Noite na base
proximo: a fogueira dentro de casa que pode virar incêndio
luz: madrugada de outono (3 h), interior da casa e quintal; lampião aceso sempre perto dele, fogueira no quintal
acao: deitar, acordar e levantar do chão (`animacao.s_asleep`, `animacao.s_getup_back`, `animacao.s_sitground_in`, `animacao.s_sitdown`)
destaque: nível A só na T6 (7 h no sofá × menos de 5 h no chão, vermelho no chão); o resto B
variacoes: movel.furniture_seating_indoor_01_0, objeto.pillow, movel.camping_02_20, movel.camping_01_2
tomadas: aprovadas 01/01 (revisor, achados aplicados)
---

# EP77 — O preço de dormir no chão · ROTEIRO v1

**Gancho:** "Dormiu no chão? Você vai acordar mais cedo."
**Virada (capa):** com Sonolência, o sofá dá 7 horas de sono; o chão, nem 5.
**Regra prática:** use cama, sofá ou saco de dormir; sem eles, leve um travesseiro.
**Convite:** "Segue o Manual: no próximo, a fogueira dentro de casa que pode virar incêndio."
**Duração:** 14 falas, cerca de 73 s de voz (182 palavras).

## Ganchos testados
Nota de 0 a 5 em cada coluna, máximo 25.

| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | verdade | soma |
|---|---|---|---|---|---|---|---|---|
| 1 | **Dormiu no chão? Você vai acordar mais cedo.** | erro | 5 | 5 | 5 | 5 | 5 | **25** |
| 2 | Dormir no chão rouba parte do seu descanso. | perda | 5 | 5 | 5 | 3 | 5 | 23 |
| 3 | No chão, descansar leva vinte horas. | perda | 5 | 5 | 3 | 4 | 3 | 20 |
| 4 | Sofá ou chão: só um descansa direito. | comparacao | 4 | 4 | 4 | 4 | 3 | 19 |
| 5 | Por que ele acordou no meio da noite? | misterio | 5 | 2 | 4 | 4 | 4 | 19 |

- **Venceu o 1:** a situação se vê sem som (ele no piso) e a pergunta "quanto mais cedo?" só fecha na T6.
- Abaixo do corte: "Esse travesseiro salva sua noite." (entrega a solução) · "O chão não é uma cama ruim." (pede explicação demais).
- O tipo difere do EP76 (`contradicao`).

## Curva de retenção
| s | T | o que prende |
|---|---|---|
| 0–3 | T0 | ele acorda no piso: quanto mais cedo? |
| 3–8 | T1 | o que o jogo chama de chão |
| 8–11 | T2 | cada lugar descansa diferente; senta no sofá |
| 11–17 | T3 | novidade de número: 60% |
| 17–25 | T4 | 12 h contra 20 h |
| 25–30 | T5 | re-gancho "só que": o sono também encurta |
| 30–37 | T6 | VIRADA: 7 h contra menos de 5 h |
| 37–40 | T7 | as duas perdas juntas |
| 40–46 | T8 | CONVITE, casa vista de fora e a fogueira |
| 46–50 | T9 | solução: cama, melhor que o sofá |
| 50–58 | T10 | saco de dormir e barraca |
| 58–68 | T11 | sem nada disso: travesseiro, 75% |
| 68–74 | T12 | resumo |
| 74–77 | T13 | pergunta; de volta à pose do quadro 0 |

A virada começa em 39% e termina em 48% do texto; o convite entra em 53%; a solução vem depois.

## Por que este ângulo
- O EP76 prometeu o preço de dormir no chão: são duas perdas, no ritmo (`sono-cama-mult`) e na duração (`sono-duracao`).
- **Já dito no EP20 e fora daqui:** zumbi, dor e mau cheiro bloqueando o sono, remédios, cafeína.
- **Novo no canal:** os números (60%, 12 h × 20 h, 7 h × menos de 5 h, 75%, 90%).
- **Conflito a saber:** o EP20 disse que no chão se dorme mais horas. O código (`sono-duracao`: chão ×0,7) diz o contrário e manda (`CLAUDE.md` 3).
- Nada sobre o chão curar pior ou dar dor no pescoço: sem fato seguro.

## Textos por rede
```json
{
 "redes": {
  "proximo": "a fogueira dentro de casa que pode virar incêndio",
  "fixado": "Onde o seu personagem dorme: cama, sofá ou chão?",
  "playlist": "Noite na base",
  "relacionado": "",
  "instagram": {
   "abre": "Project Zomboid: dormir no chão faz o sono render menos e durar menos.",
   "envio": "Manda pra quem larga o personagem dormindo no chão.",
   "hashtags": ["jogosdesobrevivencia", "projectzomboidbuild42", "projectzomboidbase"]
  },
  "tiktok": {
   "busca": "Project Zomboid: o preço de dormir no chão.",
   "hashtags": ["jogosdesobrevivencia", "projectzomboidbase"]
  }
 }
}
```
```json
{
 "titulo": "Dormir no chão no Project Zomboid: quanto você perde (B42)",
 "sem_sufixo": true,
 "pergunta": "Onde o seu personagem dorme: cama, sofá ou chão?",
 "youtube": {
  "resumo": "Dormir no chão no Project Zomboid: quanto o descanso rende, quanto o sono encurta e o que usar no lugar, com travesseiro, sofá, cama, saco de dormir e barraca.",
  "tags": ["project zomboid dormir no chão", "project zomboid sono", "como dormir project zomboid", "travesseiro project zomboid", "saco de dormir project zomboid", "cansaço project zomboid", "project zomboid b42"],
  "hashtags": ["jogosdesobrevivencia", "projectzomboidbase"]
 }
}
```

## Cenário
- Fundo: dentro, parede bege com janela escura e estante; fora, a casa inteira com telhado de duas águas (`cenario.telhadoDuasAguas`) e árvores (`vegetacao.arvore_virginiapine_normal`).
- Meio: o piso onde ele acordou, o sofá laranja na parede oeste, a cama de casal no quarto, a barraca e o saco no quintal.
- Frente: nada tapando; só o lampião e a caneca virada no piso do gancho.
- Chão: tábua e tapete dentro; grama, folhas de outono (`vegetacao.f_bushes_1_0`) e trilha de terra fora.
- Paredes: janela, prateleira, quadro e a porta que ele usa para sair.
- Fora: quintal com fogueira, lenha, caixa térmica e mata escura.
- Vivo: guaxinim na caixa térmica, chama da fogueira, grilos e coruja.
- Surpresa: o guaxinim; a fala não cita.
- Não entra: zumbi (ele acorda pelo tempo de sono, não por susto), neve, fogo dentro de casa, despertador (sugeriria outra causa do acordar).

## Decupagem
### T0 · gancho · acorda no chão
| campo | decisão | motivo |
|---|---|---|
| fala | Dormiu no chão? Você vai acordar mais cedo. | erro que o iniciante comete; a T6 diz os números |
| lugar | `cenario.casaDentro`*, sala, chão (1.8,5.6) | o problema de perto, com o sofá vazio a um passo |
| luz | 3 h, noite de outono, interior; `objeto.lantern_hurricane` aceso no chão a menos de 1 m dele; janela escura | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | vazias | o item da ação |
| animação | `animacao.s_asleep` (apoiado no piso) → `animacao.s_getup_back` → `animacao.s_stretch` com a mão nas costas; olheiras, sem ícone de dor | ação ligada à fala, nunca parado |
| linha do tempo | 0 s: deitado no piso, olhos abrindo, rosto grande; 0,6 s: ergue o tronco e a câmera fecha no rosto, com olheiras; 1,5 s: só então a câmera abre e revela o sofá vazio atrás; 1,5–3,8 s: de pé, mão nas costas, janela ainda escura | novidade a cada poucos segundos |
| animais | nenhum: o assunto é ele no chão | o lugar fica vivo sem disputar o assunto |
| objetos | `objeto.lantern_hurricane` (chão, ao lado da cabeça); `movel.furniture_seating_indoor_01_0` (parede oeste, logo atrás dele (0.5,5.5)); `objeto.mug` (chão, junto do lampião, virada) | o que a fala e a cena pedem |
| chão | tábua do jogo, papéis e uma caneca virada | outono, sem neve |
| câmera | perto: gancho (C5): fechado no rosto no piso, fecha mais quando ele ergue (0,6 s) e só abre depois de 1,5 s, revelando o sofá; o quadro 0 é o que a T13 repete | muda de uma fala para a outra |
| transição | corte: início do vídeo: sem abertura, o quadro 0 já é ele no chão | continuidade |
| duração | 3,5 s (8 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* em: os grilos lá fora; `som.personagem_bh_maleplayer_subtlesadsigh_01_ogg`* em: ele acordando | som do jogo com causa à vista |
| modal | sem modal: T0 sem cartão (edição dinâmica); a perda fica na cena | o dado que a cena não diz sozinha |
| fato | sono-duracao | só info-validada/ |

```tomada
{"fala": "Dormiu no chão? Você vai acordar mais cedo.", "lugar": "cenario.casaDentro:sala, chão (1.8,5.6)", "hora": [3.0, 3.02], "acoes": [{"acao": "animacao.s_asleep", "alvo": "piso@1.8,5.6", "de": 0}, {"acao": "animacao.s_getup_back", "alvo": "piso@1.8,5.6", "palavra": "chão"}, {"acao": "animacao.s_stretch", "alvo": "camera", "palavra": "cedo"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": "gancho (C5): fechado no rosto no piso, fecha mais quando ele ergue (0,6 s) e só abre depois de 1,5 s, revelando o sofá; o quadro 0 é o que a T13 repete"}, "modais": [], "sem_modal": "T0 sem cartão (edição dinâmica); a perda fica na cena", "objetos": [{"id": "objeto.lantern_hurricane", "onde": "chão, ao lado da cabeça", "estado": "aceso"}, {"id": "movel.furniture_seating_indoor_01_0", "onde": "parede oeste, logo atrás dele (0.5,5.5)"}, {"id": "objeto.mug", "onde": "chão, junto do lampião, virada"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.ambiente_e_clima_ambientoutsidecricketsnight_ogg", "causa": "os grilos lá fora"}, {"id": "som.personagem_bh_maleplayer_subtlesadsigh_01_ogg", "causa": "ele acordando"}], "derivados": [], "entra_de": "inicio", "transicao": {"tipo": "corte", "motivo": "início do vídeo: sem abertura, o quadro 0 já é ele no chão"}, "fato": {"ids": ["sono-duracao"]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "chão", "onde": "cena", "ve": "ele deitado direto no piso", "id": "lugar"}, {"palavra": "cedo", "onde": "cena", "ve": "ele já de pé com a janela ainda escura", "id": "hora"}]}, "termos": [], "gancho_visual": {"muda": "ele se ergue do piso num sobressalto e a câmera fecha no rosto com olheiras", "palavra": "chão"}, "primeiro_plano": "o rosto no piso é o assunto do gancho (C5)"}
```

### T1 · fácil · o que o jogo chama de chão
| campo | decisão | motivo |
|---|---|---|
| fala | Sem móvel nem saco de dormir embaixo, o jogo considera chão. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, sala | o sofá, o tapete e o piso no mesmo plano |
| luz | 3 h 02, noite de outono, interior; `objeto.lantern_hurricane` aceso no chão a menos de 2 m | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | vazias | o item da ação |
| animação | `animacao.s_walk` até o sofá → `animacao.s_idle` | ação ligada à fala, nunca parado |
| linha do tempo | 0–1,5 s: anda até o sofá; 1,5–3 s: passa pelo saco de dormir enrolado no canto; 3–4,6 s: olha para o piso, entra CHÃO: SEM MÓVEL NEM SACO | novidade a cada poucos segundos |
| animais | nenhum: cômodo fechado | o lugar fica vivo sem disputar o assunto |
| objetos | `movel.furniture_seating_indoor_01_0` (parede oeste (0.5,5.5)); `objeto.sleepingbag_rolled_green` (canto da sala, enrolado); `objeto.lantern_hurricane` (chão, onde ele dormiu) | o que a fala e a cena pedem |
| chão | tábua do jogo e o tapete da sala | outono, sem neve |
| câmera | medio | muda de uma fala para a outra |
| transição | mistura: mesmo cômodo, ele vai até o sofá | continuidade |
| duração | 4,6 s (11 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_pz_woodfoot_01_wav`* em: o pé dele na tábua | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "CHÃO: SEM MÓVEL NEM SACO" em "chão". Nota lateral em "dormir": BLOQUEIO · COM PÂNICO: NÃO DEIXA DORMIR | o dado que a cena não diz sozinha |
| fato | sono-onde-dormir | só info-validada/ |

```tomada
{"fala": "Sem móvel nem saco de dormir embaixo, o jogo considera chão.", "lugar": "cenario.casaDentro:sala", "hora": [3.03, 3.05], "acoes": [{"acao": "animacao.s_walk", "alvo": "sofa@1.2,5.5", "de": 0}, {"acao": "animacao.s_idle", "alvo": "sofa@1.2,5.5", "palavra": "chão"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "chão", "numeros": [], "nivel": "B", "texto": "CHÃO: SEM MÓVEL NEM SACO"}], "notas": {"titulo": "BLOQUEIO", "palavra": "dormir", "itens": [{"icone": "Mood_Panicked", "rotulo": "COM PÂNICO", "valor": "NÃO DEIXA DORMIR", "fato": "sono-bloqueio-regra"}]}, "objetos": [{"id": "movel.furniture_seating_indoor_01_0", "onde": "parede oeste (0.5,5.5)"}, {"id": "objeto.sleepingbag_rolled_green", "onde": "canto da sala, enrolado"}, {"id": "objeto.lantern_hurricane", "onde": "chão, onde ele dormiu", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.personagem_pz_woodfoot_01_wav", "causa": "o pé dele na tábua"}], "derivados": [], "entra_de": "T0.fim", "transicao": {"tipo": "mistura", "motivo": "mesmo cômodo, ele vai até o sofá"}, "fato": {"ids": ["sono-onde-dormir"]}, "exemplo": {"tipo": "termo", "partes": [{"palavra": "móvel", "onde": "cena", "ve": "o sofá ao lado dele", "id": "movel.furniture_seating_indoor_01_0"}, {"palavra": "saco de dormir", "onde": "cena", "ve": "o saco enrolado no canto", "id": "objeto.sleepingbag_rolled_green"}, {"palavra": "chão", "onde": "modal", "ve": "CHÃO: SEM MÓVEL NEM SACO"}]}, "termos": [{"termo": "chão", "explica": "Sem móvel nem saco de dormir embaixo, o jogo considera chão", "mostra": "modal"}]}
```

### T2 · fácil · o lugar muda o ritmo
| campo | decisão | motivo |
|---|---|---|
| fala | Dormindo, cada lugar descansa diferente. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, sala, sofá | a medida de comparação é o sofá |
| luz | 3 h 04, noite de outono, interior; `objeto.lantern_hurricane` aceso a menos de 2 m | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | vazias | o item da ação |
| animação | `animacao.s_sitdown` no sofá, esfregando o sono (`animacao.s_emoteyawn2h`) | ação ligada à fala, nunca parado |
| linha do tempo | 0–1,8 s: senta no sofá; 1,8–3,5 s: boceja, ícone de Sonolência grande; 3,5–5 s: olha do sofá para o piso, cartão CADA LUGAR DESCANSA DIFERENTE | novidade a cada poucos segundos |
| animais | nenhum: cômodo fechado | o lugar fica vivo sem disputar o assunto |
| objetos | `movel.furniture_seating_indoor_01_0` (parede oeste (0.5,5.5)); `objeto.lantern_hurricane` (chão, em frente ao sofá) | o que a fala e a cena pedem |
| chão | tábua do jogo e o tapete | outono, sem neve |
| câmera | alto | muda de uma fala para a outra |
| transição | mistura: ele se senta onde já estava olhando | continuidade |
| duração | 2,3 s (5 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_bh_maleplayer_subtleboredsigh_01_ogg`* em: o bocejo dele | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "SONOLÊNCIA: SÓ SAI DORMINDO" em "Dormindo" · "CADA LUGAR DESCANSA DIFERENTE" em "diferente". Nota lateral em "diferente": ANTES DE DESCANSAR · PEGAR NO SONO: ATÉ LÁ NÃO DESCANSA | o dado que a cena não diz sozinha |
| fato | sono-cama-mult | só info-validada/ |

```tomada
{"fala": "Dormindo, cada lugar descansa diferente.", "lugar": "cenario.casaDentro:sala, sofá", "hora": [3.06, 3.08], "acoes": [{"acao": "animacao.s_sitdown", "alvo": "sofa@0.8,5.5", "de": 0}, {"acao": "animacao.s_emoteyawn2h", "alvo": "camera", "palavra": "descansa"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "Dormindo", "numeros": [], "nivel": "B", "texto": "SONOLÊNCIA: SÓ SAI DORMINDO"}, {"palavra": "diferente", "numeros": [], "nivel": "B", "texto": "CADA LUGAR DESCANSA DIFERENTE"}], "notas": {"titulo": "ANTES DE DESCANSAR", "palavra": "diferente", "itens": [{"icone": "Mood_Sleepy", "rotulo": "PEGAR NO SONO", "valor": "ATÉ LÁ NÃO DESCANSA", "fato": "sono-pegar-no-sono"}]}, "objetos": [{"id": "movel.furniture_seating_indoor_01_0", "onde": "parede oeste (0.5,5.5)"}, {"id": "objeto.lantern_hurricane", "onde": "chão, em frente ao sofá", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.personagem_bh_maleplayer_subtleboredsigh_01_ogg", "causa": "o bocejo dele"}], "derivados": [], "entra_de": "T1.fim", "transicao": {"tipo": "mistura", "motivo": "ele se senta onde já estava olhando"}, "fato": {"ids": ["sono-cama-mult"]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Dormindo", "onde": "modal", "ve": "ícone de Sonolência"}, {"palavra": "lugar", "onde": "cena", "ve": "ele olha do sofá para o piso", "id": "movel.furniture_seating_indoor_01_0"}]}, "termos": []}
```

### T3 · médio · sessenta por cento
| campo | decisão | motivo |
|---|---|---|
| fala | Dormindo no chão, o cansaço sai com sessenta por cento da velocidade do sofá. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, sala, entre o sofá e o piso | os dois lugares lado a lado |
| luz | 3 h 06, noite de outono, interior; `objeto.lantern_hurricane` aceso a menos de 2 m | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | vazias | o item da ação |
| animação | `animacao.s_seated_standup` → `animacao.s_sitground_in` | ação ligada à fala, nunca parado |
| linha do tempo | 0–1,5 s: levanta do sofá; 1,5–3,5 s: desce e senta no piso, a barra do chão enche até 60%; 3,5–5,4 s: olha para o sofá vazio, barra cheia ao lado | novidade a cada poucos segundos |
| animais | nenhum: cômodo fechado | o lugar fica vivo sem disputar o assunto |
| objetos | `movel.furniture_seating_indoor_01_0` (parede oeste (0.5,5.5)); `objeto.lantern_hurricane` (chão, entre os dois) | o que a fala e a cena pedem |
| chão | tábua do jogo | outono, sem neve |
| câmera | medio | muda de uma fala para a outra |
| transição | mistura: do sofá ao piso, um passo | continuidade |
| duração | 5,8 s (14 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_pz_woodfoot_01_wav`* em: ele descendo na tábua | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "CHÃO: 60%" em "chão" · "SOFÁ: RITMO CHEIO" em "sofá". Nota lateral em "chão": NO CHÃO · PEGAR NO SONO: PODE DEMORAR MAIS | o dado que a cena não diz sozinha |
| fato | sono-cama-mult | só info-validada/ |

```tomada
{"fala": "Dormindo no chão, o cansaço sai com sessenta por cento da velocidade do sofá.", "lugar": "cenario.casaDentro:sala, entre o sofá e o piso", "hora": [3.09, 3.11], "acoes": [{"acao": "animacao.s_seated_standup", "alvo": "sofa@0.8,5.5", "de": 0}, {"acao": "animacao.s_sitground_in", "alvo": "piso@1.8,5.6", "palavra": "sessenta"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "chão", "numeros": ["60"], "nivel": "B", "texto": "CHÃO: 60%"}, {"palavra": "sofá", "numeros": [], "nivel": "B", "texto": "SOFÁ: RITMO CHEIO"}], "notas": {"titulo": "NO CHÃO", "palavra": "chão", "itens": [{"icone": "Mood_Sleepy", "rotulo": "PEGAR NO SONO", "valor": "PODE DEMORAR MAIS", "fato": "sono-pegar-no-sono"}]}, "objetos": [{"id": "movel.furniture_seating_indoor_01_0", "onde": "parede oeste (0.5,5.5)"}, {"id": "objeto.lantern_hurricane", "onde": "chão, entre os dois", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.personagem_pz_woodfoot_01_wav", "causa": "ele descendo na tábua"}], "derivados": [{"numero": "60", "motivo": "chão 0,6 × sofá (cama Média = 1): sono-cama-mult e sono-onde-dormir"}], "entra_de": "T2.fim", "transicao": {"tipo": "mistura", "motivo": "do sofá ao piso, um passo"}, "fato": {"ids": ["sono-cama-mult"]}, "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "chão", "onde": "modal", "ve": "barra do CHÃO parando em 60%"}, {"palavra": "sofá", "onde": "modal", "ve": "barra do SOFÁ cheia"}]}, "termos": []}
```

### T4 · médio · doze contra vinte horas
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, o tempo. Para tirar todo o cansaço, o sofá precisa de doze horas de sono. O chão precisa de vinte. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, sala, piso | ele continua sentado onde o descanso é lento |
| luz | 3 h 09, noite de outono, interior; `objeto.lantern_hurricane` aceso a menos de 2 m | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | vazias | o item da ação |
| animação | `animacao.s_sitground` → `animacao.s_emoteyawn2h` → `animacao.s_sitground_out` | ação ligada à fala, nunca parado |
| linha do tempo | 0–2,5 s: sentado no piso, cartão PARA TIRAR TODO O CANSAÇO; 2,5–4,5 s: contador do SOFÁ sobe até 12 h; 4,5–7,4 s: contador do CHÃO passa dele e para em 20 h, ele começa a se levantar | novidade a cada poucos segundos |
| animais | nenhum: cômodo fechado | o lugar fica vivo sem disputar o assunto |
| objetos | `movel.furniture_seating_indoor_01_0` (parede oeste (0.5,5.5)); `objeto.lantern_hurricane` (chão, ao lado dele) | o que a fala e a cena pedem |
| chão | tábua do jogo | outono, sem neve |
| câmera | sobe | muda de uma fala para a outra |
| transição | mistura: mesma posição, a câmera sobe para os contadores | continuidade |
| duração | 8,5 s (21 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_bh_maleplayer_subtleboredsigh_01_ogg`* em: o bocejo dele | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "SOFÁ 12 H" em "doze" · "CHÃO 20 H" em "vinte". Nota lateral em "cansaço": PARTE FINAL · FIM DA BARRA: DESCANSA MAIS DEVAGAR | o dado que a cena não diz sozinha |
| fato | sono-cama-mult | só info-validada/ |

```tomada
{"fala": "Agora, o tempo. Para tirar todo o cansaço, o sofá precisa de doze horas de sono. O chão precisa de vinte.", "lugar": "cenario.casaDentro:sala, piso", "hora": [3.12, 3.15], "acoes": [{"acao": "animacao.s_sitground", "alvo": "piso@1.8,5.6", "de": 0}, {"acao": "animacao.s_emoteyawn2h", "alvo": "camera", "palavra": "doze"}, {"acao": "animacao.s_sitground_out", "alvo": "piso@1.8,5.6", "palavra": "vinte"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "doze", "numeros": ["12"], "nivel": "B", "texto": "SOFÁ 12 H"}, {"palavra": "vinte", "numeros": ["20"], "nivel": "B", "texto": "CHÃO 20 H"}], "notas": {"titulo": "PARTE FINAL", "palavra": "cansaço", "itens": [{"icone": "Mood_Sleepy", "rotulo": "FIM DA BARRA", "valor": "DESCANSA MAIS DEVAGAR", "fato": "sono-recupera"}]}, "objetos": [{"id": "movel.furniture_seating_indoor_01_0", "onde": "parede oeste (0.5,5.5)"}, {"id": "objeto.lantern_hurricane", "onde": "chão, ao lado dele", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.personagem_bh_maleplayer_subtleboredsigh_01_ogg", "causa": "o bocejo dele"}], "derivados": [], "entra_de": "T3.fim", "transicao": {"tipo": "mistura", "motivo": "mesma posição, a câmera sobe para os contadores"}, "fato": {"ids": ["sono-cama-mult"]}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "doze", "onde": "modal", "ve": "contador do SOFÁ de 0 a 12 h"}, {"palavra": "vinte", "onde": "modal", "ve": "contador do CHÃO de 0 a 20 h"}]}, "termos": []}
```

### T5 · extra · a segunda perda
| campo | decisão | motivo |
|---|---|---|
| fala | Só que o chão também encurta o sono: você levanta mais cedo. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, sala, junto da janela | a janela escura mostra que ele acordou cedo |
| luz | 3 h 11, noite de outono, interior; `objeto.lantern_hurricane` aceso, agora na mão esquerda | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | esquerda pega `objeto.lantern_hurricane_handleupon` | o item da ação |
| animação | `animacao.s_forage` (pega o lampião) → `animacao.s_walk` até a janela | ação ligada à fala, nunca parado |
| linha do tempo | 0–1,5 s: pega o lampião do piso; 1,5–3 s: vira para a janela; 3–5 s: chega ao vidro escuro, cartão SONO MAIS CURTO | novidade a cada poucos segundos |
| animais | nenhum: cômodo fechado | o lugar fica vivo sem disputar o assunto |
| objetos | `objeto.lantern_hurricane_handleupon` (do piso para a mão esquerda); `movel.furniture_seating_indoor_01_8` (junto da janela) | o que a fala e a cena pedem |
| chão | tábua do jogo e o tapete | outono, sem neve |
| câmera | perto | muda de uma fala para a outra |
| transição | mistura: ele se levanta e vai à janela | continuidade |
| duração | 5,0 s (12 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_pz_woodfoot_01_wav`* em: o pé dele na tábua | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "NO CHÃO: SONO MAIS CURTO" em "encurta". Nota lateral em "sono": TRAÇOS · DORMINHOCO: DORME MAIS | o dado que a cena não diz sozinha |
| fato | sono-duracao | só info-validada/ |

```tomada
{"fala": "Só que o chão também encurta o sono: você levanta mais cedo.", "lugar": "cenario.casaDentro:sala, junto da janela", "hora": [3.16, 3.18], "acoes": [{"acao": "animacao.s_forage", "alvo": "lampiao@1.8,5.2", "de": 0, "pega": {"item": "objeto.lantern_hurricane_handleupon", "mao": "L"}}, {"acao": "animacao.s_walk", "alvo": "janela@2.5,0.8", "palavra": "encurta"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "encurta", "numeros": [], "nivel": "B", "texto": "NO CHÃO: SONO MAIS CURTO"}], "notas": {"titulo": "TRAÇOS", "palavra": "sono", "itens": [{"icone": "Mood_Sleepy", "rotulo": "DORMINHOCO", "valor": "DORME MAIS", "fato": "sono-tracos-mult"}]}, "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "do piso para a mão esquerda", "estado": "aceso"}, {"id": "movel.furniture_seating_indoor_01_8", "onde": "junto da janela"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.personagem_pz_woodfoot_01_wav", "causa": "o pé dele na tábua"}], "derivados": [], "entra_de": "T4.fim", "transicao": {"tipo": "mistura", "motivo": "ele se levanta e vai à janela"}, "fato": {"ids": ["sono-duracao"]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "encurta", "onde": "cena", "ve": "a janela ainda escura e ele já acordado", "id": "hora"}]}, "termos": []}
```

### T6 · extra · VIRADA: sete contra menos de cinco
| campo | decisão | motivo |
|---|---|---|
| fala | Quando bate a Sonolência, o primeiro aviso de sono, o sofá dá sete horas. No chão, nem cinco. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, sala, sofá e piso | o mesmo aviso de sono nos dois lugares |
| luz | 3 h 14, noite de outono, interior; `objeto.lantern_hurricane_handleupon` na mão dele | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | `objeto.lantern_hurricane_handleupon` na esquerda | o item da ação |
| animação | `animacao.s_sitdown` no sofá → `animacao.s_seated_standup` → `animacao.s_stretch` | ação ligada à fala, nunca parado |
| linha do tempo | 0–2,5 s: senta no sofá, ícone de Sonolência grande; 2,5–4,5 s: SOFÁ 7 H; 4,5–7,6 s: levanta, fica sobre o ponto do piso onde acordou e espreguiça mal dormido, CHÃO MENOS DE 5 H em vermelho | novidade a cada poucos segundos |
| animais | nenhum: cômodo fechado | o lugar fica vivo sem disputar o assunto |
| objetos | `movel.furniture_seating_indoor_01_0` (parede oeste (0.5,5.5)); `objeto.lantern_hurricane_handleupon` (mão esquerda); `objeto.mug` (chão, virada, no ponto onde dormiu) | o que a fala e a cena pedem |
| chão | tábua do jogo, a caneca virada | outono, sem neve |
| câmera | alto-desce | muda de uma fala para a outra |
| transição | corte: da janela de volta ao sofá, para comparar os dois lugares | continuidade |
| duração | 7,3 s (18 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_bh_maleplayer_subtlereliefsigh_01_ogg`* em: ele sentando no sofá; `som.personagem_bh_maleplayer_subtlesadsigh_01_ogg`* em: ele vendo o piso | som do jogo com causa à vista |
| modal | A · `Q.bloco`: "SOFÁ 7 H" em "sete" · "CHÃO: MENOS DE 5 H" em "nem cinco". Nota lateral em "Quando": PARA DEITAR · QUASE DESCANSADO: NÃO DÁ PARA DORMIR | o dado que a cena não diz sozinha |
| fato | sono-duracao | só info-validada/ |

```tomada
{"fala": "Quando bate a Sonolência, o primeiro aviso de sono, o sofá dá sete horas. No chão, nem cinco.", "lugar": "cenario.casaDentro:sala, sofá e piso", "hora": [3.19, 3.22], "acoes": [{"acao": "animacao.s_sitdown", "alvo": "sofa@0.8,5.5", "de": 0}, {"acao": "animacao.s_seated_standup", "alvo": "sofa@0.8,5.5", "palavra": "No chão"}, {"acao": "animacao.s_stretch", "alvo": "camera", "palavra": "nem cinco"}], "maos_inicio": {"R": null, "L": "objeto.lantern_hurricane_handleupon"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": null}, "modais": [{"palavra": "sete", "numeros": ["7"], "nivel": "A", "texto": "SOFÁ 7 H"}, {"palavra": "nem cinco", "numeros": ["5"], "nivel": "A", "texto": "CHÃO: MENOS DE 5 H"}], "notas": {"titulo": "PARA DEITAR", "palavra": "Quando", "itens": [{"icone": "Mood_Sleepy", "rotulo": "QUASE DESCANSADO", "valor": "NÃO DÁ PARA DORMIR", "fato": "sono-limiar"}]}, "objetos": [{"id": "movel.furniture_seating_indoor_01_0", "onde": "parede oeste (0.5,5.5)"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "mão esquerda", "estado": "aceso"}, {"id": "objeto.mug", "onde": "chão, virada, no ponto onde dormiu"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.personagem_bh_maleplayer_subtlereliefsigh_01_ogg", "causa": "ele sentando no sofá"}, {"id": "som.personagem_bh_maleplayer_subtlesadsigh_01_ogg", "causa": "ele vendo o piso"}], "derivados": [{"numero": "5", "motivo": "7 h na Sonolência × 0,7 do chão = 4,9 h (sono-duracao)"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "da janela de volta ao sofá, para comparar os dois lugares"}, "fato": {"ids": ["sono-duracao"]}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "sete", "onde": "modal", "ve": "SOFÁ 7 H"}, {"palavra": "nem cinco", "onde": "modal", "ve": "CHÃO MENOS DE 5 H em vermelho"}]}, "termos": [{"termo": "Sonolência", "explica": "o primeiro aviso de sono", "mostra": "modal"}]}
```

### T7 · extra · duas perdas juntas
| campo | decisão | motivo |
|---|---|---|
| fala | São menos horas, e cada hora descansa menos. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, porta da sala | ele já sai para resolver |
| luz | 3 h 16, noite de outono, interior; `objeto.lantern_hurricane_handleupon` na mão dele | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | `objeto.lantern_hurricane_handleupon` na esquerda | o item da ação |
| animação | `animacao.s_emotetiredstretch2h` → `animacao.s_walk` até a porta | ação ligada à fala, nunca parado |
| linha do tempo | 0–1,8 s: espreguiça cansado, MENOS HORAS; 1,8–3,5 s: vai à porta, DESCANSO MAIS LENTO soma no cartão | novidade a cada poucos segundos |
| animais | nenhum: cômodo fechado | o lugar fica vivo sem disputar o assunto |
| objetos | `objeto.lantern_hurricane_handleupon` (mão esquerda) | o que a fala e a cena pedem |
| chão | tábua do jogo | outono, sem neve |
| câmera | medio | muda de uma fala para a outra |
| transição | mistura: do sofá para a porta | continuidade |
| duração | 3,5 s (8 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_bh_maleplayer_subtleboredsigh_01_ogg`* em: ele espreguiçando | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "MENOS HORAS" em "menos horas" · "E DESCANSO MAIS LENTO" em "cada hora". Nota lateral em "menos": DEPOIS DE ACORDAR · DORMIR DE NOVO: SÓ APÓS 1 HORA | o dado que a cena não diz sozinha |
| fato | sono-duracao | só info-validada/ |

```tomada
{"fala": "São menos horas, e cada hora descansa menos.", "lugar": "cenario.casaDentro:porta da sala", "hora": [3.23, 3.24], "acoes": [{"acao": "animacao.s_emotetiredstretch2h", "alvo": "camera", "de": 0}, {"acao": "animacao.s_walk", "alvo": "porta@4.0,7.0", "palavra": "cada hora"}], "maos_inicio": {"R": null, "L": "objeto.lantern_hurricane_handleupon"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "menos horas", "numeros": [], "nivel": "B", "texto": "MENOS HORAS"}, {"palavra": "cada hora", "numeros": [], "nivel": "B", "texto": "E DESCANSO MAIS LENTO"}], "notas": {"titulo": "DEPOIS DE ACORDAR", "palavra": "menos", "itens": [{"icone": "Mood_Sleepy", "rotulo": "DORMIR DE NOVO", "valor": "SÓ APÓS 1 HORA", "fato": "sono-bloqueio-regra"}]}, "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "mão esquerda", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.personagem_bh_maleplayer_subtleboredsigh_01_ogg", "causa": "ele espreguiçando"}], "derivados": [], "entra_de": "T6.fim", "transicao": {"tipo": "mistura", "motivo": "do sofá para a porta"}, "fato": {"ids": ["sono-duracao"]}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "menos horas", "onde": "modal", "ve": "MENOS HORAS"}, {"palavra": "descansa", "onde": "modal", "ve": "E DESCANSO MAIS LENTO"}]}, "termos": []}
```

### T8 · convite · a fogueira
| campo | decisão | motivo |
|---|---|---|
| fala | Segue o Manual: no próximo, a fogueira dentro de casa que pode virar incêndio. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, quintal, casa vista de fora | a casa inteira com telhado e o fogo perto dela |
| luz | 3 h 18, noite de outono, exterior; `objeto.fogueira` acesa no quintal e `objeto.lantern_hurricane_handleupon` na mão | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | `objeto.lantern_hurricane_handleupon` na esquerda | o item da ação |
| animação | `animacao.s_walk` para fora → `animacao.s_idle` olhando do fogo para a porta aberta da casa | ação ligada à fala, nunca parado |
| linha do tempo | 0–2 s: sai pela porta, a câmera sobe e mostra a casa com telhado; 2–4,8 s: para a um ladrilho da fogueira e olha do fogo para dentro da porta aberta, cartão do próximo | novidade a cada poucos segundos |
| animais | `animal.raccoon` mexendo na caixa térmica, no fundo do quintal | o lugar fica vivo sem disputar o assunto |
| objetos | `objeto.fogueira` (quintal (8.0,9.0)); `objeto.firewoodbundle` (junto da fogueira); `cenario.telhadoDuasAguas` (sobre a casa); `objeto.cooler_ground` (fundo do quintal); `objeto.lantern_hurricane_handleupon` (mão esquerda) | o que a fala e a cena pedem |
| chão | grama do jogo com folhas de outono e trilha de terra | outono, sem neve |
| câmera | sobe | muda de uma fala para a outra |
| transição | corte: de dentro para o quintal: a casa vista de fora | continuidade |
| duração | 5,8 s (14 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_pz_grassfoot_01_wav`* em: o pé dele na grama; `som.ambiente_e_clima_campfire_wav`* em: a fogueira; `som.ambiente_e_clima_pz_owl_01_wav`* em: a coruja nas árvores | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "NOITE NA BASE" em "Manual" · "FOGUEIRA DENTRO DE CASA" em "fogueira" | o dado que a cena não diz sozinha |
| fato | fogo-dentro-de-casa | só info-validada/ |

```tomada
{"fala": "Segue o Manual: no próximo, a fogueira dentro de casa que pode virar incêndio.", "lugar": "cenario.casaDentro:quintal, casa vista de fora", "hora": [3.25, 3.27], "acoes": [{"acao": "animacao.s_walk", "alvo": "fogueira@8.0,9.5", "de": 0}, {"acao": "animacao.s_idle", "alvo": "fogueira@8.0,9.0", "palavra": "fogueira"}], "maos_inicio": {"R": null, "L": "objeto.lantern_hurricane_handleupon"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "Manual", "numeros": [], "nivel": "B", "texto": "NOITE NA BASE"}, {"palavra": "fogueira", "numeros": [], "nivel": "B", "texto": "FOGUEIRA DENTRO DE CASA"}], "objetos": [{"id": "objeto.fogueira", "onde": "quintal (8.0,9.0)", "estado": "aceso"}, {"id": "objeto.firewoodbundle", "onde": "junto da fogueira"}, {"id": "cenario.telhadoDuasAguas", "onde": "sobre a casa"}, {"id": "objeto.cooler_ground", "onde": "fundo do quintal"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "mão esquerda", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": true}], "sons": [{"id": "som.personagem_pz_grassfoot_01_wav", "causa": "o pé dele na grama"}, {"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira"}, {"id": "som.ambiente_e_clima_pz_owl_01_wav", "causa": "a coruja nas árvores"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "de dentro para o quintal: a casa vista de fora"}, "fato": {"ids": ["fogo-dentro-de-casa"]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Manual", "onde": "modal", "ve": "NOITE NA BASE"}, {"palavra": "fogueira", "onde": "cena", "ve": "a fogueira acesa ao lado da casa", "id": "objeto.fogueira"}]}, "termos": []}
```

### T9 · solução · a cama
| campo | decisão | motivo |
|---|---|---|
| fala | Quase toda cama descansa mais rápido que o sofá. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, quarto, cama | a melhor opção à vista |
| luz | 3 h 20, noite de outono, interior; `objeto.lantern_hurricane` aceso no criado-mudo | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | `objeto.lantern_hurricane_handleupon` vai para o criado-mudo; direita vazia | o item da ação |
| animação | `animacao.s_forage` (pousa o lampião) → `animacao.s_sitdown` na beira da cama | ação ligada à fala, nunca parado |
| linha do tempo | 0–1,5 s: pousa o lampião no criado-mudo; 1,5–4 s: senta na beira da cama, cartão CAMA MAIS RÁPIDA QUE O SOFÁ | novidade a cada poucos segundos |
| animais | nenhum: cômodo fechado | o lugar fica vivo sem disputar o assunto |
| objetos | `movel.furniture_bedding_01_25` (quarto, cabeceira na parede); `objeto.lantern_hurricane` (criado-mudo) | o que a fala e a cena pedem |
| chão | tábua do jogo e tapete do quarto | outono, sem neve |
| câmera | alto | muda de uma fala para a outra |
| transição | corte: do quintal para o quarto: a melhor opção primeiro | continuidade |
| duração | 3,9 s (9 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_bh_maleplayer_subtlereliefsigh_01_ogg`* em: ele sentando | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "CAMA: MAIS RÁPIDA" em "cama" · "QUE O SOFÁ" em "sofá". Nota lateral em "rápido": CAMA BOA · COM TRAVESSEIRO: DESCANSA AINDA MAIS | o dado que a cena não diz sozinha |
| fato | sono-cama-mult | só info-validada/ |

```tomada
{"fala": "Quase toda cama descansa mais rápido que o sofá.", "lugar": "cenario.casaDentro:quarto, cama", "hora": [3.28, 3.3], "acoes": [{"acao": "animacao.s_forage", "alvo": "criado@3.6,8.6", "de": 0, "larga": {"item": "objeto.lantern_hurricane_handleupon", "mao": "L", "onde": "criado-mudo"}}, {"acao": "animacao.s_sitdown", "alvo": "cama@2.5,9.2", "palavra": "mais rápido"}], "maos_inicio": {"R": null, "L": "objeto.lantern_hurricane_handleupon"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "cama", "numeros": [], "nivel": "B", "texto": "CAMA: MAIS RÁPIDA"}, {"palavra": "sofá", "numeros": [], "nivel": "B", "texto": "QUE O SOFÁ"}], "notas": {"titulo": "CAMA BOA", "palavra": "rápido", "itens": [{"icone": "Item_Pillow", "rotulo": "COM TRAVESSEIRO", "valor": "DESCANSA AINDA MAIS", "fato": "sono-cama-mult"}]}, "objetos": [{"id": "movel.furniture_bedding_01_25", "onde": "quarto, cabeceira na parede"}, {"id": "objeto.lantern_hurricane", "onde": "criado-mudo", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.personagem_bh_maleplayer_subtlereliefsigh_01_ogg", "causa": "ele sentando"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "do quintal para o quarto: a melhor opção primeiro"}, "fato": {"ids": ["sono-cama-mult"]}, "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "cama", "onde": "cena", "ve": "ele sentado na cama", "id": "movel.furniture_bedding_01_25"}, {"palavra": "sofá", "onde": "modal", "ve": "o sofá no cartão, ao lado da cama", "id": "movel.furniture_seating_indoor_01_0"}]}, "termos": []}
```

### T10 · solução · saco e barraca
| campo | decisão | motivo |
|---|---|---|
| fala | O saco de dormir rende noventa por cento do sofá. Dentro da barraca, o saco descansa igual ao sofá. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, quintal, barraca | o saco fora e dentro da barraca |
| luz | 3 h 22, noite de outono, exterior; `objeto.fogueira` acesa e `objeto.lantern_hurricane` no chão ao lado da barraca | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | vazias (o lampião fica no chão) | o item da ação |
| animação | `animacao.s_walk` → `animacao.s_forage` (arruma o saco) → `animacao.s_stretch` | ação ligada à fala, nunca parado |
| linha do tempo | 0–1,5 s: chega ao saco aberto na grama, casa com telhado atrás; 1,5–4 s: agacha e arruma o saco, SACO 90%; 4–6,6 s: levanta ao lado da barraca com outro saco dentro, NA BARRACA: IGUAL AO SOFÁ | novidade a cada poucos segundos |
| animais | `animal.raccoon` ainda na caixa térmica, ao fundo | o lugar fica vivo sem disputar o assunto |
| objetos | `movel.camping_02_20` (grama (9.0,11.4)); `movel.camping_01_2` (quintal, com saco de dormir dentro (10.2,10.6)); `objeto.lantern_hurricane` (chão, junto da barraca); `objeto.fogueira` (quintal (8.0,9.0)); `cenario.telhadoDuasAguas` (sobre a casa) | o que a fala e a cena pedem |
| chão | grama do jogo com folhas de outono | outono, sem neve |
| câmera | medio | muda de uma fala para a outra |
| transição | corte: do quarto para a barraca no quintal | continuidade |
| duração | 7,7 s (19 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_pz_grassfoot_01_wav`* em: o pé dele; `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg`* em: ele arrumando o saco; `som.ambiente_e_clima_campfire_wav`* em: a fogueira | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "SACO NO CHÃO: 90%" em "noventa" · "NA BARRACA: IGUAL AO SOFÁ" em "barraca". Nota lateral em "saco": ALTA QUALIDADE · FORA DA BARRACA: RENDE IGUAL AOS OUTROS | o dado que a cena não diz sozinha |
| fato | sono-onde-dormir | só info-validada/ |

```tomada
{"fala": "O saco de dormir rende noventa por cento do sofá. Dentro da barraca, o saco descansa igual ao sofá.", "lugar": "cenario.casaDentro:quintal, barraca", "hora": [3.31, 3.32], "acoes": [{"acao": "animacao.s_walk", "alvo": "saco@9.0,11.0", "de": 0}, {"acao": "animacao.s_forage", "alvo": "saco@9.0,11.4", "palavra": "noventa"}, {"acao": "animacao.s_stretch", "alvo": "camera", "palavra": "barraca"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "noventa", "numeros": ["90"], "nivel": "B", "texto": "SACO NO CHÃO: 90%"}, {"palavra": "barraca", "numeros": [], "nivel": "B", "texto": "NA BARRACA: IGUAL AO SOFÁ"}], "notas": {"titulo": "ALTA QUALIDADE", "palavra": "saco", "itens": [{"icone": "Item_SleepingBag", "rotulo": "FORA DA BARRACA", "valor": "RENDE IGUAL AOS OUTROS", "fato": "sono-onde-dormir"}]}, "objetos": [{"id": "movel.camping_02_20", "onde": "grama (9.0,11.4)"}, {"id": "movel.camping_01_2", "onde": "quintal, com saco de dormir dentro (10.2,10.6)"}, {"id": "objeto.lantern_hurricane", "onde": "chão, junto da barraca", "estado": "aceso"}, {"id": "objeto.fogueira", "onde": "quintal (8.0,9.0)", "estado": "aceso"}, {"id": "cenario.telhadoDuasAguas", "onde": "sobre a casa"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": true}], "sons": [{"id": "som.personagem_pz_grassfoot_01_wav", "causa": "o pé dele"}, {"id": "som.jogo_b42_player_rummage_in_inventory_loop_02_ogg", "causa": "ele arrumando o saco"}, {"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira"}], "derivados": [{"numero": "90", "motivo": "saco de dormir = Ruim 0,9 (sono-onde-dormir, sono-cama-mult)"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "do quarto para a barraca no quintal"}, "fato": {"ids": ["sono-onde-dormir"]}, "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "noventa", "onde": "cena", "ve": "o saco sozinho na grama", "id": "movel.camping_02_20"}, {"palavra": "barraca", "onde": "cena", "ve": "o saco dentro da barraca", "id": "movel.camping_01_2"}]}, "termos": []}
```

### T11 · solução · travesseiro
| campo | decisão | motivo |
|---|---|---|
| fala | Sem nada disso, leve um travesseiro na mão. No chão, o cansaço sai com setenta e cinco por cento da velocidade do sofá. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, quarto | o travesseiro está em cima da cama |
| luz | 3 h 24, noite de outono, interior; `objeto.lantern_hurricane_handleupon` na mão dele | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | `objeto.lantern_hurricane_handleupon` na esquerda; direita pega `objeto.pillow` | o item da ação |
| animação | `animacao.s_forage` na altura da cama (pega o travesseiro) → `animacao.s_idle` | ação ligada à fala, nunca parado |
| linha do tempo | 0–2 s: já junto da cama, estende a mão; 2–3,8 s: pega o travesseiro grande; 3,8–6 s: vira para a câmera com ele; 6–7,7 s: barra CHÃO + TRAVESSEIRO sobe de 60 para 75% | novidade a cada poucos segundos |
| animais | nenhum: cômodo fechado | o lugar fica vivo sem disputar o assunto |
| objetos | `movel.furniture_bedding_01_25` (quarto, cabeceira na parede); `objeto.pillow` (da cama para a mão direita); `objeto.lantern_hurricane_handleupon` (mão esquerda) | o que a fala e a cena pedem |
| chão | tábua do jogo e tapete do quarto | outono, sem neve |
| câmera | perto | muda de uma fala para a outra |
| transição | corte: do quintal para o quarto: o último recurso | continuidade |
| duração | 9,2 s (23 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_pz_woodfoot_01_wav`* em: o pé dele; `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg`* em: ele pegando o travesseiro | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "TRAVESSEIRO NA MÃO" em "travesseiro" · "CHÃO + TRAVESSEIRO: 75%" em "setenta". Nota lateral em "mão": TRAVESSEIRO · TAMBÉM VALE: NO CHÃO DO MESMO QUADRADO | o dado que a cena não diz sozinha |
| fato | sono-cama-mult | só info-validada/ |

```tomada
{"fala": "Sem nada disso, leve um travesseiro na mão. No chão, o cansaço sai com setenta e cinco por cento da velocidade do sofá.", "lugar": "cenario.casaDentro:quarto", "hora": [3.33, 3.35], "acoes": [{"acao": "animacao.s_forage", "alvo": "travesseiro@2.5,9.0", "de": 0, "pega": {"item": "objeto.pillow", "mao": "R"}}, {"acao": "animacao.s_idle", "alvo": "camera", "palavra": "setenta"}], "maos_inicio": {"R": null, "L": "objeto.lantern_hurricane_handleupon"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "travesseiro", "numeros": [], "nivel": "B", "texto": "TRAVESSEIRO NA MÃO"}, {"palavra": "setenta", "numeros": ["75"], "nivel": "B", "texto": "CHÃO + TRAVESSEIRO: 75%"}], "notas": {"titulo": "TRAVESSEIRO", "palavra": "mão", "itens": [{"icone": "Item_Pillow", "rotulo": "TAMBÉM VALE", "valor": "NO CHÃO DO MESMO QUADRADO", "fato": "sono-onde-dormir"}]}, "objetos": [{"id": "movel.furniture_bedding_01_25", "onde": "quarto, cabeceira na parede"}, {"id": "objeto.pillow", "onde": "da cama para a mão direita"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "mão esquerda", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.personagem_pz_woodfoot_01_wav", "causa": "o pé dele"}, {"id": "som.jogo_b42_player_rummage_in_inventory_loop_02_ogg", "causa": "ele pegando o travesseiro"}], "derivados": [{"numero": "75", "motivo": "chão com Travesseiro 0,75 (sono-cama-mult)"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "do quintal para o quarto: o último recurso"}, "fato": {"ids": ["sono-cama-mult"]}, "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "travesseiro", "onde": "cena", "ve": "o travesseiro na mão dele", "id": "objeto.pillow"}, {"palavra": "setenta", "onde": "modal", "ve": "CHÃO 60 → 75%"}]}, "termos": []}
```

### T12 · fecho · resumo
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: no chão você acorda antes. Use cama, sofá ou saco; sem eles, travesseiro. | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, sala, sofá | o lugar certo, no mesmo cômodo do gancho |
| luz | 3 h 26, noite de outono, interior; `objeto.lantern_hurricane` aceso no chão junto do sofá | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | `objeto.pillow` na direita | o item da ação |
| animação | `animacao.s_walk` → `animacao.s_sitdown` no sofá | ação ligada à fala, nunca parado |
| linha do tempo | 0–1,5 s: passa por cima do ponto do piso, CHÃO: ACORDA ANTES; 1,5–3,5 s: senta no sofá, CAMA, SOFÁ OU SACO; 3,5–5,4 s: ajeita o travesseiro no colo, SENÃO: TRAVESSEIRO | novidade a cada poucos segundos |
| animais | nenhum: cômodo fechado | o lugar fica vivo sem disputar o assunto |
| objetos | `movel.furniture_seating_indoor_01_0` (parede oeste (0.5,5.5)); `objeto.pillow` (mão direita); `objeto.lantern_hurricane` (chão junto do sofá) | o que a fala e a cena pedem |
| chão | tábua do jogo | outono, sem neve |
| câmera | medio | muda de uma fala para a outra |
| transição | corte: de volta à sala do gancho | continuidade |
| duração | 5,8 s (14 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_pz_woodfoot_01_wav`* em: o pé dele; `som.personagem_bh_maleplayer_subtlereliefsigh_01_ogg`* em: ele sentando no sofá | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "CHÃO: ACORDA ANTES" em "chão" · "CAMA, SOFÁ OU SACO" em "cama" · "SEM ELES: TRAVESSEIRO" em "travesseiro" | o dado que a cena não diz sozinha |
| fato | sono-cama-mult | só info-validada/ |

```tomada
{"fala": "Resumindo: no chão você acorda antes. Use cama, sofá ou saco; sem eles, travesseiro.", "lugar": "cenario.casaDentro:sala, sofá", "hora": [3.36, 3.38], "acoes": [{"acao": "animacao.s_walk", "alvo": "sofa@1.2,5.5", "de": 0}, {"acao": "animacao.s_sitdown", "alvo": "sofa@0.8,5.5", "palavra": "Use"}], "maos_inicio": {"R": "objeto.pillow", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "chão", "numeros": [], "nivel": "B", "texto": "CHÃO: ACORDA ANTES"}, {"palavra": "cama", "numeros": [], "nivel": "B", "texto": "CAMA, SOFÁ OU SACO"}, {"palavra": "travesseiro", "numeros": [], "nivel": "B", "texto": "SEM ELES: TRAVESSEIRO"}], "objetos": [{"id": "movel.furniture_seating_indoor_01_0", "onde": "parede oeste (0.5,5.5)"}, {"id": "objeto.pillow", "onde": "mão direita"}, {"id": "objeto.lantern_hurricane", "onde": "chão junto do sofá", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.personagem_pz_woodfoot_01_wav", "causa": "o pé dele"}, {"id": "som.personagem_bh_maleplayer_subtlereliefsigh_01_ogg", "causa": "ele sentando no sofá"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "de volta à sala do gancho"}, "fato": {"ids": ["sono-cama-mult"]}, "exemplo": {"tipo": "recap", "partes": [{"palavra": "chão", "onde": "cena", "ve": "ele passa pelo ponto do piso sem parar", "id": "lugar"}, {"palavra": "sofá", "onde": "cena", "ve": "ele sentado no sofá", "id": "movel.furniture_seating_indoor_01_0"}, {"palavra": "travesseiro", "onde": "cena", "ve": "o travesseiro no colo", "id": "objeto.pillow"}]}, "termos": []}
```

### T13 · fecho · pergunta que volta ao 1º quadro
| campo | decisão | motivo |
|---|---|---|
| fala | Onde o seu personagem dorme hoje? | fácil de ouvir sem conhecer o jogo |
| lugar | `cenario.casaDentro`*, sala, chão (1.8,5.6) | o mesmo ponto e enquadramento da T0 |
| luz | 3 h 28, noite de outono, interior; `objeto.lantern_hurricane` aceso no chão a menos de 1 m | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`: camisa de flanela, camiseta, jeans e meias; sem bota, chapéu nem mochila | por cenário (P20): acabou de acordar, mesma roupa o vídeo todo |
| mão | vazias | o item da ação |
| animação | `animacao.s_asleep` apoiado no piso, olhos abertos na câmera (a pose do quadro 0) | ação ligada à fala, nunca parado |
| linha do tempo | 0–1,5 s: deitado no piso, olha o sofá vazio; 1,5–2,8 s: vira os olhos para a câmera, que fecha no rosto; 2,8–3,9 s: enquadramento do quadro 0 | novidade a cada poucos segundos |
| animais | nenhum: cômodo fechado | o lugar fica vivo sem disputar o assunto |
| objetos | `objeto.lantern_hurricane` (chão, ao lado da cabeça); `movel.furniture_seating_indoor_01_0` (parede oeste, logo atrás dele (0.5,5.5)); `objeto.mug` (chão, junto do lampião, virada) | o que a fala e a cena pedem |
| chão | tábua do jogo, a caneca virada | outono, sem neve |
| câmera | perto | muda de uma fala para a outra |
| transição | corte: volta ao ponto e à pose do 1º quadro, para o vídeo recomeçar sem emenda | continuidade |
| duração | 2,7 s (6 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* em: os grilos lá fora | som do jogo com causa à vista |
| modal | sem modal: pergunta, sem dado | o dado que a cena não diz sozinha |
| fato | nenhum: pergunta, sem regra nova | só info-validada/ |

```tomada
{"fala": "Onde o seu personagem dorme hoje?", "lugar": "cenario.casaDentro:sala, chão (1.8,5.6)", "hora": [3.39, 3.4], "acoes": [{"acao": "animacao.s_asleep", "alvo": "piso@1.8,5.6", "de": 0}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [], "sem_modal": "pergunta, sem dado", "objetos": [{"id": "objeto.lantern_hurricane", "onde": "chão, ao lado da cabeça", "estado": "aceso"}, {"id": "movel.furniture_seating_indoor_01_0", "onde": "parede oeste, logo atrás dele (0.5,5.5)"}, {"id": "objeto.mug", "onde": "chão, junto do lampião, virada"}], "fontes": [{"id": "lampiao", "acesa": true}], "sons": [{"id": "som.ambiente_e_clima_ambientoutsidecricketsnight_ogg", "causa": "os grilos lá fora"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "volta ao ponto e à pose do 1º quadro, para o vídeo recomeçar sem emenda"}, "fato": {"ids": []}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "dorme", "onde": "cena", "ve": "ele deitado no mesmo ponto do 1º quadro, o sofá vazio atrás", "id": "lugar"}]}, "termos": []}
```

## Animação (plano por tomada)

| T | o que acontece (causa → efeito) | não pode acontecer |
|---|---|---|
| T0 | acorda no piso, se ergue, leva a mão às costas | corpo flutuando ou afundado no piso |
| T1 | anda até o sofá e olha o piso | pé escorregando |
| T2 | senta no sofá e boceja | nádega atravessando o assento |
| T3 | levanta do sofá e senta no piso | teleporte entre sofá e piso |
| T4 | boceja sentado e começa a levantar | adormecer (acabou de acordar) |
| T5 | pega o lampião e vai à janela | lampião atravessando a perna |
| T6 | senta no sofá, levanta e espreguiça sobre o piso | parado mais de 3 s |
| T7 | espreguiça e vai à porta | atravessar a porta fechada |
| T8 | sai, para a um ladrilho do fogo e olha a casa | entrar na fogueira |
| T9 | pousa o lampião e senta na cama | deitar e dormir |
| T10 | arruma o saco e se levanta junto da barraca | atravessar a lona |
| T11 | pega o travesseiro da cama | travesseiro no rosto |
| T12 | senta no sofá com o travesseiro | travesseiro atravessando o corpo |
| T13 | deitado no piso, olha o sofá e a câmera | olhos fechados; terminar fora do quadro 0 |

### Conferir no render
- Deitado no piso (T0, T13): `s_asleep` apoiado no chão, sem a altura da cama.
- A casa de fora (T8, T10) tem telhado e nenhuma parede cortada aparecendo.

## Voz (ElevenLabs)
[curioso] Dormiu no chão? Você vai acordar mais cedo.

[calmo] Sem móvel nem saco de dormir embaixo, o jogo considera chão. Dormindo, cada lugar descansa diferente. Dormindo no chão, o cansaço sai com sessenta por cento da velocidade do sofá. Agora, o tempo. Para tirar todo o cansaço, o sofá precisa de doze horas de sono. O chão precisa de vinte.

[sério] Só que o chão também encurta o sono: você levanta mais cedo. Quando bate a Sonolência, o primeiro aviso de sono, o sofá dá sete horas. No chão, nem cinco. São menos horas, e cada hora descansa menos. Segue o Manual: no próximo, a fogueira dentro de casa que pode virar incêndio.

[confiante] Quase toda cama descansa mais rápido que o sofá. O saco de dormir rende noventa por cento do sofá. Dentro da barraca, o saco descansa igual ao sofá. Sem nada disso, leve um travesseiro na mão. No chão, o cansaço sai com setenta e cinco por cento da velocidade do sofá.

[animado] Resumindo: no chão você acorda antes. Use cama, sofá ou saco; sem eles, travesseiro. Onde o seu personagem dorme hoje?

## Ícones grandes (sempre que o item ou moodle é citado)
| T | ícone |
|---|---|
| T1 | `Item_Mattress`, sprite do sofá `furniture_seating_indoor_01_0`, `Item_SleepingBag` |
| T2, T6 | `Mood_Sleepy` (Sonolência) |
| T3, T4 | sprite do sofá ao lado da barra e do contador |
| T9 | sprite da cama `furniture_bedding_01_25` |
| T10 | `Item_SleepingBag`, sprite da barraca `camping_01_2` |
| T11 | `Item_Pillow` |

## Capa
- **Título:** NO CHÃO VOCÊ / ACORDA ANTES
- **Pose:** ele sentado no piso, sofá vazio atrás, lampião ao lado.
- **Ícones:** `Mood_Sleepy`, `Item_Pillow`. **Chip:** SOFÁ 7 H, CHÃO MENOS DE 5 H.

## Ideias para outros vídeos
- O pesadelo que acorda o personagem em pânico (`sono-pesadelo`).
- Traços que mudam o sono (`sono-tracos-mult`).

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Montagem: deitar no piso (`s_asleep` apoiado no chão; o jogo não tem clipe de ficar de pé para deitado no piso, por isso a T13 entra por corte) precisa estar no kit (`tomada.js`).
- Montagem: telhado na casa de `casaDentro` só nas tomadas de fora (T8, T10); sofá, cama de casal, barraca e saco entram na montagem do lugar; coordenadas das fichas são relativas e serão medidas.
- `info-validada/sono.md` (`sono-cama`) diz que o chão alonga o sono; o código (`sono-duracao`) diz que encurta. Corrigir a linha.
- T0: mão nas costas e olheiras são acabamento além do jogo; conferir no quadro se `s_stretch` leva a mão às costas.
- Confirmar na montagem os ícones `Item_Pillow`, `Item_SleepingBag` e `Mood_Sleepy`.
- Passar pelo `revisor-roteiro`.
