---
ep: 74
tema: Arranhão, corte e mordida: o que cada ferida faz e o que decide entre elas
responsavel: bruno
status: validado
nicho: Cidade e rua
build: B42.22
fatos: [zum-ataque-ferida, zum-ataque-grupo, zum-ataque-costas, zum-ataque-onde, zum-arrastar, med-chance, med-knox-prazo, med-knox-painel, med-knox-mal-estar, med-mordida-inicio, cost-defesa, combate-pisao, combate-empurrao, combate-empurrao-derrubar, combate-costas-dano]
gancho_tipo: comparacao
serie: Antes que seja tarde
proximo: qual profissão vale os seus pontos
luz: tarde de verão na praça (17 h 00 a 17 h 15); sol a oeste, sem fonte acesa
estacao: verão
acao: animacao.s_attackbat (golpe) e s_shove_bat (empurrar)
destaque: nível A em T0 (×1 → ×3, vermelho) e T5 (14% contra 44%, vermelho)
variacoes: objeto.baseballbat, objeto.bandage, objeto.firstaidkit_camping
tomadas: aprovadas 27/12 (revisor)
---

# EP74 — Dois zumbis, três vezes mais mordida · ROTEIRO v3

**Gancho:** "Esse segundo zumbi triplica a mordida."
**Virada (capa):** 1 ZUMBI: 14% · 2 ZUMBIS: 44% (de frente)
**Regra prática:** empurre, recue e não deixe dois zumbis chegarem juntos.
**Convite:** "Segue o Manual: no próximo, qual profissão vale os seus pontos."
**Duração:** 183 palavras ÷ 2,5 = 73 s de voz, 13 tomadas.

## Ganchos testados
Nota de 0 a 5 por coluna, máximo 25. **3 s** = quem nunca jogou entende; **só deste** = não cabe em outro episódio; **1º quadro** = funciona sem som; **pergunta** = abre dúvida; **verdade** = sai dos fatos.

| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | verdade | soma |
|---|---|---|---|---|---|---|---|---|
| 1 | **Esse segundo zumbi triplica a mordida.** | comparacao | 5 | 5 | 5 | 5 | 5 | **25** |
| 1b | Dois zumbis juntos triplicam a mordida. | comparacao | 5 | 5 | 5 | 4 | 5 | 24 |
| 2 | Um zumbi arranha. Dois juntos mordem muito mais. | comparacao | 5 | 5 | 5 | 4 | 4 | 23 |
| 3 | Arranhão ou mordida? Quem decide é o segundo zumbi. | misterio | 4 | 5 | 4 | 5 | 4 | 22 |
| 4 | Não encare a mordida de dois zumbis juntos. | erro | 5 | 5 | 5 | 3 | 4 | 22 |
| 5 | Esse segundo zumbi pode custar uma mordida. | perda | 4 | 4 | 5 | 4 | 4 | 21 |

28/12: o 1 trocado a pedido do Klistro (ganchos fracos); o 1b é o anterior.

- Abaixo do corte: "Mordida sempre passa o vírus" (19, óbvio para quem joga) · "Arranhão quase nunca vira zumbi" (19, já é o assunto do EP15) · "Três zumbis juntos matam na hora" (18, entrega o fim).
- **1º quadro, sem som:** um zumbi grande à frente dele, o bote preso no taco; o segundo invade em seguida.

## Curva de retenção
Segundos estimados pelas durações das fichas; refazer com os tempos da voz.

| s | T | o que prende |
|---|---|---|
| 0–7 | T0 | **gancho**: o segundo zumbi e o ×3 |
| 7–14 | T1 | o que o zumbi faz e o vírus que mata |
| 14–22 | T2 | número: 7, 25 e 100 |
| 22–28 | T3 | **re-gancho** "só que": o vírus não aparece e não tem cura |
| 28–34 | T4 | **re-gancho**: o que faz o ataque virar mordida? |
| 34–42 | T5 | **virada**: 14 → 44 |
| 42–46 | T6 | com três, morte |
| 46–51 | T7 | convite |
| 51–55 | T8 | solução: o empurrão |
| 55–58 | T9 | o segundo empurrão derruba |
| 58–67 | T10 | recuar, um por vez e a surpresa das costas |
| 67–71 | T11 | resumo |
| 71–74 | T12 | pergunta; o quadro 0 de volta |

Virada em 46% do texto; convite em 62%; a solução inteira vem depois dele.

## Por que este ângulo
- **Novo:** o que aumenta a mordida é **quantos zumbis atacam juntos** (de frente, 14% com um e 44% com dois; com três, morte) e de onde vêm (pelas costas, 39%).
- **Já dito e fora daqui:** EP04 (duas infecções; roupa grossa), EP15 (tipos de ferida no painel), EP51 (curativo sujo, esterilizar).
- É regra do **jogo**, não conselho médico; os textos das redes dizem "no jogo".

## Textos por rede
```json
{
 "redes": {
  "proximo": "qual profissão vale os seus pontos",
  "fixado": "O que mais pega você: um zumbi de surpresa ou dois de frente?",
  "playlist": "Antes que seja tarde",
  "relacionado": "EP73, o ícone que corta o golpe (anterior da série)",
  "instagram": {
   "abre": "Project Zomboid: dois zumbis juntos e a mordida fica três vezes mais provável.",
   "envio": "Manda pra quem encara dois zumbis de uma vez.",
   "hashtags": ["jogodezumbi", "projectzomboidbuild42"]
  },
  "tiktok": {
   "busca": "Project Zomboid: como não levar mordida de zumbi.",
   "hashtags": ["jogodezumbi", "projectzomboidbuild42"]
  }
 }
}
```
```json
{
 "titulo": "Mordida: o erro com 2 zumbis no Project Zomboid (B42)",
 "sem_sufixo": true,
 "pergunta": "Quantos zumbis você encara de uma vez?",
 "youtube": {
  "resumo": "Como evitar mordida no Project Zomboid: a chance de cada ferida passar o vírus, o que muda com dois ou três zumbis juntos ou pelas costas e como usar o empurrão antes que seja tarde.",
  "tags": ["mordida project zomboid", "arranhão project zomboid", "vírus zumbi project zomboid", "como lutar project zomboid", "empurrar zumbi", "dois zumbis", "iniciante b42"],
  "hashtags": ["jogodezumbi"]
 }
}
```

