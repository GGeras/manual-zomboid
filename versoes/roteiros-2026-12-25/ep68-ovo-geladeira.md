---
ep: 68
tema: Galinhas e ovos (por que o ovo não vira pintinho)
responsavel: bruno
status: validado
nicho: Animais e criação
build: B42.22
fatos: [ani-ovo, anim-galinha-cria, ani-fecunda-14, ani-ovo-na-hora, ani-ovo-descricao, ani-choca-sozinho, ani-ovo-frio]
luz: começo da manhã (7 h 12 → 9 h 33), sol baixo a leste no cercado; cozinha com janela e lâmpada acesa em T7 e T8
estacao: verão
acao: pegar o ovo e tratar das galinhas (Lua:ISHutchGrabEgg → PetAnimal:rooster → PetAnimal:chick)
destaque: nível A em T0 (21 dias, perdido em minutos) e T7 (geladeira ligada), vermelho; o resto B em amarelo-gema e verde
variacoes: animal.hen, animal.hen-leghorn, animal.rooster, animal.chick
tomadas: falas reescritas 22/12; cena viva (zumbis e ação contínua) 22/12 (a revisar)
---

# EP68 — A geladeira acaba com o pintinho · ROTEIRO v1

**Gancho:** "Esse ovo ia virar pintinho em vinte e um dias. Um lugar da sua casa acaba com isso em minutos."
**Virada (capa):** geladeira ligada tira a fertilização do ovo
**Regra prática:** ponha o galo com as galinhas antes e deixe o ovo longe da geladeira.
**Duração:** 175 palavras ÷ 2,6 = 67,3 s, + 9,6 s de pausas = 76,9 s; 12 tomadas.

## Por que este ângulo
- Já dito e fora daqui: EP16 (comida, água, calma; galinha bota sem galo; um galo basta), EP29 (galinheiro sujo, 20 aves, 1 ovo por dia, estresse), EP59 (tamanho do cercado, prazos do gado).
- Volta só uma frase de base (a galinha bota sem galo), para quem nunca criou.
- Novo: um cruzamento vale 14 dias; o ovo é definido na hora de botar; ninguém precisa chocar; e a **geladeira apaga a fertilização**, que é o erro mais natural, porque comida se guarda na geladeira.
- Para quem nunca criou: onde se pega o ovo (Coletar Ovos) e como saber se é fertilizado (descrição, a partir do 6º dia).
- Cortado em 22/12 para caber: o prazo de pintinho a galinha (uns 4 meses e meio).

## Curva de retenção
| T | o que prende |
|---|---|
| T0 | perda com número e lugar escondido: que lugar da casa? |
| T1 | onde se pega o ovo |
| T2 | separa comida de criação |
| T3 | quanto vale um cruzamento |
| T4 | erro comum: cruzar depois do ovo botado |
| T5 | como saber se é fertilizado |
| T6 | ninguém precisa chocar |
| T7 | virada: o lugar da casa é a geladeira |
| T8 | mata a esperança de consertar |
| T9 | o que fazer, em dois passos |
| T10 | resumo com o número do gancho |
| T11 | pergunta com culpa leve |

## Elenco do catálogo
`*` = não aprovado (ou fora do catálogo). Consulta de 22/12; repetir antes de montar.

| tipo | id | aprovado? | função |
|---|---|---|---|
| lugar | `cenario.fazenda` | não * | cercado das galinhas (x 36–45, z 25–33) e cozinha da casa |
| personagem | `personagem.sobrevivente` | sim | quem cria |
| bicho | `animal.hen`, `animal.hen-leghorn`, `animal.rooster`, `animal.chick` | sim | a família, duas raças |
| objeto | `objeto.galinheiro` | não * | ninho e abrigo, porta aberta |
| objeto | `objeto.egg`, `objeto.eggcarton` | sim | o assunto |
| arma | `objeto.baseballbat` | sim | na mão na T0; nas costas no trato; volta à mão na T11 |
| objeto | `objeto.waterbottle` | conferir | água do cocho (T2) |
| zumbi | `zumbi.02`, `zumbi.08` (morrem na T0), `zumbi.traje_farmer_m`, `zumbi.05`, `zumbi.traje_redneck_f` (cerca), `zumbi.11` (janela) | conferir | luta na porteira e fundo vivo |
| objeto | `objeto.cocho_comida`, `objeto.cocho_agua` | sim | trato |
| objeto | `objeto.lamp` | sim | fonte de luz da cozinha |
| objeto | `objeto.porteira_ferro` | não * | porteira do cercado |
| móvel | `movel.appliances_refrigeration_01_0` | sim | a geladeira da virada |
| móvel | `movel.furniture_tables_high_01_8` | sim | mesa da cozinha |
| móvel | `movel.appliances_cooking_01_17` | não * | fogão do mapa |
| animação | `animacao.s_lootlow`, `s_lootmid`, `s_petchicken`, `s_petchicken_chick` | sim | pegar, guardar (no inventário também: `TransferItemOnSelf`), acariciar, encher |
| animação | `animacao.s_emoteno`, `s_emotewavehi` | sim | reações |
| efeito | nenhum: não achei efeito aprovado que o tema peça | — | o bicho e o ovo contam a história |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.jogo_b42_player_pet_chicken_02_ogg`, `som.casa_e_construcao_fridgehum_ogg` | não * | nenhum som do catálogo está aprovado hoje |

## Identidade
- **Paleta:** amarelo-gema e palha sobre a luz fria da manhã; o azul frio só na cozinha (T7, T8).
- **Luz:** manhã clara e levemente fria, com sombra do galinheiro; a cozinha com lâmpada é o contraste.
- **Câmera:** baixa e perto, na altura dos bichos; alta só para mostrar o cercado.
- **Ação:** pegar o ovo e tratar. **Objeto-símbolo:** o ovo. **Acessório:** caixa de ovos.
- **Difere dos vizinhos:** EP67 é horta no fim da tarde, verde-broto; EP69 é acampamento à noite, azul. O EP59 foi na fazenda das 10 h às 15 h 50 com gado; aqui é cedo, só aves e cozinha.

## Modais
| T | palavra | componente e conteúdo | nível |
|---|---|---|---|
| 0 | vinte e um dias / minutos | `Q.bloco` (cel): "21 DIAS → PINTINHO · PERDIDO EM MINUTOS", amarelo e vermelho | A |
| 1 | sem galo / Coletar Ovos | `Q.bloco` (cel): "GALO: NÃO PRECISA · GALINHEIRO → COLETAR OVOS", osso | B |
| 2 | comida / fertilizado | `Q.bloco` (lados): "SEM GALO: COMIDA · FERTILIZADO: PINTINHO", âmbar e verde | B |
| 3 | Um cruzamento / catorze dias | `Q.bloco` (cel): "1 CRUZAMENTO → 14 DIAS DE OVOS FERTILIZADOS", verde | B |
| 4 | botado antes / não muda | `Q.bloco` (cel): "OVO JÁ BOTADO → NÃO MUDA", vermelho | B |
| 5 | sexto dia / Fertilizado | `Q.bloco` (cel): "DESCRIÇÃO DO OVO: FERTILIZADO · A PARTIR DO 6º DIA", verde | B |
| 6 | ninho / chão / inventário | `Q.bloco` (cel): "NINHO ✓ · CHÃO ✓ · INVENTÁRIO ✓", verde | B |
| 7 | geladeira / minutos | `Q.bloco` (cel): "GELADEIRA OU FREEZER LIGADO → SEM FERTILIZAÇÃO EM MINUTOS", vermelho | A |
| 8 | Tirou / comida | `Q.bloco` (cel): "TIROU → NÃO VOLTA · SÓ COMIDA", vermelho | B |
| 9 | galo / longe do frio | `Q.bloco` (cel): "1º GALO COM AS GALINHAS · 2º OVO LONGE DO FRIO", verde | B |
| 10 | galo / geladeira / vinte e um dias | `Q.bloco` (lista): "GALO ANTES DO OVO ✓ · LONGE DA GELADEIRA ✓ · 21 DIAS", verde | B |

Sem modal: T11. Ícone `Item_Egg`. Saída por `Q.esconde` no começo da fala seguinte.

## Capa
- **Título (2 linhas):** NA GELADEIRA, / NÃO NASCE PINTINHO
- **Pose:** de frente, olhando assustado para o ovo na mão. **Na mão:** Ovo.
- **Ícones:** `Item_Egg` grande; pintinho 3D ao lado. **Chip:** "21 DIAS PERDIDOS".
- **Grupo:** RELÓGIO, `#7BE0AD`, arco de sol com marcas de hora (segunda do trio).

