---
ep: 74
tema: Arranhão, corte e mordida: o que cada ferida faz e o que decide entre elas
responsavel: bruno
status: validado
nicho: Cidade e rua
build: B42.22
fatos: [zum-ataque-ferida, zum-ataque-grupo, med-chance, med-knox-prazo, med-knox-painel, zum-arrastar, combate-empurrao]
luz: fim de tarde de verão na praça (16 h 48 → 18 h 30); sol baixo a oeste, sem fonte acesa
estacao: verão
acao: animacao.s_bitedefend_bat e MedicalCheck (ser atacado e examinar a ferida)
destaque: nível A em T0 (chance de mordida ×1 → ×3, vermelho) e T5 (14% contra 44%, vermelho)
variacoes: objeto.baseballbat, objeto.alcoholwipes, objeto.bandage, objeto.firstaidkit_camping
tomadas: falas reescritas 22/12 (a revisar)
---

# EP74 — Dois zumbis, três vezes mais mordida · ROTEIRO v2

> **Formato antigo** (25/12): antes de montar, passar pelo agente `roteirista` (sem abertura, gancho próprio, convite). Número novo: `canal/pauta-ep67-76.md`.

**Gancho:** "Dois zumbis juntos na sua frente triplicam a chance de mordida. E mordida sempre mata."
**Virada (capa):** 1 ZUMBI: 14% · 2 ZUMBIS: 44% (de frente)
**Regra prática:** nunca enfrente dois juntos: empurre (espaço), recue e bata em um por vez.
**Duração:** 168 palavras ÷ 2,6 ≈ 65 s de voz; com pausas, abertura de 2 s e cauda, ≈ 77 s; 10 tomadas (T0–T9).

## Ponto escolhido na `rua` (registro)
**A praça ao sul da rua**, faixa x 12–29, z 30–36: calçada (24,35), mesa de piquenique (14,32), caminho de concreto (25.5,32) e banco (19,33). A rua com carros, as casas e o asfalto (z ≤ 29) ficam livres para o EP76 (noite, inverno).

## Por que este ângulo
- **Novo:** o que decide se a ferida é arranhão ou mordida é **quantos zumbis atacam juntos** (de frente: 14% com um, 44% com dois, morte com três). Nenhum episódio usou `zum-ataque-ferida`, `zum-ataque-grupo` nem `zum-arrastar`.
- **Cortado em 22/12 (falas reescritas):** a infecção da ferida e o tratamento (já em EP04, EP15 e EP51) e o primeiro sinal Mal-estar, para explicar o resto sem pressa.
- **Já dito e fica fora:** EP04 (duas infecções, só uma mata; roupa grossa) · EP15 (tipos de ferida no painel; "arranhão na maioria das vezes não te transforma") · EP51 (curativo sujo × sem nada, esterilizar). Os 7/25/100 voltam numa fala só, como degrau.
- É regra do **jogo**. Nenhuma fala é conselho médico, e os textos das redes dizem "no jogo".

## Curva de retenção
Segundos estimados (palavras ÷ 2,6 + pausas); refazer com os tempos da voz.

| s | T | o que prende |
|---|---|---|
| 2,0 | T0 | **gancho**: dois zumbis, três vezes mais mordida |
| 9,4 | T1 | o que o zumbi faz e o vírus que mata |
| 18,3 | T2 | 7, 25 e 100 em cada cem |
| 28,3 | T3 | você não vê se pegou e não tem cura |
| 38,3 | T4 | **re-gancho**: é a quantidade |
| 44,9 | T5 | **virada**: 14 → 44 |
| 53,0 | T6 | três: derrubado e morto |
| 59,2 | T7 | o que fazer, passo a passo |
| 66,9 | T8 | resumo |
| 72,7 | T9 | comentário e envio |

## Identidade
| ponto | decisão |
|---|---|
| paleta | vermelho-sangue só no filete, no número e no perigo; o quadro é o alaranjado do fim de tarde e o verde da praça |
| luz | sol baixo a oeste, sombras longas; nenhuma lâmpada |
| câmera | de lado e na altura do peito nas lutas; do alto quando a conta é quantos zumbis |
| ação | cada segundo tem ação: empurrar, bater, pisar e recuar, um zumbi por vez; examinar a ferida só com os outros longe |
| objeto-símbolo | o arranhão no antebraço esquerdo: aparece na T1 e fica até o fim |
| acessório | nenhum: roupa fixa; na mão, só o taco |
| violência | os zumbis caem e morrem com os clipes do jogo, um por golpe, e o corpo fica no chão (também quando a cena volta ao mesmo ponto); uma mancha pequena no antebraço dele, sem jorro e sem mordida mostrada |
| difere do vizinho | EP73 é noite parada na fogueira. EP76 é a mesma `rua`, mas de noite, no inverno e no asfalto; aqui é praça, verão e dia |

## Elenco do catálogo
Conferido em 22/12 com `catalogo_aviso.py --aprovados`. `*` = não aprovado na Central.

| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.rua`* | não | mapa do Sandbox, 4 pontos da praça |
| objeto | `objeto.baseballbat` | sim | arma; já está no mapa (22.8,21.4) |
| objeto | `objeto.firstaidkit_camping`, `objeto.alcoholwipes`, `objeto.bandage` | sim | na mesa da T3 (não estão no mapa): o kit que não cura o vírus |
| móvel | `movel.trashcontainers_01_21` (Lixeira Pública) | sim | praça (28,34) |
| móvel | `movel.furniture_seating_outdoor_01_0`* (Banco ao Ar Livre), `movel.camping_01_9`* (Mesa de Piquenique), `movel.location_community_park_01_17`* (Escorregador de Parquinho) | não | móveis do mapa |
| vegetação | `vegetacao.f_flowerbed_1_2`, `vegetacao.arvore_americanlinden_jumbo`, `vegetacao.arvore_riverbirch_jumbo`, `vegetacao.f_bushes_1_77`, `vegetacao.d_plants_1_21`, `vegetacao.d_plants_1_30` | sim | canteiro, árvores e arbustos do mapa |
| efeito | `efeito.marca_sangue_antebraco_e` (T1 em diante) | sim | a ferida |
| animação | `s_bitedefend_bat`, `s_hitreact_01`, `s_shove_bat`, `s_attackbat`, `s_stomp`, `s_turn180r`, `s_walkaimbat`, `s_walkbwdaimbat`, `s_walkbwdaimbat_diagl`, `s_runbat`, `s_lootmid` | sim | luta, recuo e tratamento |
| animação | `s_emotepainleftarm`, `s_emotewipeleftarm` | sim | o antebraço ferido (T2) |
| zumbi | `zumbi.00` a `zumbi.15` (16 skins, homens e mulheres); clipes `z_walk`, `z_walk2`, `z_walk3`, `z_lunge`, `z_bite_defended`, `z_shovestagger_2m`, `z_hitleft`, `z_staggerback`, `z_staggerbackfall`, `z_hitreact_flooronback`, `z_death`, `z_death_jogo` | sim | ataque, queda, morte e fundo vivo |
| som | zumbi, arranhão, passos, taco (ids nas fichas)* | não (nenhum som está aprovado na Central) | um por causa |

## Modais
Todas pelo kit `H.modal` (`Q.bloco` com `cel`, `barra`, `frase`, `conta` ou `lista`). Nenhum ícone no canto da tela: ele não está doente.

| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | Dois, triplicam | `Q.bloco` cel | CHANCE DE MORDIDA (DE FRENTE): 1 ZUMBI ×1 → 2 ZUMBIS ×3 | `Mood_Zombified` | vermelho | A |
| 1 | arranhar, cortar, morder | `Q.bloco` cel ×3 | ARRANHADO · CORTE · MORDIDO | `Status_InjuredMinor` | âmbar | B |
| 2 | sete, vinte, cem | `Q.bloco` barra ×3 | 7% · 25% · 100% | `Mood_Zombified` | verde-tóxico | B |
| 3 | Saúde, cura | `Q.bloco` cel ×2 | ABA SAÚDE: NADA · SEM CURA | `Mood_Zombified` | verde-tóxico | B |
| 4 | Quantos | `Q.bloco` frase | QUANTOS JUNTOS? | `Mood_Zombified` | bege | C |
| 5 | catorze, quarenta | `Q.bloco` conta ×2 | DE FRENTE: 1 ZUMBI 0 → 14% · 2 ZUMBIS 14 → 44% | `Mood_Zombified` | vermelho | A |
| 6 | três, morre | `Q.bloco` cel | 3 JUNTOS → MORTE | `Mood_Dead` | vermelho | B |
| 7 | empurre, recue, bata | `Q.bloco` lista ×3 | EMPURRE (ESPAÇO) · RECUE · UM POR VEZ | `Item_BaseballBat` | verde | B |
| 8 | dois, um | `Q.bloco` lista ×2 | DOIS JUNTOS ✗ · UM DE CADA VEZ ✓ | `Item_BaseballBat` | verde | B |
| 9 | sem modal | | | | | |

## Capa
- **Título:** DOIS ZUMBIS / 3× MAIS MORDIDA (linha 1 bege, linha 2 `#FF8FA3`, grupo DESTINO, proposta que aguarda o ok do Jose).
- **Pose:** de três quartos, taco atravessado segurando o bote, os dois zumbis à frente dele, abertos em V, arranhão no antebraço.
- **Ícones:** `Mood_Zombified` e `Item_BaseballBat`. **Chip:** 14% → 44%.
- **Linha-base:** dados de seis lados; é a primeira do grupo, com um ponto.

## Decupagem
O bloco `tomada` manda; a tabela explica. Ações sem chave em `acao-clipe.json` (golpe, reação, bocejo) usam o clipe aprovado `animacao.*`. `*` = id ainda não aprovado na Central.

### T0 · gancho · dois ao mesmo tempo
| campo | decisão | motivo |
|---|---|---|
| fala | Dois zumbis juntos na sua frente triplicam a chance de mordida. E mordida sempre mata. | surpresa: o dobro de zumbis, o triplo de risco, e a perda é a morte |
| lugar | `cenario.rua`*, ponto 1: calçada da praça (24,35), ao sul da rua | aberto, os dois zumbis cabem no quadro |
| luz | 16 h 48; fim de tarde de verão; sol a oeste, luz alaranjada que fica mais forte até o fim, sombra longa para leste; sem fonte acesa | tabela do verão em luz_do_jogo.json: ambiente cheio até 19,5 h, tom de 0,90/0,72/0,59 (17 h) a 0,91/0,63/0,47 (18,5 h) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do mapa (22.8,21.4) |
| animação | `animacao.s_walkbwdaimbat`, `animacao.s_shove_bat`, `animacao.s_attackbat`, `animacao.s_bitedefend_bat` · zumbi: `animacao.z_walk`, `animacao.z_shovestagger_2m`, `animacao.z_hitleft`, `animacao.z_bite_defended`, `animacao.z_staggerbackfall`, `animacao.z_death` | recua e segura o bote com o taco: tensão sem sangue |
| linha do tempo | 0–1 s: anda de costas em guarda; 02 e 08 chegam em V, do fundo da rua 05 e 11 vêm andando; modal entra em "Dois". 1–2 s: empurra o 08, que cambaleia 2 m. 2–3 s: golpe no 02, reação; modal ×3 em "triplicam". 3–4 s: passo atrás, o 02 avança. 4–5 s: segura o bote do 02 com o taco em "mordida". 5–6,2 s: empurra, golpeia, o 02 cai e morre; recua enquanto o 08 volta | cada segundo tem ação do jogo |
| animais | nenhum bicho; `zumbi.02` e `zumbi.08` chegam em V; fundo vivo na rua: `zumbi.05` e `zumbi.11` andando | homem e mulher, roupas diferentes (O11) |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.arvore_americanlinden_jumbo` (21,30); `vegetacao.f_flowerbed_1_2` (20–24,31) | lugar montado, posições do mapa |
| chão | concreto da calçada, mato nas emendas | tufos e folhas (A3) |
| câmera | abre do alto com os dois à frente dele, abertos em V; desce até o médio no bote | lugar e perigo num quadro só |
| transição | corte (da abertura) | lugar novo |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | `som.zumbis_zombierand1_wav`* zumbi.02 chega andando; `som.zumbis_fzombierand1_wav`* zumbi.08 chega andando; `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.02 | som no quadro da ação |
| modal | A · `Q.bloco` cel: 1 ZUMBI ×1 → 2 ZUMBIS ×3 (vermelho), título CHANCE DE MORDIDA, tag DE FRENTE | a surpresa na palavra "triplicam" |
| fato | zum-ataque-ferida, zum-ataque-grupo, med-chance, med-knox-prazo | zumbis de frente: 14% com 1, 44% com 2; mordida infecta em 100% e a infecção mata |

```tomada
{"fala": "Dois zumbis juntos na sua frente triplicam a chance de mordida. E mordida sempre mata.",
 "lugar": "cenario.rua:praca-calcada",
 "hora": [16.8, 16.85],
 "acoes": [{"acao": "animacao.s_walkbwdaimbat", "alvo": "zumbi.02"}, {"acao": "animacao.s_shove_bat", "palavra": "juntos", "alvo": "zumbi.08"}, {"acao": "animacao.s_attackbat", "palavra": "triplicam", "alvo": "zumbi.02"}, {"acao": "animacao.s_bitedefend_bat", "palavra": "mordida", "alvo": "zumbi.02"}, {"acao": "animacao.s_attackbat", "palavra": "mata", "alvo": "zumbi.02"}, {"acao": "animacao.s_walkbwdaimbat", "alvo": "zumbi.08"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.02", "zumbi.08", "zumbi.05", "zumbi.11"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": "vista do alto até 1,5 s (C5)"},
 "modais": [{"palavra": "Dois", "numeros": ["2"], "nivel": "A"}, {"palavra": "triplicam", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.arvore_americanlinden_jumbo", "onde": "21,30"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}],
 "fontes": [],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombierand1", "causa": "zumbi.02 chega andando"}, {"id": "fzombierand1", "causa": "zumbi.08 chega andando"}, {"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.02"}],
 "derivados": [{"numero": "3", "motivo": "triplicam: 44 ÷ 14 = 3,1"}, {"numero": "1", "motivo": "base da comparação"}],
 "entra_de": "abertura",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Dois", "onde": "cena", "id": "zumbi.08", "ve": "o segundo zumbi chega junto do primeiro"}, {"palavra": "triplicam", "onde": "modal", "ve": "×1 → ×3"}, {"palavra": "mordida", "onde": "animacao", "ve": "ele segura o bote com o taco"}]},
 "termos": []}
```