## Capa
- **Título:** DOIS ZUMBIS / 3× MAIS MORDIDA (linha 1 bege, linha 2 `#FF8FA3`).
- **Pose:** taco segurando o bote, os dois zumbis em V, arranhão no antebraço. **Ícones:** `Mood_Zombified` e `Item_BaseballBat`. **Chip:** 14% → 44%.

## Cenário
- Fundo: rua com carros parados e casas ao norte da praça, árvores do mapa, `zumbi.05` e `zumbi.11` andando longe
- Meio: calçada da praça onde se luta, caminho de concreto, banco (19,33) com o personagem e mesa (14,32) com estojo e bandagem em cima
- Frente: arbusto `vegetacao.f_bushes_1_77` e tufos na beira do quadro, sem tapar os zumbis
- Chão: concreto, mato nas emendas, dente-de-leão, pedra e folhas; os corpos ficam onde caem
- Paredes: nenhum: praça aberta; só as fachadas das casas ao fundo
- Fora: a continuação da rua e das casas além da praça
- Vivo: zumbis andando ao fundo, folhas e sombras longas da tarde
- Surpresa: a lixeira pública (28,34) e o escorregador do parquinho atrás, que a fala não cita
- Não entra: fogueira e luz de noite (são do EP73 e EP76), mesa com banco, taco em dobro no mapa (22.8,21.4)

## Decupagem
`*` = id ainda não aprovado na Central.

### T0 · gancho · o segundo zumbi
| campo | decisão | motivo |
|---|---|---|
| fala | Esse segundo zumbi triplica a mordida. Mordida sempre passa o vírus. | gancho · o segundo zumbi |
| lugar | `cenario.rua`*, calçada da praça (24,35), ao sul da rua | aberto, os dois zumbis cabem perto e grandes |
| luz | 17 h 00; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | `objeto.baseballbat` na direita; esquerda vazia | arma do mapa; uma só em cena |
| animação | `animacao.s_attackbat`: guarda e acerta o zumbi.02 · `animacao.s_shove_bat`: afasta o zumbi.08, que chega ao lado · `animacao.s_walkbwdaimbat`: recua em guarda | ação do jogo para o que se fala |
| animais | `zumbi.02` à frente dele no quadro 0; `zumbi.08` entra pela frente em "segundo", abertos em V | um papel por zumbi |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.f_flowerbed_1_2` (20–24,31); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo) | posições do mapa |
| chão | concreto da calçada, mato nas emendas e folhas | chão do mapa |
| câmera | perto: quadro 0: um zumbi enorme, o golpe no zumbi e a cara dele; o segundo entra em "segundo", de frente; sem abrir do alto | muda a cada fala |
| transição | corte | o vídeo começa aqui, sem abertura |
| duração | 7,2 s | 17 palavras |
| som | `som.zumbis_zombierand1_wav`* zumbi.02 dá o bote; `som.zumbis_fzombierand1_wav`* zumbi.08 chega andando | som no quadro da ação |
| modal | A · `Q.bloco` cel: MORDIDA (DE FRENTE): 1 ZUMBI ×1 → 2 ZUMBIS ×3, vermelho; entra em "triplica" | o dado na palavra em que é dito |
| gancho visual | até 1,5 s: o segundo zumbi, fora do quadro 0, invade pela frente e agarra (em "segundo"); quadro 0 de perto (h ≤ 4,8) e a câmera fecha ≥ 10% no estalo |
| fato | zum-ataque-grupo, zum-ataque-ferida, med-chance | info-validada/ |

```tomada
{"fala": "Esse segundo zumbi triplica a mordida. Mordida sempre passa o vírus.", "lugar": "cenario.rua:praca-calcada", "hora": [17.0, 17.02], "acoes": [{"acao": "animacao.s_attackbat", "alvo": "zumbi.02"}, {"acao": "animacao.s_shove_bat", "palavra": "triplica", "alvo": "zumbi.08"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "vírus", "alvo": "zumbi.02"}], "maos_inicio": {"R": "Base.BaseballBat", "L": null}, "quem": ["S", "zumbi.02", "zumbi.08"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "triplica", "numeros": ["3"], "nivel": "A"}], "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombierand1", "causa": "zumbi.02 dá o bote"}, {"id": "fzombierand1", "causa": "zumbi.08 chega andando"}], "derivados": [{"numero": "3", "motivo": "três vezes: 44 ÷ 14 = 3,1"}, {"numero": "1", "motivo": "base da comparação"}, {"numero": "2", "motivo": "dois zumbis"}], "entra_de": "abertura", "transicao": {"tipo": "corte", "motivo": "o vídeo começa aqui, sem abertura"}, "notas": {"titulo": "PRAZO DO VÍRUS", "palavra": "vírus", "itens": [{"icone": "Mood_Zombified", "rotulo": "MATA EM", "valor": "2 A 3 DIAS", "fato": "med-knox-prazo"}, {"icone": "", "rotulo": "RESILIENTE", "valor": "PRAZO ×1,25", "fato": "med-knox-prazo"}]}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "segundo", "onde": "cena", "ve": "o segundo zumbi chega ao lado do primeiro", "id": "zumbi.08"}, {"palavra": "triplica", "onde": "modal", "ve": "×1 → ×3"}]}, "termos": [], "gancho_visual": {"muda": "o segundo zumbi entra no quadro pela frente e agarra", "palavra": "segundo"}}
```

### T1 · fácil · três feridas
| campo | decisão | motivo |
|---|---|---|
| fala | Um zumbi fere com arranhão, corte ou mordida. Cada um pode passar o vírus, que mata. | fácil · três feridas |
| lugar | `cenario.rua`*, caminho de concreto da praça (25.5,32) | um zumbi só, para mostrar a ferida |
| luz | 17 h 01; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | `objeto.baseballbat` na direita; esquerda vazia | arma do mapa; uma só em cena |
| animação | `animacao.s_hitreact_01`: leva o arranhão no antebraço · `animacao.s_painarm`: sente o braço · `animacao.s_shove_bat`: empurra · `animacao.s_attackbat`: derruba | ação do jogo para o que se fala |
| animais | `zumbi.08` de perfil, inteiro | um papel por zumbi |
| objetos | `vegetacao.f_flowerbed_1_2` (20–24,31); `movel.trashcontainers_01_21` (28,34); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo) | posições do mapa |
| chão | concreto do caminho, grama dos lados | chão do mapa |
| câmera | medio: de lado, centrada entre os dois | muda a cada fala |
| transição | corte | um zumbi ficou para trás |
| duração | 6,4 s | 16 palavras |
| som | `som.zumbis_zombiescratch_wav`* zumbi.08 acerta o antebraço; `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.08 | som no quadro da ação |
| modal | B · `Q.bloco` cel ×3: ARRANHADO · CORTE · MORDIDO, um em cada palavra; entra em "arranhão", "corte", "mordida" | o dado na palavra em que é dito |
| fato | zum-ataque-ferida, med-chance, med-knox-prazo | info-validada/ |