## Textos por rede
**Instagram**
Você guardou o ovo na geladeira e perdeu o pintinho.
▪ Só ovo fertilizado choca, e o galo vem antes do ovo
▪ Um cruzamento vale por 14 dias
▪ O ovo fertilizado choca sozinho em 21 dias, até no inventário
▪ Geladeira ligada tira a fertilização
Quantos pintinhos você já gelou?
Salva e manda pra quem joga com você.
Conteúdo de fã, sem vínculo oficial com o jogo.

**TikTok**
Seu ovo nunca vira pintinho? Olha onde você guarda. Já pôs ovo na geladeira?

**YouTube**
Título: Project Zomboid: como ter pintinho (ovo fertilizado) (B42)
Descrição: por que o ovo não choca, quanto tempo leva e onde não guardar.


## Decupagem
### T0 · gancho · o ovo que ia virar pintinho
| campo | decisão | motivo |
|---|---|---|
| fala | Esse ovo ia virar pintinho em vinte e um dias. Um lugar da sua casa acaba com isso em minutos. | abre a pergunta que a T7 paga |
| lugar | `cenario.fazenda`*, cercado das galinhas, frente do galinheiro (37,5; 28,2) | ovo e galinhas no mesmo quadro |
| luz | 7 h 12 → 7 h 15; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | começo da manhã da pauta |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | `objeto.baseballbat` na direita → vai para as costas → pega `objeto.egg` | o jogo pede as mãos vazias para coletar |
| animação | `animacao.s_attackbat02_hit`, `animacao.s_walkbwdaimbat`, `animacao.s_shove_bat`, `animacao.s_lootmid` (fechar a porteira), `animacao.s_equip_rifle_back`, `animacao.s_lootlow` | ação-assinatura, clipe do jogo |
| linha do tempo | 0–1 s: fora da porteira, taco no `zumbi.02`, que cai; atrás, o ovo no chão do cercado em primeiro plano; 1–2 s: dá um passo para trás, `zumbi.08` avança; 2–3 s: taco no `zumbi.08`, que cai morto (modal "21 DIAS"); 3–4 s: recua pelo vão da porteira, `zumbi.traje_farmer_m` atrás; 4–5 s: empurra o `zumbi.traje_farmer_m` para fora; 5–6 s: fecha a porteira, o zumbi arranha a grade e chegam `zumbi.05` e `zumbi.traje_redneck_f`; 6–7 s: põe o taco nas costas (modal "PERDIDO EM MINUTOS"); 7–7,7 s: abaixa e pega o ovo do chão | cada segundo com ação do jogo |
| animais | `animal.hen` (40,5; 28), `animal.hen-leghorn` (41,8; 29,2) fugindo para o fundo; `zumbi.02`, `zumbi.08`, `zumbi.traje_farmer_m`, `zumbi.05`, `zumbi.traje_redneck_f` pelo lado de fora da porteira | galinhas inteiras, dentro da cerca |
| objetos | `objeto.porteira_ferro`* (39; 33, aberta → fechada por ele); `objeto.egg` (chão, 39,2; 31, fertilizado; vai para a mão direita); `objeto.baseballbat` (mão direita → costas); `objeto.galinheiro`* (37; 26, porta aberta); `objeto.cocho_comida` (41; 26, cheio) | o assunto e a criação |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | abre baixa no ovo com a luta atrás e sobe para o médio-aberto da porteira | lugar antes do assunto (C5) |
| transição | corte (da abertura) | começo do vídeo |
| duração | 7,7 s (20 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã da fazenda; `som.combate_batswing_wav`* no golpe do taco; `som.zumbis_zombierand1_wav`* nos zumbis que chegam | ambiente de dia |
| modal | A · `Q.bloco` (cel): "21 DIAS → PINTINHO · PERDIDO EM MINUTOS", amarelo e vermelho; entra em "vinte e um dias" e "minutos" | a promessa e a perda |
| fato | anim-galinha-cria, ani-ovo-frio | 504 h = 21 dias; o frio tira a fertilização |

```tomada
{"fala": "Esse ovo ia virar pintinho em vinte e um dias. Um lugar da sua casa acaba com isso em minutos.",
 "lugar": "cenario.fazenda:galinheiro",
 "hora": [7.2, 7.25],
 "acoes": [{"acao": "animacao.s_attackbat02_hit", "de": 0, "alvo": "zumbi.02"}, {"acao": "animacao.s_walkbwdaimbat", "alvo": "zumbi.08"}, {"acao": "animacao.s_attackbat01_hitb", "palavra": "vinte e um dias", "alvo": "zumbi.08"}, {"acao": "animacao.s_walkbwdaimbat", "alvo": "zumbi.traje_farmer_m"}, {"acao": "animacao.s_shove_bat", "palavra": "Um lugar", "alvo": "zumbi.traje_farmer_m"}, {"acao": "animacao.s_lootmid", "palavra": "sua casa", "alvo": "porteira@39,33"}, {"acao": "AttachItem:back", "palavra": "acaba", "alvo": "-", "larga": {"item": "objeto.baseballbat", "mao": "R", "onde": "costas"}}, {"acao": "Loot:low", "palavra": "minutos", "alvo": "ovo@39.2,31", "pega": {"item": "objeto.egg", "mao": "R"}}],
 "maos_inicio": {"R": "objeto.baseballbat", "L": null},
 "quem": ["S", "zumbi.02", "zumbi.08", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f", "animal.hen", "animal.hen-leghorn"],
 "camera": {"tipo": "baixo-sobe", "excecao": null},
 "modais": [{"palavra": "vinte e um dias", "numeros": ["21"], "nivel": "A"}, {"palavra": "minutos", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "objeto.porteira_ferro", "onde": "39; 33", "estado": "aberta; ele fecha"}, {"id": "objeto.egg", "onde": "chão, 39,2; 31; vai para a mão direita", "estado": "fertilizado"}, {"id": "objeto.baseballbat", "onde": "mão direita; vai para as costas"}, {"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã na fazenda"}, {"id": "som.combate_batswing_wav", "causa": "golpe do taco"}, {"id": "som.zumbis_zombierand1_wav", "causa": "zumbis chegando na porteira"}],
 "entra_de": "abertura",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Esse ovo", "onde": "animacao", "ve": "ele defende o cercado e pega o ovo do chão"}, {"palavra": "vinte e um dias", "onde": "modal", "ve": "21 DIAS → PINTINHO"}, {"palavra": "minutos", "onde": "modal", "ve": "PERDIDO EM MINUTOS"}]},
 "termos": []}
```

### T1 · fácil · de onde vem o ovo
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro: a galinha bota ovo mesmo sem galo. Pegue no galinheiro, em Coletar Ovos. | o que é e onde se pega |
| lugar | `cenario.fazenda`*, cercado das galinhas, chão ao lado do galinheiro (39; 28,2) | ovos no chão do mapa |
| luz | 7 h 21 → 7 h 24; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | continuidade |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | `objeto.egg` na direita (o da T0) → guarda no inventário → pega um ovo comum → larga na `objeto.eggcarton` | ovo de comer vai para a caixa |
| animação | `animacao.s_lootmid` (guardar), `animacao.s_walk`, `animacao.s_lootmid` (Coletar Ovos), `animacao.s_lootlow` | abaixa e põe o ovo na caixa |
| linha do tempo | 0–1 s: guarda o ovo da T0 no inventário; zumbis arranham a cerca ao fundo; 1–2,5 s: anda até o galinheiro, galinha cruza o caminho; 2,5–4 s: Coletar Ovos, pega um ovo comum (modal entra em "sem galo" e "Coletar Ovos"); 4–5,4 s: anda dois passos e põe o ovo na caixa | cada segundo com ação do jogo |
| animais | `animal.hen` (40,5; 28) ciscando, `animal.hen` (42,4; 27,6); ao fundo `zumbi.traje_farmer_m`, `zumbi.05` e `zumbi.traje_redneck_f` do lado de fora da cerca sul (36–44; 34,2), andando e arranhando a grade (`animacao.z_walk2` → `animacao.z_fenceclaw`) | quem bota aparece na fala |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta); `objeto.eggcarton` (chão, 39; 28,2); `objeto.egg` (mão direita; larga dentro da caixa, comum); `objeto.baseballbat` (nas costas) | ovo comum, de quem não tem galo |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | médio, de lado, acompanha até o galinheiro; a cerca com os zumbis no fundo | bicho legível |
| transição | corte: porteira já fechada, ele entra no cercado | troca de ovo declarada |
| duração | 5,4 s (14 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand2_wav`* nos zumbis da cerca | sem som inventado |
| modal | B · `Q.bloco` (cel): "GALO: NÃO PRECISA · GALINHEIRO → COLETAR OVOS", osso; entra em "sem galo" e "Coletar Ovos" | regra base |
| fato | ani-ovo | bota sem galo |

```tomada
{"fala": "Primeiro: a galinha bota ovo mesmo sem galo. Pegue no galinheiro, em Coletar Ovos.",
 "lugar": "cenario.fazenda:galinheiro_lado",
 "hora": [7.35, 7.4],
 "acoes": [{"acao": "TransferItemOnSelf", "de": 0, "alvo": "bolso da jaqueta", "larga": {"item": "objeto.egg", "mao": "R", "onde": "bolso (inventário)"}}, {"acao": "animacao.s_walk", "palavra": "bota ovo", "alvo": "galinheiro@37.5,27.9"}, {"acao": "Lua:ISHutchGrabEgg", "palavra": "Pegue", "alvo": "galinheiro@37.5,27.9", "pega": {"item": "objeto.egg", "mao": "R"}}, {"acao": "Loot:low", "palavra": "Coletar Ovos", "alvo": "caixa_de_ovos@39,28.2", "larga": {"item": "objeto.egg", "mao": "R", "onde": "dentro da caixa de ovos em 39; 28,2"}}],
 "maos_inicio": {"R": "objeto.egg", "L": null},
 "quem": ["S", "animal.hen", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f"],
 "bicho_acao": "animal.hen",
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "sem galo", "numeros": [], "nivel": "B"}, {"palavra": "Coletar Ovos", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.eggcarton", "onde": "chão, 39; 28,2"}, {"id": "objeto.egg", "onde": "ninho; mão direita; larga dentro da caixa", "estado": "comum"}, {"id": "objeto.baseballbat", "onde": "nas costas", "estado": "guardado"}],
 "sons": [{"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a cerca"}],
 "entra_de": "corte",
 "costas": false,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "galinha", "onde": "cena", "ve": "a galinha ao lado do ovo", "id": "animal.hen"}, {"palavra": "galinheiro", "onde": "cena", "ve": "o galinheiro com a porta aberta", "id": "objeto.galinheiro"}, {"palavra": "Coletar Ovos", "onde": "modal", "ve": "GALINHEIRO → COLETAR OVOS"}]},
 "termos": []}
