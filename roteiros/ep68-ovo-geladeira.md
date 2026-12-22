---
ep: 68
tema: Galinhas e ovos (por que o ovo não vira pintinho)
responsavel: bruno
status: validado
nicho: Animais e criação
build: B42.22
fatos: [ani-ovo, anim-galinha-cria, ani-fecunda-14, ani-ovo-na-hora, ani-choca-sozinho, ani-ovo-frio, ani-pintinho-idade]
luz: começo da manhã (7 h 12 → 9 h 33), sol baixo a leste no cercado; cozinha com janela e lâmpada acesa em T6 e T7
estacao: verão
acao: pegar o ovo e tratar das galinhas (Lua:ISHutchGrabEgg → PetAnimal:rooster → Pour:bucket)
destaque: nível A em T0 (21 dias, perdido em minutos) e T6 (geladeira ligada), vermelho; o resto B em amarelo-gema e verde
variacoes: animal.hen, animal.hen-leghorn, animal.rooster, animal.chick
tomadas: aguardando — revisor-roteiro SEM ACHADO em 22/12 (11 tomadas, T0–T10); falta conferir_roteiro.py, que roda com o cfg
---

# EP68 — A geladeira acaba com o pintinho · ROTEIRO v1

**Gancho:** "Esse ovo ia virar pintinho em vinte e um dias. Um lugar da sua casa acaba com isso em minutos."
**Virada (capa):** geladeira ligada tira a fertilização do ovo
**Regra prática:** para nascer pintinho, ponha o galo antes do ovo e deixe o ovo longe da geladeira.
**Duração:** 168 palavras ÷ 2,6 = 64,6 s, + 9,6 s de pausas = 74,2 s; 11 tomadas.

## Por que este ângulo
- Já dito e fora daqui: EP16 (comida, água, calma; galinha bota sem galo; um galo basta), EP29 (galinheiro sujo, 20 aves, 1 ovo por dia, estresse), EP59 (tamanho do cercado, prazos do gado).
- Volta só uma frase de base (a galinha bota sem galo), para quem nunca criou.
- Novo: um cruzamento vale 14 dias; o ovo é definido na hora de botar; ninguém precisa chocar; e a **geladeira apaga a fertilização**, que é o erro mais natural, porque comida se guarda na geladeira.
- O padrão do jogo não acelera nem desacelera ovo e idade.

## Curva de retenção
| s (estimado) | T | o que prende |
|---|---|---|
| 2,0 | T0 | perda com número e lugar escondido: que lugar da casa? |
| 9,7 | T1 | base rápida para quem nunca criou |
| 13,5 | T2 | separa comida de criação |
| 18,9 | T3 | número que ninguém conta: 14 dias por vez |
| 24,7 | T4 | erro comum: arrumar o galo depois |
| 30,5 | T5 | re-gancho: ninguém precisa chocar |
| 38,2 | T6 | virada: o lugar da casa é a geladeira |
| 45,1 | T7 | mata a esperança de consertar |
| 48,6 | T8 | recompensa: o pintinho e o prazo real |
| 55,9 | T9 | regra prática para salvar |
| 62,4 | T10 | pergunta com culpa leve |

## Elenco do catálogo
`*` = não aprovado (ou fora do catálogo). Consulta de 22/12; repetir antes de montar.