```tomada
{"fala": "Um zumbi fere com arranhão, corte ou mordida. Cada um pode passar o vírus, que mata.", "lugar": "cenario.rua:praca-caminho", "hora": [17.02, 17.04], "acoes": [{"acao": "animacao.s_hitreact_01", "palavra": "arranhão", "alvo": "zumbi.08"}, {"acao": "animacao.s_painarm", "palavra": "arranhão", "alvo": "-"}, {"acao": "animacao.s_shove_bat", "palavra": "corte", "alvo": "zumbi.08"}, {"acao": "animacao.s_attackbat", "palavra": "vírus", "alvo": "zumbi.08"}], "maos_inicio": {"R": "Base.BaseballBat", "L": null}, "quem": ["S", "zumbi.08"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "arranhão", "numeros": [], "nivel": "B"}, {"palavra": "corte", "numeros": [], "nivel": "B"}, {"palavra": "mordida", "numeros": [], "nivel": "B"}], "objetos": [{"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}, {"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombiescratch", "causa": "zumbi.08 acerta o antebraço"}, {"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.08"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "um zumbi ficou para trás"}, "notas": {"titulo": "ZUMBI EM PÉ", "palavra": "zumbi", "itens": [{"icone": "Status_InjuredMinor", "rotulo": "NUNCA FERE", "valor": "PERNA NEM PÉ", "fato": "zum-ataque-onde"}, {"icone": "", "rotulo": "PODE FERIR", "valor": "BRAÇO, TRONCO, PESCOÇO", "fato": "zum-ataque-onde"}]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "arranhão", "onde": "animacao", "ve": "o zumbi acerta o antebraço"}, {"palavra": "corte", "onde": "modal", "ve": "CORTE"}, {"palavra": "mordida", "onde": "modal", "ve": "MORDIDO"}]}, "termos": [{"termo": "vírus", "explica": "Cada um pode passar o vírus, que mata", "mostra": "modal"}]}
```

### T2 · fácil · 7, 25 e 100
| campo | decisão | motivo |
|---|---|---|
| fala | No padrão do jogo, o arranhão passa o vírus sete vezes em cem. O corte, vinte e cinco. A mordida, cem. | fácil · 7, 25 e 100 |
| lugar | `cenario.rua`*, banco da praça (19,33), personagem em 20,33.8 | calmo, para comparar os três números |
| luz | 17 h 03; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | nada nas mãos (o taco fica de lado) | ferida e estojo pedem as mãos livres |
| animação | `animacao.s_emotepainleftarm`: sente o arranhão · `animacao.s_emotewipeleftarm`: limpa o antebraço · `animacao.s_walkbwdaimbat`: recua em guarda | ação do jogo para o que se fala |
| animais | `zumbi.13` longe na rua, vindo devagar | um papel por zumbi |
| objetos | `vegetacao.f_flowerbed_1_2` (20–24,31); `vegetacao.f_bushes_1_77` (17.4,34.3); `movel.furniture_seating_outdoor_01_0` (19,33); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo) | posições do mapa |
| chão | grama com dente-de-leão, pedra e folhas | chão do mapa |
| câmera | perto: aproxima no antebraço esquerdo enquanto o zumbi está longe | muda a cada fala |
| transição | corte | foi até o banco |
| duração | 8,4 s | 21 palavras |
| som | `som.zumbis_zombierand3_wav`* zumbi.13 vem da rua | som no quadro da ação |
| modal | B · `Q.bloco` barra ×3, mesma escala: ARRANHADO 7% · CORTE 25% · MORDIDO 100%; entra em "sete", "vinte", "cem" | o dado na palavra em que é dito |
| fato | med-chance | info-validada/ |

```tomada
{"fala": "No padrão do jogo, o arranhão passa o vírus sete vezes em cem. O corte, vinte e cinco. A mordida, cem.", "lugar": "cenario.rua:praca-banco", "hora": [17.05, 17.07], "acoes": [{"acao": "animacao.s_emotepainleftarm", "palavra": "arranhão", "alvo": "-"}, {"acao": "animacao.s_emotewipeleftarm", "palavra": "corte", "alvo": "-"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "mordida", "alvo": "zumbi.13"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "zumbi.13"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "sete", "numeros": ["7"], "nivel": "B"}, {"palavra": "vinte", "numeros": ["25"], "nivel": "B"}, {"palavra": "cem", "numeros": ["100"], "nivel": "B"}], "objetos": [{"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "vegetacao.f_bushes_1_77", "onde": "17.4,34.3"}, {"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "foi até o banco"}, "notas": {"titulo": "MORDIDA CHEGA", "palavra": "mordida", "itens": [{"icone": "Status_InjuredMinor", "rotulo": "JÁ CHEGA", "valor": "SANGRA", "fato": "med-mordida-inicio"}, {"icone": "", "rotulo": "FERIDA", "valor": "INFECTADA", "fato": "med-mordida-inicio"}]}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "sete", "onde": "modal", "ve": "barra curta do arranhão"}, {"palavra": "vinte", "onde": "modal", "ve": "barra do corte, maior"}, {"palavra": "cem", "onde": "modal", "ve": "barra da mordida, cheia"}]}, "termos": []}
```

### T3 · médio · o vírus não avisa
| campo | decisão | motivo |
|---|---|---|
| fala | Só que não há cura, e a aba Saúde não mostra se o vírus pegou. | médio · o vírus não avisa |
| lugar | `cenario.rua`*, mesa da praça (14,32), personagem em 14,33.2 | o kit está na mesa e não resolve o vírus |
| luz | 17 h 04; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | nada nas mãos (o taco fica de lado) | ferida e estojo pedem as mãos livres |
| animação | MedicalCheck: examina o antebraço · `animacao.s_emoteno`: nega com a cabeça | ação do jogo para o que se fala |
| animais | nenhum | um papel por zumbi |
| objetos | `movel.carpentry_01_32` (14,32); `objeto.firstaidkit_camping` (mesa 14.3,32); `objeto.bandage` (mesa 13.8,32.1); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo) | posições do mapa |
| chão | grama, pedra e folhas | chão do mapa |
| câmera | medio: mesa, kit e personagem inteiros | muda a cada fala |
| transição | corte | foi até a mesa |
| duração | 6,0 s | 15 palavras |
| som | sem som próprio: ambiente da praça | som no quadro da ação |
| modal | B · `Q.bloco` cel ×2: ABA SAÚDE: NADA · SEM CURA, verde-tóxico; entra em "Saúde", "cura" | o dado na palavra em que é dito |
| fato | med-knox-painel, med-chance | info-validada/ |