### T1 · fácil · três feridas e o vírus
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro: um zumbi pode te arranhar, cortar ou morder. Cada ferida dessas pode passar o vírus zumbi, que mata. | o que o zumbi faz e por que importa |
| lugar | `cenario.rua`*, ponto 3: caminho de concreto da praça (25.5,32), entre o canteiro e o parquinho | outro canto da praça, parquinho atrás |
| luz | 17 h 00; fim de tarde de verão; sol a oeste, luz alaranjada que fica mais forte até o fim, sombra longa para leste; sem fonte acesa | tabela do verão em luz_do_jogo.json: ambiente cheio até 19,5 h, tom de 0,90/0,72/0,59 (17 h) a 0,91/0,63/0,47 (18,5 h) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do mapa (22.8,21.4) |
| animação | `animacao.s_hitreact_01`, `animacao.s_shove_bat`, `animacao.s_attackbat`, `animacao.s_stomp`, `animacao.s_walkbwdaimbat` · zumbi: `animacao.z_lunge`, `animacao.z_shovestagger_2m`, `animacao.z_hitleft`, `animacao.z_staggerbackfall`, `animacao.z_hitreact_flooronback`, `animacao.z_death` | leva o arranhão no antebraço e afasta o zumbi |
| linha do tempo | 0–1 s: o 08 (o que sobrou do gancho) alcança ele no caminho; ao fundo 04 cruza a praça. 1–2 s: o 08 acerta o antebraço em "arranhar" (reação, marca de sangue); modal ARRANHADO. 2–3 s: CORTE, ele empurra. 3–4 s: MORDIDO, o 08 cambaleia; passo atrás. 4–5 s: golpe, reação. 5–6 s: segundo golpe em "vírus", o 08 cai. 6–7 s: pisão. 7–8,1 s: morto em "mata"; recua em guarda, o 04 vem vindo | cada segundo tem ação do jogo |
| animais | nenhum bicho; `zumbi.08` ataca; fundo: `zumbi.04` andando do lado do parquinho | um ataque, uma ferida |
| objetos | `vegetacao.f_flowerbed_1_2` (20–24,31); `movel.trashcontainers_01_21` (28,34); `movel.location_community_park_01_17`* (35,31) | lugar montado, posições do mapa |
| chão | concreto do caminho, grama dos lados | chão do mapa |
| câmera | de lado, câmera centrada entre os dois | ataque de perfil |
| transição | corte | o segundo zumbi ficou para trás |
| duração | 8,1 s | 21 palavras ÷ 2,6 |
| som | `som.zumbis_zombiescratch_wav`* zumbi.08 acerta o antebraço; `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.08 | som no quadro da ação |
| modal | B · `Q.bloco` cel ×3: ARRANHADO · CORTE · MORDIDO, um em cada verbo | nomes do painel de saúde |
| fato | zum-ataque-ferida, med-chance, med-knox-prazo | três ferimentos; a infecção zumbi mata |

```tomada
{"fala": "Primeiro: um zumbi pode te arranhar, cortar ou morder. Cada ferida dessas pode passar o vírus zumbi, que mata.",
 "lugar": "cenario.rua:praca-caminho",
 "hora": [17.0, 17.05],
 "acoes": [{"acao": "animacao.s_hitreact_01", "palavra": "arranhar", "alvo": "zumbi.08"}, {"acao": "animacao.s_shove_bat", "palavra": "cortar", "alvo": "zumbi.08"}, {"acao": "animacao.s_attackbat", "palavra": "ferida", "alvo": "zumbi.08"}, {"acao": "animacao.s_attackbat", "palavra": "vírus", "alvo": "zumbi.08"}, {"acao": "animacao.s_stomp", "palavra": "zumbi", "alvo": "zumbi.08"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "mata", "alvo": "zumbi.04"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.08", "zumbi.04"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "arranhar", "numeros": [], "nivel": "B"}, {"palavra": "cortar", "numeros": [], "nivel": "B"}, {"palavra": "morder", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "movel.location_community_park_01_17", "onde": "35,31"}],
 "fontes": [],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombiescratch", "causa": "zumbi.08 acerta o antebraço"}, {"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.08"}],
 "derivados": [],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "arranhar", "onde": "animacao", "ve": "o zumbi acerta o antebraço"}, {"palavra": "cortar", "onde": "modal", "ve": "CORTE"}, {"palavra": "morder", "onde": "modal", "ve": "MORDIDO"}]},
 "termos": []}
```

### T2 · fácil · 7, 25 e 100
| campo | decisão | motivo |
|---|---|---|
| fala | E qual é a chance de pegar o vírus? No arranhão, sete em cada cem. No corte, vinte e cinco. Na mordida, cem. | a chance de cada ferida, com o que o número mede |
| lugar | `cenario.rua`*, ponto 4: banco da praça (19,33), personagem em 20,33.8 | canteiro de flores atrás, calmo |
| luz | 17 h 06; fim de tarde de verão; sol a oeste, luz alaranjada que fica mais forte até o fim, sombra longa para leste; sem fonte acesa | tabela do verão em luz_do_jogo.json: ambiente cheio até 19,5 h, tom de 0,90/0,72/0,59 (17 h) a 0,91/0,63/0,47 (18,5 h) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita; apoiado no banco em "chance" e pego de volta antes de "cem" | a direita fica livre para o gesto no antebraço esquerdo |
| animação | `animacao.s_attackbat`, `animacao.s_stomp`, `animacao.s_lootmid`, `animacao.s_emotepainleftarm`, `animacao.s_emotewipeleftarm`, `animacao.s_walkbwdaimbat` · zumbi: `animacao.z_staggerbackfall`, `animacao.z_hitreact_flooronback`, `animacao.z_death`, `animacao.z_walk2` | sente e olha o antebraço ferido |
| linha do tempo | 0–1 s: perto do banco, golpe derruba o 06; na rua ao fundo 13 e 15 andam longe. 1–2 s: pisão, o 06 morre. 2–3 s: passo atrás até o banco e apoia o taco em "chance". 3–5 s: dor no antebraço em "arranhão"; barra 7%. 5–7 s: limpa o antebraço em "corte"; barra 25%. 7–8 s: pega o taco; barra 100% em "cem". 8–9,2 s: em guarda, recua: o 13 saiu da rua e vem vindo, ainda longe | cada segundo tem ação do jogo |
| animais | nenhum bicho; `zumbi.06` cai; fundo longe: `zumbi.13` e `zumbi.15` na rua | nada disputa o olho |
| objetos | `movel.furniture_seating_outdoor_01_0`* (19,33); `vegetacao.f_flowerbed_1_2` (20–24,31); `vegetacao.d_plants_1_21` (21.2,33); `vegetacao.f_bushes_1_77` (17.4,34.3) | lugar montado, posições do mapa |
| chão | grama com dente-de-leão, pedra e folhas | vida do chão (A3) |
| câmera | de lado, médio; aproxima no antebraço esquerdo com `efeito.marca_sangue_antebraco_e` só enquanto não há zumbi perto | perto só na ação; sangue contido |
| transição | corte | zumbi fora de quadro; ele já largou o taco no banco |
| duração | 9,2 s | 24 palavras ÷ 2,6 |
| som | `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.06 | som no quadro da ação |
| modal | B · `Q.bloco` barra ×3, mesma escala: ARRANHADO 7% · CORTE 25% · MORDIDO 100%; verde-tóxico, título VÍRUS | o que a fala compara, lado a lado |
| fato | med-chance | setScratched 7, setCut 25, SetBitten 100 |

