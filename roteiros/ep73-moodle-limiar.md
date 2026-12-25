---
ep: 73
tema: Quando cada moodle aparece e o que ele já está custando
responsavel: bruno
status: validado
nicho: Mata e sobrevivência
build: B42.22
fatos: [combate-cansaco-dano, moodle-folego-limiar, moodle-fome-limiar, moodle-nivel1-gratis, carga-moodle, moodle-sono-limiar, sono-descanso, folego-sentado]
luz: fim do anoitecer → noite fechada de outono na mata (20 h 36 → 23 h 07); fogueira do mapa na fogueira e no tronco, lampião aceso na mesa do abrigo
estacao: outono
acao: luta recuando com taco, Eat:can, Drink e sentar no chão (matar, comer, beber e descansar)
destaque: nível A em T0 (força do golpe INTEIRA → METADE, vermelho) e T6 (inteiro · metade · um quarto, vermelho)
variacoes: objeto.canopen, objeto.waterbottle, objeto.twigsbundle, objeto.lantern_hurricane
tomadas: falas reescritas 22/12 (a revisar)
---

# EP73 — Dois ícones chegam tarde · ROTEIRO v1

> **Formato antigo** (25/12): antes de montar, passar pelo agente `roteirista` (sem abertura, gancho próprio, convite). Número novo: `canal/pauta-ep67-76.md`.

**Gancho:** "Você está lutando, um ícone acende, e o golpe perde metade da força."
**Virada (capa):** DOIS ÍCONES, UM QUARTO DO GOLPE
**Regra prática:** com fome ou sede, resolva no primeiro ícone; sem fôlego ou com sono, descanse antes de lutar.
**Duração:** 174 palavras ÷ 2,6 ≈ 67 s de voz; com pausas, abertura de 2 s e cauda, ≈ 79 s; 11 tomadas (T0–T10).
**Moodles do vídeo (4):** fome, sede, sono e fôlego.

## Por que este ângulo
- **Cena viva (Bruno, 22/12):** horda de zumbis da mata com roupas diferentes, mortos um por golpe e um de cada vez, ele recuando; nenhum segundo parado.
- **Novo:** o limiar de cada ícone e o que ele já cobra. Fome e sede avisam antes de cobrar; fôlego e sono cobram no mesmo instante em que acendem.
- **Já dito e fica fora:** EP20 (os quatro nomes do sono, cadeira só dá fôlego, onde dormir, remédios) · EP22 (Distensão Muscular) · EP24 (pânico, estresse e mira) · EP25 (tédio e tristeza) · EP26 (fome × calorias, peso). Do EP20 volta só "sono, só dormindo", agora ligado ao dano.
- **Dado nunca usado no canal:** `combate-cansaco-dano` (metade por nível de fôlego e metade por nível de sono).

## Curva de retenção
Segundos estimados (palavras ÷ 2,6 + pausas); refazer com os tempos da voz.

| s | T | o que prende |
|---|---|---|
| 2,0 | T0 | **gancho**: o ícone acende e o golpe sai fraco |
| 8,2 | T1 | o nome do ícone: moodle |
| 13,6 | T2 | **laço**: existe um limite antes do ícone |
| 19,8 | T3 | o 1º nível sai de graça: coma e beba |
| 29,1 | T4 | o que o 2º nível custa |
| 35,3 | T5 | **re-gancho**: sono e fôlego pesam desde o primeiro nível |
| 43,4 | T6 | **virada**: metade da metade |
| 51,1 | T7 | a solução do sono: a cama |
| 57,3 | T8 | a solução do fôlego: sentar |
| 67,0 | T9 | regra para levar |
| 74,3 | T10 | comentário e envio |

## Identidade
| ponto | decisão |
|---|---|
| paleta | azul (cor do episódio) só no filete e nos títulos das modais; no quadro, noite cinza-escura e o laranja da fogueira e do lampião |
| luz | uma fonte quente por lugar; sombra longa vinda do fogo; neblina leve do mapa |
| câmera | baixa e próxima, à altura de quem está sentado; do alto só na T0, na T4 e no fim |
| ação | luta recuando no começo e na virada; comer, beber, alimentar o fogo, sentar no chão |
| objeto-símbolo | o ícone do moodle no canto, sempre com o fundo do jogo (`H.moodle`) |
| acessório | nenhum: roupa fixa; na mão, taco (a arma do vídeo), lata, garrafa ou gravetos |
| difere do vizinho | EP69 é manhã clara na fazenda; EP74 é tarde de verão na rua. Aqui é noite, acampamento na mata com zumbis saindo do escuro |

## Elenco do catálogo
Conferido em 22/12 com `catalogo_aviso.py --aprovados`. `*` = não aprovado na Central.

| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.acampamentoMata`* | não | mapa do Sandbox, 3 pontos |
| objeto | `modelo.campfirematerials` + `efeito.fire` + `efeito.luz_fogueira` | sim | fogueira acesa |
| objeto | `objeto.lantern_hurricane` + `efeito.luz_lampiao` | sim | luz da mesa |
| objeto | `objeto.canopen` (Lata de Feijão (Aberta)) | sim | comer; entra na mesa (não está no mapa) |
| objeto | `objeto.waterbottle` | sim | beber; já está na mesa |
| objeto | `objeto.baseballbat` | sim | golpe; entra na mão (não está no mapa) |
| objeto | `objeto.twigsbundle`, `objeto.matchbox`, `objeto.cookingpot`, `objeto.kettle_copper`, `objeto.mug_metal`, `modelo.bucket`, `objeto.w_book` | sim | vida do acampamento, posições do mapa |
| móvel | `movel.crafted_02_58`* (Banco de Tronco), `movel.carpentry_01_61`* (Mesa Artesanal de Baixa Qualidade), `movel.carpentry_01_40`* (Cadeira Artesanal de Baixa Qualidade), `movel.furniture_bedding_01_57`* (Cama de Campanha) | não | assento, mesa e cama do mapa |
| animação | `s_attackbat`, `s_attackbat_2`, `s_attackbat01_hitb`, `s_attackbat02_hit`, `s_attackbat03_hit`, `s_attackfloorbat`, `s_shove_bat`, `s_walkbat`, `s_walkbwdaimbat`, `s_walk`, `s_idle_heavybreathing_bat`, `s_breath`, `s_yawn`, `s_eatcan`, `s_drink`, `s_lootmid`, `s_lootlow`, `s_satchairin`, `s_sitground_in`, `s_sitground_warmhands`, `s_sitground_rubhands`, `s_sitground_out`, `s_emotewavehi` | sim | ações |
| zumbi | `zumbi.05`, `zumbi.traje_camper_m`, `zumbi.traje_camper_f`, `zumbi.traje_hunter_m`, `zumbi.traje_fisherman_m`, `zumbi.traje_ranger_f`, `zumbi.traje_woodcut_m`, `zumbi.traje_hobbo_f`, `zumbi.traje_generic02_m`; clipes `z_walk` a `z_walk5`, `z_walktrees`, `z_hit`, `z_hitleft`, `z_staggerback`, `z_staggerbackfall`, `z_shovefall`, `z_shovestaggerfall_3m`, `z_idle_flooronfront`, `z_death` | sim | nove roupas; seis mortos, três ao fundo |
| bicho | `animal.raccoon` | sim | fundo da T7, T8 e T10 |
| som | taco, golpe, empurrão, zumbi, fogueira, comer, beber, respirar (ids nas fichas)* | não (nenhum som está aprovado na Central) | um por causa |

## Modais
Todas pelo kit `H.modal` (`Q.bloco` com `cel`, `barra`, `frase`, `conta`, `muda` ou `lista`) e o ícone do HUD por `H.moodle`. Ícones pela tabela do código (`MoodleTextureSet`).

| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | metade | `Q.bloco` cel + `H.moodle` | FORÇA DO GOLPE: INTEIRA → METADE | `Status_DifficultyBreathing` | vermelho | A |
| 1 | moodle | `Q.bloco` frase | duas linhas: MOODLE / COMO SEU PERSONAGEM ESTÁ | `Status_DifficultyBreathing` | azul | B |
| 2 | limite, quatro | `Q.bloco` barra | a barra chega à marca, o ícone acende; 4 NÍVEIS | `Status_Hunger` | âmbar | B |
| 3 | Fome Leve, Sede Leve, nada | `Q.bloco` cel | Fome Leve + Sede Leve → TIRA: NADA | `Status_Hunger`, `Status_Thirst` | verde | B |
| 4 | segundo, peso | `Q.bloco` cel | SEGUNDO NÍVEL → CARGA ↓ | `Status_Hunger`, `Status_Thirst`, `Status_HeavyLoad` | âmbar | B |
| 5 | Sem Fôlego, Sonolência | `Q.bloco` cel | Sem Fôlego + Sonolência | `Status_DifficultyBreathing`, `Mood_Sleepy` | vermelho | B |
| 6 | golpe, metade, quarto | `Q.bloco` barra | INTEIRO · METADE · UM QUARTO, mesma escala | os dois | vermelho | A |
| 7 | sono, dormindo | `Q.bloco` cel | Sonolência → SÓ DORMINDO | `Mood_Sleepy` | verde | B |
| 8 | pé, cinco | `Q.bloco` muda | EM PÉ: DEVAGAR → SENTADO: 5× | `Status_DifficultyBreathing` | verde | B |
| 9 | ícone, descanse | `Q.bloco` lista | COMA E BEBA · DESCANSE ANTES DE LUTAR | `Status_Hunger`, `Status_DifficultyBreathing` | verde | B |
| 10 | sem modal | | | | | |

## Capa
- **Título:** SEU GOLPE JÁ / CAIU PRA METADE (linha 1 bege, linha 2 `#7BE0AD`, grupo RELÓGIO, proposta que aguarda o ok do Jose).
- **Pose:** curvado, ofegante, taco baixo na direita, fogueira atrás.
- **Ícones:** `Status_DifficultyBreathing` e `Mood_Sleepy` grandes, com o fundo do jogo. **Chip:** OS DOIS: 1/4.
- **Linha-base:** arco de sol com marcas de hora, a última do grupo, já no lado da noite.