```tomada
{"fala": "Só que não há cura, e a aba Saúde não mostra se o vírus pegou.", "lugar": "cenario.rua:praca-mesa", "hora": [17.07, 17.09], "acoes": [{"acao": "animacao.s_emoteno", "palavra": "cura", "alvo": "camera"}, {"acao": "MedicalCheck", "palavra": "Saúde", "alvo": "antebraço esquerdo"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "cura", "numeros": [], "nivel": "B"}, {"palavra": "Saúde", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.carpentry_01_32", "onde": "14,32"}, {"id": "objeto.firstaidkit_camping", "onde": "mesa 14.3,32"}, {"id": "objeto.bandage", "onde": "mesa 13.8,32.1"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "foi até a mesa"}, "notas": {"titulo": "SE FOR O VÍRUS", "palavra": "pegou", "itens": [{"icone": "Mood_Nauseous", "rotulo": "MAL-ESTAR", "valor": "12 A 18 H", "fato": "med-knox-mal-estar"}, {"icone": "", "rotulo": "NÁUSEA", "valor": "24 A 36 H", "fato": "med-knox-mal-estar"}]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "cura", "onde": "modal", "ve": "SEM CURA"}, {"palavra": "Saúde", "onde": "modal", "ve": "ABA SAÚDE: NADA"}]}, "termos": []}
```