```tomada
{"fala": "E qual é a chance de pegar o vírus? No arranhão, sete em cada cem. No corte, vinte e cinco. Na mordida, cem.",
 "lugar": "cenario.rua:praca-banco",
 "hora": [17.1, 17.15],
 "acoes": [{"acao": "animacao.s_attackbat", "alvo": "zumbi.06"}, {"acao": "animacao.s_stomp", "palavra": "pegar", "alvo": "zumbi.06"}, {"acao": "animacao.s_lootmid", "palavra": "chance", "alvo": "banco", "larga": {"item": "Base.BaseballBat", "mao": "R", "onde": "apoiado no banco 19,33"}}, {"acao": "animacao.s_emotepainleftarm", "palavra": "arranhão", "alvo": "-"}, {"acao": "animacao.s_emotewipeleftarm", "palavra": "corte", "alvo": "-"}, {"acao": "animacao.s_lootmid", "palavra": "mordida", "alvo": "banco", "pega": {"item": "Base.BaseballBat", "mao": "R"}}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "cem", "alvo": "zumbi.13"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.06", "zumbi.13", "zumbi.15"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "sete", "numeros": ["7"], "nivel": "B"}, {"palavra": "vinte", "numeros": ["25"], "nivel": "B"}, {"palavra": "cem", "numeros": ["100"], "nivel": "B"}],
 "objetos": [{"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "vegetacao.d_plants_1_21", "onde": "21.2,33"}, {"id": "vegetacao.f_bushes_1_77", "onde": "17.4,34.3"}],
 "fontes": [],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.06"}],
 "derivados": [],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "arranhão", "onde": "animacao", "ve": "ele sente o antebraço arranhado"}, {"palavra": "vinte", "onde": "modal", "ve": "a barra do corte, mais longa que a do arranhão"}, {"palavra": "cem", "onde": "modal", "ve": "a barra da mordida, cheia"}]},
 "termos": []}
```

### T3 · médio · o vírus não avisa
| campo | decisão | motivo |
|---|---|---|
| fala | Só que você não vê se pegou: a aba Saúde não mostra o vírus. E não tem cura: o jeito é evitar a mordida. | o que ele não consegue ver nem curar, e a saída |
| lugar | `cenario.rua`*, ponto 2: mesa de piquenique da praça (14,32), personagem em 14,33.2 | o kit está ali e não resolve o vírus |
| luz | 17 h 24; fim de tarde de verão; sol a oeste, luz alaranjada que fica mais forte até o fim, sombra longa para leste; sem fonte acesa | tabela do verão em luz_do_jogo.json: ambiente cheio até 19,5 h, tom de 0,90/0,72/0,59 (17 h) a 0,91/0,63/0,47 (18,5 h) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita; apoiado na mesa no começo e pego de volta em "cura" | mãos livres para examinar |
| animação | `animacao.s_lootmid`, `MedicalCheck`, `animacao.s_shove_bat`, `animacao.s_attackbat`, `animacao.s_stomp`, `animacao.s_walkbwdaimbat` · zumbi: `animacao.z_walk`, `animacao.z_shovestagger_2m`, `animacao.z_staggerbackfall`, `animacao.z_hitreact_flooronback`, `animacao.z_death` | examina o arranhão e depois nega na palavra |
| linha do tempo | 0–1 s: chega à mesa e apoia o taco; ao fundo 15 anda longe entre as árvores. 1–3 s: examina o antebraço (MedicalCheck) em "pegou"/"Saúde"; modal NADA. 3–4 s: ainda examina; o 09 sai de trás da árvore, longe. 4–5 s: pega o taco; SEM CURA em "cura". 5–6 s: o 09 chega, empurra. 6–7 s: golpe em "evitar", o 09 cai. 7–8 s: pisão em "mordida". 8–8,8 s: recua em guarda, o 15 vem atrás | cada segundo tem ação do jogo |
| animais | nenhum bicho; `zumbi.09` ataca; fundo: `zumbi.15` andando longe | nada disputa o olho |
| objetos | `movel.camping_01_9`* (14,32); `objeto.firstaidkit_camping` (mesa 14.3,32); `objeto.alcoholwipes` (mesa 14,31.8); `objeto.bandage` (mesa 13.8,32.1); `vegetacao.arvore_riverbirch_jumbo` (12,30) | lugar montado, posições do mapa |
| chão | grama com dente-de-leão, pedra e folhas | vida do chão (A3) |
| câmera | de lado, mesa e kit inteiros no quadro | lugar novo, aberto |
| transição | corte | foi até a mesa |
| duração | 8,8 s | 23 palavras ÷ 2,6 |
| som | `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.09 | som no quadro da ação |
| modal | B · `Q.bloco` cel ×2: ABA SAÚDE: NADA em "Saúde" · SEM CURA em "cura"; verde-tóxico | verde-tóxico = vírus |
| fato | med-knox-painel, med-chance | o painel nunca mostra o vírus; sem cura |

```tomada
{"fala": "Só que você não vê se pegou: a aba Saúde não mostra o vírus. E não tem cura: o jeito é evitar a mordida.",
 "lugar": "cenario.rua:praca-mesa",
 "hora": [17.4, 17.45],
 "acoes": [{"acao": "animacao.s_lootmid", "alvo": "mesa", "larga": {"item": "Base.BaseballBat", "mao": "R", "onde": "encostado na mesa 14,32"}}, {"acao": "MedicalCheck", "palavra": "Saúde", "alvo": "antebraço esquerdo"}, {"acao": "animacao.s_lootmid", "palavra": "cura", "alvo": "mesa", "pega": {"item": "Base.BaseballBat", "mao": "R"}}, {"acao": "animacao.s_shove_bat", "palavra": "jeito", "alvo": "zumbi.09"}, {"acao": "animacao.s_attackbat", "palavra": "evitar", "alvo": "zumbi.09"}, {"acao": "animacao.s_stomp", "palavra": "mordida", "alvo": "zumbi.09"}, {"acao": "animacao.s_walkbwdaimbat", "alvo": "zumbi.15"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.09", "zumbi.15"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Saúde", "numeros": [], "nivel": "B"}, {"palavra": "cura", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.camping_01_9", "onde": "14,32"}, {"id": "objeto.firstaidkit_camping", "onde": "mesa 14.3,32"}, {"id": "objeto.alcoholwipes", "onde": "mesa 14,31.8"}, {"id": "objeto.bandage", "onde": "mesa 13.8,32.1"}, {"id": "vegetacao.arvore_riverbirch_jumbo", "onde": "12,30"}],
 "fontes": [],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.09"}],
 "derivados": [],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Saúde", "onde": "modal", "ve": "ABA SAÚDE: NADA"}, {"palavra": "evitar", "onde": "animacao", "ve": "ele empurra, bate e recua antes de ser mordido"}]},
 "termos": []}
```

### T4 · extra · o que deixa a mordida mais provável
| campo | decisão | motivo |
|---|---|---|
| fala | E o que deixa a mordida mais provável? Quantos zumbis atacam você ao mesmo tempo. | paga o gancho: responde como evitar a mordida |
| lugar | `cenario.rua`*, ponto 1: calçada da praça (24,35), ao sul da rua | volta ao ponto do gancho |
| luz | 18 h 00; fim de tarde de verão; sol a oeste, luz alaranjada que fica mais forte até o fim, sombra longa para leste; sem fonte acesa | tabela do verão em luz_do_jogo.json: ambiente cheio até 19,5 h, tom de 0,90/0,72/0,59 (17 h) a 0,91/0,63/0,47 (18,5 h) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do mapa (22.8,21.4) |
| animação | `animacao.s_walkaimbat`, `animacao.s_attackbat`, `animacao.s_stomp`, `animacao.s_walkbwdaimbat` · zumbi: `animacao.z_walk`, `animacao.z_hitleft`, `animacao.z_staggerbackfall`, `animacao.z_death` | avança de guarda e para em guarda ao ver o segundo; o taco ocupa a mão direita |
| linha do tempo | 0–1 s: avança de guarda na calçada, o corpo do 02 ainda no chão; o 03 vem de frente; 11 anda na rua. 1–2 s: golpe em "mordida". 2–3 s: segundo golpe, o 03 cai. 3–4 s: pisão, morre; modal QUANTOS JUNTOS? em "Quantos". 4–5 s: passo atrás; 05 e 12 entram pela frente em "zumbis". 5–5,8 s: recua em guarda, os dois em V em "tempo" | cada segundo tem ação do jogo |
| animais | nenhum bicho; `zumbi.03` cai; `zumbi.05` e `zumbi.12` entram em V; fundo: `zumbi.11` na rua | os mesmos do gancho |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.arvore_americanlinden_jumbo` (21,30); `vegetacao.f_flowerbed_1_2` (20–24,31) | lugar montado, posições do mapa |
| chão | concreto da calçada, mato nas emendas | tufos e folhas (A3) |
| câmera | de lado, acompanha os passos e revela o segundo zumbi, também à frente | a câmera conta a virada |
| transição | corte | pegou o taco e saiu da praça |
| duração | 5,8 s | 15 palavras ÷ 2,6 |
| som | `som.zumbis_zombie_footstep_m_01_wav`* passos de zumbi.05 na calçada; `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.03 | som no quadro da ação |
| modal | C · `Q.bloco` frase: QUANTOS JUNTOS? em "Quantos" | abre a pergunta da T8 |
| fato | zum-ataque-grupo | getSurroundingAttackingZombies |

```tomada
{"fala": "E o que deixa a mordida mais provável? Quantos zumbis atacam você ao mesmo tempo.",
 "lugar": "cenario.rua:praca-calcada",
 "hora": [18.0, 18.05],
 "acoes": [{"acao": "animacao.s_walkaimbat", "alvo": "zumbi.03"}, {"acao": "animacao.s_attackbat", "palavra": "mordida", "alvo": "zumbi.03"}, {"acao": "animacao.s_attackbat", "palavra": "provável", "alvo": "zumbi.03"}, {"acao": "animacao.s_stomp", "palavra": "Quantos", "alvo": "zumbi.03"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "tempo", "alvo": "zumbi.05"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.03", "zumbi.05", "zumbi.12", "zumbi.11"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "Quantos", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.arvore_americanlinden_jumbo", "onde": "21,30"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}],
 "fontes": [],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombiestep", "causa": "passos de zumbi.05 na calçada"}, {"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.03"}],
 "derivados": [],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "zumbis", "onde": "cena", "id": "zumbi.05", "ve": "um zumbi novo entra à frente dele"}, {"palavra": "tempo", "onde": "cena", "id": "zumbi.12", "ve": "o segundo entra junto, ao lado do primeiro"}]},
 "termos": []}