```

### T2 · fácil · o que é fertilizado
| campo | decisão | motivo |
|---|---|---|
| fala | Só que ovo sem galo é só comida. Pintinho só nasce de ovo fertilizado: a galinha precisa cruzar antes. | explica o termo fertilizado |
| lugar | `cenario.fazenda`*, cercado das galinhas, diante da caixa de ovos (39,6; 28,8) | os ovos aos pés dele |
| luz | 7 h 30 → 7 h 33; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | continuidade |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | vazia; pega o ovo da caixa e devolve; depois `objeto.waterbottle` do inventário | gesto livre |
| animação | `animacao.s_lootlow`, `animacao.s_walk`, `animacao.s_idlepour_bottle` (pôr água no cocho) | a fala nega: gesto de frente |
| linha do tempo | 0–1 s: abaixa na caixa e pega o ovo comum; 1–2 s: levanta com o ovo na mão (modal "COMIDA"); 2–3 s: devolve o ovo à caixa; 3–4 s: anda até o cocho de água, galinha atrás; 4–6 s: despeja água no cocho (modal "FERTILIZADO"); 6–7,3 s: guarda a garrafa e o galo entra andando em direção à galinha; zumbis arranham a cerca o tempo todo | cada segundo com ação do jogo |
| animais | `animal.hen` (43; 29) bebendo; `animal.rooster` entra andando em "cruzar antes"; ao fundo `zumbi.traje_farmer_m`, `zumbi.05` e `zumbi.traje_redneck_f` do lado de fora da cerca sul (36–44; 34,2), andando e arranhando a grade (`animacao.z_walk2` → `animacao.z_fenceclaw`) | plano perto: o rosto e o gesto são o assunto |
| objetos | `objeto.eggcarton` (chão, 39; 28,2); `objeto.egg` (caixa, comum); `objeto.waterbottle` (do inventário); `objeto.cocho_agua` (44; 29); `objeto.baseballbat` (nas costas) | ovos à vista |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | médio, segue da caixa ao cocho | reação é o assunto |
| transição | corte: segue o trato depois de guardar o ovo | plano novo |
| duração | 7,3 s (19 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand2_wav`* nos zumbis da cerca | a voz carrega |
| modal | B · `Q.bloco` (lados): "SEM GALO: COMIDA · FERTILIZADO: PINTINHO", âmbar e verde; entra em "comida" e "fertilizado" | os dois destinos lado a lado |
| fato | ani-ovo, ani-ovo-na-hora | só ovo fertilizado choca |