### T4 · extra · re-gancho
| campo | decisão | motivo |
|---|---|---|
| fala | Mas o que faz um ataque virar mordida? O que decide é quantos zumbis atacam você. | extra · re-gancho |
| lugar | `cenario.rua`*, calçada da praça (24,35), ao sul da rua | volta ao ponto do gancho |
| luz | 17 h 06; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | `objeto.baseballbat` na direita; esquerda vazia | arma do mapa; uma só em cena |
| animação | `animacao.s_walkaimbat`: avança em guarda · `animacao.s_walkbwdaimbat`: para e recua ao ver o segundo | ação do jogo para o que se fala |
| animais | `zumbi.05` à frente; `zumbi.12` entra ao lado | um papel por zumbi |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.f_flowerbed_1_2` (20–24,31); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo) | posições do mapa |
| chão | concreto da calçada, mato nas emendas | chão do mapa |
| câmera | segue: acompanha o passo e revela o segundo zumbi | muda a cada fala |
| transição | corte | saiu da mesa e voltou à calçada |
| duração | 6,0 s | 16 palavras |
| som | `som.zumbis_zombie_footstep_m_01_wav`* passos de zumbi.12 na calçada | som no quadro da ação |
| modal | C · `Q.bloco` frase: QUANTOS JUNTOS?; entra em "quantos" | o dado na palavra em que é dito |
| fato | zum-ataque-grupo | info-validada/ |

```tomada
{"fala": "Mas o que faz um ataque virar mordida? O que decide é quantos zumbis atacam você.", "lugar": "cenario.rua:praca-calcada", "hora": [17.1, 17.12], "acoes": [{"acao": "animacao.s_walkaimbat", "alvo": "zumbi.05"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "quantos", "alvo": "zumbi.12"}], "maos_inicio": {"R": "Base.BaseballBat", "L": null}, "quem": ["S", "zumbi.05", "zumbi.12"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "quantos", "numeros": [], "nivel": "C"}], "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}, {"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombiestep", "causa": "passos de zumbi.12 na calçada"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "saiu da mesa e voltou à calçada"}, "notas": {"titulo": "CONTA COMO JUNTO", "palavra": "quantos", "itens": [{"icone": "Mood_Zombified", "rotulo": "A MENOS DE", "valor": "1 QUADRADO", "fato": "zum-ataque-grupo"}, {"icone": "", "rotulo": "E JÁ", "valor": "ATACANDO", "fato": "zum-ataque-grupo"}]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "zumbis", "onde": "cena", "ve": "o segundo zumbi entra ao lado do primeiro", "id": "zumbi.12"}]}, "termos": []}
```

### T5 · extra · virada · 14 contra 44
| campo | decisão | motivo |
|---|---|---|
| fala | Com um só, de frente, catorze em cada cem ferimentos são mordida. Com dois juntos, quarenta e quatro. | extra · virada · 14 contra 44 |
| lugar | `cenario.rua`*, calçada da praça (24,35), ao sul da rua | mesmo ponto da pergunta |
| luz | 17 h 07; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | `objeto.baseballbat` na direita; esquerda vazia | arma do mapa; uma só em cena |
| animação | `animacao.s_shove_bat`: empurra o primeiro · `animacao.s_shove_bat`: empurra o segundo · `animacao.s_attackbat`: golpeia | ação do jogo para o que se fala |
| animais | `zumbi.05` e `zumbi.12` à frente, em V | um papel por zumbi |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.f_bushes_1_77` (17.4,34.3); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo) | posições do mapa |
| chão | concreto da calçada, mato nas emendas | chão do mapa |
| câmera | alto: três quartos do alto, os três no quadro | muda a cada fala |
| transição | mistura | continua da T4 |
| duração | 7,6 s | 18 palavras |
| som | `som.zumbis_zombierand3_wav`* zumbi.05 dá o bote; `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.05 | som no quadro da ação |
| modal | A · `Q.bloco` conta ×2: 1 ZUMBI 0 → 14% em "catorze" · 2 ZUMBIS 14 → 44% em "quarenta", vermelho; entra em "catorze", "quarenta" | o dado na palavra em que é dito |
| fato | zum-ataque-ferida, zum-ataque-grupo | info-validada/ |

```tomada
{"fala": "Com um só, de frente, catorze em cada cem ferimentos são mordida. Com dois juntos, quarenta e quatro.", "lugar": "cenario.rua:praca-calcada", "hora": [17.12, 17.14], "acoes": [{"acao": "animacao.s_shove_bat", "palavra": "catorze", "alvo": "zumbi.05"}, {"acao": "animacao.s_shove_bat", "palavra": "dois", "alvo": "zumbi.12"}, {"acao": "animacao.s_attackbat", "palavra": "quarenta", "alvo": "zumbi.05"}], "maos_inicio": {"R": "Base.BaseballBat", "L": null}, "quem": ["S", "zumbi.05", "zumbi.12"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "catorze", "numeros": ["14", "1"], "nivel": "A"}, {"palavra": "quarenta", "numeros": ["44", "2"], "nivel": "A"}], "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.f_bushes_1_77", "onde": "17.4,34.3"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}, {"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombierand3", "causa": "zumbi.05 dá o bote"}, {"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.05"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "outro trecho da calçada, os dois de frente"}, "notas": {"titulo": "DEFESA DA ROUPA", "palavra": "ferimentos", "itens": [{"icone": "Status_InjuredMinor", "rotulo": "É A CHANCE DE", "valor": "NÃO FERIR", "fato": "cost-defesa"}, {"icone": "", "rotulo": "CAMADAS SOMAM", "valor": "ATÉ 100", "fato": "cost-defesa"}]}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "catorze", "onde": "modal", "ve": "contador de 0 a 14%"}, {"palavra": "quarenta", "onde": "modal", "ve": "contador de 14 a 44%"}]}, "termos": []}
```

### T6 · extra · com três, morte
| campo | decisão | motivo |
|---|---|---|
| fala | Com três atacando juntos, você é derrubado e morre na hora. | extra · com três, morte |
| lugar | `cenario.rua`*, caminho de concreto da praça (25.5,32) | espaço para fugir |
| luz | 17 h 09; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | `objeto.baseballbat` na direita; esquerda vazia | arma do mapa; uma só em cena |
| animação | `animacao.s_walkbwdaimbat`: recua · `animacao.s_runbat`: foge antes de ser cercado; a morte é dita, não mostrada | ação do jogo para o que se fala |
| animais | `zumbi.14`, `zumbi.10` e `zumbi.13` juntos, roupas diferentes | um papel por zumbi |
| objetos | `vegetacao.f_flowerbed_1_2` (20–24,31); `movel.trashcontainers_01_21` (28,34); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo) | posições do mapa |
| chão | concreto do caminho, grama dos lados | chão do mapa |
| câmera | alto: três quartos do alto para contar os três | muda a cada fala |
| transição | corte | recuou até o caminho |
| duração | 4,8 s | 11 palavras |
| som | `som.zumbis_zombierand1_wav`* zumbi.14 avança | som no quadro da ação |
| modal | B · `Q.bloco` cel: 3 JUNTOS → MORTE, ícone `Mood_Dead`; entra em "três" | o dado na palavra em que é dito |
| fato | zum-arrastar | info-validada/ |

```tomada
{"fala": "Com três atacando juntos, você é derrubado e morre na hora.", "lugar": "cenario.rua:praca-caminho", "hora": [17.15, 17.17], "acoes": [{"acao": "animacao.s_walkbwdaimbat", "alvo": "zumbi.14"}, {"acao": "animacao.s_runbat", "palavra": "juntos", "alvo": "caminho norte@25.5,30"}], "maos_inicio": {"R": "Base.BaseballBat", "L": null}, "quem": ["S", "zumbi.14", "zumbi.10", "zumbi.13"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "três", "numeros": ["3"], "nivel": "B"}], "objetos": [{"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}, {"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombierand1", "causa": "zumbi.14 avança"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "recuou até o caminho"}, "notas": {"titulo": "NO SANDBOX", "palavra": "derrubado", "itens": [{"icone": "Mood_Dead", "rotulo": "ZUMBI DE FORÇA FRACA", "valor": "SÃO 6", "fato": "zum-arrastar"}, {"icone": "", "rotulo": "SENTADO NO CHÃO", "valor": "NÃO VALE", "fato": "zum-arrastar"}]}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "três", "onde": "cena", "ve": "os três vêm juntos", "id": "zumbi.14"}, {"palavra": "morre", "onde": "animacao", "ve": "ele foge antes de ser cercado"}]}, "termos": []}
```

### T7 · convite
| campo | decisão | motivo |
|---|---|---|
| fala | Segue o Manual: no próximo, qual profissão vale os seus pontos. | convite |
| lugar | `cenario.rua`*, banco da praça (19,33), personagem em 20,33.8 | pausa depois do susto |
| luz | 17 h 10; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | `objeto.baseballbat` na direita; esquerda vazia | arma do mapa; uma só em cena |
| animação | `animacao.s_emoteyes`: confirma com a cabeça para a câmera | ação do jogo para o que se fala |
| animais | nenhum | um papel por zumbi |
| objetos | `vegetacao.f_flowerbed_1_2` (20–24,31); `vegetacao.f_bushes_1_77` (17.4,34.3); `movel.furniture_seating_outdoor_01_0` (19,33); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo); `movel.carpentry_01_32` (14,32); `objeto.firstaidkit_camping` (mesa 14.3,32); `objeto.bandage` (mesa 13.8,32.1); `movel.trashcontainers_01_21` (28,34) | posições do mapa |
| chão | grama, pedra e folhas | chão do mapa |
| câmera | medio: de frente, limpo para o nome da série | muda a cada fala |
| transição | corte | escapou e parou no banco |
| duração | 4,4 s | 11 palavras |
| som | sem som próprio: ambiente da praça | som no quadro da ação |
| modal | B · `Q.bloco` frase: ANTES QUE SEJA TARDE · PRÓXIMO: PROFISSÃO E PONTOS; entra em "profissão" | o dado na palavra em que é dito |
| fato | nenhum: sem dado na fala | chamada |

```tomada
{"fala": "Segue o Manual: no próximo, qual profissão vale os seus pontos.", "lugar": "cenario.rua:praca-banco", "hora": [17.17, 17.19], "acoes": [{"acao": "animacao.s_emoteyes", "palavra": "Segue", "alvo": "camera"}], "maos_inicio": {"R": "Base.BaseballBat", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "profissão", "numeros": [], "nivel": "B"}], "objetos": [{"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "vegetacao.f_bushes_1_77", "onde": "17.4,34.3"}, {"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}, {"id": "movel.carpentry_01_32", "onde": "14,32"}, {"id": "objeto.firstaidkit_camping", "onde": "mesa 14.3,32"}, {"id": "objeto.bandage", "onde": "mesa 13.8,32.1"}, {"id": "movel.trashcontainers_01_21", "onde": "28,34"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "escapou e parou no banco"}, "notas": {"titulo": "CASCA GROSSA", "palavra": "Segue", "itens": [{"icone": "", "rotulo": "CHANCE DE ESCAPAR", "valor": "20%", "fato": "zum-ataque-ferida"}, {"icone": "", "rotulo": "PELE FRÁGIL", "valor": "12%", "fato": "zum-ataque-ferida"}]}, "exemplo": "nenhum: convite, sem dado do jogo na fala", "termos": []}
```

### T8 · solução · empurre antes
| campo | decisão | motivo |
|---|---|---|
| fala | Com a barra de espaço, empurre o zumbi antes do outro chegar. | solução · empurre antes |
| lugar | `cenario.rua`*, calçada da praça (24,35), ao sul da rua | calçada livre para recuar |
| luz | 17 h 12; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | `objeto.baseballbat` na direita; esquerda vazia | arma do mapa; uma só em cena |
| animação | `animacao.s_shove_bat`: empurra, o zumbi cambaleia | ação do jogo para o que se fala |
| animais | `zumbi.00` perto; `zumbi.06` ainda longe | um papel por zumbi |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.f_bushes_1_77` (17.4,34.3); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo); `movel.furniture_seating_outdoor_01_0` (19,33) | posições do mapa |
| chão | concreto da calçada, mato nas emendas | chão do mapa |
| câmera | medio: de lado, os dois zumbis em distâncias diferentes | muda a cada fala |
| transição | corte | outro grupo chega |
| duração | 4,4 s | 12 palavras |
| som | `som.zumbis_zombierand1_wav`* zumbi.00 chega andando | som no quadro da ação |
| modal | B · `Q.bloco` cel: BARRA DE ESPAÇO → EMPURRA; entra em "espaço" | o dado na palavra em que é dito |
| fato | combate-empurrao | info-validada/ |

```tomada
{"fala": "Com a barra de espaço, empurre o zumbi antes do outro chegar.", "lugar": "cenario.rua:praca-calcada", "hora": [17.2, 17.22], "acoes": [{"acao": "animacao.s_shove_bat", "palavra": "empurre", "alvo": "zumbi.00"}], "maos_inicio": {"R": "Base.BaseballBat", "L": null}, "quem": ["S", "zumbi.00", "zumbi.06"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "barra", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.f_bushes_1_77", "onde": "17.4,34.3"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombierand1", "causa": "zumbi.00 chega andando"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "outro grupo chega"}, "notas": {"titulo": "CAIU? PISE", "palavra": "empurre", "itens": [{"icone": "", "rotulo": "PISAR NÃO", "valor": "GASTA A ARMA", "fato": "combate-empurrao"}, {"icone": "", "rotulo": "PISÃO DE BOTA MILITAR", "valor": "×2,5", "fato": "combate-pisao"}]}, "exemplo": {"tipo": "passo", "partes": [{"palavra": "empurre", "onde": "animacao", "ve": "ele empurra o zumbi"}]}, "termos": []}
```

### T9 · solução · o segundo empurrão
| campo | decisão | motivo |
|---|---|---|
| fala | Se ele cambalear, outro empurrão derruba sempre. | solução · o segundo empurrão |
| lugar | `cenario.rua`*, calçada da praça (24,35), ao sul da rua | mesmo ponto, o zumbi ainda cambaleando |
| luz | 17 h 13; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | `objeto.baseballbat` na direita; esquerda vazia | arma do mapa; uma só em cena |
| animação | `animacao.s_shove_bat`: empurra de novo, o zumbi cai | ação do jogo para o que se fala |
| animais | `zumbi.00` cambaleando para trás e caindo | um papel por zumbi |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.f_bushes_1_77` (17.4,34.3); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo); `movel.furniture_seating_outdoor_01_0` (19,33) | posições do mapa |
| chão | concreto da calçada, mato nas emendas | chão do mapa |
| câmera | alto: do alto, o zumbi caindo inteiro | muda a cada fala |
| transição | mistura | continua da T8 |
| duração | 3,2 s | 7 palavras |
| som | sem som próprio: ambiente da praça | som no quadro da ação |
| modal | B · `Q.bloco` cel: CAMBALEANDO → EMPURRE DE NOVO → CAI; entra em "derruba" | o dado na palavra em que é dito |
| fato | combate-empurrao-derrubar | info-validada/ |

```tomada
{"fala": "Se ele cambalear, outro empurrão derruba sempre.", "lugar": "cenario.rua:praca-calcada", "hora": [17.21, 17.23], "acoes": [{"acao": "animacao.s_shove_bat", "palavra": "empurrão", "alvo": "zumbi.00"}], "maos_inicio": {"R": "Base.BaseballBat", "L": null}, "quem": ["S", "zumbi.00"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "derruba", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.f_bushes_1_77", "onde": "17.4,34.3"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "outro trecho da calçada, visto do alto"}, "notas": {"titulo": "FORÇA 5 DESCANSADO", "palavra": "derruba", "itens": [{"icone": "", "rotulo": "1º EMPURRÃO DERRUBA", "valor": "45%", "fato": "combate-empurrao-derrubar"}, {"icone": "", "rotulo": "FÔLEGO, CARGA E PÂNICO", "valor": "REDUZEM", "fato": "combate-empurrao-derrubar"}]}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "cambalear", "onde": "animacao", "ve": "o zumbi cambaleia"}, {"palavra": "derruba", "onde": "animacao", "ve": "o segundo empurrão derruba"}]}, "termos": []}
```

### T10 · solução · um por vez e as costas
| campo | decisão | motivo |
|---|---|---|
| fala | Recue e bata em um por vez. Vigie as costas: ali um zumbi dá trinta e nove mordidas em cem ferimentos. | solução · um por vez e as costas |
| lugar | `cenario.rua`*, calçada da praça (24,35), ao sul da rua | mesmo ponto, o passo seguinte |
| luz | 17 h 13; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | `objeto.baseballbat` na direita; esquerda vazia | arma do mapa; uma só em cena |
| animação | `animacao.s_walkbwdaimbat`: recua · `animacao.s_attackbat`: bate em um | ação do jogo para o que se fala |
| animais | `zumbi.07` à frente; `zumbi.06` dando a volta por trás | um papel por zumbi |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.f_bushes_1_77` (17.4,34.3); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo); `movel.carpentry_01_32` (14,32); `objeto.firstaidkit_camping` (mesa 14.3,32); `objeto.bandage` (mesa 13.8,32.1) | posições do mapa |
| chão | concreto da calçada, mato nas emendas | chão do mapa |
| câmera | segue: acompanha o recuo e mostra quem vem por trás | muda a cada fala |
| transição | mistura | continua da T9 |
| duração | 8,4 s | 20 palavras |
| som | `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.07 | som no quadro da ação |
| modal | B · `Q.bloco` lados, dois cartões sem seta: "1 ZUMBI DE FRENTE 14%" × "PELAS COSTAS 39%"; entra em "trinta" | o dado na palavra em que é dito |
| fato | zum-ataque-costas, zum-ataque-ferida | info-validada/ |

```tomada
{"fala": "Recue e bata em um por vez. Vigie as costas: ali um zumbi dá trinta e nove mordidas em cem ferimentos.", "lugar": "cenario.rua:praca-calcada", "hora": [17.22, 17.24], "acoes": [{"acao": "animacao.s_walkbwdaimbat", "palavra": "recue", "alvo": "zumbi.07"}, {"acao": "animacao.s_attackbat", "palavra": "bata", "alvo": "zumbi.07"}], "maos_inicio": {"R": "Base.BaseballBat", "L": null}, "quem": ["S", "zumbi.07", "zumbi.06"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "trinta", "numeros": ["39", "1"], "nivel": "B"}], "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.f_bushes_1_77", "onde": "17.4,34.3"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}, {"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "movel.carpentry_01_32", "onde": "14,32"}, {"id": "objeto.firstaidkit_camping", "onde": "mesa 14.3,32"}, {"id": "objeto.bandage", "onde": "mesa 13.8,32.1"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.07"}], "derivados": [{"numero": "14", "motivo": "a chance de frente, já dita na T5"}, {"numero": "1", "motivo": "um zumbi"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "outro trecho da calçada"}, "notas": {"titulo": "TAMBÉM NO SEU GOLPE", "palavra": "bata", "itens": [{"icone": "", "rotulo": "ZUMBI DE LADO OU COSTAS", "valor": "DANO ×1,5", "fato": "combate-costas-dano"}, {"icone": "", "rotulo": "O EMPURRÃO", "valor": "SEM BÔNUS", "fato": "combate-costas-dano"}]}, "exemplo": {"tipo": "passo", "partes": [{"palavra": "recue", "onde": "animacao", "ve": "ele anda para trás"}, {"palavra": "bata", "onde": "animacao", "ve": "bate em um só"}, {"palavra": "trinta", "onde": "modal", "ve": "dois cartões: de frente 14% e pelas costas 39%"}]}, "termos": []}
```

### T11 · fecho · resumo
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: por trás ou em dupla, vem mais mordida. Não deixe chegar assim. | fecho · resumo |
| lugar | `cenario.rua`*, calçada da praça (24,35), ao sul da rua | a regra no lugar do erro |
| luz | 17 h 14; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | `objeto.baseballbat` na direita; esquerda vazia | arma do mapa; uma só em cena |
| animação | `animacao.s_emoteno`: nega com a cabeça · `animacao.s_shove_bat`: empurra um, o outro zumbi ainda longe | ação do jogo para o que se fala |
| animais | `zumbi.02` na frente; `zumbi.08` mais atrás | um papel por zumbi |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.f_flowerbed_1_2` (20–24,31); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo); `movel.furniture_seating_outdoor_01_0` (19,33) | posições do mapa |
| chão | concreto da calçada, mato nas emendas | chão do mapa |
| câmera | medio: três quartos, um zumbi à frente do outro | muda a cada fala |
| transição | corte | os dois do começo voltam |
| duração | 4,4 s | 11 palavras |
| som | `som.zumbis_fzombierand1_wav`* zumbi.08 chega andando | som no quadro da ação |
| modal | B · `Q.bloco` lista ×2: DOIS JUNTOS ✗ · PELAS COSTAS ✗; entra em "dois", "trás" | o dado na palavra em que é dito |
| fato | zum-ataque-grupo, combate-empurrao | info-validada/ |