```

### T5 · extra · virada · 14 contra 44
| campo | decisão | motivo |
|---|---|---|
| fala | Com um só na sua frente, catorze de cada cem ferimentos são mordida. Com dois, quarenta e quatro. | os números da virada |
| lugar | `cenario.rua`*, ponto 1: calçada da praça (24,35), ao sul da rua | mesmo ponto |
| luz | 18 h 06; fim de tarde de verão; sol a oeste, luz alaranjada que fica mais forte até o fim, sombra longa para leste; sem fonte acesa | tabela do verão em luz_do_jogo.json: ambiente cheio até 19,5 h, tom de 0,90/0,72/0,59 (17 h) a 0,91/0,63/0,47 (18,5 h) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do mapa (22.8,21.4) |
| animação | `animacao.s_bitedefend_bat`, `animacao.s_walkbwdaimbat`, `animacao.s_shove_bat`, `animacao.s_attackbat`, `animacao.s_stomp` · zumbi: `animacao.z_bite_defended`, `animacao.z_shovestagger_2m`, `animacao.z_staggerbackfall`, `animacao.z_death`, `animacao.z_death_jogo` | defende um, empurra o outro |
| linha do tempo | 0–1 s: recua, 05 e 12 em V; ao fundo 14 caminha na rua. 1–2 s: segura o bote do 05 com o taco (1 ZUMBI, "catorze"). 2–3 s: passo atrás. 3–4 s: o 12 chega junto; empurra em "dois". 4–5 s: golpe no 05; contador 44% em "quarenta". 5–6 s: o 05 cai, pisão. 6–7,3 s: golpe no 12, cai; recua | cada segundo tem ação do jogo |
| animais | nenhum bicho; `zumbi.05` e `zumbi.12`, os dois à frente, em V; fundo: `zumbi.14` na rua | 14% e 44% valem para ataque de frente |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.arvore_americanlinden_jumbo` (21,30); `vegetacao.f_bushes_1_77` (17.4,34.3) | lugar montado, posições do mapa |
| chão | concreto da calçada, mato nas emendas | tufos e folhas (A3) |
| câmera | de lado, entre os três, sem ferida em foco | tensão sem sangue |
| transição | mistura | continua da T4 |
| duração | 7,3 s | 19 palavras ÷ 2,6 |
| som | `som.zumbis_zombierand3_wav`* zumbi.05 dá o bote; `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.05 e zumbi.12 | som no quadro da ação |
| modal | A · `Q.bloco` conta ×2: 1 ZUMBI, de 0 a 14%, em "catorze" · 2 ZUMBIS, de 14 a 44% (vermelho), em "quarenta"; tag DE FRENTE | o segundo número parte do primeiro; a mais forte do vídeo |
| fato | zum-ataque-ferida, zum-ataque-grupo | limiar da mordida cai 30 por zumbi a mais: 14 → 44; antes da roupa |

```tomada
{"fala": "Com um só na sua frente, catorze de cada cem ferimentos são mordida. Com dois, quarenta e quatro.",
 "lugar": "cenario.rua:praca-calcada",
 "hora": [18.1, 18.15],
 "acoes": [{"acao": "animacao.s_bitedefend_bat", "palavra": "catorze", "alvo": "zumbi.05"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "mordida", "alvo": "zumbi.05"}, {"acao": "animacao.s_shove_bat", "palavra": "dois", "alvo": "zumbi.12"}, {"acao": "animacao.s_attackbat", "palavra": "quarenta", "alvo": "zumbi.05"}, {"acao": "animacao.s_stomp", "alvo": "zumbi.05"}, {"acao": "animacao.s_attackbat", "palavra": "quatro", "alvo": "zumbi.12"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.05", "zumbi.12", "zumbi.14"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "catorze", "numeros": ["14", "1"], "nivel": "A"}, {"palavra": "quarenta", "numeros": ["44", "2"], "nivel": "A"}],
 "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.arvore_americanlinden_jumbo", "onde": "21,30"}, {"id": "vegetacao.f_bushes_1_77", "onde": "17.4,34.3"}],
 "fontes": [],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombierand3", "causa": "zumbi.05 dá o bote"}, {"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.05 e zumbi.12"}],
 "derivados": [],
 "entra_de": "T4.fim",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "catorze", "onde": "modal", "ve": "1 ZUMBI: contador de 0 a 14%"}, {"palavra": "dois", "onde": "cena", "id": "zumbi.12", "ve": "o segundo zumbi ataca junto"}, {"palavra": "quarenta", "onde": "modal", "ve": "2 ZUMBIS: contador de 14 a 44%"}]},
 "termos": []}
