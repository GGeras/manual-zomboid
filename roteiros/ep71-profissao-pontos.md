---
ep: 71
tema: Criação: profissão e pontos (Alfaiate, Mecânico, Soldador)
responsavel: bruno
status: validado
nicho: Mecânica e veículos
estacao: outono
build: B42.22
fatos: [criacao-pontos-v2, criacao-saldo-negativo, perso-profissao-pontos, prof-soldador, prof-mecanico, traco-sem-soldagem, traco-costureiro, cost-tempo-nivel, xp-nivel-4-total, barr-custo-metal]
luz: manhã no ferro-velho (9 h 00 → 10 h 36), exterior; sol a leste, luz quase neutra da tabela, sem fonte do jogo acesa
acao: um ofício por profissão; assinatura `Lua:ISBarricadeAction` com metal (`animacao.s_blowtorch`), com `SewingCloth` e `VehicleWorkOnTire`
destaque: nível A em T0 (+2 verde × −4 vermelho) e T7 (Soldagem só com profissão, prata); o resto B/C
variacoes: objeto.w_blowtorch, objeto.wrench, objeto.needle, veiculo.car_taxi
tomadas: aguardando — revisor-roteiro SEM ACHADO em 22/12 (11 tomadas, T0–T10); falta conferir_roteiro.py, que roda com o cfg
---

# EP71 — A profissão que cobra mais pode valer mais · ROTEIRO v1

**Gancho:** "O Alfaiate dá dois pontos, o Soldador cobra quatro, e os dois começam com habilidade quatro. Qual vale mais?"
**Virada (capa):** Soldagem nenhum traço dá: na criação, só a profissão.
**Regra prática:** escolha a profissão pela habilidade que você mais vai usar: Mecânico pra carro, Soldador pra metal, Alfaiate pra ter pontos extras.
**Voz:** 168 palavras, cerca de 75 s com as pausas.

## Por que este ângulo
- **EP13 já disse** (fica fora): a tela, Veterano, Lenhador, Profissão Personalizada, Atlético, Fumante, Surdo.
- **EP60 já disse** (fica fora): bônus inicial de XP (×0,25 e ×1). Aqui não entra nem como número.
- **EP61** trata da XP por nível; aqui só o total até o nível 4, como medida do atalho.
- **Novo:** nenhum traço dá Soldagem; Costura, sim.
- Três profissões, cada uma com lugar, clipe e item próprios. Sem lista.

## Curva de retenção
| trecho | o que segura |
|---|---|
| T0 | dois preços opostos, mesma habilidade, pergunta aberta |
| T1–T2 | profissão, traço e saldo, já com as ferramentas do miolo à vista |
| T3–T5 | três cenas, três ações, a mesma ficha para comparar |
| T6–T7 | virada: Costura tem dois caminhos, Soldagem só um |
| T8 | quanto o nível pronto vale |
| T9–T10 | uma escolha por estilo e a pergunta |

## Falas na escada
| fala | degrau | texto |
|---|---|---|
| 0 | gancho | O Alfaiate dá dois pontos, o Soldador cobra quatro, e os dois começam com habilidade quatro. Qual vale mais? |
| 1 | fácil | Primeiro, o básico: profissão é o trabalho antigo do personagem, com habilidade pronta. Ela dá ou cobra pontos. |
| 2 | fácil | Traço é qualidade ou defeito: qualidade gasta ponto, defeito devolve. Com saldo negativo, o jogo não começa. |
| 3 | médio | Agora veja cada uma. O Alfaiate traz Costura quatro, a habilidade de remendar roupa, e remenda mais rápido. |
| 4 | médio | O Mecânico cobra quatro, mexe em carro com Mecânica quatro e entende dos três tipos. |
| 5 | médio | O Soldador também cobra quatro, mas traz Soldagem, o trabalho em metal, e trinta e seis receitas. |
| 6 | extra | Só que o preço engana: Costura também vem de traço. |
| 7 | extra | Já Soldagem, nenhum traço dá: na criação, só a profissão. |
| 8 | extra | E nível quatro pronto pula mil duzentos e setenta e cinco de XP, a experiência que sobe habilidade. |
| 9 | fecho | Resumindo: escolha Mecânico pra carro, Soldador pra metal, ou Alfaiate pra ter pontos extras. |
| 10 | fecho | Qual profissão você escolhe? Manda pra quem sempre cria o mesmo personagem. |

## Decupagem
### T0 · gancho · mesmo nível, preço oposto
| campo | decisão | motivo |
|---|---|---|
| fala | O Alfaiate dá dois pontos, o Soldador cobra quatro, e os dois começam com habilidade quatro. Qual vale mais? | número na primeira palavra e pergunta aberta até a T7 |
| lugar | `cenario.ferroVelho`*, ponto 2: caixa de ferramentas no corredor de carcaças, 26.6,17.7 | os itens dos dois ofícios e o ferro-velho no 1º quadro |
| luz | 9 h 00; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | vazia → pega `objeto.w_blowtorch` com a direita; esquerda livre | a esquerda faz o gesto da dúvida |
| animação | `animacao.s_lootlow` em "Soldador" → `animacao.s_emoteundecided` em "Qual" | pega o maçarico no nome do ofício; a dúvida é gesto do jogo |
| animais | `animal.rat-white` do mapa (g91), parado ao fundo, sem ação | já está no mapa e entra no quadro deste ponto |
| objetos | `objeto.toolbox_ground`; `objeto.needle` na tampa da caixa; `objeto.w_blowtorch`; `veiculo.car_suvcrash_front`; `veiculo.car_van_burnt`; `objeto.wrench`; `objeto.thread`; `objeto.metalsheetsmall` | agulha do Alfaiate e maçarico do Soldador lado a lado |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | alto do corredor e desce até o médio nas mãos | lugar antes do assunto (C5) |
| transição | corte (da abertura) | lugar novo |
| duração | 7,7 s | 19 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: sem som aprovado de pegar ferramenta | não inventar |
| modal | A · `Q.bloco` "ALFAIATE +2 / SOLDADOR −4 · HABILIDADE 4 NOS DOIS" em "dois pontos" | duas contas lado a lado |
| fato | perso-profissao-pontos, prof-soldador | +2 e −4; nível 4 nas duas |