```tomada
{"fala": "Só que ovo sem galo é só comida. Pintinho só nasce de ovo fertilizado: a galinha precisa cruzar antes.",
 "lugar": "cenario.fazenda:galinheiro_lado",
 "hora": [7.5, 7.55],
 "acoes": [{"acao": "Loot:low", "de": 0, "alvo": "caixa_de_ovos@39,28.2", "pega": {"item": "objeto.egg", "mao": "R"}}, {"acao": "Loot:low", "palavra": "comida", "alvo": "caixa_de_ovos@39,28.2", "larga": {"item": "objeto.egg", "mao": "R", "onde": "dentro da caixa de ovos"}}, {"acao": "animacao.s_walk", "palavra": "Pintinho", "alvo": "cocho_agua@44,29"}, {"acao": "Lua:ISAddWaterToTrough", "palavra": "fertilizado", "alvo": "cocho_agua@44,29", "pega": {"item": "objeto.waterbottle", "mao": "R"}}, {"acao": "TransferItemOnSelf", "palavra": "cruzar antes", "alvo": "bolso da jaqueta", "larga": {"item": "objeto.waterbottle", "mao": "R", "onde": "bolso (inventário)"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.hen", "animal.rooster", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f"],
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "comida", "numeros": [], "nivel": "B"}, {"palavra": "fertilizado", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.eggcarton", "onde": "chão, 39; 28,2"}, {"id": "objeto.egg", "onde": "dentro da caixa, 39; 28,2", "estado": "comum"}, {"id": "objeto.waterbottle", "onde": "mão direita; volta ao inventário"}, {"id": "objeto.cocho_agua", "onde": "44; 29", "estado": "enchendo"}, {"id": "objeto.baseballbat", "onde": "nas costas", "estado": "guardado"}],
 "sons": [{"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a cerca"}],
 "entra_de": "corte",
 "bicho_acao": "animal.rooster",
 "costas": false,
 "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "comida", "onde": "cena", "ve": "o ovo comum que ele tira e devolve à caixa de comida", "id": "objeto.egg"}, {"palavra": "fertilizado", "onde": "modal", "ve": "FERTILIZADO: PINTINHO"}]},
 "termos": []}
```

### T3 · médio · um cruzamento, catorze dias
| campo | decisão | motivo |
|---|---|---|
| fala | Um cruzamento com o galo vale catorze dias. Nesse prazo, todo ovo dela sai fertilizado. | quanto dura o cruzamento |
| lugar | `cenario.fazenda`*, cercado das galinhas, junto do galo (39,4; 30,4) | o galo é o assunto |
| luz | 7 h 42 → 7 h 48; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | continuidade |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | vazia | carinho pede a mão livre |
| animação | `animacao.s_walk`, `animacao.s_petchicken` | clipe do jogo para acariciar o galo |
| linha do tempo | 0–1,5 s: anda do cocho até o galo, que cisca ao lado da galinha; 1,5–3 s: agacha e acaricia o galo (modal "1 CRUZAMENTO"); 3–5,8 s: continua o carinho, galinha cisca junto (modal "14 DIAS"); zumbis arranhando a cerca ao fundo | cada segundo com ação do jogo |
| animais | `animal.rooster` (39,4; 30,4), `animal.hen` (40,4; 30,9); ao fundo `zumbi.traje_farmer_m`, `zumbi.05` e `zumbi.traje_redneck_f` do lado de fora da cerca sul (36–44; 34,2), andando e arranhando a grade (`animacao.z_walk2` → `animacao.z_fenceclaw`) | galo e galinha juntos |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta); `objeto.cocho_agua` (44; 29, cheio); `objeto.porteira_ferro`* (39; 33, fechada) | o cercado em volta |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | médio, de lado, galo inteiro de perfil | bicho legível |
| transição | corte: chegou perto do galo | bicho novo |
| duração | 5,8 s (15 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_player_pet_chicken_02_ogg`* na mão tocando o galo; `som.zumbis_zombierand2_wav`* nos zumbis da cerca | som do jogo para o carinho |
| modal | B · `Q.bloco` (cel): "1 CRUZAMENTO → 14 DIAS DE OVOS FERTILIZADOS", verde; entra em "um cruzamento" e "catorze dias" | causa e prazo |
| fato | ani-fecunda-14, ani-ovo | 336 h = 14 dias |

```tomada
{"fala": "Um cruzamento com o galo vale catorze dias. Nesse prazo, todo ovo dela sai fertilizado.",
 "lugar": "cenario.fazenda:galo",
 "hora": [7.7, 7.8],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "galo@39.4,30.4"}, {"acao": "PetAnimal:rooster", "palavra": "galo", "alvo": "galo@39.4,30.4"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rooster", "animal.hen", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f"],
 "bicho_acao": "animal.rooster",
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Um cruzamento", "numeros": ["1"], "nivel": "B"}, {"palavra": "catorze dias", "numeros": ["14"], "nivel": "B"}],
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.cocho_agua", "onde": "44; 29", "estado": "cheio"}, {"id": "objeto.porteira_ferro", "onde": "39; 33", "estado": "fechada"}],
 "sons": [{"id": "pet_chicken_02", "causa": "mão toca o galo"}, {"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a cerca"}],
 "entra_de": "corte",
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "galo", "onde": "cena", "ve": "o galo junto da galinha", "id": "animal.rooster"}, {"palavra": "catorze dias", "onde": "modal", "ve": "14 DIAS DE OVOS FERTILIZADOS"}]},
 "termos": []}
```

### T4 · médio · ovo botado antes não muda
| campo | decisão | motivo |
|---|---|---|
| fala | Mas atenção: ovo botado antes de cruzar não muda nunca. | o ovo é definido na hora de botar |
| lugar | `cenario.fazenda`*, cercado das galinhas, ovos do chão (39,7; 27,3) | ovos que já estavam lá |
| luz | 7 h 57 → 8 h 00; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | continuidade |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | vazia; pega um dos ovos antigos do chão → larga na caixa | o ovo fica no chão: nada que ele faça muda o ovo |
| animação | `animacao.s_walk`, `animacao.s_emotestop` (atenção), `animacao.s_lootlow` | a fala nega: gesto de frente, mãos livres |
| linha do tempo | 0–1 s: anda até os ovos no chão e faz o gesto de atenção sem parar o passo; 1–2,5 s: abaixa e recolhe um ovo antigo (modal "JÁ BOTADO"); 2,5–3,8 s: leva à caixa, o galo passa ao lado, o ovo continua comum (modal "NÃO MUDA"); zumbis na cerca | cada segundo com ação do jogo |
| animais | `animal.rooster` (41; 28,8) passando; ao fundo `zumbi.traje_farmer_m`, `zumbi.05` e `zumbi.traje_redneck_f` do lado de fora da cerca sul (36–44; 34,2), andando e arranhando a grade (`animacao.z_walk2` → `animacao.z_fenceclaw`) | o galo que chegou depois |
| objetos | `objeto.egg` (chão, 39,6; 27,2, comum; ele recolhe); `objeto.egg` (chão, 39,9; 27,4, comum); `objeto.eggcarton` (chão, 39; 28,2); `objeto.galinheiro`* (37; 26, porta aberta); `objeto.baseballbat` (nas costas) | ovos já postos antes do galo |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | aberto, do alto: ovos, galo e galinheiro | relação entre os três |
| transição | corte: voltou aos ovos do chão | plano novo |
| duração | 3,8 s (10 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand2_wav`* nos zumbis da cerca | a voz carrega |
| modal | B · `Q.bloco` (cel): "OVO JÁ BOTADO → NÃO MUDA", vermelho; entra em "botado antes" e "não muda" | regra seca |
| fato | ani-ovo-na-hora | createEgg marca o ovo só no nascimento |

```tomada
{"fala": "Mas atenção: ovo botado antes de cruzar não muda nunca.",
 "lugar": "cenario.fazenda:galinheiro_ovos",
 "hora": [7.95, 8.0],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "ovos@39.7,27.3"}, {"acao": "animacao.s_emotestop", "palavra": "atenção", "alvo": "camera"}, {"acao": "Loot:low", "palavra": "botado antes", "alvo": "ovos@39.7,27.3", "pega": {"item": "objeto.egg", "mao": "R"}}, {"acao": "Loot:low", "palavra": "não muda", "alvo": "caixa_de_ovos@39,28.2", "larga": {"item": "objeto.egg", "mao": "R", "onde": "dentro da caixa de ovos"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rooster", "objeto.egg", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f"],
 "camera": {"tipo": "alto", "excecao": "vista do alto: ovos, galo e galinheiro no mesmo quadro"},
 "modais": [{"palavra": "botado antes", "numeros": [], "nivel": "B"}, {"palavra": "não muda", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.egg", "onde": "chão, 39,6; 27,2; ele recolhe e põe na caixa", "estado": "comum"}, {"id": "objeto.egg", "onde": "chão, 39,9; 27,4", "estado": "comum"}, {"id": "objeto.eggcarton", "onde": "chão, 39; 28,2"}, {"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.baseballbat", "onde": "nas costas", "estado": "guardado"}],
 "sons": [{"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a cerca"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "ovo", "onde": "cena", "ve": "os ovos que já estavam no chão", "id": "objeto.egg"}, {"palavra": "cruzar", "onde": "cena", "ve": "o galo que chegou depois, ao lado dos ovos iguais", "id": "animal.rooster"}, {"palavra": "não muda", "onde": "modal", "ve": "OVO JÁ BOTADO → NÃO MUDA"}]},
 "termos": []}
```