```tomada
{"fala": "Resumindo: por trás ou em dupla, vem mais mordida. Não deixe chegar assim.", "lugar": "cenario.rua:praca-calcada", "hora": [17.23, 17.25], "acoes": [{"acao": "animacao.s_emoteno", "palavra": "Resumindo", "alvo": "camera"}, {"acao": "animacao.s_shove_bat", "palavra": "dupla", "alvo": "zumbi.02"}], "maos_inicio": {"R": "Base.BaseballBat", "L": null}, "quem": ["S", "zumbi.02", "zumbi.08"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "trás", "numeros": [], "nivel": "B"}, {"palavra": "dupla", "numeros": ["2"], "nivel": "B"}], "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}, {"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombierand1", "causa": "zumbi.02 chega andando"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "os dois do começo voltam"}, "notas": {"titulo": "1 ZUMBI, DE LADO", "palavra": "trás", "itens": [{"icone": "", "rotulo": "CHANCE DE ESCAPAR", "valor": "0%", "fato": "zum-ataque-costas"}, {"icone": "", "rotulo": "CHANCE DE MORDIDA", "valor": "+7", "fato": "zum-ataque-costas"}]}, "exemplo": {"tipo": "recap", "partes": [{"palavra": "trás", "onde": "modal", "ve": "PELAS COSTAS riscado"}, {"palavra": "dupla", "onde": "animacao", "ve": "ele empurra um"}]}, "termos": []}
```