```

### T6 · extra · com três você morre
| campo | decisão | motivo |
|---|---|---|
| fala | Com três atacando juntos, você é derrubado no chão e morre na hora. | o teto do risco |
| lugar | `cenario.rua`*, ponto 3: caminho de concreto da praça (25.5,32), entre o canteiro e o parquinho | espaço para fugir |
| luz | 18 h 12; fim de tarde de verão; sol a oeste, luz alaranjada que fica mais forte até o fim, sombra longa para leste; sem fonte acesa | tabela do verão em luz_do_jogo.json: ambiente cheio até 19,5 h, tom de 0,90/0,72/0,59 (17 h) a 0,91/0,63/0,47 (18,5 h) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do mapa (22.8,21.4) |
| animação | `animacao.s_walkbwdaimbat`, `animacao.s_turn180r`, `animacao.s_runbat`, `animacao.s_attackbat` · zumbi: `animacao.z_walk`, `animacao.z_walk2`, `animacao.z_walk3`, `animacao.z_staggerback` | foge antes de ser cercado: a morte é dita, não mostrada |
| linha do tempo | 0–1 s: 14, 10 e 13 avançam juntos pelo caminho; ele ainda de frente, recuando. 1–2 s: vira de costas para eles em "três"; modal 3 JUNTOS. 2–3 s: corre; os três seguem andando e se espalham. 3–4 s: para, vira de volta; MORTE em "morre"; só o 14 está perto. 4–5 s: golpe no 14, cambaleia; os outros dois ainda longe | cada segundo tem ação do jogo |
| animais | nenhum bicho; `zumbi.14`, `zumbi.10` e `zumbi.13` | três roupas diferentes |
| objetos | `vegetacao.f_flowerbed_1_2` (20–24,31); `movel.trashcontainers_01_21` (28,34); `vegetacao.arvore_americanlinden_jumbo` (21,30) | lugar montado, posições do mapa |
| chão | concreto do caminho, grama dos lados | chão do mapa |
| câmera | três quartos do alto, os três juntos; acompanha a corrida e mostra o 14 se separando | conta-se os três |
| transição | corte | recuou até o caminho |
| duração | 5,0 s | 13 palavras ÷ 2,6 |
| som | `som.zumbis_zombierand1_wav`* zumbi.14 avança; `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.14 | som no quadro da ação |
| modal | B · `Q.bloco` cel: 3 JUNTOS → MORTE, vermelho, ícone `Mood_Dead` | sem cena de morte |
| fato | zum-arrastar | padrão do jogo: zombiesDragDown ligado |

```tomada
{"fala": "Com três atacando juntos, você é derrubado no chão e morre na hora.",
 "lugar": "cenario.rua:praca-caminho",
 "hora": [18.2, 18.25],
 "acoes": [{"acao": "animacao.s_walkbwdaimbat", "alvo": "zumbi.14"}, {"acao": "animacao.s_turn180r", "palavra": "três", "alvo": "-"}, {"acao": "animacao.s_runbat", "palavra": "juntos", "alvo": "caminho norte@25.5,30"}, {"acao": "animacao.s_turn180r", "palavra": "derrubado", "alvo": "zumbi.14"}, {"acao": "animacao.s_attackbat", "palavra": "morre", "alvo": "zumbi.14"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.14", "zumbi.10", "zumbi.13"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "três", "numeros": ["3"], "nivel": "B"}, {"palavra": "morre", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.arvore_americanlinden_jumbo", "onde": "21,30"}],
 "fontes": [],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombierand1", "causa": "zumbi.14 avança"}, {"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.14"}],
 "derivados": [],
 "entra_de": "corte",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "três", "onde": "cena", "id": "zumbi.14", "ve": "os três zumbis vêm juntos e ele foge"}, {"palavra": "morre", "onde": "modal", "ve": "MORTE"}]},
 "termos": []}
```

### T7 · fecho · o que fazer, passo a passo
| campo | decisão | motivo |
|---|---|---|
| fala | Então faça assim: empurre com a barra de espaço. Depois recue e bata em um por vez. | os três passos, com a tecla |
| lugar | `cenario.rua`*, ponto 1: calçada da praça (24,35), ao sul da rua | calçada livre para recuar |
| luz | 18 h 18; fim de tarde de verão; sol a oeste, luz alaranjada que fica mais forte até o fim, sombra longa para leste; sem fonte acesa | tabela do verão em luz_do_jogo.json: ambiente cheio até 19,5 h, tom de 0,90/0,72/0,59 (17 h) a 0,91/0,63/0,47 (18,5 h) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do mapa (22.8,21.4) |
| animação | `animacao.s_shove_bat`, `animacao.s_walkbwdaimbat`, `animacao.s_attackbat`, `animacao.s_stomp` · zumbi: `animacao.z_shovestagger_2m`, `animacao.z_walk`, `animacao.z_hitleft`, `animacao.z_staggerbackfall`, `animacao.z_death` | mostra a regra na ordem da fala |
| linha do tempo | 0–1 s: o 00 chega; atrás dele, longe, o 04 e, na rua, o 15. 1–2 s: empurra em "empurre"; EMPURRE (ESPAÇO). 2–3 s: o 00 cambaleia 2 m. 3–4 s: anda de costas em "recue"; RECUE. 4–5 s: golpe em "bata", o 00 cai; UM POR VEZ. 5–6 s: pisão, morre; só então o 04 chega. 6–6,5 s: golpe no 04 | cada segundo tem ação do jogo |
| animais | nenhum bicho; `zumbi.00`, depois `zumbi.04`; fundo: `zumbi.15` na rua | um de cada vez |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.arvore_americanlinden_jumbo` (21,30); `vegetacao.f_bushes_1_77` (17.4,34.3) | lugar montado, posições do mapa |
| chão | concreto da calçada, mato nas emendas | tufos e folhas (A3) |
| câmera | de lado, acompanha o recuo | rota na horizontal da tela |
| transição | corte | ficou só um atrás dele |
| duração | 6,5 s | 17 palavras ÷ 2,6 |
| som | `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.00 e zumbi.04 | som no quadro da ação |
| modal | B · `Q.bloco` lista ×3: EMPURRE (ESPAÇO) em "empurre" · RECUE em "recue" · UM POR VEZ em "bata"; verde | uma linha com ✓ por passo |
| fato | combate-empurrao, zum-ataque-grupo | espaço empurra; menos zumbis juntos = menos mordida |