| tipo | id | aprovado? | função |
|---|---|---|---|
| lugar | `cenario.fazenda` | não * | cercado das galinhas (x 36–45, z 25–33) e cozinha da casa |
| personagem | `personagem.sobrevivente` | sim | quem cria |
| bicho | `animal.hen`, `animal.hen-leghorn`, `animal.rooster`, `animal.chick` | sim | a família, duas raças |
| objeto | `objeto.galinheiro` | não * | ninho e abrigo, porta aberta |
| objeto | `objeto.egg`, `objeto.eggcarton` | sim | o assunto |
| objeto | `objeto.cocho_comida`, `objeto.cocho_agua` | sim | trato |
| objeto | `objeto.bucketwood` | sim | água |
| objeto | `objeto.lamp` | sim | fonte de luz da cozinha |
| objeto | `objeto.porteira_ferro` | não * | porteira do cercado |
| móvel | `movel.appliances_refrigeration_01_0` | sim | a geladeira da virada |
| móvel | `movel.furniture_tables_high_01_8` | sim | mesa da cozinha |
| móvel | `movel.appliances_cooking_01_17` | não * | fogão do mapa |
| animação | `animacao.s_lootlow`, `s_lootmid`, `s_petchicken`, `s_petchicken_chick`, `s_idlepour_bucket` | sim | pegar, guardar (no bolso também: `TransferItemOnSelf`), acariciar, encher |
| animação | `animacao.s_emoteno`, `s_emotewavehi` | sim | reações |
| efeito | nenhum: não achei efeito aprovado que o tema peça | — | o bicho e o ovo contam a história |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.jogo_b42_player_pet_chicken_02_ogg`, `som.casa_e_construcao_fridgehum_ogg`, `som.itens_e_comida_pz_getwater_wav` | não * | nenhum som do catálogo está aprovado hoje |

## Identidade
- **Paleta:** amarelo-gema e palha sobre a luz fria da manhã; o azul frio só na cozinha (T6, T7).
- **Luz:** manhã clara e levemente fria, com sombra do galinheiro; a cozinha com lâmpada é o contraste.
- **Câmera:** baixa e perto, na altura dos bichos; alta só para mostrar o cercado.
- **Ação:** pegar o ovo e tratar. **Objeto-símbolo:** o ovo. **Acessório:** caixa de ovos.
- **Difere dos vizinhos:** EP67 é horta no fim da tarde, verde-broto; EP69 é acampamento à noite, azul. O EP59 foi na fazenda das 10 h às 15 h 50 com gado; aqui é cedo, só aves e cozinha.

## Modais
| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | vinte e um dias / minutos | `Q.bloco` (cel) | 21 DIAS → PINTINHO · PERDIDO EM MINUTOS | `Item_Egg` | amarelo e vermelho | A |
| 1 | bota ovo / sem galo | `Q.bloco` (cel) | GALINHA → OVO · GALO: NÃO PRECISA | `Item_Egg` | osso | B |
| 2 | comida / fertilizado | `Q.bloco` (lados) | SEM GALO: COMIDA · FERTILIZADO: PINTINHO | `Item_Egg` | âmbar e verde | B |
| 3 | um cruzamento / catorze dias | `Q.bloco` (cel) | 1 CRUZAMENTO → 14 DIAS DE OVOS FERTILIZADOS | `Item_Egg` | verde | B |
| 4 | já estava / não muda | `Q.bloco` (cel) | OVO JÁ POSTO → NÃO MUDA | `Item_Egg` | vermelho | B |
| 5 | ninho / chão / bolso | `Q.bloco` (cel) | NINHO ✓ · CHÃO ✓ · BOLSO ✓ | `Item_Egg` | verde | B |
| 6 | geladeira ligada / minutos | `Q.bloco` (cel) | GELADEIRA LIGADA → SEM FERTILIZAÇÃO EM MINUTOS | `Item_Egg` | vermelho | A |
| 7 | Tirou / comer | `Q.bloco` (cel) | TIROU → NÃO VOLTA · SÓ COMIDA | `Item_Egg` em cor de perda | vermelho | B |
| 8 | pintinho / meses | `Q.bloco` (barra) | PINTINHO → GALINHA: UNS 4 MESES E MEIO | `Item_Egg` | amarelo | B |
| 9 | galo / geladeira | `Q.bloco` (lista) | GALO ANTES DO OVO ✓ · LONGE DA GELADEIRA ✓ | `Item_Egg` | verde | B |

Sem modal: T10. Saída por `Q.esconde` no começo da fala seguinte.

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
▪ O ovo fertilizado choca sozinho em 21 dias, até no bolso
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
| fala | Esse ovo ia virar pintinho em vinte e um dias. Um lugar da sua casa acaba com isso em minutos. | abre a pergunta que a T6 paga |
| lugar | `cenario.fazenda`*, cercado das galinhas, frente do galinheiro (37,5; 28,2) | ovo e galinhas no mesmo quadro |
| luz | 7 h 12 → 7 h 15; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | começo da manhã da pauta |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia; pega `objeto.egg` na direita | o jogo pede as mãos vazias para coletar |
| animação | `animacao.s_lootlow` (Coletar Ovos) | ação-assinatura, clipe do jogo |
| animais | `animal.hen` (40,5; 28), `animal.hen-leghorn` (41,8; 29,2) | galinhas inteiras, dentro da cerca |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta); `objeto.egg` (ninho do galinheiro; vai para a mão direita, fertilizado); `objeto.cocho_comida` (41; 26, cheio) | o assunto e a criação |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | abre do alto com o cercado inteiro e desce até ele pegando o ovo | lugar antes do assunto (C5) |
| transição | corte (da abertura) | começo do vídeo |
| duração | 7,7 s (20 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã da fazenda | ambiente de dia |
| modal | A · `Q.bloco` (cel): "21 DIAS → PINTINHO · PERDIDO EM MINUTOS", amarelo e vermelho; entra em "vinte e um dias" e "minutos" | a promessa e a perda |
| fato | anim-galinha-cria, ani-ovo-frio | 504 h = 21 dias; o frio tira a fertilização |

```tomada
{"fala": "Esse ovo ia virar pintinho em vinte e um dias. Um lugar da sua casa acaba com isso em minutos.",
 "lugar": "cenario.fazenda:galinheiro",
 "hora": [7.2, 7.25],
 "acoes": [{"acao": "Lua:ISHutchGrabEgg", "de": 0, "alvo": "galinheiro@37.5,27.9", "pega": {"item": "objeto.egg", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.hen", "animal.hen-leghorn"],
 "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"},
 "modais": [{"palavra": "vinte e um dias", "numeros": ["21"], "nivel": "A"}, {"palavra": "minutos", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.egg", "onde": "ninho do galinheiro; vai para a mão direita", "estado": "fertilizado"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã na fazenda"}],
 "entra_de": "abertura",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Esse ovo", "onde": "animacao", "ve": "ele tira o ovo do ninho"}, {"palavra": "vinte e um dias", "onde": "modal", "ve": "21 DIAS → PINTINHO"}, {"palavra": "minutos", "onde": "modal", "ve": "PERDIDO EM MINUTOS"}]},
 "termos": []}
```

### T1 · fácil · ovo mesmo sem galo
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: a galinha bota ovo mesmo sem galo. | o básico em uma frase |
| lugar | `cenario.fazenda`*, cercado das galinhas, chão ao lado do galinheiro (39; 28,2) | ovos no chão do mapa |
| luz | 7 h 21 → 7 h 24; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.egg` na direita (um ovo comum, não o da T0) → larga na `objeto.eggcarton` | ovo de comer vai para a caixa |
| animação | `animacao.s_lootlow` | abaixa e põe o ovo na caixa |
| animais | `animal.hen` (40,5; 28) ciscando, `animal.hen` (42,4; 27,6) | quem bota aparece na fala |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta); `objeto.eggcarton` (chão, 39; 28,2); `objeto.egg` (mão direita; larga dentro da caixa, comum) | ovo comum, de quem não tem galo |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | médio, de lado, ele e a galinha inteiros | bicho legível |
| transição | corte: guardou o ovo da T0 no ninho e pegou outro, comum, do chão | troca de ovo declarada |
| duração | 3,8 s (10 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: ovo na caixa é quase mudo | sem som inventado |
| modal | B · `Q.bloco` (cel): "GALINHA → OVO · GALO: NÃO PRECISA", osso; entra em "bota ovo" e "sem galo" | regra base |
| fato | ani-ovo | bota sem galo |

```tomada
{"fala": "Primeiro, o básico: a galinha bota ovo mesmo sem galo.",
 "lugar": "cenario.fazenda:galinheiro_lado",
 "hora": [7.35, 7.4],
 "acoes": [{"acao": "Loot:low", "palavra": "bota ovo", "alvo": "caixa_de_ovos@39,28.2", "larga": {"item": "objeto.egg", "mao": "R", "onde": "dentro da caixa de ovos em 39; 28,2"}}],
 "maos_inicio": {"R": "objeto.egg", "L": null},
 "quem": ["S", "animal.hen"],
 "bicho_acao": "animal.hen",
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "bota ovo", "numeros": [], "nivel": "B"}, {"palavra": "sem galo", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.eggcarton", "onde": "chão, 39; 28,2"}, {"id": "objeto.egg", "onde": "mão direita; larga dentro da caixa", "estado": "comum"}],
 "sons": [],
 "entra_de": "corte",
 "costas": false,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "galinha", "onde": "cena", "ve": "a galinha ao lado do ovo", "id": "animal.hen"}, {"palavra": "sem galo", "onde": "modal", "ve": "GALO: NÃO PRECISA"}]},
 "termos": []}
```

### T2 · fácil · sem galo é só comida
| campo | decisão | motivo |
|---|---|---|
| fala | Só que ovo sem galo é comida. Para nascer pintinho, ele precisa sair fertilizado. | explica o termo fertilizado |
| lugar | `cenario.fazenda`*, cercado das galinhas, diante da caixa de ovos (39,6; 28,8) | os ovos aos pés dele |
| luz | 7 h 30 → 7 h 33; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | gesto livre |
| animação | `animacao.s_emoteno` | a fala nega: gesto de frente |
| animais | nenhum em destaque; galinhas só no fundo do cercado | plano perto: o rosto e o gesto são o assunto |
| objetos | `objeto.eggcarton` (chão, 39; 28,2); `objeto.egg` (dentro da caixa, 39; 28,2, comum); `objeto.cocho_comida` (41; 26, cheio) | ovos à vista |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | perto, de frente, no rosto e nas mãos | reação é o assunto |
| transição | corte: levantou | plano novo |
| duração | 5,4 s (14 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: gesto sem som do jogo | a voz carrega |
| modal | B · `Q.bloco` (lados): "SEM GALO: COMIDA · FERTILIZADO: PINTINHO", âmbar e verde; entra em "comida" e "fertilizado" | os dois destinos lado a lado |
| fato | ani-ovo, ani-ovo-na-hora | só ovo fertilizado choca |

```tomada
{"fala": "Só que ovo sem galo é comida. Para nascer pintinho, ele precisa sair fertilizado.",
 "lugar": "cenario.fazenda:galinheiro_lado",
 "hora": [7.5, 7.55],
 "acoes": [{"acao": "Emote:no", "palavra": "comida", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "comida", "numeros": [], "nivel": "B"}, {"palavra": "fertilizado", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.eggcarton", "onde": "chão, 39; 28,2"}, {"id": "objeto.egg", "onde": "dentro da caixa, 39; 28,2", "estado": "comum"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "comida", "onde": "cena", "ve": "os ovos comuns na caixa, para comer", "id": "objeto.egg"}, {"palavra": "fertilizado", "onde": "modal", "ve": "FERTILIZADO: PINTINHO"}]},
 "termos": []}
```

### T3 · médio · um cruzamento, catorze dias
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, o galo: um cruzamento vale por catorze dias; todo ovo dessa galinha sai fertilizado. | para que serve o galo, em prazo |
| lugar | `cenario.fazenda`*, cercado das galinhas, junto do galo (39,4; 30,4) | o galo é o assunto |
| luz | 7 h 42 → 7 h 48; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | carinho pede a mão livre |
| animação | `animacao.s_petchicken` | clipe do jogo para acariciar o galo |
| animais | `animal.rooster` (39,4; 30,4), `animal.hen` (40,4; 30,9) | galo e galinha juntos |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta); `objeto.cocho_agua` (44; 29, cheio); `objeto.porteira_ferro`* (39; 33, fechada) | o cercado em volta |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | médio, de lado, galo inteiro de perfil | bicho legível |
| transição | corte: foi até o galo | bicho novo |
| duração | 5,8 s (15 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_player_pet_chicken_02_ogg`* na mão tocando o galo | som do jogo para o carinho |
| modal | B · `Q.bloco` (cel): "1 CRUZAMENTO → 14 DIAS DE OVOS FERTILIZADOS", verde; entra em "um cruzamento" e "catorze dias" | causa e prazo |
| fato | ani-fecunda-14, ani-ovo | 336 h = 14 dias |

```tomada
{"fala": "Agora, o galo: um cruzamento vale por catorze dias; todo ovo dessa galinha sai fertilizado.",
 "lugar": "cenario.fazenda:galo",
 "hora": [7.7, 7.8],
 "acoes": [{"acao": "PetAnimal:rooster", "de": 0, "alvo": "galo@39.4,30.4"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rooster", "animal.hen"],
 "bicho_acao": "animal.rooster",
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "um cruzamento", "numeros": ["1"], "nivel": "B"}, {"palavra": "catorze dias", "numeros": ["14"], "nivel": "B"}],
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.cocho_agua", "onde": "44; 29", "estado": "cheio"}, {"id": "objeto.porteira_ferro", "onde": "39; 33", "estado": "fechada"}],
 "sons": [{"id": "pet_chicken_02", "causa": "mão toca o galo"}],
 "entra_de": "corte",
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "galo", "onde": "cena", "ve": "o galo junto da galinha", "id": "animal.rooster"}, {"palavra": "um cruzamento", "onde": "modal", "ve": "1 CRUZAMENTO"}, {"palavra": "catorze dias", "onde": "modal", "ve": "14 DIAS DE OVOS FERTILIZADOS"}]},
 "termos": []}