```tomada
{"fala": "O Alfaiate dá dois pontos, o Soldador cobra quatro, e os dois começam com habilidade quatro. Qual vale mais?", "lugar": "cenario.ferroVelho:ponto 2", "hora": [9.0, 9.05], "acoes": [{"acao": "Loot:low", "palavra": "Soldador", "alvo": "macarico@27.1,17.3", "pega": {"item": "objeto.w_blowtorch", "mao": "R"}}, {"acao": "Emote:undecided", "palavra": "Qual", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "dois pontos", "numeros": ["2", "4"], "nivel": "A"}], "objetos": [{"id": "objeto.toolbox_ground", "onde": "26.6,17.2"}, {"id": "objeto.needle", "onde": "tampa da caixa"}, {"id": "objeto.w_blowtorch", "onde": "27.1,17.3 → mão direita"}, {"id": "veiculo.car_suvcrash_front", "onde": "g49 do mapa"}, {"id": "veiculo.car_van_burnt", "onde": "g51 do mapa"}, {"id": "animal.rat-white", "onde": "g91 do mapa, 25.6,16.2, parado ao fundo"}, {"id": "objeto.wrench", "onde": "26.2,17.3"}, {"id": "objeto.thread", "onde": "tampa da caixa"}, {"id": "objeto.metalsheetsmall", "onde": "g63 do mapa, 26.4,16.4"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "abertura", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Alfaiate", "onde": "cena", "ve": "a agulha na tampa da caixa", "id": "objeto.needle"}, {"palavra": "Soldador", "onde": "cena", "ve": "ele pega o maçarico", "id": "objeto.w_blowtorch"}, {"palavra": "habilidade quatro", "onde": "modal", "ve": "os dois cartões, +2 e −4, com HABILIDADE 4 embaixo"}]}, "termos": []}
```