```tomada
{"fala": "Então faça assim: empurre com a barra de espaço. Depois recue e bata em um por vez.",
 "lugar": "cenario.rua:praca-calcada",
 "hora": [18.3, 18.35],
 "acoes": [{"acao": "animacao.s_shove_bat", "palavra": "empurre", "alvo": "zumbi.00"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "recue", "alvo": "zumbi.00"}, {"acao": "animacao.s_attackbat", "palavra": "bata", "alvo": "zumbi.00"}, {"acao": "animacao.s_stomp", "palavra": "um", "alvo": "zumbi.00"}, {"acao": "animacao.s_attackbat", "palavra": "vez", "alvo": "zumbi.04"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.00", "zumbi.04", "zumbi.15"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "empurre", "numeros": [], "nivel": "B"}, {"palavra": "recue", "numeros": [], "nivel": "B"}, {"palavra": "bata", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.arvore_americanlinden_jumbo", "onde": "21,30"}, {"id": "vegetacao.f_bushes_1_77", "onde": "17.4,34.3"}],
 "fontes": [],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.00 e zumbi.04"}],
 "derivados": [{"numero": "1", "motivo": "\"um por vez\" escrito por extenso"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "passo", "partes": [{"palavra": "empurre", "onde": "animacao", "ve": "ele empurra o zumbi"}, {"palavra": "recue", "onde": "animacao", "ve": "ele anda para trás em guarda"}, {"palavra": "bata", "onde": "animacao", "ve": "ele bate em um só, o outro ainda longe"}]},
 "termos": []}
```

### T8 · fecho · resumo
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: nunca enfrente dois zumbis juntos. Brigue com um de cada vez. | a regra curta, com as palavras do gancho |
| lugar | `cenario.rua`*, ponto 1: calçada da praça (24,35), ao sul da rua | calçada livre para recuar |
| luz | 18 h 18; fim de tarde de verão; sol a oeste, luz alaranjada que fica mais forte até o fim, sombra longa para leste; sem fonte acesa | tabela do verão em luz_do_jogo.json: ambiente cheio até 19,5 h, tom de 0,90/0,72/0,59 (17 h) a 0,91/0,63/0,47 (18,5 h) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do mapa (22.8,21.4) |
| animação | `animacao.s_walkbwdaimbat`, `animacao.s_walkbwdaimbat_diagl`, `animacao.s_attackbat`, `animacao.s_stomp` · zumbi: `animacao.z_walk`, `animacao.z_walk2`, `animacao.z_hitleft`, `animacao.z_staggerbackfall`, `animacao.z_death` | em guarda, com um zumbi só à frente |
| linha do tempo | 0–1 s: 11 e 01 vêm em V; ele anda de costas em "Resumindo". 1–2 s: DOIS JUNTOS riscado em "dois"; segue recuando na diagonal até o 11 ficar na frente. 2–3 s: golpe no 11. 3–4 s: segundo golpe, cai; UM DE CADA VEZ em "um". 4–5 s: pisão; o 01 chega só agora, ele recua em guarda | cada segundo tem ação do jogo |
| animais | nenhum bicho; `zumbi.11` primeiro, `zumbi.01` depois; fundo: `zumbi.07` na rua | um de cada vez |
| objetos | `movel.trashcontainers_01_21` (28,34); `vegetacao.arvore_americanlinden_jumbo` (21,30); `vegetacao.f_bushes_1_77` (17.4,34.3) | lugar montado, posições do mapa |
| chão | concreto da calçada, mato nas emendas | tufos e folhas (A3) |
| câmera | médio, de três quartos, um zumbi só no quadro | o certo à vista |
| transição | mistura | continua da T7 |
| duração | 5,0 s | 13 palavras ÷ 2,6 |
| som | `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.11 | som no quadro da ação |
| modal | B · `Q.bloco` lista ×2: DOIS JUNTOS ✗ em "dois" · UM DE CADA VEZ ✓ em "um" | o errado e o certo |
| fato | zum-ataque-grupo | sem dado novo |

```tomada
{"fala": "Resumindo: nunca enfrente dois zumbis juntos. Brigue com um de cada vez.",
 "lugar": "cenario.rua:praca-calcada",
 "hora": [18.36, 18.4],
 "acoes": [{"acao": "animacao.s_walkbwdaimbat", "alvo": "zumbi.11"}, {"acao": "animacao.s_walkbwdaimbat_diagl", "palavra": "dois", "alvo": "zumbi.11"}, {"acao": "animacao.s_attackbat", "palavra": "juntos", "alvo": "zumbi.11"}, {"acao": "animacao.s_attackbat", "palavra": "um", "alvo": "zumbi.11"}, {"acao": "animacao.s_stomp", "palavra": "vez", "alvo": "zumbi.11"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.11", "zumbi.01", "zumbi.07"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "dois", "numeros": ["2"], "nivel": "B"}, {"palavra": "um", "numeros": ["1"], "nivel": "B"}],
 "objetos": [{"id": "movel.trashcontainers_01_21", "onde": "28,34"}, {"id": "vegetacao.arvore_americanlinden_jumbo", "onde": "21,30"}, {"id": "vegetacao.f_bushes_1_77", "onde": "17.4,34.3"}],
 "fontes": [],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.11"}],
 "derivados": [],
 "entra_de": "T7.fim",
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "dois", "onde": "modal", "ve": "DOIS JUNTOS, marcado como errado"}, {"palavra": "um", "onde": "cena", "id": "zumbi.11", "ve": "ele bate em um só; o outro ainda não chegou"}]},
 "termos": []}