```

### T4 · médio · galo atrasado não resolve
| campo | decisão | motivo |
|---|---|---|
| fala | O ovo que já estava no chão não muda. Galo que chega depois não resolve. | o ovo é definido na hora de botar |
| lugar | `cenario.fazenda`*, cercado das galinhas, ovos do chão (39,7; 27,3) | ovos que já estavam lá |
| luz | 7 h 57 → 8 h 00; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | o ovo fica no chão: nada que ele faça muda o ovo |
| animação | olha o ovo no chão → `animacao.s_emoteno` | a fala nega: gesto de frente, mãos livres |
| animais | `animal.rooster` (41; 28,8) ao fundo, inteiro | o galo que chegou depois |
| objetos | `objeto.egg` (chão, 39,6; 27,2, comum); `objeto.egg` (chão, 39,9; 27,4, comum); `objeto.galinheiro`* (37; 26, porta aberta); `objeto.cocho_comida` (41; 26, cheio) | ovos já postos antes do galo |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | aberto, do alto: ovos, galo e galinheiro | relação entre os três |
| transição | corte: voltou ao galinheiro | plano novo |
| duração | 5,8 s (15 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: gesto sem som do jogo | a voz carrega |
| modal | B · `Q.bloco` (cel): "OVO JÁ POSTO → NÃO MUDA", vermelho; entra em "já estava" e "não muda" | regra seca |
| fato | ani-ovo-na-hora | createEgg marca o ovo só no nascimento |

```tomada
{"fala": "O ovo que já estava no chão não muda. Galo que chega depois não resolve.",
 "lugar": "cenario.fazenda:galinheiro_ovos",
 "hora": [7.95, 8.0],
 "acoes": [{"acao": "Emote:no", "palavra": "não muda", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rooster", "objeto.egg"],
 "camera": {"tipo": "alto", "excecao": "vista do alto: ovos, galo e galinheiro no mesmo quadro"},
 "modais": [{"palavra": "já estava", "numeros": [], "nivel": "B"}, {"palavra": "não muda", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.egg", "onde": "chão, 39,6; 27,2", "estado": "comum"}, {"id": "objeto.egg", "onde": "chão, 39,9; 27,4", "estado": "comum"}, {"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "no chão", "onde": "cena", "ve": "os ovos que já estavam no chão", "id": "objeto.egg"}, {"palavra": "não muda", "onde": "modal", "ve": "OVO JÁ POSTO → NÃO MUDA"}, {"palavra": "Galo", "onde": "cena", "ve": "o galo que chegou depois, com os ovos iguais", "id": "animal.rooster"}]},
 "termos": []}
```

### T5 · extra · choca até no bolso
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, o segredo: ninguém precisa chocar. O ovo conta os dias sozinho, no ninho, no chão, até no seu bolso. | surpresa que contradiz a vida real |
| lugar | `cenario.fazenda`*, cercado das galinhas, perto do cocho (41,4; 28) | galinhas soltas, ninho vazio |
| luz | 8 h 18 → 8 h 21; exterior; verão; luz clara, levemente fria; sol baixo a leste, sombra do galinheiro no chão | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.egg` na direita (fertilizado, do ninho) → guarda no bolso | a fala termina no bolso |
| animação | `animacao.s_lootmid` | clipe do jogo para guardar item consigo (TransferItemOnSelf) |
| animais | `animal.hen` (42,4; 27,6) e `animal.hen-leghorn` (41,8; 29,2) | elas passeiam, não chocam |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta); `objeto.egg` (mão direita; vai para o bolso, fertilizado); `objeto.egg` (chão, 41,2; 27,4, fertilizado); `objeto.cocho_comida` (41; 26, cheio) | ninho, chão e bolso citados |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | segue a mão do peito ao bolso | o gesto é a surpresa |
| transição | corte: os ovos comuns foram para a caixa; ele tirou do ninho dois ovos fertilizados, deixou um no chão e segura o outro | troca de ovo declarada |
| duração | 7,7 s (20 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: guardar no bolso é quase mudo | sem som inventado |
| modal | B · `Q.bloco` (cel): "NINHO ✓ · CHÃO ✓ · BOLSO ✓", verde; entra em "ninho" e "chão" e "bolso" | três lugares, um por palavra |
| fato | ani-choca-sozinho | a contagem é do ovo, 1 por hora |

```tomada
{"fala": "Agora, o segredo: ninguém precisa chocar. O ovo conta os dias sozinho, no ninho, no chão, até no seu bolso.",
 "lugar": "cenario.fazenda:cocho",
 "hora": [8.3, 8.35],
 "acoes": [{"acao": "TransferItemOnSelf", "palavra": "bolso", "alvo": "bolso da jaqueta", "larga": {"item": "objeto.egg", "mao": "R", "onde": "bolso (inventário)"}}],
 "maos_inicio": {"R": "objeto.egg", "L": null},
 "quem": ["S", "animal.hen", "animal.hen-leghorn"],
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "ninho", "numeros": [], "nivel": "B"}, {"palavra": "chão", "numeros": [], "nivel": "B"}, {"palavra": "bolso", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.egg", "onde": "mão direita; vai para o bolso", "estado": "fertilizado"}, {"id": "objeto.egg", "onde": "chão, 41,2; 27,4", "estado": "fertilizado"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "no ninho", "onde": "cena", "ve": "o galinheiro com os ninhos", "id": "objeto.galinheiro"}, {"palavra": "no chão", "onde": "cena", "ve": "um ovo fertilizado no chão, sem galinha em cima", "id": "objeto.egg"}, {"palavra": "bolso", "onde": "animacao", "ve": "ele guarda o outro ovo no bolso"}]},
 "termos": []}
```

### T6 · extra · a geladeira apaga
| campo | decisão | motivo |
|---|---|---|
| fala | O que apaga tudo é o frio: na geladeira ligada, o ovo deixa de ser fertilizado em minutos. | paga o gancho |
| lugar | `cenario.fazenda`*, cozinha da casa, geladeira (14; 2) | o lugar da casa prometido na T0 |
| luz | 8 h 36 → 8 h 39; interior; luz da manhã pela janela da pia e `objeto.lamp` acesa no balcão (11,6; 2) | interior com fonte a ≤ 3 m |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.egg` na direita (o mesmo da T5, saiu do bolso) → larga na geladeira | o erro |
| animação | `animacao.s_lootmid`; em "minutos", reação de quem percebeu o erro | põe o ovo na geladeira e se assusta |
| animais | nenhum: dentro de casa não há bicho | lógica do lugar |
| objetos | `movel.appliances_refrigeration_01_0` (14; 2, ligada); `objeto.egg` (mão direita; larga dentro da geladeira, fertilizado); `movel.appliances_cooking_01_17`* (13; 2); `movel.furniture_tables_high_01_8` (12; 6); `objeto.lamp` (balcão, 11,6; 2, acesa) | cozinha reconhecível |
| chão | piso de cozinha | mapa |
| câmera | médio, de lado, ele e a geladeira inteira; leve aproximação em "minutos" | o vilão é o móvel; fecha no susto |
| transição | corte: do cercado para a cozinha, tirou o ovo do bolso | lugar novo |
| duração | 6,9 s (18 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.casa_e_construcao_fridgehum_ogg`* na geladeira ligada | prova que há energia |
| modal | A · `Q.bloco` (cel): "GELADEIRA LIGADA → SEM FERTILIZAÇÃO EM MINUTOS", vermelho; entra em "geladeira ligada" e "minutos" | a virada e a capa |
| fato | ani-ovo-frio | calor do ovo abaixo de 0,5 tira a fertilização; geladeira ligada vale 0,2 |

```tomada
{"fala": "O que apaga tudo é o frio: na geladeira ligada, o ovo deixa de ser fertilizado em minutos.",
 "lugar": "cenario.fazenda:cozinha_geladeira",
 "hora": [8.6, 8.65],
 "acoes": [{"acao": "Loot", "palavra": "geladeira", "alvo": "geladeira@14,2.9", "larga": {"item": "objeto.egg", "mao": "R", "onde": "dentro da geladeira"}}],
 "maos_inicio": {"R": "objeto.egg", "L": null},
 "quem": ["S"],
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "geladeira ligada", "numeros": [], "nivel": "A"}, {"palavra": "minutos", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "14; 2", "estado": "ligada"}, {"id": "objeto.egg", "onde": "mão direita; larga dentro da geladeira", "estado": "fertilizado"}, {"id": "movel.appliances_cooking_01_17", "onde": "13; 2"}, {"id": "movel.furniture_tables_high_01_8", "onde": "12; 6"}, {"id": "objeto.lamp", "onde": "balcão, 11,6; 2", "estado": "acesa"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}],
 "sons": [{"id": "fridgehum", "causa": "geladeira ligada"}],
 "entra_de": "corte",
 "reacoes": [{"tipo": "decepcao", "palavra": "minutos"}],
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "geladeira ligada", "onde": "cena", "ve": "ele põe o ovo na geladeira ligada", "id": "movel.appliances_refrigeration_01_0"}, {"palavra": "minutos", "onde": "modal", "ve": "SEM FERTILIZAÇÃO EM MINUTOS"}]},
 "termos": []}
```

### T7 · extra · tirar não desfaz
| campo | decisão | motivo |
|---|---|---|
| fala | Tirou de volta? Não adianta: virou ovo de comer. | o erro é definitivo |
| lugar | `cenario.fazenda`*, cozinha, entre a geladeira e a mesa (13; 4) | mesmo cômodo, outro ponto |
| luz | 8 h 45 → 8 h 48; interior; janela da pia e `objeto.lamp` acesa no balcão (11,6; 2) | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.egg` na esquerda desde o começo | a direita fica livre para o gesto |
| animação | `animacao.s_emoteno` | nega de frente, com o ovo já na mão |
| animais | nenhum: dentro de casa não há bicho | lógica do lugar |
| objetos | `movel.appliances_refrigeration_01_0` (14; 2, ligada); `objeto.egg` (mão esquerda, comum); `objeto.lamp` (balcão, 11,6; 2, acesa) | o ovo agora é comida |
| chão | piso de cozinha | mapa |
| câmera | perto, de frente, ovo e rosto | reação |
| transição | corte: minutos depois, já tirou o ovo da geladeira | o ovo já esfriou |
| duração | 3,5 s (9 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.casa_e_construcao_fridgehum_ogg`* na geladeira ligada | continuidade |
| modal | B · `Q.bloco` (cel): "TIROU → NÃO VOLTA · SÓ COMIDA", vermelho; entra em "Tirou" e "comer" | conclusão |
| fato | ani-ovo-frio | nenhuma função do jogo devolve a marca a um ovo pronto |

```tomada
{"fala": "Tirou de volta? Não adianta: virou ovo de comer.",
 "lugar": "cenario.fazenda:cozinha_mesa",
 "hora": [8.75, 8.8],
 "acoes": [{"acao": "Emote:no", "palavra": "Não adianta", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": "objeto.egg"},
 "quem": ["S"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "Tirou", "numeros": [], "nivel": "B"}, {"palavra": "comer", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "14; 2", "estado": "ligada"}, {"id": "objeto.egg", "onde": "mão esquerda", "estado": "comum"}, {"id": "objeto.lamp", "onde": "balcão, 11,6; 2", "estado": "acesa"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}],
 "sons": [{"id": "fridgehum", "causa": "geladeira ligada"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Tirou", "onde": "cena", "ve": "o ovo de volta na mão dele", "id": "objeto.egg"}, {"palavra": "Não adianta", "onde": "animacao", "ve": "ele nega de frente"}, {"palavra": "comer", "onde": "modal", "ve": "SÓ COMIDA"}]},
 "termos": []}
```

### T8 · extra · do pintinho à galinha
| campo | decisão | motivo |
|---|---|---|
| fala | Fora do frio, o ovo fertilizado choca. Aí o pintinho leva uns quatro meses e meio para virar galinha. | fecha o caminho do pinto à galinha |
| lugar | `cenario.fazenda`*, cercado das galinhas, junto dos pintinhos (40,4; 29,6) | resultado do ovo certo |
| luz | 9 h 06 → 9 h 09; exterior; verão; luz clara, levemente fria; sol já mais alto | volta ao cercado |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | carinho pede a mão livre |
| animação | `animacao.s_petchicken_chick` | clipe do jogo para o pintinho |
| animais | `animal.chick` (40,4; 29,6), (40,9; 30) e (41,2; 30,6); `animal.hen` (42; 30,2) | o antes e o depois no mesmo quadro |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta); `objeto.cocho_comida` (41; 26, cheio); `objeto.cocho_agua` (44; 29, cheio) | cuidado contínuo |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | médio, baixo, pintinho e galinha inteiros, de perfil | tamanhos comparados |
| transição | passagem: ovos fora do frio já nasceram | salto de semanas |
| duração | 7,3 s (19 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_animal_chick_vocal_idle_01_ogg`* no pintinho | som do jogo (AnimalVoiceChickIdle) |
| modal | B · `Q.bloco` (barra): "PINTINHO → GALINHA: UNS 4 MESES E MEIO", amarelo; entra em "pintinho" e "meses" | prazo, com os dois bichos na cena |
| fato | ani-choca-sozinho, ani-pintinho-idade | 504 h até nascer; depois 126 dias × 1,05 a 1,125 = 132 a 141 dias |

```tomada
{"fala": "Fora do frio, o ovo fertilizado choca. Aí o pintinho leva uns quatro meses e meio para virar galinha.",
 "lugar": "cenario.fazenda:pintinhos",
 "hora": [9.1, 9.15],
 "acoes": [{"acao": "PetAnimal:chick", "de": 0, "alvo": "pintinho@40.4,29.6"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.chick", "animal.hen"],
 "bicho_acao": "animal.chick",
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "pintinho", "numeros": [], "nivel": "B"}, {"palavra": "meses", "numeros": ["4"], "nivel": "B"}],
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}, {"id": "objeto.cocho_agua", "onde": "44; 29", "estado": "cheio"}],
 "passagem": "semanas depois: os pintinhos nasceram",
 "sons": [{"id": "som.jogo_b42_animal_chick_vocal_idle_01_ogg", "causa": "o pintinho pia no cercado"}],
 "entra_de": "corte",
 "costas": false,
 "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "pintinho", "onde": "cena", "ve": "o pintinho que ele acaricia", "id": "animal.chick"}, {"palavra": "galinha", "onde": "cena", "ve": "a galinha adulta ao lado, para comparar o tamanho", "id": "animal.hen"}]},
 "termos": []}