## Decupagem
O bloco `tomada` manda; a tabela explica. Ações sem chave em `acao-clipe.json` (golpe, reação, bocejo) usam o clipe aprovado `animacao.*`. `*` = id ainda não aprovado na Central.

### T0 · gancho · o golpe que saiu fraco
| campo | decisão | motivo |
|---|---|---|
| fala | Você está lutando, um ícone acende, e o golpe perde metade da força. | situação, depois a perda, no 1º segundo; o que é o ícone fica aberto até a T1 |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 (1,9 m do fogo) | lugar e assunto no mesmo quadro |
| luz | 20 h 36; anoitecer no fim, resto de tom avermelhado, escurecendo; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita, do 1º ao último quadro | arma do assunto, sem troca sem causa |
| animação | `animacao.s_attackbat`; `animacao.s_walkbwdaimbat`; `animacao.s_attackbat01_hitb` | um clipe do jogo por momento, nada parado |
| zumbis | `zumbi.05` (moletom vermelho), `zumbi.traje_camper_m`, `zumbi.traje_hunter_m` · `animacao.z_walk`/`animacao.z_walk3`; o 1º: `animacao.z_death`; o 2º: `animacao.z_hitleft` → `animacao.z_staggerback` (não cai) | roupas de quem estava na mata; um por golpe (sem Ataque Múltiplo) |
| linha do tempo | 0–1 s: os três chegam andando pela borda oeste; ele já arma o taco e derruba o 1º (cai morto) · 1–2 s: passo para trás com o taco armado; o ícone acende no canto em "ícone"; o 2º pisa por cima do corpo · 2–3 s: golpe no 2º em "golpe": só cambaleia, segue de pé · 3–4 s: recua de novo; entra a modal INTEIRA → METADE em "metade"; o 3º sai do escuro · 4–5 s: continua recuando, taco levantado, os dois andando atrás; fogueira estalando ao fundo | cada segundo tem ação |
| animais | nenhum bicho; três zumbis de roupas diferentes (linha "zumbis") | um só zumbi: o foco é o golpe |
| objetos | `modelo.campfirematerials` (19.6,20.6); `objeto.kettle_copper` (18.9,20.2); `objeto.mug_metal` (18.4,21.7); `movel.crafted_02_58`* (18,19) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | abre do alto com os três chegando pela esquerda; desce até o médio no golpe | lugar antes da ação (C5) |
| transição | corte (da abertura) | lugar novo |
| duração | 5,0 s | 13 palavras ÷ 2,6 |
| som | `som.zumbis_zombierand1_wav`* `zumbi.05` chega andando; `som.combate_batswing_wav`* taco na descida do 1º golpe; `som.zumbis_zombiehit1_wav`* taco derruba o 1º zumbi; `som.combate_batswing_wav`* taco na descida do 2º golpe; `som.zumbis_zombiehit2_wav`* taco acerta o 2º, que fica de pé; `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | A · `Q.bloco` cel: FORÇA DO GOLPE, INTEIRA → METADE, ícone `Status_DifficultyBreathing`; `H.moodle` do ícone no canto em "ícone" | a perda na tela, vermelho |
| fato | combate-cansaco-dano, moodle-folego-limiar | Sem Fôlego (nível 1) = × 0,5 |

```tomada
{"fala": "Você está lutando, um ícone acende, e o golpe perde metade da força.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [20.6, 20.64],
 "acoes": [{"acao": "animacao.s_attackbat", "de": 0.45, "palavra": "lutando", "alvo": "zumbi.05"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "ícone", "alvo": "zumbi.traje_camper_m"}, {"acao": "animacao.s_attackbat01_hitb", "de": 0.4, "palavra": "golpe", "alvo": "zumbi.traje_camper_m"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "força", "alvo": "zumbi.traje_hunter_m"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.05", "zumbi.traje_camper_m", "zumbi.traje_hunter_m"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": "vista do alto até 1,5 s (C5)"},
 "modais": [{"palavra": "metade", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.kettle_copper", "onde": "18.9,20.2"}, {"id": "objeto.mug_metal", "onde": "18.4,21.7"}, {"id": "movel.crafted_02_58", "onde": "18,19"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombierand1", "causa": "zumbi.05 chega andando"}, {"id": "batSwing", "causa": "taco na descida do 1º golpe"}, {"id": "zombiehit1", "causa": "taco derruba o 1º zumbi"}, {"id": "batSwing", "causa": "taco na descida do 2º golpe"}, {"id": "zombiehit2", "causa": "taco acerta o 2º, que fica de pé"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "abertura",
 "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "golpe", "onde": "animacao", "ve": "com o ícone aceso, o taco acerta e o zumbi só cambaleia"}, {"palavra": "metade", "onde": "modal", "ve": "INTEIRA → METADE"}]},
 "termos": []}
```

### T1 · fácil · o que é um moodle
| campo | decisão | motivo |
|---|---|---|
| fala | Esse ícone se chama moodle. Ele avisa como o seu personagem está. | responde à pergunta do gancho: o nome do ícone e para que serve |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), ele recuando em volta do fogo (a partir de 17.8,21.2) | mesmo lugar, o zumbi recuou para fora do quadro |
| luz | 20 h 41; anoitecer no fim, resto de tom avermelhado, escurecendo; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do assunto, sem troca sem causa |
| animação | `animacao.s_attackbat02_hit`; `animacao.s_walkbwdaimbat`; `animacao.s_shove_bat` | um clipe do jogo por momento, nada parado |
| zumbis | `zumbi.traje_camper_m`: `animacao.z_staggerbackfall` (morre) · `zumbi.traje_hunter_m`: `animacao.z_walk3` → `animacao.z_shovestaggerfall_3m` (cai, ainda vivo) · `zumbi.05` morto no chão | roupas de quem estava na mata; um por golpe (sem Ataque Múltiplo) |
| linha do tempo | 0–1 s: 2º golpe no de acampamento em "ícone": ele cai · 1–2 s: passo para trás em "moodle"; a modal entra · 2–3 s: o caçador chega ao alcance; empurrão (espaço) em "avisa" · 3–4 s: o caçador cai de costas; ele recua ofegante em "personagem", ícone ao lado do rosto · 4–4,6 s: recua mais um passo, taco armado; fogueira e corpos ao fundo | cada segundo tem ação |
| animais | nenhum bicho; o caçador é o único zumbi de pé | nada disputa o olho |
| objetos | `modelo.campfirematerials` (19.6,20.6); `objeto.cookingpot` (20.4,21.1); `objeto.kettle_copper` (18.9,20.2); `movel.crafted_02_58`* (18,19); `modelo.bucket` (18.6,18.3); corpo de `zumbi.05` (17.0,21.0) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | médio, ele de frente para a câmera recuando, ícone do moodle ao lado do rosto | o rosto e o ícone juntos |
| transição | mistura: continua a mesma luta | alguns minutos depois, zumbi longe |
| duração | 4,6 s | 12 palavras ÷ 2,6 |
| som | `som.combate_batswing_wav`* taco na descida do 2º golpe; `som.zumbis_zombiehit1_wav`* taco derruba o zumbi de acampamento; `som.zumbis_zombieimpact_wav`* empurrão no caçador; `som.personagem_male_outofbreath_01_wav`* personagem recua ofegante; `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | B · `Q.bloco` frase em duas linhas: MOODLE / COMO SEU PERSONAGEM ESTÁ; ícone `Status_DifficultyBreathing` com o nome "Sem Fôlego" | nome e ícone do jogo |
| fato | moodle-folego-limiar | nome do nível 1: Sem Fôlego |

```tomada
{"fala": "Esse ícone se chama moodle. Ele avisa como o seu personagem está.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [20.69, 20.73],
 "acoes": [{"acao": "animacao.s_attackbat02_hit", "palavra": "ícone", "alvo": "zumbi.traje_camper_m"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "moodle", "alvo": "zumbi.traje_hunter_m"}, {"acao": "animacao.s_shove_bat", "palavra": "avisa", "alvo": "zumbi.traje_hunter_m"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "personagem", "alvo": "zumbi.traje_hunter_m"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.traje_camper_m", "zumbi.traje_hunter_m"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "moodle", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.cookingpot", "onde": "20.4,21.1"}, {"id": "objeto.kettle_copper", "onde": "18.9,20.2"}, {"id": "movel.crafted_02_58", "onde": "18,19"}, {"id": "modelo.bucket", "onde": "18.6,18.3"}, {"id": "zumbi.05", "onde": "17.0,21.0", "estado": "morto, no chão"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "batSwing", "causa": "taco na descida do 2º golpe"}, {"id": "zombiehit1", "causa": "taco derruba o zumbi de acampamento"}, {"id": "zombieimpact", "causa": "empurrão no caçador"}, {"id": "outofbreath", "causa": "personagem recua ofegante"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "T0.fim",
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "moodle", "onde": "modal", "ve": "o ícone do jogo com o nome MOODLE"}, {"palavra": "personagem", "onde": "animacao", "ve": "ele recua ofegante da luta: o ícone mostra esse estado"}]},
 "termos": [{"termo": "moodle", "explica": "avisa como o seu personagem está", "mostra": "modal"}]}
```

### T2 · fácil · só acende depois de um limite, em quatro níveis
| campo | decisão | motivo |
|---|---|---|
| fala | A fome, por exemplo, só acende depois de um limite. São quatro níveis. | quando o ícone aparece, com um exemplo só; base para "primeiro nível" e "segundo nível" |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira, saindo na direção do abrigo | outro lado do fogo |
| luz | 20 h 49; anoitecer no fim, resto de tom avermelhado, escurecendo; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do assunto, sem troca sem causa |
| animação | `animacao.s_attackfloorbat`; `animacao.s_walkbat` | um clipe do jogo por momento, nada parado |
| zumbis | `zumbi.traje_hunter_m`: `animacao.z_idle_flooronfront` → morre no golpe no chão · `zumbi.traje_fisherman_m` longe, na beira da mata (10 m ou mais), `animacao.z_walktrees` · corpos dos outros dois no chão | roupas de quem estava na mata; um por golpe (sem Ataque Múltiplo) |
| linha do tempo | 0–1 s: golpe no chão no caçador caído em "fome" · 1–2 s: ele se ergue e vira para o abrigo; a modal da barra começa em "limite" · 2–3 s: anda com o taco; o ícone da fome acende na marca · 3–4 s: passa pelos corpos; lá no fundo um pescador anda entre as árvores · 4–5 s: 4 NÍVEIS em "quatro"; continua andando para o abrigo | cada segundo tem ação |
| animais | nenhum bicho; um zumbi longe no fundo | nada disputa o olho |
| objetos | `movel.crafted_02_58`* (18,19); `modelo.bucket` (18.6,18.3); `modelo.campfirematerials` (19.6,20.6); `objeto.kettle_copper` (18.9,20.2); corpos de `zumbi.05` (17.0,21.0) e `zumbi.traje_camper_m` (16.4,22.0) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | de lado, na altura do peito, acompanha o golpe no chão e os passos | rota longa na horizontal da tela |
| transição | mistura: a mesma luta termina e ele sai andando | anda da fogueira ao tronco |
| duração | 5,0 s | 13 palavras ÷ 2,6 |
| som | `som.combate_batswing_wav`* taco na descida no caído; `som.zumbis_zombiehit3_wav`* taco acerta o caçador no chão; `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | B · `Q.bloco` barra: LIMITE; a barra enche até a marca em "limite" e só então o ícone `Status_Hunger` acende; em "quatro" entra 4 NÍVEIS | barra sem número: mostra a ideia do limiar |
| fato | moodle-fome-limiar | o ícone só existe acima do limiar; quatro limiares |

```tomada
{"fala": "A fome, por exemplo, só acende depois de um limite. São quatro níveis.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [20.81, 20.86],
 "acoes": [{"acao": "animacao.s_attackfloorbat", "palavra": "fome", "alvo": "zumbi.traje_hunter_m"}, {"acao": "animacao.s_walkbat", "palavra": "limite", "alvo": "-"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.traje_hunter_m", "zumbi.traje_fisherman_m"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "limite", "numeros": [], "nivel": "B"}, {"palavra": "quatro", "numeros": ["4"], "nivel": "B"}],
 "objetos": [{"id": "movel.crafted_02_58", "onde": "18,19"}, {"id": "modelo.bucket", "onde": "18.6,18.3"}, {"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.kettle_copper", "onde": "18.9,20.2"}, {"id": "zumbi.05", "onde": "17.0,21.0", "estado": "morto, no chão"}, {"id": "zumbi.traje_camper_m", "onde": "16.4,22.0", "estado": "morto, no chão"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "batSwing", "causa": "taco na descida no caído"}, {"id": "zombiehit3", "causa": "taco acerta o caçador no chão"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "T1.fim",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "limite", "onde": "modal", "ve": "a barra da fome chega à marca e o ícone acende"}, {"palavra": "quatro", "onde": "modal", "ve": "4 NÍVEIS"}]},
 "termos": []}
```

### T3 · médio · no primeiro nível, coma e beba
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, fome e sede. Com Fome Leve ou Sede Leve, o primeiro nível, você ainda não perde nada. Então coma e beba logo. | quais são os ícones, o que custam no primeiro nível (nada) e o que fazer |
| lugar | `cenario.acampamentoMata`*, ponto 2: mesa do abrigo (16,14), personagem em 16,15.2 (0,9 m do lampião) | a garrafa está na mesa |
| luz | 21 h 02; anoitecer no fim, resto de tom avermelhado, escurecendo; lampião aceso na mesa, a menos de 1 m | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita; encosta na mesa, pega `objeto.canopen`, come, troca por `objeto.waterbottle`, bebe e pega o taco de volta | arma do assunto, sem troca sem causa |
| animação | `Loot:low`; `Loot`; `Eat:can`; `Drink`; `Loot:low` | um clipe do jogo por momento, nada parado |
| zumbis | `zumbi.traje_fisherman_m` e `zumbi.traje_ranger_f` longe, na mata atrás do abrigo (10 m ou mais), `animacao.z_walktrees`; não o viram | roupas de quem estava na mata; um por golpe (sem Ataque Múltiplo) |
| linha do tempo | 0–1 s: chega e encosta o taco na mesa em "Primeiro" · 1–2 s: pega a lata · 2–3 s: começa a comer; Fome Leve na modal · 3–4 s: come; Sede Leve entra · 4–5 s: come; dois zumbis passam ao longe entre as árvores · 5–6 s: come o resto · 6–7 s: larga a lata, pega a garrafa e bebe em "nada"; TIRA: NADA · 7–8 s: bebe em "beba"; a chama do lampião tremula · 8–8,5 s: pousa a garrafa e pega o taco em "logo" | cada segundo tem ação |
| animais | nenhum bicho; dois zumbis longe no fundo | nada disputa o olho |
| objetos | `movel.carpentry_01_61`* (16,14); `objeto.lantern_hurricane` (mesa 16.4,14.4); `objeto.canopen` (mesa 16.1,14.7); `objeto.waterbottle` (mesa 15.8,14.3); `objeto.w_book` (mesa 16.6,14.7); `movel.carpentry_01_40`* (16,15) | lugar montado, posições do mapa |
| chão | tábuas largas do abrigo, pele de veado malhado ao lado | chão do mapa |
| câmera | de lado, mesa e lampião inteiros no quadro, mata escura ao fundo | lugar novo, aberto; comida e garrafa visíveis |
| transição | corte: chegou ao abrigo | foi até o abrigo |
| duração | 8,5 s | 22 palavras ÷ 2,6 |
| som | `som.itens_e_comida_pz_eating_wav`* personagem come da lata; `som.itens_e_comida_pz_drinking_wav`* personagem bebe da garrafa; `som.zumbis_zombierand3_wav`* zumbi longe na mata | som no quadro da ação |
| modal | B · `Q.bloco` cel: Fome Leve (`Status_Hunger`) em "Fome Leve" + Sede Leve (`Status_Thirst`) em "Sede Leve" → TIRA: NADA em "nada" | verde: ainda não custa |
| fato | moodle-nivel1-gratis | nível 1 de fome e de sede não pesa em carga nem em cura |

```tomada
{"fala": "Primeiro, fome e sede. Com Fome Leve ou Sede Leve, o primeiro nível, você ainda não perde nada. Então coma e beba logo.",
 "lugar": "cenario.acampamentoMata:mesa-abrigo",
 "hora": [21.03, 21.07],
 "acoes": [{"acao": "Loot:low", "palavra": "Primeiro", "alvo": "mesa@16,14", "larga": {"item": "Base.BaseballBat", "mao": "R", "onde": "encostado na mesa"}}, {"acao": "Loot", "palavra": "fome", "alvo": "mesa@16,14", "pega": {"item": "Base.OpenBeans", "mao": "R"}}, {"acao": "Eat:can", "palavra": "Com", "alvo": "-"}, {"acao": "Drink", "palavra": "nada", "alvo": "-", "pega": {"item": "Base.WaterBottle", "mao": "R"}, "larga": {"item": "Base.OpenBeans", "mao": "R", "onde": "mesa 16.1,14.7"}}, {"acao": "Loot:low", "palavra": "logo", "alvo": "mesa@16,14", "pega": {"item": "Base.BaseballBat", "mao": "R"}, "larga": {"item": "Base.WaterBottle", "mao": "R", "onde": "mesa 15.8,14.3"}}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.traje_fisherman_m", "zumbi.traje_ranger_f"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Fome Leve", "numeros": [], "nivel": "B"}, {"palavra": "Sede Leve", "numeros": [], "nivel": "B"}, {"palavra": "nada", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.carpentry_01_61", "onde": "16,14"}, {"id": "objeto.lantern_hurricane", "onde": "mesa 16.4,14.4", "estado": "aceso"}, {"id": "objeto.canopen", "onde": "mesa 16.1,14.7"}, {"id": "objeto.waterbottle", "onde": "mesa 15.8,14.3"}, {"id": "objeto.w_book", "onde": "mesa 16.6,14.7"}, {"id": "movel.carpentry_01_40", "onde": "16,15"}],
 "fontes": [{"id": "lampiao", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "eating", "causa": "personagem come da lata"}, {"id": "drinking", "causa": "personagem bebe da garrafa"}, {"id": "zombierand3", "causa": "zumbi longe na mata"}],
 "derivados": [],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Fome Leve", "onde": "animacao", "ve": "ele come a lata de feijão"}, {"palavra": "Sede Leve", "onde": "modal", "ve": "o ícone Sede Leve ao lado de Fome Leve"}, {"palavra": "nada", "onde": "modal", "ve": "TIRA: NADA"}]},
 "termos": [{"termo": "Fome Leve", "explica": "o primeiro nível", "mostra": "modal"}, {"termo": "Sede Leve", "explica": "o primeiro nível", "mostra": "modal"}]}
```

### T4 · médio · no segundo nível, menos peso
| campo | decisão | motivo |
|---|---|---|
| fala | Só que no segundo nível de fome ou sede, você carrega menos peso. | a virada de fome e sede: o que muda no segundo nível |
| lugar | `cenario.acampamentoMata`*, ponto 3: banco de tronco (21,22), a 2 m da fogueira | gravetos ao lado do tronco |
| luz | 21 h 37; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita; encosta no tronco, leva `objeto.twigsbundle` ao fogo e pega o taco de volta | arma do assunto, sem troca sem causa |
| animação | `Loot:low`; `TA:BuildCampfire`; `Loot:low` | um clipe do jogo por momento, nada parado |
| zumbis | `zumbi.traje_woodcut_m` e `zumbi.traje_hobbo_f` saem da mata a 8 m e vêm andando, `animacao.z_walk2` e `animacao.z_walk4` | roupas de quem estava na mata; um por golpe (sem Ataque Múltiplo) |
| linha do tempo | 0–1 s: encosta o taco no tronco; ícones do segundo nível em "segundo" · 1–2 s: pega o feixe de gravetos em "carrega" · 2–3 s: põe os gravetos no fogo; a chama sobe · 3–4 s: CARGA ↓ em "peso"; dois zumbis aparecem na beira da luz · 4–5 s: ele se levanta e pega o taco; os dois vêm andando | cada segundo tem ação |
| animais | nenhum bicho; dois zumbis chegando ao fundo | nada disputa o olho |
| objetos | `movel.crafted_02_58`* (21,22); `objeto.baseballbat` (encostado no tronco 21,22); `objeto.twigsbundle` (21.4,22.2); `modelo.campfirematerials` (19.6,20.6); `objeto.cookingpot` (20.4,21.1); `objeto.matchbox` (20.9,22.6) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | três quartos do alto, fogueira no centro | plano ainda não usado |
| transição | corte: volta do abrigo para o fogo | volta do abrigo para o fogo |
| duração | 5,0 s | 13 palavras ÷ 2,6 |
| som | `som.ambiente_e_clima_campfire_wav`* fogo sobe com os gravetos; `som.zumbis_zombierand2_wav`* dois zumbis saem da mata | som no quadro da ação |
| modal | B · `Q.bloco` cel: SEGUNDO NÍVEL (`Status_Hunger` `Status_Thirst`) em "segundo" → CARGA ↓ (`Status_HeavyLoad`) em "peso" | sem número: a fala não diz |
| fato | carga-moodle | nível 2 de fome ou sede: −1 de carga |

```tomada
{"fala": "Só que no segundo nível de fome ou sede, você carrega menos peso.",
 "lugar": "cenario.acampamentoMata:tronco",
 "hora": [21.62, 21.66],
 "acoes": [{"acao": "Loot:low", "palavra": "segundo", "alvo": "tronco@21,22", "larga": {"item": "Base.BaseballBat", "mao": "R", "onde": "encostado no tronco 21,22"}}, {"acao": "TA:BuildCampfire", "palavra": "carrega", "alvo": "fogueira@19.6,20.6", "pega": {"item": "Base.TwigsBundle", "mao": "R"}, "larga": {"item": "Base.TwigsBundle", "mao": "R", "onde": "fogueira"}}, {"acao": "Loot:low", "palavra": "peso", "alvo": "tronco@21,22", "pega": {"item": "Base.BaseballBat", "mao": "R"}}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.traje_woodcut_m", "zumbi.traje_hobbo_f"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "segundo", "numeros": [], "nivel": "B"}, {"palavra": "peso", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.crafted_02_58", "onde": "21,22"}, {"id": "objeto.baseballbat", "onde": "encostado no tronco 21,22"}, {"id": "objeto.twigsbundle", "onde": "21.4,22.2"}, {"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.cookingpot", "onde": "20.4,21.1"}, {"id": "objeto.matchbox", "onde": "20.9,22.6"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "campfire", "causa": "fogo sobe com os gravetos"}, {"id": "zombierand2", "causa": "dois zumbis saem da mata"}],
 "derivados": [],
 "entra_de": "corte",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "segundo", "onde": "modal", "ve": "os ícones de fome e sede no segundo nível"}, {"palavra": "carrega", "onde": "animacao", "ve": "ele carrega um feixe de gravetos até o fogo"}, {"palavra": "peso", "onde": "modal", "ve": "CARGA ↓"}]},
 "termos": []}
```

### T5 · extra · sono e fôlego pesam desde o primeiro
| campo | decisão | motivo |
|---|---|---|
| fala | Já sono e fôlego pesam desde o primeiro nível. Sem Fôlego vem do esforço. Sonolência é o primeiro aviso de sono. | vira o vídeo; diz de onde vem cada ícone |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), ele recuando em volta do fogo | volta ao ponto do gancho |
| luz | 22 h 28; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do assunto, sem troca sem causa |
| animação | `animacao.s_attackbat`; `animacao.s_walkbwdaimbat`; `animacao.s_attackbat03_hit`; `animacao.s_attackbat_2`; `animacao.s_idle_heavybreathing_bat`; `animacao.s_yawn`; `animacao.s_walkbwdaimbat` | um clipe do jogo por momento, nada parado |
| zumbis | `zumbi.traje_woodcut_m`: `animacao.z_walk2` → `animacao.z_death` · `zumbi.traje_hobbo_f`: `animacao.z_walk4` → `animacao.z_hit` → `animacao.z_staggerbackfall` (morre) · `zumbi.traje_ranger_f` a 6 m ou mais, `animacao.z_walk5` | roupas de quem estava na mata; um por golpe (sem Ataque Múltiplo) |
| linha do tempo | 0–1 s: golpe no lenhador em "sono": cai morto · 1–2 s: passo para trás em "fôlego" · 2–3 s: golpe na andarilha em "nível": só cambaleia · 3–4 s: 2º golpe nela em "Sem Fôlego": cai; o ícone acende · 4–5 s: recuado dos corpos, curva e puxa o ar em "esforço"; a guarda ainda está longe · 5–6,5 s: boceja em "Sonolência"; o ícone acende · 6,5–8,1 s: recua com o taco armado; a guarda entra na luz do fogo andando | cada segundo tem ação |
| animais | nenhum bicho; três zumbis, um de cada vez no alcance | nada disputa o olho |
| objetos | `modelo.campfirematerials` (19.6,20.6); `objeto.kettle_copper` (18.9,20.2); `movel.crafted_02_58`* (18,19); `objeto.mug_metal` (18.4,21.7); `modelo.bucket` (18.6,18.3); corpos de `zumbi.05`, `zumbi.traje_camper_m`, `zumbi.traje_hunter_m` | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | médio de frente, fogueira em primeiro plano na borda | rosto legível no bocejo |
| transição | corte: os dois que vinham chegaram ao fogo, quase uma hora de luta e espera depois | quase uma hora depois, noite fechada |
| duração | 8,1 s | 21 palavras ÷ 2,6 |
| som | `som.combate_batswing_wav`* taco na descida no lenhador; `som.zumbis_zombiehit1_wav`* taco derruba o lenhador; `som.combate_batswing_wav`* taco na descida na andarilha; `som.zumbis_zombiehit2_wav`* taco acerta a andarilha; `som.combate_batswing_wav`* 2º golpe na andarilha; `som.zumbis_zombiehit3_wav`* a andarilha cai; `som.personagem_male_outofbreath_01_wav`* personagem curvado puxa o ar; `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | B · `Q.bloco` cel: Sem Fôlego (`Status_DifficultyBreathing`) + Sonolência (`Mood_Sleepy`), cada um na sua palavra | vermelho nos dois |
| fato | moodle-folego-limiar, moodle-sono-limiar, combate-cansaco-dano | os dois multiplicam o dano desde o nível 1 |

```tomada
{"fala": "Já sono e fôlego pesam desde o primeiro nível. Sem Fôlego vem do esforço. Sonolência é o primeiro aviso de sono.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [22.47, 22.51],
 "acoes": [{"acao": "animacao.s_attackbat", "palavra": "sono", "alvo": "zumbi.traje_woodcut_m"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "fôlego", "alvo": "zumbi.traje_hobbo_f"}, {"acao": "animacao.s_attackbat03_hit", "palavra": "nível", "alvo": "zumbi.traje_hobbo_f"}, {"acao": "animacao.s_attackbat_2", "palavra": "Sem Fôlego", "alvo": "zumbi.traje_hobbo_f"}, {"acao": "animacao.s_idle_heavybreathing_bat", "palavra": "esforço", "alvo": "-"}, {"acao": "animacao.s_yawn", "palavra": "Sonolência", "alvo": "camera"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "aviso", "alvo": "zumbi.traje_ranger_f"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.traje_woodcut_m", "zumbi.traje_hobbo_f", "zumbi.traje_ranger_f"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Sem Fôlego", "numeros": [], "nivel": "B"}, {"palavra": "Sonolência", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.kettle_copper", "onde": "18.9,20.2"}, {"id": "movel.crafted_02_58", "onde": "18,19"}, {"id": "objeto.mug_metal", "onde": "18.4,21.7"}, {"id": "modelo.bucket", "onde": "18.6,18.3"}, {"id": "zumbi.05", "onde": "17.0,21.0", "estado": "morto, no chão"}, {"id": "zumbi.traje_camper_m", "onde": "16.4,22.0", "estado": "morto, no chão"}, {"id": "zumbi.traje_hunter_m", "onde": "16.8,23.0", "estado": "morto, no chão"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "batSwing", "causa": "taco na descida no lenhador"}, {"id": "zombiehit1", "causa": "taco derruba o lenhador"}, {"id": "batSwing", "causa": "taco na descida na andarilha"}, {"id": "zombiehit2", "causa": "taco acerta a andarilha"}, {"id": "batSwing", "causa": "2º golpe na andarilha"}, {"id": "zombiehit3", "causa": "a andarilha cai"}, {"id": "outofbreath", "causa": "personagem curvado puxa o ar"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte",
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "Sem Fôlego", "onde": "animacao", "ve": "depois de dois golpes seguidos ele respira curvado, sem ar"}, {"palavra": "Sonolência", "onde": "animacao", "ve": "ele boceja"}]},
 "termos": [{"termo": "Sem Fôlego", "explica": "vem do esforço", "mostra": "modal"}, {"termo": "Sonolência", "explica": "o primeiro aviso de sono", "mostra": "modal"}]}
```

### T6 · extra · virada · sobra um quarto
| campo | decisão | motivo |
|---|---|---|
| fala | Cada um dos dois corta o golpe corpo a corpo pela metade. Juntos, sobra só um quarto. | a virada e o chip da capa |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira, ele recuando em volta do fogo | mesmo zumbi, mesma luta do gancho |
| luz | 22 h 34; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do assunto, sem troca sem causa |
| animação | `animacao.s_attackbat01_hitb`; `animacao.s_walkbwdaimbat`; `animacao.s_attackbat02_hit`; `animacao.s_shove_bat`; `animacao.s_attackfloorbat` | um clipe do jogo por momento, nada parado |
| zumbis | `zumbi.traje_ranger_f`: `animacao.z_walk3` → `animacao.z_hit` → `animacao.z_staggerback` → `animacao.z_shovefall` → morre no chão | roupas de quem estava na mata; um por golpe (sem Ataque Múltiplo) |
| linha do tempo | 0–1 s: ela chega ao alcance; ele arma o taco · 1–2 s: golpe em "golpe": ela segue de pé; INTEIRO · 2–3 s: recua um passo, ela vem atrás · 3–4 s: 2º golpe em "metade": só cambaleia; METADE · 4–5 s: empurrão em "Juntos": ela cai · 5–6,5 s: golpe no chão em "quarto": morre; UM QUARTO; corpos e fogueira ao fundo | cada segundo tem ação |
| animais | nenhum bicho; uma zumbi, a mesma luta do começo ao fim | mesma roupa do gancho |
| objetos | `modelo.campfirematerials` (19.6,20.6); `movel.crafted_02_58`* (18,19); `modelo.bucket` (18.6,18.3); `objeto.mug_metal` (18.4,21.7); `objeto.kettle_copper` (18.9,20.2); corpos das duas tomadas de luta anteriores | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | de lado, câmera entre os dois | golpe de perfil |
| transição | mistura | continua da T5 |
| duração | 6,5 s | 17 palavras ÷ 2,6 |
| som | `som.zumbis_zombierand3_wav`* a zumbi avança; `som.combate_batswing_wav`* taco no 1º golpe; `som.zumbis_zombiehit1_wav`* 1º golpe acerta, ela fica de pé; `som.combate_batswing_wav`* taco no 2º golpe; `som.zumbis_zombiehit2_wav`* 2º golpe, ela cambaleia; `som.zumbis_zombieimpact_wav`* empurrão derruba; `som.combate_batswing_wav`* taco na descida no chão; `som.zumbis_zombiehit3_wav`* golpe no chão | som no quadro da ação |
| modal | A · `Q.bloco` barra: INTEIRO (4 partes) em "golpe" · METADE (2) em "metade" · UM QUARTO (1, vermelho) em "quarto" | mesma escala; a mais forte do vídeo |
| fato | combate-cansaco-dano | 0,5 × 0,5 |

```tomada
{"fala": "Cada um dos dois corta o golpe corpo a corpo pela metade. Juntos, sobra só um quarto.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [22.56, 22.6],
 "acoes": [{"acao": "animacao.s_attackbat01_hitb", "de": 0.4, "palavra": "golpe", "alvo": "zumbi.traje_ranger_f"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "corpo a corpo", "alvo": "zumbi.traje_ranger_f"}, {"acao": "animacao.s_attackbat02_hit", "palavra": "metade", "alvo": "zumbi.traje_ranger_f"}, {"acao": "animacao.s_shove_bat", "palavra": "Juntos", "alvo": "zumbi.traje_ranger_f"}, {"acao": "animacao.s_attackfloorbat", "palavra": "quarto", "alvo": "zumbi.traje_ranger_f"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.traje_ranger_f"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "golpe", "numeros": [], "nivel": "A"}, {"palavra": "metade", "numeros": [], "nivel": "A"}, {"palavra": "quarto", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "movel.crafted_02_58", "onde": "18,19"}, {"id": "modelo.bucket", "onde": "18.6,18.3"}, {"id": "objeto.mug_metal", "onde": "18.4,21.7"}, {"id": "objeto.kettle_copper", "onde": "18.9,20.2"}, {"id": "zumbi.05", "onde": "17.0,21.0", "estado": "morto, no chão"}, {"id": "zumbi.traje_camper_m", "onde": "16.4,22.0", "estado": "morto, no chão"}, {"id": "zumbi.traje_hunter_m", "onde": "16.8,23.0", "estado": "morto, no chão"}, {"id": "zumbi.traje_woodcut_m", "onde": "20.6,23.4", "estado": "morto, no chão"}, {"id": "zumbi.traje_hobbo_f", "onde": "19.2,23.6", "estado": "morto, no chão"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombierand3", "causa": "a zumbi avança"}, {"id": "batSwing", "causa": "taco no 1º golpe"}, {"id": "zombiehit1", "causa": "1º golpe acerta, ela fica de pé"}, {"id": "batSwing", "causa": "taco no 2º golpe"}, {"id": "zombiehit2", "causa": "2º golpe, ela cambaleia"}, {"id": "zombieimpact", "causa": "empurrão derruba"}, {"id": "batSwing", "causa": "taco na descida no chão"}, {"id": "zombiehit3", "causa": "golpe no chão"}],
 "derivados": [{"numero": "1/4", "motivo": "0,5 × 0,5 = 0,25 (Sem Fôlego × Sonolência)"}],
 "entra_de": "T5.fim",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "golpe", "onde": "animacao", "ve": "o taco acerta e a zumbi segue de pé"}, {"palavra": "metade", "onde": "modal", "ve": "a barra cai de INTEIRO para METADE"}, {"palavra": "quarto", "onde": "modal", "ve": "a barra cai para UM QUARTO"}]},
 "termos": []}
```

### T7 · extra · como tirar o sono
| campo | decisão | motivo |
|---|---|---|
| fala | E o que fazer? Se for sono, só dormindo passa. Prefira uma cama confortável. | abre a solução; primeiro o sono, onde e como |
| lugar | `cenario.acampamentoMata`*, ponto 2: abrigo, lado da cama de campanha (13,16), personagem em 14.4,16 | a cama é o exemplo da fala |
| luz | 22 h 42; noite fechada, cinza-escura; lampião aceso na mesa, a menos de 3 m | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | arma do assunto, sem troca sem causa |
| animação | `animacao.s_walkbat`; `animacao.s_yawn`; `animacao.s_walkbat`; `animacao.s_satchairin` | um clipe do jogo por momento, nada parado |
| zumbis | nenhum de pé: a luta acabou antes de ir dormir | roupas de quem estava na mata; um por golpe (sem Ataque Múltiplo) |
| linha do tempo | 0–1 s: anda para a cama com o taco em "fazer" · 1–2 s: para e boceja em "sono"; ícone Sonolência · 2–3 s: termina o bocejo; um guaxinim cruza ao fundo, perto do fogo · 3–4 s: volta a andar em "dormindo"; SÓ DORMINDO · 4–5,4 s: chega e senta na beirada da cama de campanha em "cama"; o lampião tremula | cada segundo tem ação |
| animais | `animal.raccoon` andando ao fundo, para o lado da fogueira | nada disputa o olho |
| objetos | `movel.furniture_bedding_01_57`* (13,16); `movel.carpentry_01_61`* (16,14); `objeto.lantern_hurricane` (mesa 16.4,14.4); `objeto.w_book` (mesa 16.6,14.7) | lugar montado, posições do mapa |
| chão | tábuas largas do abrigo, pele de veado malhado ao lado | chão do mapa |
| câmera | de lado, acompanha os passos e termina com a cama inteira no quadro | a câmera chega na resposta |
| transição | corte: luta vencida; foi até o abrigo | zumbi vencido fora de quadro; foi até o abrigo |
| duração | 5,4 s | 14 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som no quadro da ação |
| modal | B · `Q.bloco` cel: Sonolência (`Mood_Sleepy`) em "sono" → SÓ DORMINDO em "dormindo" | problema e solução, na ordem da fala |
| fato | sono-descanso | cadeira só devolve fôlego; o sono só sai dormindo |

```tomada
{"fala": "E o que fazer? Se for sono, só dormindo passa. Prefira uma cama confortável.",
 "lugar": "cenario.acampamentoMata:cama-abrigo",
 "hora": [22.7, 22.74],
 "acoes": [{"acao": "animacao.s_walkbat", "palavra": "fazer", "alvo": "cama@13,16"}, {"acao": "animacao.s_yawn", "palavra": "sono", "alvo": "camera"}, {"acao": "animacao.s_walkbat", "palavra": "dormindo", "alvo": "cama@13,16"}, {"acao": "animacao.s_satchairin", "palavra": "cama", "alvo": "cama@13,16"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "animal.raccoon"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "sono", "numeros": [], "nivel": "B"}, {"palavra": "dormindo", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.furniture_bedding_01_57", "onde": "13,16"}, {"id": "movel.carpentry_01_61", "onde": "16,14"}, {"id": "objeto.lantern_hurricane", "onde": "mesa 16.4,14.4", "estado": "aceso"}, {"id": "objeto.w_book", "onde": "mesa 16.6,14.7"}],
 "fontes": [{"id": "lampiao", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [],
 "derivados": [],
 "entra_de": "corte",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "sono", "onde": "animacao", "ve": "ele boceja a caminho da cama"}, {"palavra": "cama", "onde": "cena", "ve": "a cama de campanha do abrigo, onde ele senta", "id": "movel.furniture_bedding_01_57"}]},
 "termos": []}
```

### T8 · extra · como tirar a falta de fôlego
| campo | decisão | motivo |
|---|---|---|
| fala | Para o fôlego, pare de lutar. Em pé, ele volta devagar. Sentado no chão ou num banco, volta cinco vezes mais rápido. | a outra solução: o que fazer, onde sentar e quanto ganha |
| lugar | `cenario.acampamentoMata`*, ponto 3: banco de tronco (21,22), a 2 m da fogueira | o assento do acampamento |
| luz | 22 h 49; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita, que ele encosta no tronco | arma do assunto, sem troca sem causa |
| animação | `animacao.s_walkbat`; `Loot:low`; `animacao.s_breath`; `animacao.s_sitground_in`; `animacao.s_sitground_warmhands` | um clipe do jogo por momento, nada parado |
| zumbis | nenhum de pé; só os corpos da luta perto do fogo | roupas de quem estava na mata; um por golpe (sem Ataque Múltiplo) |
| linha do tempo | 0–1 s: chega ao tronco andando com o taco em "fôlego" · 1–2 s: abaixa e encosta o taco em "pare" · 2–3,5 s: em pé, puxa o ar em "pé"; EM PÉ: DEVAGAR · 3,5–5 s: senta no chão encostado perto do tronco em "Sentado" · 5–8,5 s: esquenta as mãos no fogo; SENTADO 5× em "cinco"; a fogueira estala e um guaxinim fareja ao longe | cada segundo tem ação |
| animais | `animal.raccoon` longe, farejando | nada disputa o olho |
| objetos | `movel.crafted_02_58`* (21,22); `objeto.baseballbat` (encostado no tronco 21,22); `objeto.twigsbundle` (21.4,22.2); `modelo.campfirematerials` (19.6,20.6); `objeto.cookingpot` (20.4,21.1) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | de lado, baixo, corpo inteiro sentando no chão | sentar legível |
| transição | corte: voltou do abrigo para o fogo, sem dormir ainda | voltou do abrigo para o fogo |
| duração | 8,5 s | 22 palavras ÷ 2,6 |
| som | `som.personagem_male_outofbreath_01_wav`* personagem em pé puxa o ar; `som.personagem_bh_maleplayer_subtlereliefsigh_01_ogg`* personagem senta e solta o ar; `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | B · `Q.bloco` muda: EM PÉ, DEVAGAR, em "pé" → SENTADO, 5×, em "cinco"; ícone `Status_DifficultyBreathing` | os dois lados da comparação |
| fato | folego-sentado | sittingEnduranceMultiplier = 5,0 |

```tomada
{"fala": "Para o fôlego, pare de lutar. Em pé, ele volta devagar. Sentado no chão ou num banco, volta cinco vezes mais rápido.",
 "lugar": "cenario.acampamentoMata:tronco",
 "hora": [22.81, 22.85],
 "acoes": [{"acao": "animacao.s_walkbat", "palavra": "fôlego", "alvo": "tronco@21,22"}, {"acao": "Loot:low", "palavra": "pare", "alvo": "tronco@21,22", "larga": {"item": "Base.BaseballBat", "mao": "R", "onde": "encostado no tronco 21,22"}}, {"acao": "animacao.s_breath", "palavra": "pé", "alvo": "-"}, {"acao": "animacao.s_sitground_in", "palavra": "Sentado", "alvo": "-"}, {"acao": "animacao.s_sitground_warmhands", "palavra": "cinco", "alvo": "fogueira@19.6,20.6"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "animal.raccoon"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "pé", "numeros": [], "nivel": "B"}, {"palavra": "cinco", "numeros": ["5"], "nivel": "B"}],
 "objetos": [{"id": "movel.crafted_02_58", "onde": "21,22"}, {"id": "objeto.baseballbat", "onde": "encostado no tronco 21,22"}, {"id": "objeto.twigsbundle", "onde": "21.4,22.2"}, {"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.cookingpot", "onde": "20.4,21.1"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "outofbreath", "causa": "personagem em pé puxa o ar"}, {"id": "sigh", "causa": "personagem senta e solta o ar"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte",
 "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "pé", "onde": "animacao", "ve": "ele puxa o ar em pé, ao lado do tronco"}, {"palavra": "cinco", "onde": "modal", "ve": "SENTADO: 5× mais rápido, e ele já está sentado"}]},
 "termos": []}
```

### T9 · fecho · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: fome ou sede, resolva no primeiro ícone. Sem fôlego ou com sono, descanse antes de lutar. | regra no imperativo |
| lugar | `cenario.acampamentoMata`*, ponto 3: banco de tronco (21,22), sentado no chão a 2 m da fogueira | continua sentado |
| luz | 22 h 59; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | vazia; o taco está encostado no tronco | arma do assunto, sem troca sem causa |
| animação | `animacao.s_sitground_warmhands`; `animacao.s_sitground_rubhands`; `animacao.s_sitground_out` | um clipe do jogo por momento, nada parado |
| zumbis | nenhum de pé | roupas de quem estava na mata; um por golpe (sem Ataque Múltiplo) |
| linha do tempo | 0–1 s: sentado, esquenta as mãos em "Resumindo" · 1–2 s: segue no fogo; COMA E BEBA em "ícone" · 2–3 s: esfrega as mãos · 3–4 s: esfrega as mãos; faíscas sobem da fogueira em "fôlego" · 4–5 s: DESCANSE ANTES DE LUTAR em "descanse" · 5–6,5 s: levanta só em "lutar", já descansado | cada segundo tem ação |
| animais | nenhum: o assunto é o personagem | nada disputa o olho |
| objetos | `movel.crafted_02_58`* (21,22); `objeto.baseballbat` (encostado no tronco 21,22); `modelo.campfirematerials` (19.6,20.6); `objeto.cookingpot` (20.4,21.1); `objeto.twigsbundle` (21.4,22.2) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | de frente, meio corpo, sentado | rosto calmo de quem descansou |
| transição | mistura | continua sentado da T8 |
| duração | 6,5 s | 17 palavras ÷ 2,6 |
| som | `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | B · `Q.bloco` lista: COMA E BEBA (`Status_Hunger`) em "ícone" · DESCANSE ANTES DE LUTAR (`Status_DifficultyBreathing`) em "descanse" | duas linhas com ✓: a regra inteira |
| fato | combate-cansaco-dano, folego-sentado, moodle-nivel1-gratis | junta as duas metades |

```tomada
{"fala": "Resumindo: fome ou sede, resolva no primeiro ícone. Sem fôlego ou com sono, descanse antes de lutar.",
 "lugar": "cenario.acampamentoMata:tronco",
 "hora": [22.98, 23.02],
 "acoes": [{"acao": "animacao.s_sitground_warmhands", "palavra": "Resumindo", "alvo": "fogueira@19.6,20.6"}, {"acao": "animacao.s_sitground_rubhands", "palavra": "Sem fôlego", "alvo": "-"}, {"acao": "animacao.s_sitground_out", "palavra": "lutar", "alvo": "-"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "ícone", "numeros": [], "nivel": "B"}, {"palavra": "descanse", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.crafted_02_58", "onde": "21,22"}, {"id": "objeto.baseballbat", "onde": "encostado no tronco 21,22"}, {"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.cookingpot", "onde": "20.4,21.1"}, {"id": "objeto.twigsbundle", "onde": "21.4,22.2"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "T8.fim",
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "ícone", "onde": "modal", "ve": "COMA E BEBA, com o ícone da fome"}, {"palavra": "descanse", "onde": "animacao", "ve": "ele continua sentado junto ao fogo, descansando"}]},
 "termos": []}
```

### T10 · fecho · pergunta e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Qual moodle você mais ignora? Manda pra quem luta cansado. | pergunta curta + envio |
| lugar | `cenario.acampamentoMata`*, ponto 3: banco de tronco (21,22), a 2 m da fogueira | acampamento inteiro no fim |
| luz | 23 h 04; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat`, que ele pega do tronco no fim | arma do assunto, sem troca sem causa |
| animação | `animacao.s_walk`; `animacao.s_emotewavehi`; `Loot:low` | um clipe do jogo por momento, nada parado |
| zumbis | `zumbi.traje_camper_f` e `zumbi.traje_generic02_m` saindo da mata a 10 m ou mais, `animacao.z_walk` e `animacao.z_walk5` | roupas de quem estava na mata; um por golpe (sem Ataque Múltiplo) |
| linha do tempo | 0–1 s: levantado, anda um passo para o lado do fogo em "ignora"; dois vultos saem da mata ao longe · 1–2,5 s: acena para a câmera em "Manda" · 2,5–3,8 s: volta ao tronco e pega o taco em "cansado", pronto para os dois que vêm; a câmera sobe | cada segundo tem ação |
| animais | `animal.raccoon` no lugar do mapa (24.8,21.4), inteiro no quadro aberto | vida da mata, longe do fogo |
| objetos | `modelo.campfirematerials` (19.6,20.6); `objeto.cookingpot` (20.4,21.1); `objeto.kettle_copper` (18.9,20.2); `movel.crafted_02_58`* (18,19); `movel.crafted_02_58`* (21,22); `objeto.baseballbat` (encostado no tronco 21,22) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | de frente e sobe até ver o acampamento; segura 1 s | último plano sobe (G6) |
| transição | corte: já descansado, de pé ao lado do tronco | de pé ao lado do fogo |
| duração | 3,8 s | 10 palavras ÷ 2,6 |
| som | `som.zumbis_zombierand2_wav`* dois zumbis saem da mata ao longe; `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | sem modal: só a pergunta, tela limpa para o fim | a fala não tem dado |
| fato | nenhum: chamada final | sem dado |

```tomada
{"fala": "Qual moodle você mais ignora? Manda pra quem luta cansado.",
 "lugar": "cenario.acampamentoMata:tronco",
 "hora": [23.07, 23.11],
 "acoes": [{"acao": "animacao.s_walk", "palavra": "ignora", "alvo": "fogueira@19.6,20.6"}, {"acao": "animacao.s_emotewavehi", "palavra": "Manda", "alvo": "camera"}, {"acao": "Loot:low", "palavra": "cansado", "alvo": "tronco@21,22", "pega": {"item": "Base.BaseballBat", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.raccoon", "zumbi.traje_camper_f", "zumbi.traje_generic02_m"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null},
 "modais": [],
 "objetos": [{"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.cookingpot", "onde": "20.4,21.1"}, {"id": "objeto.kettle_copper", "onde": "18.9,20.2"}, {"id": "movel.crafted_02_58", "onde": "18,19"}, {"id": "movel.crafted_02_58", "onde": "21,22"}, {"id": "objeto.baseballbat", "onde": "encostado no tronco 21,22"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombierand2", "causa": "dois zumbis saem da mata ao longe"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte",
 "sem_modal": "sem modal: só a pergunta, tela limpa para o fim",
 "exemplo": "nenhum: chamada final, só a pergunta ao público",
 "termos": []}
```

## Voz (ElevenLabs)
Um parágrafo por degrau; pausa de 1,2 s entre parágrafos e 0,8 s dentro.

[curioso] Você está lutando, um ícone acende, e o golpe perde metade da força.

[calmo] Esse ícone se chama moodle. Ele avisa como o seu personagem está.
A fome, por exemplo, só acende depois de um limite. São quatro níveis.
Primeiro, fome e sede. Com Fome Leve ou Sede Leve, o primeiro nível, você ainda não perde nada. Então coma e beba logo.
Só que no segundo nível de fome ou sede, você carrega menos peso.

[sério] Já sono e fôlego pesam desde o primeiro nível. Sem Fôlego vem do esforço. Sonolência é o primeiro aviso de sono.
Cada um dos dois corta o golpe corpo a corpo pela metade. Juntos, sobra só um quarto.

[confiante] E o que fazer? Se for sono, só dormindo passa. Prefira uma cama confortável.
Para o fôlego, pare de lutar. Em pé, ele volta devagar. Sentado no chão ou num banco, volta cinco vezes mais rápido.

[animado] Resumindo: fome ou sede, resolva no primeiro ícone. Sem fôlego ou com sono, descanse antes de lutar.
Qual moodle você mais ignora? Manda pra quem luta cansado.

## Textos por rede
**Instagram**
Esse ícone acendeu? Seu golpe já caiu pela metade.
▪ Fome Leve e Sede Leve: ainda não tiram nada
▪ No segundo nível: você carrega menos peso
▪ Sem Fôlego ou Sonolência: metade da força no golpe
▪ Os dois juntos: um quarto
Qual moodle você mais ignora?
Salva e manda pra quem joga com você. Canal de fã, não oficial.
#projectzomboid #zomboid #pzdicas #projectzomboidbr #build42

**TikTok**
Começou agora no Project Zomboid? Dois ícones chegam tarde: Sem Fôlego e Sonolência já cortam seu golpe pela metade. Qual você mais ignora? #projectzomboid #zomboid #pzdicas

**YouTube**
Título: Moodles no Project Zomboid: como ler os ícones para iniciantes (B42)
Descrição: O que é moodle, o que fome, sede, sono e fôlego já estão custando e como resolver. Build 42. Canal de fã, não oficial. #projectzomboid #zomboid #pzdicas

## Ideias para outros vídeos
- Fome Leve aparece em quase cinco horas do jogo (`fome-tempo-moodle`).
- Sede Leve aparece em pouco mais de quatro horas do jogo (`agua-tempo-moodle`); fome e sede no segundo nível também deixam a cura mais lenta (`sono-cura`).
- Exaustão: no último nível do fôlego o golpe fica com 5% da força.
- Sobrecarga: com carga demais, o fôlego não volta em pé.
- Garrafa no inventário: o personagem bebe sozinho e a Sede Leve quase não aparece (`peso-agua-auto`).

## Pendências
- O tempo da fome (saiu do vídeo) vale de zero, sem correr, sem traço e com o padrão do jogo. Com Saciado ativo a fome nem começa a subir.
- **Ícone do fôlego:** o jogo usa `Status_DifficultyBreathing` (`MoodleTextureSet`). Os EP08, EP20 e EP23 usaram `Mood_Exhausted`, que não está nessa tabela. Aqui vale o do jogo.
- `cenario.acampamentoMata`, móveis e sons sem aprovação na Central.
- O mapa tem mochila e bolsa no chão (14.6,17.4 e 12.8,22.6): ficam no cenário, nunca no personagem.
- **Montagem (kit):** horda com alvo por golpe (queda e morte do zumbi presas ao quadro do contato), corpos que ficam no chão nas tomadas seguintes do mesmo lugar, andar para trás desviando do fogo e dos corpos, empurrão e golpe no chão com taco, sentar no chão junto ao fogo, sentar na beirada da cama (medir a altura).
- Ações curtas em sequência na T3 e na T5: medir os clipes com a voz; se não couber, cortar o passo para trás, nunca o golpe.
- T5 e T7: o jogo não tem som de bocejo nos arquivos soltos nem nos scripts; o bocejo fica sem som próprio.
- Bocejo (T5, T7) e aceno (T10): conferir no quadro se leem bem com a luz do fogo; o bocejo só com zumbi a 6 m ou mais.