```

### T9 · fecho · pergunta e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Já escapou só com um arranhão? Manda pra quem encara dois juntos. | pergunta curta + envio |
| lugar | `cenario.rua`*, ponto 4: banco da praça (19,33), personagem em 20,33.8 | praça vazia, fim de tarde |
| luz | 18 h 27; fim de tarde de verão; sol a oeste, luz alaranjada que fica mais forte até o fim, sombra longa para leste; sem fonte acesa | tabela do verão em luz_do_jogo.json: ambiente cheio até 19,5 h, tom de 0,90/0,72/0,59 (17 h) a 0,91/0,63/0,47 (18,5 h) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | tchau legível |
| animação | `animacao.s_attackbat`, `animacao.s_stomp`, `animacao.s_walkbwdaimbat` · zumbi: `animacao.z_staggerbackfall`, `animacao.z_hitreact_flooronback`, `animacao.z_death`, `animacao.z_walk`, `animacao.z_walk2`, `animacao.z_walk3` | pergunta e despedida |
| linha do tempo | 0–1 s: junto do banco, golpe no 07; ao fundo 01, 10 e 15 vêm da rua. 1–2 s: em "arranhão" o 07 cai. 2–3 s: pisão, morre. 3–4 s: em "Manda" recua em guarda. 4–4,6 s: segue recuando; a câmera sobe e mostra a praça, os corpos e os três vindo | cada segundo tem ação do jogo |
| animais | nenhum bicho; `zumbi.07` cai; fundo: `zumbi.01`, `zumbi.10` e `zumbi.15` chegando | a praça voltou a ficar calma |
| objetos | `movel.furniture_seating_outdoor_01_0`* (19,33); `vegetacao.f_flowerbed_1_2` (20–24,31); `vegetacao.f_bushes_1_77` (17.4,34.3); `vegetacao.d_plants_1_21` (21.2,33) | lugar montado, posições do mapa |
| chão | grama com dente-de-leão, pedra e folhas | vida do chão (A3) |
| câmera | de lado no golpe e sobe até ver a praça e a rua; segura 1 s | último plano sobe (G6) |
| transição | corte | voltou ao banco |
| duração | 4,6 s | 12 palavras ÷ 2,6 |
| som | `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.combate_bathit_wav`* taco acerta zumbi.07 | som no quadro da ação |
| modal | sem modal: só a pergunta, tela limpa para o fim | a fala não tem dado |
| fato | nenhum: chamada final | sem dado |

```tomada
{"fala": "Já escapou só com um arranhão? Manda pra quem encara dois juntos.",
 "lugar": "cenario.rua:praca-banco",
 "hora": [18.45, 18.5],
 "acoes": [{"acao": "animacao.s_attackbat", "alvo": "zumbi.07"}, {"acao": "animacao.s_stomp", "palavra": "arranhão", "alvo": "zumbi.07"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "Manda", "alvo": "zumbi.01"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.07", "zumbi.01", "zumbi.10", "zumbi.15"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null},
 "modais": [],
 "objetos": [{"id": "movel.furniture_seating_outdoor_01_0", "onde": "19,33"}, {"id": "vegetacao.f_flowerbed_1_2", "onde": "20–24,31"}, {"id": "vegetacao.f_bushes_1_77", "onde": "17.4,34.3"}, {"id": "vegetacao.d_plants_1_21", "onde": "21.2,33"}],
 "fontes": [],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "bathit", "causa": "taco acerta zumbi.07"}],
 "derivados": [],
 "entra_de": "corte",
 "sem_modal": "sem modal: só a pergunta, tela limpa para o fim",
 "exemplo": "nenhum: chamada final, só a pergunta ao público",
 "termos": []}
```

## Voz (ElevenLabs)
Um parágrafo por degrau; pausa de 1,2 s entre parágrafos e 0,8 s dentro.

[curioso] Dois zumbis juntos na sua frente triplicam a chance de mordida. E mordida sempre mata.

[calmo] Primeiro: um zumbi pode te arranhar, cortar ou morder. Cada ferida dessas pode passar o vírus zumbi, que mata.
E qual é a chance de pegar o vírus? No arranhão, sete em cada cem. No corte, vinte e cinco. Na mordida, cem.

[sério] Só que você não vê se pegou: a aba Saúde não mostra o vírus. E não tem cura: o jeito é evitar a mordida.
E o que deixa a mordida mais provável? Quantos zumbis atacam você ao mesmo tempo.
Com um só na sua frente, catorze de cada cem ferimentos são mordida. Com dois, quarenta e quatro.
Com três atacando juntos, você é derrubado no chão e morre na hora.

[confiante] Então faça assim: empurre com a barra de espaço. Depois recue e bata em um por vez.

[animado] Resumindo: nunca enfrente dois zumbis juntos. Brigue com um de cada vez.
Já escapou só com um arranhão? Manda pra quem encara dois juntos.

## Textos por rede
**Instagram**
Dois zumbis juntos triplicam a chance de mordida no Project Zomboid.
▪ Arranhão 7% · corte 25% · mordida 100% de pegar o vírus
▪ Empurre com a barra de espaço e enfrente um por vez
▪ O vírus não aparece na aba Saúde e não tem cura
▪ De frente, 1 zumbi: 14% dos ferimentos são mordida · 2 zumbis: 44%
Já escapou só com um arranhão?
Salva e manda pra quem joga com você. Canal de fã, não oficial.
#projectzomboid #zomboid #pzdicas #projectzomboidbr #build42

**TikTok**
Começou agora no Project Zomboid? O perigo no jogo é deixar dois zumbis chegarem juntos: a chance de mordida triplica. Já escapou só com um arranhão? #projectzomboid #zomboid #pzdicas

**YouTube**
Título: Arranhão, corte ou mordida no Project Zomboid: como sobreviver, guia para iniciantes (B42)
Descrição: A chance de cada ferida passar o vírus no jogo e por que dois zumbis juntos mudam tudo. Build 42. Canal de fã, não oficial. #projectzomboid #zomboid #pzdicas

## Ideias para outros vídeos
- O primeiro sinal do vírus: Mal-estar 12 a 18 horas depois (`med-knox-mal-estar`).
- A infecção comum da ferida: "Infeccionado", desinfetar e Bandagem (Esterilizada) (`med-painel-esconde`, `med-desinfetar-trata`).
- O prazo do vírus: 2 a 3 dias do jogo (`med-knox-prazo`); e quanto o curativo acelera cada ferida (`med-curativo-cura`).
- Pelas costas: 39% de mordida com um zumbi só (`zum-ataque-costas`).
- Zumbi em pé nunca fere perna nem pé (`zum-ataque-onde`): onde vale gastar roupa grossa.
- Mal-estar sem mordida: comida estragada acende o mesmo ícone.

## Pendências
- 14% e 44% são de zumbi de frente, no padrão do jogo e entre os ataques que ferem; depois a roupa ainda pode segurar o golpe. De lado e pelas costas muda.
- `cenario.rua`, móveis e sons sem aprovação na Central; "Cidade e rua" é o nicho do mapa, mas não está em `canal/cenarios-nichos.md`.
- Taco: tirar o do mapa (22.8,21.4) no vídeo inteiro (na mão, no banco ou na mesa), para não aparecer em dobro.
- Montagem (o kit `tomada.js` ainda não faz): zumbi com vida própria (chegar, reagir, cair, morrer, corpo que fica entre tomadas), horda de fundo andando, golpe e pisão presos ao zumbi alvo, separação dos três na corrida (T6). Conferir o ritmo golpe a golpe (P22) e o tempo de cada tomada na prévia.
- Marca de sangue: usar só a pequena do antebraço; conferir na prévia se passa bem nas plataformas.