```

### T9 · fecho · a regra inteira
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: para nascer pintinho, ponha o galo antes do ovo e deixe o ovo longe da geladeira. | resumo |
| lugar | `cenario.fazenda`*, cercado das galinhas, cocho de água (44; 29) | tratar das galinhas |
| luz | 9 h 18 → 9 h 24; exterior; verão; luz clara, levemente fria; sol já mais alto | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.bucketwood` na direita | balde com água |
| animação | `animacao.s_idlepour_bucket` | enche o cocho |
| animais | `animal.rooster` (42; 28,4), `animal.hen` (42,6; 30,4) | galo junto das galinhas: a regra em cena |
| objetos | `objeto.cocho_agua` (44; 29, enchendo); `objeto.bucketwood` (mão direita, com água); `objeto.galinheiro`* (37; 26, porta aberta) | rotina da criação |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | aberto, do alto, o cercado inteiro | tudo junto |
| transição | corte: foi buscar água | ação nova |
| duração | 6,5 s (17 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.itens_e_comida_pz_getwater_wav`* na água caindo no cocho | água; conferir o som do jogo na montagem |
| modal | B · `Q.bloco` (lista): "GALO ANTES DO OVO ✓ · LONGE DA GELADEIRA ✓", verde; entra em "galo" e "geladeira" | para salvar |
| fato | ani-ovo-na-hora, ani-ovo-frio | as duas causas de não nascer |

```tomada
{"fala": "Resumindo: para nascer pintinho, ponha o galo antes do ovo e deixe o ovo longe da geladeira.",
 "lugar": "cenario.fazenda:cocho_agua",
 "hora": [9.3, 9.4],
 "acoes": [{"acao": "Pour:bucket", "de": 0, "alvo": "cocho_agua@44.5,29.5"}],
 "maos_inicio": {"R": "objeto.bucketwood", "L": null},
 "quem": ["S", "animal.rooster", "animal.hen"],
 "camera": {"tipo": "alto", "excecao": "vista do alto: cercado inteiro"},
 "modais": [{"palavra": "galo", "numeros": [], "nivel": "B"}, {"palavra": "geladeira", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.cocho_agua", "onde": "44; 29", "estado": "enchendo"}, {"id": "objeto.bucketwood", "onde": "mão direita", "estado": "com água"}, {"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}],
 "sons": [{"id": "pz_getwater", "causa": "água cai no cocho"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "galo", "onde": "cena", "ve": "o galo junto das galinhas", "id": "animal.rooster"}, {"palavra": "geladeira", "onde": "modal", "ve": "LONGE DA GELADEIRA ✓"}]},
 "termos": []}