### T12 · fecho · pergunta em loop
| campo | decisão | motivo |
|---|---|---|
| fala | E você, quantos zumbis encara de uma vez? | fecho · pergunta em loop |
| lugar | `cenario.rua`*, calçada da praça (24,35), ao sul da rua | mesmo enquadramento do quadro 0 |
| luz | 17 h 15; verão, sol a oeste, luz alaranjada e sombra longa para leste; sem fonte acesa | tarde de verão, a mesma no vídeo todo (fecha o loop) |
| roupa | por cenário (P20), verão na praça, mesmo momento no vídeo todo: camiseta, jeans e bota do `guardaRoupa`, sem mochila; `efeito.marca_sangue_antebraco_e` do quadro 0 ao último, igual | personagem fixo das dicas |
| mão | `objeto.baseballbat` na direita; esquerda vazia | arma do mapa; uma só em cena |
| animação | `animacao.s_idleaimbat`: o zumbi.02 volta a chegar e ele arma a guarda do quadro 0; o zumbi.08 fica fora do quadro | ação do jogo para o que se fala |
| animais | `zumbi.02` na posição do quadro 0; `zumbi.08` fora do quadro | um papel por zumbi |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.f_flowerbed_1_2` (20–24,31); `efeito.marca_sangue_antebraco_e` (antebraço esquerdo) | posições do mapa |
| chão | concreto da calçada, mato nas emendas | chão do mapa |
| câmera | perto: termina no enquadramento, pose e posições do quadro 0; sem subir nem acenar | muda a cada fala |
| transição | mistura | loop com a T0 |
| duração | 3,0 s | 8 palavras |
| som | `som.zumbis_zombierand1_wav`* zumbi.02 dá o bote | som no quadro da ação |
| modal | sem modal: pergunta final, tela limpa como no quadro 0 | loop |
| fato | nenhum: sem dado na fala | chamada |

```tomada
{"fala": "E você, quantos zumbis encara de uma vez?", "lugar": "cenario.rua:praca-calcada", "hora": [17.25, 17.27], "acoes": [{"acao": "animacao.s_idleaimbat", "palavra": "quantos", "alvo": "zumbi.02"}], "maos_inicio": {"R": "Base.BaseballBat", "L": null}, "quem": ["S", "zumbi.02"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [], "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "efeito.marca_sangue_antebraco_e", "onde": "antebraço esquerdo"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombierand1", "causa": "zumbi.02 dá o bote"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "volta ao enquadramento do quadro 0"}, "notas": {"titulo": "ESCAPAR SEM FERIDA", "palavra": "quantos", "itens": [{"icone": "", "rotulo": "SEM ARMA", "valor": "11%", "fato": "zum-ataque-ferida"}, {"icone": "", "rotulo": "ARMA NÍVEL 10", "valor": "23%", "fato": "zum-ataque-ferida"}]}, "exemplo": "nenhum: pergunta ao público, sem dado novo", "termos": [], "sem_modal": "sem modal: pergunta final, tela limpa como no quadro 0"}
```

## Animação (plano por tomada)

Vale em toda tomada (regras T25 a T27):
- Toda animação tem causa e efeito: algo acontece, ele reage, algo muda.
- Golpe: taco arma, acerta, zumbi reage no mesmo quadro, com o som junto.
- Corpo que anda usa clipe de andar (pé não escorrega).
- Proibido: clipe que dobra o corpo (`s_bitedefend_bat`), item ou mão no rosto, textura ou roupa furando, atravessar zumbi ou móvel, ficar parado sem motivo, ficha em cima do personagem.
- Último quadro volta à pose e à câmera do quadro 0 (loop).

| T | o que acontece (causa → efeito) | não pode acontecer |
|---|---|---|
| T0 | guarda, acerta o 1º zumbi, o 2º chega, ele recua, 2º golpe derruba o 1º | 2º golpe sem o zumbi reagir |
| T1 | zumbi arranha o antebraço, ele sente, empurra e golpeia | dor antes do arranhão |
| T2 | no banco, olha o antebraço; zumbi longe | zumbi alcançar sem ele reagir |
| T3 | na mesa, nega com a cabeça e examina na aba Saúde | curativo "curar" o vírus |
| T4 | avança em guarda, vê o 2º zumbi e recua | andar de costas para dentro de móvel |
| T5 | empurra o 1º, empurra o 2º, golpeia o 1º | dois zumbis no mesmo lugar |
| T6 | três chegam, ele recua, vira e corre | correr na direção deles |
| T7 | no banco, sinal de positivo | gesto com o taco no rosto |
| T8 | empurra antes de o 2º chegar | empurrão sem contato |
| T9 | 2º empurrão derruba | zumbi cair antes do contato |
| T10 | recua, golpeia um e vira para o de trás | virar sem passo |
| T11 | nega, recua, empurra um enquanto o outro está longe | os dois colados |
| T12 | zumbi avança, ele recua em guarda e para na pose do quadro 0 | terminar diferente do começo |

### Conferir no render (ainda acontece hoje)
- Portões de saltos e cena: 0 erro. Conferir no olho os empurrões de T5 e o fim de T12, que mudaram hoje.

## Voz (ElevenLabs)
Um parágrafo por degrau; pausa de 1,2 s entre parágrafos e 0,8 s dentro.

[curioso] Esse segundo zumbi triplica a mordida. Mordida sempre passa o vírus.

[calmo] Um zumbi fere com arranhão, corte ou mordida. Cada um pode passar o vírus, que mata. No padrão do jogo, o arranhão passa o vírus sete vezes em cem. O corte, vinte e cinco. A mordida, cem.

[sério] Só que não há cura, e a aba Saúde não mostra se o vírus pegou. Mas o que faz um ataque virar mordida? O que decide é quantos zumbis atacam você. Com um só, de frente, catorze em cada cem ferimentos são mordida. Com dois juntos, quarenta e quatro. Com três atacando juntos, você é derrubado e morre na hora.

[confiante] Segue o Manual: no próximo, qual profissão vale os seus pontos. Com a barra de espaço, empurre o zumbi antes do outro chegar. Se ele cambalear, outro empurrão derruba sempre. Recue e bata em um por vez. Vigie as costas: ali um zumbi dá trinta e nove mordidas em cem ferimentos.

[animado] Resumindo: por trás ou em dupla, vem mais mordida. Não deixe chegar assim. E você, quantos zumbis encara de uma vez?

## Ideias para outros vídeos
- O primeiro sinal do vírus: Mal-estar (`med-knox-mal-estar`).
- A infecção comum da ferida: desinfetar e curativo esterilizado (`med-desinfetar-trata`, `med-esterilizar`).
- Zumbi em pé nunca fere perna nem pé (`zum-ataque-onde`): onde vale gastar roupa grossa.

## Pendências (não param o vídeo)
- Falta o `revisor-roteiro`. Percentuais são do padrão do jogo; a roupa ainda pode segurar o golpe.
- `cenario.rua`, móveis e sons sem aprovação na Central; conferir `movel.carpentry_01_32` e o nicho "Cidade e rua" em `canal/cenarios-nichos.md`.
- Montagem: zumbis com vida própria (chegar, cair, corpo que fica), marca de sangue pequena no antebraço em todas as tomadas, igual do quadro 0 ao último, loop T12 → T0 conferido quadro a quadro.