### T5 · médio · como saber se é fertilizado
| campo | decisão | motivo |
|---|---|---|
| fala | Como saber? A partir do sexto dia, a descrição do ovo mostra Fertilizado. | a dúvida de quem tem o ovo na mão |
| lugar | `cenario.fazenda`*, cercado das galinhas, perto do cocho (41,4; 28) | o ovo na mão, perto da câmera |
| luz | 8 h 09 → 8 h 12; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | continuidade |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | vazia → tira do inventário o ovo fertilizado (o da T0) na direita | o assunto na mão |
| animação | `animacao.s_lootmid` (tirar do inventário), `animacao.s_walk` | a descrição é o assunto |
| linha do tempo | 0–1,5 s: tira do inventário o ovo da T0; 1,5–3 s: anda em direção ao cocho olhando o ovo (modal "6º DIA"); 3–5 s: segue andando com o ovo à altura do peito, galinha desvia do caminho (modal "FERTILIZADO"); zumbis na cerca | cada segundo com ação do jogo |
| animais | `animal.hen` (42,4; 27,6) desviando; ao fundo `zumbi.traje_farmer_m`, `zumbi.05` e `zumbi.traje_redneck_f` do lado de fora da cerca sul (36–44; 34,2), andando e arranhando a grade (`animacao.z_walk2` → `animacao.z_fenceclaw`) | só ambiente |
| objetos | `objeto.egg` (mão direita, fertilizado); `objeto.cocho_comida` (41; 26, cheio); `objeto.baseballbat` (nas costas) | o ovo que se examina |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | perto, de frente, recua junto com ele | o ovo tem de ser legível |
| transição | corte: foi até o cocho | troca de ovo declarada |
| duração | 5,0 s (13 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand2_wav`* nos zumbis da cerca | a voz carrega |
| modal | B · `Q.bloco` (cel): "DESCRIÇÃO DO OVO: FERTILIZADO · A PARTIR DO 6º DIA", verde; entra em "sexto dia" e "Fertilizado" | onde olhar e quando |
| fato | ani-ovo-descricao | a descrição só mostra depois de um quarto do choco |

```tomada
{"fala": "Como saber? A partir do sexto dia, a descrição do ovo mostra Fertilizado.",
 "lugar": "cenario.fazenda:cocho",
 "hora": [8.15, 8.2],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "objeto.egg", "animal.hen", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "sexto dia", "numeros": ["6"], "nivel": "B"}, {"palavra": "Fertilizado", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.egg", "onde": "mão direita", "estado": "fertilizado"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}, {"id": "objeto.baseballbat", "onde": "nas costas", "estado": "guardado"}],
 "sons": [{"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a cerca"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "descrição do ovo", "onde": "cena", "ve": "o ovo na mão dele", "id": "objeto.egg"}, {"palavra": "Fertilizado", "onde": "modal", "ve": "FERTILIZADO · A PARTIR DO 6º DIA"}]},
 "termos": [],
 "acoes": [{"acao": "TransferItemOnSelf", "de": 0, "alvo": "bolso da jaqueta", "pega": {"item": "objeto.egg", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "sexto dia", "alvo": "cocho_comida@41,26"}]}
```

### T6 · médio · nasce sozinho
| campo | decisão | motivo |
|---|---|---|
| fala | Apareceu? Nem precisa de galinha chocando. No ninho, no chão ou no inventário, nasce o pintinho. | o que fazer com o ovo fertilizado: esperar |
| lugar | `cenario.fazenda`*, cercado das galinhas, perto do cocho (41,4; 28) | galinhas soltas, ninho vazio |
| luz | 8 h 18 → 8 h 21; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | continuidade |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | `objeto.egg` na direita (o mesmo da T5) → guarda no inventário | a fala termina no bolso |
| animação | `animacao.s_walk`, `animacao.s_lootmid` | clipe do jogo para guardar item consigo (TransferItemOnSelf) |
| linha do tempo | 0–1,5 s: anda com o ovo passando pelas galinhas soltas; 1,5–3 s: passa pelo galinheiro aberto (modal "NINHO"); 3–4,5 s: passa pelo ovo fertilizado no chão, sem galinha em cima (modal "CHÃO"); 4,5–6,2 s: guarda o ovo no inventário (modal "INVENTÁRIO"); zumbis na cerca | cada segundo com ação do jogo |
| animais | `animal.hen` (42,4; 27,6) e `animal.hen-leghorn` (41,8; 29,2) passeando; ao fundo `zumbi.traje_farmer_m`, `zumbi.05` e `zumbi.traje_redneck_f` do lado de fora da cerca sul (36–44; 34,2), andando e arranhando a grade (`animacao.z_walk2` → `animacao.z_fenceclaw`) | elas passeiam, não chocam |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta); `objeto.egg` (mão direita; vai para o inventário, fertilizado); `objeto.egg` (chão, 41,2; 27,4, fertilizado); `objeto.cocho_comida` (41; 26, cheio) | ninho, chão e bolso citados |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | segue de lado: ninho, chão e bolso na ordem da fala | o gesto de guardar |
| transição | mistura: continua com o mesmo ovo na mão e deixa outro, fertilizado, no chão | mesmo ovo |
| duração | 6,2 s (16 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand2_wav`* nos zumbis da cerca | sem som inventado |
| modal | B · `Q.bloco` (cel): "NINHO ✓ · CHÃO ✓ · INVENTÁRIO ✓", verde; entra em "ninho", "chão" e "inventário" | três lugares, um por palavra |
| fato | ani-choca-sozinho | a contagem é do ovo, 1 por hora |

```tomada
{"fala": "Apareceu? Nem precisa de galinha chocando. No ninho, no chão ou no inventário, nasce o pintinho.",
 "lugar": "cenario.fazenda:cocho",
 "hora": [8.3, 8.35],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "galinheiro@37.5,27.9"}, {"acao": "animacao.s_walk", "palavra": "chão", "alvo": "ovo@41.2,27.4"}, {"acao": "TransferItemOnSelf", "palavra": "inventário", "alvo": "bolso da jaqueta", "larga": {"item": "objeto.egg", "mao": "R", "onde": "bolso (inventário)"}}],
 "maos_inicio": {"R": "objeto.egg", "L": null},
 "quem": ["S", "animal.hen", "animal.hen-leghorn", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f"],
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "ninho", "numeros": [], "nivel": "B"}, {"palavra": "chão", "numeros": [], "nivel": "B"}, {"palavra": "inventário", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.egg", "onde": "mão direita; vai para o bolso", "estado": "fertilizado"}, {"id": "objeto.egg", "onde": "chão, 41,2; 27,4", "estado": "fertilizado"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}],
 "sons": [{"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a cerca"}],
 "entra_de": "T5.fim",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "No ninho", "onde": "cena", "ve": "o galinheiro com os ninhos", "id": "objeto.galinheiro"}, {"palavra": "no chão", "onde": "cena", "ve": "um ovo fertilizado no chão, sem galinha em cima", "id": "objeto.egg"}, {"palavra": "inventário", "onde": "animacao", "ve": "ele guarda o outro ovo consigo"}]},
 "termos": []}
```

### T7 · extra · a geladeira apaga
| campo | decisão | motivo |
|---|---|---|
| fala | E o lugar do começo? É a geladeira. Ligada, ela tira a fertilização em minutos. O freezer também. | paga o gancho |
| lugar | `cenario.fazenda`*, cozinha da casa, geladeira (14; 2) | o lugar da casa prometido na T0 |
| luz | 8 h 36 → 8 h 39; interior; luz da manhã pela janela da pia e `objeto.lamp` acesa no balcão (11,6; 2) | interior com fonte a ≤ 3 m |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | vazia → tira o ovo fertilizado do inventário → larga na geladeira | o erro |
| animação | `animacao.s_lootmid`, `animacao.s_walk`, `animacao.s_loothigh` (freezer); reação de decepção em "minutos" | põe o ovo na geladeira e se assusta |
| linha do tempo | 0–1 s: entra na cozinha tirando o ovo do inventário; na janela, dois zumbis batem no vidro; 1–2 s: anda até a geladeira; 2–3,5 s: abre e põe o ovo (modal "GELADEIRA"); 3,5–5 s: a ficha cai, reação de decepção (modal "MINUTOS"); 5–7,3 s: abre o freezer em cima e olha dentro, os zumbis seguem batendo | cada segundo com ação do jogo |
| animais | nenhum bicho; `zumbi.traje_farmer_m` e `zumbi.11` do lado de fora da janela da pia, batendo no vidro (`animacao.z_doorbang`) | lógica do lugar |
| objetos | `movel.appliances_refrigeration_01_0` (14; 2, ligada); `objeto.egg` (mão direita; larga dentro da geladeira, fertilizado); `movel.appliances_cooking_01_17`* (13; 2); `movel.furniture_tables_high_01_8` (12; 6); `objeto.lamp` (balcão, 11,6; 2, acesa) | cozinha reconhecível |
| chão | piso de cozinha | mapa |
| câmera | médio, de lado, ele e a geladeira inteira com a janela ao fundo; leve aproximação em "minutos" | o vilão é o móvel; fecha no susto |
| transição | corte: do cercado para a cozinha | lugar novo |
| duração | 7,3 s (19 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.casa_e_construcao_fridgehum_ogg`* na geladeira ligada; `som.zumbis_zombierand3_wav`* nos zumbis da janela | prova que há energia |
| modal | A · `Q.bloco` (cel): "GELADEIRA OU FREEZER LIGADO → SEM FERTILIZAÇÃO EM MINUTOS", vermelho; entra em "geladeira" e "minutos" | a virada e a capa |
| fato | ani-ovo-frio | calor do ovo abaixo de 0,5 tira a fertilização; geladeira ligada vale 0,2 |

```tomada
{"fala": "E o lugar do começo? É a geladeira. Ligada, ela tira a fertilização em minutos. O freezer também.",
 "lugar": "cenario.fazenda:cozinha_geladeira",
 "hora": [8.6, 8.65],
 "acoes": [{"acao": "TransferItemOnSelf", "de": 0, "alvo": "bolso da jaqueta", "pega": {"item": "objeto.egg", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "lugar", "alvo": "geladeira@14,2.9"}, {"acao": "Loot", "palavra": "geladeira", "alvo": "geladeira@14,2.9", "larga": {"item": "objeto.egg", "mao": "R", "onde": "dentro da geladeira"}}, {"acao": "Loot:high", "palavra": "freezer", "alvo": "geladeira@14,2.9"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_farmer_m", "zumbi.11"],
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "geladeira", "numeros": [], "nivel": "A"}, {"palavra": "minutos", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "14; 2", "estado": "ligada"}, {"id": "objeto.egg", "onde": "mão direita; larga dentro da geladeira", "estado": "fertilizado"}, {"id": "movel.appliances_cooking_01_17", "onde": "13; 2"}, {"id": "movel.furniture_tables_high_01_8", "onde": "12; 6"}, {"id": "objeto.lamp", "onde": "balcão, 11,6; 2", "estado": "acesa"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}],
 "sons": [{"id": "fridgehum", "causa": "geladeira ligada"}, {"id": "som.zumbis_zombierand3_wav", "causa": "zumbis batendo na janela"}],
 "entra_de": "corte",
 "reacoes": [{"tipo": "decepcao", "palavra": "minutos"}],
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "geladeira", "onde": "cena", "ve": "ele põe o ovo na geladeira ligada", "id": "movel.appliances_refrigeration_01_0"}, {"palavra": "minutos", "onde": "modal", "ve": "SEM FERTILIZAÇÃO EM MINUTOS"}, {"palavra": "freezer", "onde": "modal", "ve": "FREEZER LIGADO TAMBÉM"}]},
 "termos": []}