```

### T10 · fecho · pergunta e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Quantos pintinhos você já gelou? Manda pra quem guarda todo ovo. | comentário e envio |
| lugar | `cenario.fazenda`*, cercado das galinhas, perto da porteira (40; 32) | cercado inteiro atrás |
| luz | 9 h 30 → 9 h 33; exterior; verão; luz clara, levemente fria; sol já mais alto | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | livre para acenar |
| animação | `animacao.s_emotewavehi` | despedida de frente |
| animais | `animal.chick` (41; 30,6), `animal.hen` (42; 30,2) | a família formada |
| objetos | `objeto.porteira_ferro`* (39; 33, fechada); `objeto.galinheiro`* (37; 26, porta aberta); `objeto.cocho_agua` (44; 29, cheio) | lugar completo |
| chão | terra batida e palha do cercado | piso do mapa |
| câmera | médio nele e sobe até o cercado inteiro | último plano sobe (G6) |
| transição | corte: largou o balde fora de quadro | mão livre |
| duração | 4,2 s (11 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: só o ambiente | fim limpo |
| modal | sem modal: pergunta e envio | a pergunta fica com a voz |
| fato | nenhum: chamada final | não afirma regra do jogo |

```tomada
{"fala": "Quantos pintinhos você já gelou? Manda pra quem guarda todo ovo.",
 "lugar": "cenario.fazenda:porteira",
 "hora": [9.5, 9.55],
 "acoes": [{"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.chick", "animal.hen"],
 "camera": {"tipo": "sobe", "excecao": "fim no alto (G6)"},
 "modais": [],
 "sem_modal": "pergunta e envio",
 "objetos": [{"id": "objeto.porteira_ferro", "onde": "39; 33", "estado": "fechada"}, {"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.cocho_agua", "onde": "44; 29", "estado": "cheio"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": "nenhum: pergunta e envio; a regra já foi recapitulada na T9",
 "termos": []}
```

## Voz (ElevenLabs)
Gerar só com o ok do Bruno. Um parágrafo por degrau.

[curioso] Esse ovo ia virar pintinho em vinte e um dias. Um lugar da sua casa acaba com isso em minutos.

[calmo] Primeiro, o básico: a galinha bota ovo mesmo sem galo.
Só que ovo sem galo é comida. Para nascer pintinho, ele precisa sair fertilizado.

[direto] Agora, o galo: um cruzamento vale por catorze dias; todo ovo dessa galinha sai fertilizado.
O ovo que já estava no chão não muda. Galo que chega depois não resolve.

[surpreso] Agora, o segredo: ninguém precisa chocar. O ovo conta os dias sozinho, no ninho, no chão, até no seu bolso.

[sério] O que apaga tudo é o frio: na geladeira ligada, o ovo deixa de ser fertilizado em minutos.
Tirou de volta? Não adianta: virou ovo de comer.
Fora do frio, o ovo fertilizado choca. Aí o pintinho leva uns quatro meses e meio para virar galinha.

[confiante] Resumindo: para nascer pintinho, ponha o galo antes do ovo e deixe o ovo longe da geladeira.
Quantos pintinhos você já gelou? Manda pra quem guarda todo ovo.

## Ideias para outros vídeos
- Galinheiro aberto à noite: o predador que o jogo não mostra.
- Pintinho nascido no bolso: o que fazer com ele.
- Família em círculo: o que o parentesco faz com a criação.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Kit: não há reação de susto; T6 usa `decepcao`, que existe. Se o susto entrar no kit, trocar o tipo em `reacoes`.
- Mapa: há um peru (43; 31) no cercado das galinhas; tirar no episódio (um cercado por espécie). Há mato dentro da cozinha (`d_plants_1_7` em 14,67; 2,46), colado na geladeira: esconder em T6 e T7.
- A geladeira do catálogo é uma caixa com sprite, sem porta aberta: o ovo some na mão junto da porta fechada, como no jogo.
- `objeto.lamp` no balcão da cozinha (11,6; 2) é colocada pelo episódio; conferir a distância de até 3 m do personagem.
- Importados do jogo em 22/12, a revisar na Central: pintinho (`som.jogo_b42_animal_chick_vocal_idle_01_ogg`), galinha ciscando (`som.jogo_b42_animal_chicken_foley_idle_peck_01_ogg`), pegar ovos (`som.jogo_b42_player_farming_grab_eggs_start_01_ogg`) e geladeira abrindo (`som.jogo_b42_object_container_fridge_door_open_01_ogg`).
- Aprovação pendente dos itens com `*`.