### T1 · fácil · o que é profissão
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: profissão é o trabalho antigo do personagem, com habilidade pronta. Ela dá ou cobra pontos. | explica o termo antes de usar |
| lugar | `cenario.ferroVelho`*, ponto 2: mesma caixa, 26.6,17.7 | as ferramentas são as habilidades |
| luz | 9 h 03; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_blowtorch` na direita → larga junto da caixa → vazia | libera a mão |
| animação | `animacao.s_lootlow` em "trabalho" → `animacao.s_emoteyes` em "pronta" | larga o maçarico e confirma |
| animais | `animal.rat-white` do mapa (g91), parado ao fundo, sem ação | já está no mapa e entra no quadro deste ponto |
| objetos | `objeto.toolbox_ground`; `objeto.wrench`; `objeto.needle`; `objeto.thread`; `objeto.w_blowtorch`; `veiculo.car_van_burnt`; `objeto.metalsheetsmall`; `veiculo.car_suvcrash_front` | as ferramentas dos três ofícios juntas |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | médio, três quartos | mãos e caixa no quadro |
| transição | mistura | da dúvida ao agachar |
| duração | 7,3 s | 18 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: só o ambiente | respiro |
| modal | B · `Q.bloco` "PROFISSÃO → HABILIDADE PRONTA" em "habilidade pronta" | define o termo |
| fato | criacao-pontos-v2 | profissão soma ou tira do saldo |

```tomada
{"fala": "Primeiro, o básico: profissão é o trabalho antigo do personagem, com habilidade pronta. Ela dá ou cobra pontos.", "lugar": "cenario.ferroVelho:ponto 2", "hora": [9.05, 9.1], "acoes": [{"acao": "Loot:low", "palavra": "trabalho", "alvo": "caixa@26.6,17.2", "larga": {"item": "objeto.w_blowtorch", "mao": "R", "onde": "junto da caixa, 27.1,17.3"}}, {"acao": "Emote:yes", "palavra": "pronta", "alvo": "camera"}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "habilidade pronta", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.toolbox_ground", "onde": "26.6,17.2"}, {"id": "objeto.wrench", "onde": "26.2,17.3"}, {"id": "objeto.thread", "onde": "tampa da caixa"}, {"id": "veiculo.car_van_burnt", "onde": "g51 do mapa"}, {"id": "objeto.needle", "onde": "tampa da caixa"}, {"id": "objeto.w_blowtorch", "onde": "mão direita → 27.1,17.3"}, {"id": "animal.rat-white", "onde": "g91 do mapa, 25.6,16.2, parado ao fundo"}, {"id": "objeto.metalsheetsmall", "onde": "g63 do mapa, 26.4,16.4"}, {"id": "veiculo.car_suvcrash_front", "onde": "g49 do mapa"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "T0.fim", "exemplo": {"tipo": "termo", "partes": [{"palavra": "trabalho antigo", "onde": "cena", "ve": "a chave, a agulha e o maçarico: a ferramenta de cada trabalho", "id": "objeto.wrench"}, {"palavra": "habilidade pronta", "onde": "modal", "ve": "PROFISSÃO → HABILIDADE PRONTA"}]}, "termos": []}
```

### T2 · fácil · o saldo
| campo | decisão | motivo |
|---|---|---|
| fala | Traço é qualidade ou defeito: qualidade gasta ponto, defeito devolve. Com saldo negativo, o jogo não começa. | explica traço e fecha a regra da conta |
| lugar | `cenario.ferroVelho`*, ponto 2: mesma caixa, 26.6,17.7 | continua a conversa |
| luz | 9 h 06; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | vazia: gesto livre | mão do emote |
| animação | `animacao.s_emoteyes` em "devolve" → `animacao.s_emoteno` em "não começa" | concorda e nega com gesto do jogo |
| animais | `animal.rat-white` do mapa (g91), parado ao fundo, sem ação | já está no mapa e entra no quadro deste ponto |
| objetos | `objeto.toolbox_ground`; `objeto.needle`; `objeto.wrench`; `objeto.blowtorchground`; `objeto.metalsheetsmall`; `veiculo.car_van_burnt` ao fundo; `objeto.thread`; `veiculo.car_suvcrash_front` | as ferramentas ficam onde ele largou |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | perto, de frente | a regra pede o rosto |
| transição | mistura | levanta da caixa e encara |
| duração | 6,9 s | 17 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: só o ambiente | respiro |
| modal | B · `Q.bloco` "QUALIDADE GASTA / DEFEITO DEVOLVE · SALDO ABAIXO DE 0 NÃO JOGA" em "qualidade gasta" | os dois lados; o saldo entra em "negativo" |
| fato | criacao-pontos-v2, criacao-saldo-negativo | botão de jogar desativado com saldo < 0 |

```tomada
{"fala": "Traço é qualidade ou defeito: qualidade gasta ponto, defeito devolve. Com saldo negativo, o jogo não começa.", "lugar": "cenario.ferroVelho:ponto 2", "hora": [9.1, 9.15], "acoes": [{"acao": "Emote:yes", "palavra": "devolve", "alvo": "camera"}, {"acao": "Emote:no", "palavra": "não começa", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "qualidade gasta", "numeros": ["0"], "nivel": "B"}], "objetos": [{"id": "objeto.toolbox_ground", "onde": "26.6,17.2"}, {"id": "veiculo.car_van_burnt", "onde": "g51 do mapa"}, {"id": "objeto.metalsheetsmall", "onde": "g63 do mapa"}, {"id": "objeto.needle", "onde": "tampa da caixa"}, {"id": "objeto.wrench", "onde": "26.2,17.3"}, {"id": "objeto.blowtorchground", "onde": "27.1,17.3"}, {"id": "animal.rat-white", "onde": "g91 do mapa, 25.6,16.2, parado ao fundo"}, {"id": "objeto.thread", "onde": "tampa da caixa"}, {"id": "veiculo.car_suvcrash_front", "onde": "g49 do mapa"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "0", "motivo": "negativo = abaixo de zero"}], "entra_de": "T1.fim", "exemplo": {"tipo": "termo", "partes": [{"palavra": "qualidade gasta", "onde": "modal", "ve": "cartão da qualidade, que gasta ponto"}, {"palavra": "defeito devolve", "onde": "modal", "ve": "cartão do defeito, que devolve ponto"}, {"palavra": "não começa", "onde": "animacao", "ve": "ele nega com a cabeça enquanto SALDO ABAIXO DE 0 entra"}]}, "termos": [{"termo": "traço", "explica": "Traço é qualidade ou defeito", "mostra": "modal"}]}
```

### T3 · médio · Alfaiate
| campo | decisão | motivo |
|---|---|---|
| fala | Agora veja cada uma. O Alfaiate traz Costura quatro, a habilidade de remendar roupa, e remenda mais rápido. | ponte para o miolo; ofício 1 |
| lugar | `cenario.ferroVelho`*, ponto 3: pátio norte, cascalho livre, 28.6,12.0 | canto limpo para roupa |
| luz | 9 h 24; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.needle` na direita; `objeto.rippedsheets` na esquerda | item do Alfaiate |
| animação | `animacao.s_sewing` | o clipe de costurar do jogo |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.jacketleather_ground`; `objeto.thread`; `objeto.scissors`; `objeto.metalsheet` | a bancada do costureiro improvisada na chapa |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | médio, três quartos | mãos e jaqueta no quadro |
| transição | corte: muda de ofício e de lugar | um lugar por profissão |
| duração | 7,3 s | 18 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: som ainda não importado (o jogo toca Sewing, `ISRepairClothing.lua:40`) | sem som inventado |
| modal | B · `Q.bloco` "ALFAIATE +2 PONTOS · COSTURA 4" em "Costura quatro" | ficha do ofício |
| fato | perso-profissao-pontos, cost-tempo-nivel | Costura 4; tempo do remendo cai 6 por nível |

```tomada
{"fala": "Agora veja cada uma. O Alfaiate traz Costura quatro, a habilidade de remendar roupa, e remenda mais rápido.", "lugar": "cenario.ferroVelho:ponto 3", "hora": [9.4, 9.45], "acoes": [{"acao": "SewingCloth", "alvo": "jaqueta@29.0,12.5"}], "maos_inicio": {"R": "objeto.needle", "L": "objeto.rippedsheets"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "Costura quatro", "numeros": ["2", "4"], "nivel": "B"}], "objetos": [{"id": "objeto.jacketleather_ground", "onde": "sobre a chapa, 29.0,12.5"}, {"id": "objeto.thread", "onde": "na chapa"}, {"id": "objeto.scissors", "onde": "na chapa"}, {"id": "objeto.metalsheet", "onde": "29.0,12.5, apoiada em dois pneus (`objeto.wheel`)"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "2", "motivo": "dito na T0"}], "entra_de": "corte", "exemplo": {"tipo": "termo", "partes": [{"palavra": "Costura quatro", "onde": "modal", "ve": "+2 PONTOS e COSTURA 4"}, {"palavra": "remendar roupa", "onde": "animacao", "ve": "a agulha passa no pano sobre a jaqueta"}]}, "termos": [{"termo": "Costura", "explica": "a habilidade de remendar roupa", "mostra": "objeto.jacketleather_ground"}]}
```

### T4 · médio · Mecânico
| campo | decisão | motivo |
|---|---|---|
| fala | O Mecânico cobra quatro, mexe em carro com Mecânica quatro e entende dos três tipos. | ofício 2, preço junto do que entrega |
| lugar | `cenario.ferroVelho`*, ponto 4: canto dianteiro do táxi (g59), 15.5,11.1 | roda e capô ao alcance, sem andar |
| luz | 9 h 42; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.wrench` na direita | item do Mecânico |
| animação | `animacao.s_makinglow` na roda dianteira → `animacao.s_making` no capô em "três" | roda e depois motor, clipes de carro do jogo |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `veiculo.car_taxi`; `objeto.lugwrench`; `objeto.wheel` | oficina de rua |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | alto, desce até a roda | outro plano, assunto baixo |
| transição | corte: muda de ofício e de lugar | ofício novo |
| duração | 6,2 s | 15 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.casa_e_construcao_player_building_wrench_start_01_ogg`* na chave ao encostar na roda | som com causa |
| modal | B · `Q.bloco` "MECÂNICO −4 PONTOS · MECÂNICA 4 / ENTENDE DE: POPULARES, PESADOS E ESPORTIVOS" em "Mecânica quatro" | a habilidade numa célula, os três tipos em outra, que entra em "três" |
| fato | prof-mecanico | Cost −4; Mecânica 4; 3 receitas de manutenção |

```tomada
{"fala": "O Mecânico cobra quatro, mexe em carro com Mecânica quatro e entende dos três tipos.", "lugar": "cenario.ferroVelho:ponto 4", "hora": [9.7, 9.75], "acoes": [{"acao": "VehicleWorkOnTire", "alvo": "roda dianteira do g59@15.5,10.2"}, {"acao": "VehicleWorkOnMid", "palavra": "três", "alvo": "capo do g59@15.9,10.1"}], "maos_inicio": {"R": "objeto.wrench", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": null}, "modais": [{"palavra": "Mecânica quatro", "numeros": ["4"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_taxi", "onde": "g59 do mapa"}, {"id": "objeto.lugwrench", "onde": "chão, 14.6,11.4"}, {"id": "objeto.wheel", "onde": "chão, 13.6,11.4"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "wrench_start_01", "causa": "objeto.wrench"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "termo", "partes": [{"palavra": "mexe", "onde": "animacao", "ve": "ele trabalha na roda do táxi"}, {"palavra": "carro", "onde": "cena", "ve": "o táxi inteiro ao lado dele", "id": "veiculo.car_taxi"}, {"palavra": "Mecânica quatro", "onde": "modal", "ve": "−4 PONTOS e MECÂNICA 4"}]}, "termos": [{"termo": "Mecânica", "explica": "mexe em carro com Mecânica", "mostra": "veiculo.car_taxi"}]}
```

### T5 · médio · Soldador
| campo | decisão | motivo |
|---|---|---|
| fala | O Soldador também cobra quatro, mas traz Soldagem, o trabalho em metal, e trinta e seis receitas. | ofício 3, o do gancho, com o termo explicado |
| lugar | `cenario.ferroVelho`*, ponto 5: porta do escritório (33,12), por fora, 33.5,12.7 | barricar com metal: trabalho de solda que o jogo faz sem máscara |
| luz | 10 h 00; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_blowtorch` na direita; `objeto.metalsheet` na esquerda | os dois itens que a ação do jogo exige na mão |
| animação | `animacao.s_blowtorch` | barricar a porta com Chapa de Aço: a ação do jogo com maçarico, sem Máscara de Solda |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.metalsheet`; `objeto.scrapmetal`; `objeto.toolbox_ground` | material de solda |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | perto, de perfil para a porta | mão, chama e chapa no quadro, sem ele tapar a ação |
| transição | corte: muda de ofício e de lugar | ofício novo |
| duração | 6,9 s | 17 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.jogo_b42_player_crafting_welding_loop_01_ogg`* no maçarico; `som.jogo_b42_player_crafting_welding_end_01_ogg`* quando ele afasta; `som.jogo_b42_object_barricade_metal_place_01_ogg`* na chapa ao terminar | som com causa |
| modal | B · `Q.bloco` "SOLDADOR −4 PONTOS · SOLDAGEM 4 · 36 RECEITAS QUE JÁ SABE" em "trinta e seis" | fecha as três fichas iguais |
| fato | prof-soldador, barr-custo-metal | −4; 36 receitas; a barricada de metal usa maçarico e Chapa de Aço |

```tomada
{"fala": "O Soldador também cobra quatro, mas traz Soldagem, o trabalho em metal, e trinta e seis receitas.", "lugar": "cenario.ferroVelho:ponto 5", "hora": [10.0, 10.05], "acoes": [{"acao": "Lua:ISBarricadeAction", "alvo": "porta@33.5,12.0", "larga": {"item": "objeto.metalsheet", "mao": "L", "onde": "porta"}}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": "objeto.metalsheet"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "trinta e seis", "numeros": ["4", "36"], "nivel": "B"}], "objetos": [{"id": "objeto.metalsheet", "onde": "mão esquerda → porta, 33.5,12.0"}, {"id": "objeto.scrapmetal", "onde": "chão, 32.4,13.0"}, {"id": "objeto.toolbox_ground", "onde": "chão, 34.6,12.9"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "welding_loop_01", "causa": "objeto.w_blowtorch"}, {"id": "welding_end_01", "causa": "objeto.w_blowtorch"}, {"id": "barricade_metal_place_01", "causa": "objeto.metalsheet"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "termo", "partes": [{"palavra": "Soldagem", "onde": "cena", "ve": "o maçarico na mão", "id": "objeto.w_blowtorch"}, {"palavra": "trabalho em metal", "onde": "animacao", "ve": "a chama prende a Chapa de Aço na porta"}, {"palavra": "trinta e seis", "onde": "modal", "ve": "36 RECEITAS QUE JÁ SABE"}]}, "termos": [{"termo": "Soldagem", "explica": "o trabalho em metal", "mostra": "objeto.w_blowtorch"}]}
```

### T6 · extra · o outro caminho
| campo | decisão | motivo |
|---|---|---|
| fala | Só que o preço engana: Costura também vem de traço. | abre a virada: o que o traço dá |
| lugar | `cenario.ferroVelho`*, ponto 6: fim do corredor, chapa de aço (g62), 31.6,16.6 | o metal do Soldador como prêmio |
| luz | 10 h 15; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_blowtorch` na direita | objeto-símbolo |
| animação | `animacao.s_walk` → `animacao.s_emoteyes` em "traço" | chega ao fim do corredor e concorda |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.metalsheet`; `objeto.wirestack`; `veiculo.car_smallcar02burnt`; `objeto.scrapmetal` | sucata em volta |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | alto, desce ao médio quando ele para | mostra o corredor e chega nele |
| transição | corte: chega andando ao fim do corredor | lugar novo para a virada |
| duração | 4,2 s | 10 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* no pé dele | para no "Soldagem" |
| modal | B · `Q.bloco` "COSTURA: TRAÇO OU PROFISSÃO" em "Costura" | 1º cartão; o 2º entra na T7 |
| fato | traco-costureiro | o traço Costureiro dá Costura 1 |

```tomada
{"fala": "Só que o preço engana: Costura também vem de traço.", "lugar": "cenario.ferroVelho:ponto 6", "hora": [10.25, 10.3], "acoes": [{"acao": "animacao.s_walk", "alvo": "chapa@31.6,16.6"}, {"acao": "Emote:yes", "palavra": "traço", "alvo": "camera"}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": null}, "modais": [{"palavra": "Costura", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.metalsheet", "onde": "g62 do mapa"}, {"id": "objeto.wirestack", "onde": "g64 do mapa"}, {"id": "veiculo.car_smallcar02burnt", "onde": "g55 do mapa"}, {"id": "objeto.scrapmetal", "onde": "chão, 31.3,17.2"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "footsteps_concrete_01", "causa": "S"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Costura", "onde": "modal", "ve": "COSTURA: TRAÇO OU PROFISSÃO"}, {"palavra": "traço", "onde": "animacao", "ve": "ele para e concorda com a cabeça"}]}, "termos": []}
```

### T7 · extra · VIRADA: Soldagem, nenhum traço dá
| campo | decisão | motivo |
|---|---|---|
| fala | Já Soldagem, nenhum traço dá: na criação, só a profissão. | a frase que se manda para o amigo; paga o gancho |
| lugar | `cenario.ferroVelho`*, ponto 6: fim do corredor, chapa de aço (g62), 31.6,16.6 | o metal do Soldador como prêmio |
| luz | 10 h 18; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_blowtorch` na direita | objeto-símbolo |
| animação | `animacao.s_emoteno` em "nenhum traço" | nega com a cabeça, o maçarico na mão |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.metalsheet`; `objeto.wirestack`; `veiculo.car_smallcar02burnt`; `objeto.scrapmetal` | sucata em volta |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | perto, no rosto e no maçarico | fecha na virada |
| transição | mistura | mesmo lugar, chega mais perto |
| duração | 4,2 s | 10 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: só o ambiente | a frase fica sozinha |
| modal | A · `Q.bloco` "COSTURA: TRAÇO OU PROFISSÃO / SOLDAGEM: SÓ PROFISSÃO" em "nenhum traço" | o 2º cartão fecha a comparação |
| fato | traco-sem-soldagem | nenhum traço dá Soldagem; na criação, só profissão |

```tomada
{"fala": "Já Soldagem, nenhum traço dá: na criação, só a profissão.", "lugar": "cenario.ferroVelho:ponto 6", "hora": [10.3, 10.35], "acoes": [{"acao": "Emote:no", "palavra": "nenhum traço", "alvo": "camera"}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "nenhum traço", "numeros": [], "nivel": "A"}], "objetos": [{"id": "objeto.metalsheet", "onde": "g62 do mapa"}, {"id": "objeto.wirestack", "onde": "g64 do mapa"}, {"id": "veiculo.car_smallcar02burnt", "onde": "g55 do mapa"}, {"id": "objeto.scrapmetal", "onde": "chão, 31.3,17.2"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "T6.fim", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Soldagem", "onde": "cena", "ve": "o maçarico na mão dele", "id": "objeto.w_blowtorch"}, {"palavra": "nenhum traço", "onde": "animacao", "ve": "ele nega com a cabeça; SOLDAGEM: SÓ PROFISSÃO entra junto"}]}, "termos": []}
```

### T8 · extra · o atalho em XP
| campo | decisão | motivo |
|---|---|---|
| fala | E nível quatro pronto pula mil duzentos e setenta e cinco de XP, a experiência que sobe habilidade. | mede o que o nível vale |
| lugar | `cenario.ferroVelho`*, ponto 6: ao lado da chapa, 31.6,16.6 | mesmo lugar |
| luz | 10 h 21; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_blowtorch` na direita; pega `objeto.scrapmetal` na esquerda | mostra o ganho |
| animação | `animacao.s_lootlow` em "pronto" → `animacao.s_emoteyes` em "XP" | pega a sucata e confirma |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.scrapmetal`; `objeto.metalsheet`; `objeto.wirestack`; `veiculo.car_smallcar02burnt` | continuidade |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | médio, de perfil | o agachar pede corpo inteiro |
| transição | mistura | do gesto ao agachar |
| duração | 7,3 s | 18 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: sem som de sucata aprovado | não inventar |
| modal | B · `Q.bloco` "NÍVEL 0 → 4 PULA 1.275 XP" em "mil duzentos" | conta que sobe até 1.275 (`Q.bloco` com `conta`) |
| fato | xp-nivel-4-total | 75 + 150 + 300 + 750 |

```tomada
{"fala": "E nível quatro pronto pula mil duzentos e setenta e cinco de XP, a experiência que sobe habilidade.", "lugar": "cenario.ferroVelho:ponto 6", "hora": [10.35, 10.4], "acoes": [{"acao": "Loot:low", "alvo": "sucata@31.3,17.2", "pega": {"item": "objeto.scrapmetal", "mao": "L"}, "palavra": "pronto"}, {"acao": "Emote:yes", "palavra": "XP", "alvo": "camera"}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "mil duzentos", "numeros": ["0", "4", "1275"], "nivel": "B"}], "objetos": [{"id": "objeto.scrapmetal", "onde": "chão, 31.3,17.2 → mão esquerda"}, {"id": "objeto.metalsheet", "onde": "g62 do mapa"}, {"id": "objeto.wirestack", "onde": "g64 do mapa"}, {"id": "veiculo.car_smallcar02burnt", "onde": "g55 do mapa"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "0", "motivo": "habilidade sem profissão nem traço começa no zero"}], "entra_de": "T7.fim", "exemplo": {"tipo": "numero", "partes": [{"palavra": "mil duzentos", "onde": "modal", "ve": "contador de 0 a 1.275 XP, do nível 0 ao 4"}]}, "termos": [{"termo": "XP", "explica": "a experiência que sobe habilidade", "mostra": "modal"}]}
```

### T9 · fecho · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: escolha Mecânico pra carro, Soldador pra metal, ou Alfaiate pra ter pontos extras. | uma escolha por estilo |
| lugar | `cenario.ferroVelho`*, ponto 2: de lado para a caixa, 26.0,17.8 | as três ferramentas na frente |
| luz | 10 h 33; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | vazia → `objeto.wrench` na direita | pega a ferramenta da primeira escolha |
| animação | `animacao.s_lootlow` → `animacao.s_thumbsup` | escolhe e aprova |
| animais | `animal.rat-white` do mapa (g91), parado ao fundo, sem ação | já está no mapa e entra no quadro deste ponto |
| objetos | `objeto.toolbox_ground`; `objeto.needle`; `objeto.blowtorchground`; `objeto.thread`; `objeto.metalsheetsmall`; `veiculo.car_van_burnt`; `veiculo.car_suvcrash_front`; `objeto.wrench` | agulha e maçarico seguem no chão |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | alto, desce ao médio nas três ferramentas | cada nome aponta para um item |
| transição | corte: volta à caixa | fecha onde a conta começou |
| duração | 5,8 s | 14 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: sem som aprovado de pegar | não inventar |
| modal | B · `Q.bloco` "CARRO: MECÂNICO / METAL: SOLDADOR / PONTOS EXTRAS: ALFAIATE" em "Mecânico" | cada cartão entra no seu nome |
| fato | prof-mecanico, prof-soldador, perso-profissao-pontos | resumo |

```tomada
{"fala": "Resumindo: escolha Mecânico pra carro, Soldador pra metal, ou Alfaiate pra ter pontos extras.", "lugar": "cenario.ferroVelho:ponto 2", "hora": [10.55, 10.6], "acoes": [{"acao": "Loot:low", "palavra": "carro", "alvo": "chave@26.2,17.3", "pega": {"item": "objeto.wrench", "mao": "R"}}, {"acao": "Emote:thumbsup", "palavra": "Alfaiate", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": null}, "modais": [{"palavra": "Mecânico", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.toolbox_ground", "onde": "26.6,17.2"}, {"id": "objeto.needle", "onde": "tampa da caixa"}, {"id": "objeto.blowtorchground", "onde": "27.1,17.3"}, {"id": "animal.rat-white", "onde": "g91 do mapa, 25.6,16.2, parado ao fundo"}, {"id": "objeto.thread", "onde": "tampa da caixa"}, {"id": "objeto.metalsheetsmall", "onde": "g63 do mapa, 26.4,16.4"}, {"id": "veiculo.car_van_burnt", "onde": "g51 do mapa"}, {"id": "veiculo.car_suvcrash_front", "onde": "g49 do mapa"}, {"id": "objeto.wrench", "onde": "26.2,17.3 → mão direita"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "recap", "partes": [{"palavra": "Mecânico", "onde": "cena", "ve": "ele pega a chave", "id": "objeto.wrench"}, {"palavra": "Soldador", "onde": "cena", "ve": "o maçarico no chão", "id": "objeto.blowtorchground"}, {"palavra": "Alfaiate", "onde": "cena", "ve": "a agulha na tampa da caixa", "id": "objeto.needle"}]}, "termos": []}
```

### T10 · fecho · pergunta
| campo | decisão | motivo |
|---|---|---|
| fala | Qual profissão você escolhe? Manda pra quem sempre cria o mesmo personagem. | comentário e envio |
| lugar | `cenario.ferroVelho`*, ponto 2: mesmo lugar, 26.0,17.8 | último plano segura |
| luz | 10 h 36; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.wrench` na direita | continua; acena com a esquerda se o clipe deixar |
| animação | `animacao.s_emotewavehi` | despedida (P14) |
| animais | `animal.rat-white` do mapa (g91), parado ao fundo, sem ação | já está no mapa e entra no quadro deste ponto |
| objetos | `objeto.toolbox_ground`; `objeto.needle`; `veiculo.car_van_burnt`; `objeto.thread`; `objeto.blowtorchground`; `objeto.metalsheetsmall`; `veiculo.car_suvcrash_front` | o corredor inteiro ao abrir |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | sobe e segura 1 s | fecho (G6) |
| transição | mistura | do polegar ao aceno |
| duração | 5,0 s | 12 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: só o ambiente | fecho limpo |
| modal | nenhum: pergunta sem dado | título com a pergunta |
| fato | nenhum: pergunta | sem dado novo |

```tomada
{"fala": "Qual profissão você escolhe? Manda pra quem sempre cria o mesmo personagem.", "lugar": "cenario.ferroVelho:ponto 2", "hora": [10.6, 10.65], "acoes": [{"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}], "maos_inicio": {"R": "objeto.wrench", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [], "sem_modal": "nenhum: pergunta sem dado", "objetos": [{"id": "objeto.toolbox_ground", "onde": "26.6,17.2"}, {"id": "objeto.needle", "onde": "tampa da caixa"}, {"id": "veiculo.car_van_burnt", "onde": "g51 do mapa"}, {"id": "animal.rat-white", "onde": "g91 do mapa, 25.6,16.2, parado ao fundo"}, {"id": "objeto.thread", "onde": "tampa da caixa"}, {"id": "objeto.blowtorchground", "onde": "27.1,17.3"}, {"id": "objeto.metalsheetsmall", "onde": "g63 do mapa, 26.4,16.4"}, {"id": "veiculo.car_suvcrash_front", "onde": "g49 do mapa"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "T9.fim", "exemplo": "nenhum: pergunta ao público, sem dado", "termos": []}
```

## Voz (ElevenLabs)
[curioso] O Alfaiate dá dois pontos, o Soldador cobra quatro, e os dois começam com habilidade quatro. Qual vale mais?

[calmo] Primeiro, o básico: profissão é o trabalho antigo do personagem, com habilidade pronta. Ela dá ou cobra pontos. Traço é qualidade ou defeito: qualidade gasta ponto, defeito devolve. Com saldo negativo, o jogo não começa.

[confiante] Agora veja cada uma. O Alfaiate traz Costura quatro, a habilidade de remendar roupa, e remenda mais rápido. O Mecânico cobra quatro, mexe em carro com Mecânica quatro e entende dos três tipos. O Soldador também cobra quatro, mas traz Soldagem, o trabalho em metal, e trinta e seis receitas.

[sério] Só que o preço engana: Costura também vem de traço. Já Soldagem, nenhum traço dá: na criação, só a profissão. E nível quatro pronto pula mil duzentos e setenta e cinco de XP, a experiência que sobe habilidade.

[confiante] Resumindo: escolha Mecânico pra carro, Soldador pra metal, ou Alfaiate pra ter pontos extras. [curioso] Qual profissão você escolhe? Manda pra quem sempre cria o mesmo personagem.

## Elenco do catálogo
Sem `*` = na lista `--aprovados`; `*` = não está.
| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.ferroVelho`* | não | lugar travado da pauta |
| veículo | `veiculo.car_taxi`, `veiculo.car_suvcrash_front`, `veiculo.car_van_burnt`, `veiculo.car_smallcar02burnt` | sim | o carro do Mecânico; o corredor de carcaças |
| objeto | `objeto.w_blowtorch`, `objeto.blowtorchground`, `objeto.wrench`, `objeto.needle`, `objeto.thread`, `objeto.rippedsheets` | sim | um item por ofício |
| objeto | `objeto.jacketleather_ground`, `objeto.scissors`, `objeto.toolbox_ground`, `objeto.lugwrench`, `objeto.wheel`, `objeto.scrapmetal`, `objeto.metalsheet`, `objeto.metalsheetsmall`, `objeto.wirestack` | sim | apoio de cena |
| móvel | nenhum | — | tudo a céu aberto |
| animação | `animacao.s_blowtorch`, `animacao.s_sewing`, `animacao.s_makinglow`, `animacao.s_making`, `animacao.s_lootlow`, `animacao.s_walk` | sim | ofícios |
| animação | `animacao.s_emoteundecided`, `animacao.s_emoteyes`, `animacao.s_emoteno`, `animacao.s_thumbsup`, `animacao.s_emotewavehi` | sim | reações |
| bicho | `animal.rat-white` | sim | vida do lugar (g91) |
| efeito | nenhum | — | só a chama do próprio clipe do maçarico |
| som | `som.jogo_b42_player_crafting_welding_loop_01_ogg`*, `som.jogo_b42_player_crafting_welding_end_01_ogg`*, `som.jogo_b42_object_barricade_metal_place_01_ogg`*, `som.casa_e_construcao_player_building_wrench_start_01_ogg`*, `som.personagem_pz_footsteps_concrete_01_wav`* | não | maçarico, chapa, chave, passo |

## Identidade
- **Paleta:** prata e ferrugem, folha seca de outono.
- **Luz:** sol de meio da manhã, sem fonte.
- **Câmera:** corredor de carcaças visto do alto; perto só na mão que solda.
- **Ação:** três ofícios, um lugar cada.
- **Objeto-símbolo:** o Maçarico de Solda (`objeto.w_blowtorch`).
- **Acessório:** a caixa de ferramentas com os três itens.
- **Diferente do vizinho:** o EP72 é noite de inverno com zumbi; aqui não há zumbi nem perigo.

## Modais
| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | dois pontos | `Q.bloco` 2 células + frase | ALFAIATE +2, SOLDADOR −4, HABILIDADE 4 NOS DOIS | `profession_tailor`, `profession_metalworker` | verde × vermelho | A |
| 1 | habilidade pronta | `Q.bloco` com → | PROFISSÃO → HABILIDADE PRONTA | `profession_mechanic`, `Item_Wrench` | prata | B |
| 2 | qualidade gasta | `Q.bloco` 2 células + frase | QUALIDADE GASTA, DEFEITO DEVOLVE, SALDO ABAIXO DE 0 NÃO JOGA | `trait_artisan`, `trait_allthumbs` | vermelho × verde | B |
| 3 | Costura quatro | `Q.bloco` | +2 PONTOS, COSTURA 4 | `profession_tailor`, `Item_Needle` | verde | B |
| 4 | Mecânica quatro | `Q.bloco` | célula 1: −4 PONTOS, MECÂNICA 4; célula 2 (em "três"): ENTENDE DE POPULARES, PESADOS E ESPORTIVOS | `profession_mechanic`, `Item_Wrench` | vermelho | B |
| 5 | trinta e seis | `Q.bloco` | −4 PONTOS, SOLDAGEM 4, 36 RECEITAS QUE JÁ SABE | `profession_metalworker`, `Item_BlowTorch` | vermelho | B |
| 6 | Costura | `Q.bloco` 1 célula | COSTURA: TRAÇO OU PROFISSÃO | `Item_Needle` | prata | B |
| 7 | nenhum traço | `Q.bloco` 2 células | COSTURA: TRAÇO OU PROFISSÃO; SOLDAGEM: SÓ PROFISSÃO | `Item_Needle`, `Item_BlowTorch` | prata | A |
| 8 | mil duzentos | `Q.bloco` com `conta` (de 0 até 1275) | NÍVEL 0 → 4 PULA 1.275 XP | `profession_metalworker` | verde | B |
| 9 | Mecânico | `Q.bloco` com `lista`: cada linha no seu nome | CARRO, METAL, PONTOS EXTRAS | os três `profession_*` | prata | B |

## Capa
- **Título:** NENHUM TRAÇO / DÁ SOLDAGEM
- **Pose:** `animacao.s_blowtorch` de perfil, diante da porta do escritório com a chapa.
- **Na mão:** Maçarico de Solda (`objeto.w_blowtorch`).
- **Ícones:** `profession_metalworker`, `profession_tailor`. **Chip:** −4 PONTOS.
- **Grupo:** DESTINO `#FF8FA3` (proposta, aguarda ok do Jose), posição do centro (`□■□`), dados de seis lados na linha-base.

## Textos por rede
**Instagram:** O Alfaiate dá 2 pontos, o Soldador cobra 4, e os dois começam com habilidade 4. Qual vale mais?
▪ Qualidade gasta ponto, defeito devolve
▪ Mecânico: Mecânica 4 e os três tipos de carro
▪ Soldador: Soldagem 4 e 36 receitas de metal
▪ Nenhum traço dá Soldagem: na criação, só a profissão
Qual profissão você escolhe? Salva e manda pra quem joga com você. Canal de fã, não oficial.

**TikTok:** Começando no Zomboid? Tem habilidade que nenhum traço dá. Qual profissão você escolhe?

**YouTube (título):** Como escolher a profissão para começar: pontos e habilidades (B42)

## Ideias para outros vídeos
- Ferreiro: a profissão de produção que cobra 6 e traz 81 receitas.
- Traço que repete receita de profissão: Costureiro e Mecânico Amador valem o preço?
- Alfaiate + Costureiro: começar com Costura 5.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- **Máscara de Solda, resolvido:** desmontar carcaça exige a máscara, então a ação do Soldador virou barricar a porta com Chapa de Aço. O jogo faz isso com maçarico e sem máscara (`barr-custo-metal`; a isenção da máscara está em `barr-ordem`, que a fala não cita).
- Ocultar os zumbis g113–g117 e o sobrevivente g118 do mapa. Pontos escolhidos pelo mapa, sem conferência na tela.
- `cenario.ferroVelho`* e os sons ainda sem aprovação na lista do catálogo.