```

### T8 · extra · tirar não desfaz
| campo | decisão | motivo |
|---|---|---|
| fala | Tirou depois? Não adianta: agora é só comida. | o erro é definitivo |
| lugar | `cenario.fazenda`*, cozinha, entre a geladeira e a mesa (13; 4) | mesmo cômodo, outro ponto |
| luz | 8 h 45 → 8 h 48; interior; janela da pia e `objeto.lamp` acesa no balcão (11,6; 2) | continuidade |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | vazia → tira o ovo da geladeira na esquerda → larga na mesa | a direita fica livre para o gesto |
| animação | `animacao.s_lootmid`, `animacao.s_emoteno`, `animacao.s_walk` | nega de frente, com o ovo já na mão |
| linha do tempo | 0–1 s: abre a geladeira e tira o ovo (modal "TIROU"); 1–2 s: virando para a mesa, nega com a cabeça; 2–3,1 s: anda e larga o ovo na mesa (modal "COMIDA"); os zumbis seguem na janela | cada segundo com ação do jogo |
| animais | nenhum bicho; `zumbi.traje_farmer_m` e `zumbi.11` do lado de fora da janela da pia, batendo no vidro (`animacao.z_doorbang`) | lógica do lugar |
| objetos | `movel.appliances_refrigeration_01_0` (14; 2, ligada); `objeto.egg` (mão esquerda, comum); `objeto.lamp` (balcão, 11,6; 2, acesa) | o ovo agora é comida |
| chão | piso de cozinha | mapa |
| câmera | perto, de frente, ovo e rosto; janela ao fundo | reação |
| transição | corte: minutos depois, volta à geladeira | o ovo já esfriou |
| duração | 3,1 s (8 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.casa_e_construcao_fridgehum_ogg`* na geladeira ligada; `som.zumbis_zombierand3_wav`* nos zumbis da janela | continuidade |
| modal | B · `Q.bloco` (cel): "TIROU → NÃO VOLTA · SÓ COMIDA", vermelho; entra em "Tirou" e "comida" | conclusão |
| fato | ani-ovo-frio | nenhuma função do jogo devolve a marca a um ovo pronto |

```tomada
{"fala": "Tirou depois? Não adianta: agora é só comida.",
 "lugar": "cenario.fazenda:cozinha_mesa",
 "hora": [8.75, 8.8],
 "acoes": [{"acao": "Loot", "palavra": "Tirou", "alvo": "geladeira@14,2.9", "pega": {"item": "objeto.egg", "mao": "L"}}, {"acao": "Emote:no", "palavra": "Não adianta", "alvo": "camera"}, {"acao": "Loot", "palavra": "comida", "alvo": "mesa@12,6", "larga": {"item": "objeto.egg", "mao": "L", "onde": "sobre a mesa"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_farmer_m", "zumbi.11"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "Tirou", "numeros": [], "nivel": "B"}, {"palavra": "comida", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "14; 2", "estado": "ligada"}, {"id": "objeto.egg", "onde": "sai da geladeira na mão esquerda; larga na mesa", "estado": "comum"}, {"id": "movel.furniture_tables_high_01_8", "onde": "12; 6"}, {"id": "objeto.lamp", "onde": "balcão, 11,6; 2", "estado": "acesa"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}],
 "sons": [{"id": "fridgehum", "causa": "geladeira ligada"}, {"id": "som.zumbis_zombierand3_wav", "causa": "zumbis batendo na janela"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Tirou", "onde": "cena", "ve": "o ovo saindo da geladeira", "id": "objeto.egg"}, {"palavra": "Não adianta", "onde": "animacao", "ve": "ele nega com a cabeça enquanto leva o ovo"}, {"palavra": "comida", "onde": "modal", "ve": "SÓ COMIDA"}]},
 "termos": []}
```

### T9 · fecho · o que fazer
| campo | decisão | motivo |
|---|---|---|
| fala | Então faça assim: primeiro, ponha o galo com as galinhas. Depois, guarde os ovos longe do frio. | os passos na ordem do jogador |
| lugar | `cenario.fazenda`*, cercado das galinhas, frente do galinheiro (37,5; 28,2) | onde se pega o ovo |
| luz | 9 h 06 → 9 h 09; exterior; verão; luz clara, levemente fria; sol já mais alto | continuidade |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | vazia; pega um ovo no ninho → larga na caixa | mãos vazias para coletar |
| animação | `animacao.s_lootlow` (pôr ração), `animacao.s_walk`, `animacao.s_lootmid` (Coletar Ovos) | pegar o ovo para guardar fora do frio |
| linha do tempo | 0–1 s: anda até o cocho; 1–2,5 s: abaixa e mexe na ração, galo e galinhas chegam andando juntos (modal "1º GALO"); 2,5–4 s: anda ao galinheiro; 4–5 s: coleta o ovo do ninho; 5–6,5 s: leva à caixa no chão, fora da cozinha (modal "2º LONGE DO FRIO"); zumbis na cerca | cada segundo com ação do jogo |
| animais | `animal.rooster` e `animal.hen` chegando juntos ao cocho; ao fundo `zumbi.traje_farmer_m`, `zumbi.05` e `zumbi.traje_redneck_f` do lado de fora da cerca sul (36–44; 34,2), andando e arranhando a grade (`animacao.z_walk2` → `animacao.z_fenceclaw`) | galo junto das galinhas: a regra em cena |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta); `objeto.egg` (ninho → mão direita → caixa); `objeto.eggcarton` (chão, 39; 28,2); `objeto.cocho_comida` (41; 26); `objeto.baseballbat` (nas costas) | a criação |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | aberto, do alto, o cercado inteiro | tudo junto |
| transição | corte: voltou ao cercado | lugar anterior |
| duração | 6,5 s (17 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand2_wav`* nos zumbis da cerca | sem som inventado |
| modal | B · `Q.bloco` (cel): "1º GALO COM AS GALINHAS · 2º OVO LONGE DO FRIO", verde; entra em "galo" e "longe do frio" | para salvar |
| fato | ani-ovo-na-hora, ani-ovo-frio | as duas causas de não nascer |

```tomada
{"fala": "Então faça assim: primeiro, ponha o galo com as galinhas. Depois, guarde os ovos longe do frio.",
 "lugar": "cenario.fazenda:galinheiro",
 "hora": [9.1, 9.15],
 "acoes": [{"acao": "Loot:low", "palavra": "galo", "alvo": "cocho_comida@41,26"}, {"acao": "animacao.s_walk", "palavra": "galinhas", "alvo": "galinheiro@37.5,27.9"}, {"acao": "Lua:ISHutchGrabEgg", "palavra": "Depois", "alvo": "galinheiro@37.5,27.9", "pega": {"item": "objeto.egg", "mao": "R"}}, {"acao": "Loot:low", "palavra": "longe do frio", "alvo": "caixa_de_ovos@39,28.2", "larga": {"item": "objeto.egg", "mao": "R", "onde": "dentro da caixa de ovos"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rooster", "animal.hen", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f"],
 "camera": {"tipo": "alto", "excecao": "vista do alto: cercado inteiro"},
 "modais": [{"palavra": "galo", "numeros": [], "nivel": "B"}, {"palavra": "longe do frio", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.egg", "onde": "ninho; mão direita; caixa de ovos"}, {"id": "objeto.eggcarton", "onde": "chão, 39; 28,2"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}, {"id": "objeto.baseballbat", "onde": "nas costas", "estado": "guardado"}],
 "sons": [{"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a cerca"}],
 "entra_de": "corte",
 "bicho_acao": "animal.rooster",
 "costas": false,
 "exemplo": {"tipo": "passo", "partes": [{"palavra": "galo", "onde": "cena", "ve": "o galo junto das galinhas", "id": "animal.rooster"}, {"palavra": "guarde os ovos", "onde": "animacao", "ve": "ele coleta o ovo do ninho"}, {"palavra": "longe do frio", "onde": "modal", "ve": "OVO LONGE DO FRIO"}]},
 "termos": []}
```

### T10 · fecho · resumo
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: galo antes do ovo, geladeira longe. Pintinho em vinte e um dias. | resumo com o número do gancho |
| lugar | `cenario.fazenda`*, cercado das galinhas, junto dos pintinhos (40,4; 29,6) | resultado do ovo certo |
| luz | 9 h 18 → 9 h 21; exterior; verão; luz clara, levemente fria; sol já mais alto | volta ao cercado |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | vazia | carinho pede a mão livre |
| animação | `animacao.s_walk`, `animacao.s_petchicken_chick` | clipe do jogo para o pintinho |
| linha do tempo | 0–1 s: anda até os pintinhos (modal "GALO ANTES"); 1–2,5 s: agacha; 2,5–5 s: acaricia o pintinho, os outros andam em volta (modais "GELADEIRA" e "21 DIAS"); zumbis na cerca ao fundo | cada segundo com ação do jogo |
| animais | `animal.chick` (40,4; 29,6), (40,9; 30) e (41,2; 30,6); `animal.rooster` (42; 28,4); `animal.hen` (42; 30,2); ao fundo `zumbi.traje_farmer_m`, `zumbi.05` e `zumbi.traje_redneck_f` do lado de fora da cerca sul (36–44; 34,2), andando e arranhando a grade (`animacao.z_walk2` → `animacao.z_fenceclaw`) | a família inteira: o resultado da regra |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta); `objeto.cocho_comida` (41; 26, cheio); `objeto.cocho_agua` (44; 29, cheio) | cuidado contínuo |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | médio, baixo, pintinho e galinha inteiros, de perfil | tamanhos comparados |
| transição | passagem: ovos fora do frio já nasceram | salto de semanas |
| duração | 5,0 s (13 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_animal_chick_vocal_idle_01_ogg`* no pintinho; `som.zumbis_zombierand2_wav`* nos zumbis da cerca | som do jogo (AnimalVoiceChickIdle) |
| modal | B · `Q.bloco` (lista): "GALO ANTES DO OVO ✓ · LONGE DA GELADEIRA ✓ · 21 DIAS", verde; entra em "galo", "geladeira" e "vinte e um dias" | para salvar |
| fato | ani-ovo-na-hora, ani-ovo-frio, anim-galinha-cria | nada novo |

```tomada
{"fala": "Resumindo: galo antes do ovo, geladeira longe. Pintinho em vinte e um dias.",
 "lugar": "cenario.fazenda:pintinhos",
 "hora": [9.3, 9.35],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "pintinho@40.4,29.6"}, {"acao": "PetAnimal:chick", "palavra": "geladeira", "alvo": "pintinho@40.4,29.6"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.chick", "animal.hen", "animal.rooster", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f"],
 "bicho_acao": "animal.chick",
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "galo", "numeros": [], "nivel": "B"}, {"palavra": "geladeira", "numeros": [], "nivel": "B"}, {"palavra": "vinte e um dias", "numeros": ["21"], "nivel": "B"}],
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}, {"id": "objeto.cocho_agua", "onde": "44; 29", "estado": "cheio"}],
 "passagem": "semanas depois: os pintinhos nasceram",
 "sons": [{"id": "som.jogo_b42_animal_chick_vocal_idle_01_ogg", "causa": "o pintinho pia no cercado"}, {"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a cerca"}],
 "entra_de": "corte",
 "costas": false,
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "galo", "onde": "cena", "ve": "o galo junto das galinhas", "id": "animal.rooster"}, {"palavra": "geladeira", "onde": "modal", "ve": "LONGE DA GELADEIRA ✓"}, {"palavra": "Pintinho", "onde": "cena", "ve": "os pintinhos nascidos", "id": "animal.chick"}]},
 "termos": []}
```

### T11 · fecho · pergunta e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Já guardou ovo na geladeira? Manda pra quem guarda tudo lá. | comentário e envio |
| lugar | `cenario.fazenda`*, cercado das galinhas, perto da porteira (40; 32) | cercado inteiro atrás |
| luz | 9 h 30 → 9 h 33; exterior; verão; luz clara, levemente fria; sol já mais alto | continuidade |
| roupa | por cenário (P20): conjunto de cercado para a manhã; o mesmo em todo o cercado e na cozinha | mesmo momento, mesma roupa |
| mão | vazia → saca o `objeto.baseballbat` das costas na direita | livre para acenar |
| animação | `animacao.s_walk`, `animacao.s_emotewavehi`, `animacao.s_lootmid` (equipar), `animacao.s_walkaimbat` | despedida de frente |
| linha do tempo | 0–1 s: anda na direção da porteira, pintinhos ficam para trás; 1–2,2 s: acena para a câmera sem parar o passo; 2,2–3 s: saca o taco das costas; 3–4,2 s: avança em guarda até a porteira fechada, os três zumbis forçam a grade; a câmera sobe | cada segundo com ação do jogo |
| animais | `animal.chick` (41; 30,6), `animal.hen` (42; 30,2); `zumbi.traje_farmer_m`, `zumbi.05` e `zumbi.traje_redneck_f` do lado de fora da cerca sul (36–44; 34,2), andando e arranhando a grade (`animacao.z_walk2` → `animacao.z_fenceclaw`), juntando na porteira | a família formada |
| objetos | `objeto.porteira_ferro`* (39; 33, fechada); `objeto.baseballbat` (costas → mão direita); `objeto.galinheiro`* (37; 26, porta aberta); `objeto.cocho_agua` (44; 29, cheio) | lugar completo |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | médio atrás e de lado, sobe até o cercado inteiro com os zumbis fora | último plano sobe (G6) |
| transição | corte: levantou e vai para a porteira | mão livre |
| duração | 4,2 s (11 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand1_wav`* nos zumbis na porteira | fim limpo |
| modal | sem modal: pergunta e envio | a pergunta fica com a voz |
| fato | nenhum: chamada final | não afirma regra do jogo |

```tomada
{"fala": "Já guardou ovo na geladeira? Manda pra quem guarda tudo lá.",
 "lugar": "cenario.fazenda:porteira",
 "hora": [9.5, 9.55],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "porteira@39,33"}, {"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}, {"acao": "Lua:ISEquipWeaponAction", "palavra": "quem guarda", "alvo": "-", "pega": {"item": "objeto.baseballbat", "mao": "R"}}, {"acao": "animacao.s_walkaimbat", "palavra": "lá", "alvo": "porteira@39,33"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.chick", "animal.hen", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f"],
 "camera": {"tipo": "sobe", "excecao": "fim no alto (G6)"},
 "modais": [],
 "sem_modal": "pergunta e envio",
 "objetos": [{"id": "objeto.porteira_ferro", "onde": "39; 33", "estado": "fechada"}, {"id": "objeto.baseballbat", "onde": "costas; vai para a mão direita"}, {"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.cocho_agua", "onde": "44; 29", "estado": "cheio"}],
 "sons": [{"id": "som.zumbis_zombierand1_wav", "causa": "zumbis forçando a porteira"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": "nenhum: pergunta e envio; a regra já foi recapitulada na T10",
 "termos": []}
```

## Voz (ElevenLabs)
Gerar só com o ok do Bruno. Um parágrafo por degrau.

[curioso] Esse ovo ia virar pintinho em vinte e um dias. Um lugar da sua casa acaba com isso em minutos.

[calmo] Primeiro: a galinha bota ovo mesmo sem galo. Pegue no galinheiro, em Coletar Ovos.
Só que ovo sem galo é só comida. Pintinho só nasce de ovo fertilizado: a galinha precisa cruzar antes.

[calmo] Um cruzamento com o galo vale catorze dias. Nesse prazo, todo ovo dela sai fertilizado.
Mas atenção: ovo botado antes de cruzar não muda nunca.
Como saber? A partir do sexto dia, a descrição do ovo mostra Fertilizado.
Apareceu? Nem precisa de galinha chocando. No ninho, no chão ou no inventário, nasce o pintinho.

[sério] E o lugar do começo? É a geladeira. Ligada, ela tira a fertilização em minutos. O freezer também.
Tirou depois? Não adianta: agora é só comida.

[confiante] Então faça assim: primeiro, ponha o galo com as galinhas. Depois, guarde os ovos longe do frio.

[animado] Resumindo: galo antes do ovo, geladeira longe. Pintinho em vinte e um dias.
Já guardou ovo na geladeira? Manda pra quem guarda tudo lá.

## Ideias para outros vídeos
- Galinheiro aberto à noite: o predador que o jogo não mostra.
- Pintinho nascido no bolso: o que fazer com ele.
- Família em círculo: o que o parentesco faz com a criação.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Criar na montagem (kit não tem): zumbi por tomada (andar, apanhar, cair, morrer, corpo que fica, arranhar cerca e bater na janela); abrir e fechar a porteira; taco visível nas costas; andar com ovo na mão e gesto sem parar o passo; `objeto.egg` na esquerda na T8.
- Corpos de `zumbi.02` e `zumbi.08` ficam fora da porteira em todos os planos do cercado que mostrarem a cerca sul.
- Kit: não há reação de susto; T7 usa `decepcao`, que existe. Se o susto entrar no kit, trocar o tipo em `reacoes`.
- Mapa: há um peru (43; 31) no cercado das galinhas; tirar no episódio (um cercado por espécie). Há mato dentro da cozinha (`d_plants_1_7` em 14,67; 2,46), colado na geladeira: esconder em T7 e T8.
- A geladeira do catálogo é uma caixa com sprite, sem porta aberta: o ovo some na mão junto da porta fechada, como no jogo.
- `objeto.lamp` no balcão da cozinha (11,6; 2) é colocada pelo episódio; conferir a distância de até 3 m do personagem.
- Importados do jogo em 22/12, a revisar na Central: pintinho (`som.jogo_b42_animal_chick_vocal_idle_01_ogg`), galinha ciscando (`som.jogo_b42_animal_chicken_foley_idle_peck_01_ogg`), pegar ovos (`som.jogo_b42_player_farming_grab_eggs_start_01_ogg`) e geladeira abrindo (`som.jogo_b42_object_container_fridge_door_open_01_ogg`).
- Aprovação pendente dos itens com `*`.
