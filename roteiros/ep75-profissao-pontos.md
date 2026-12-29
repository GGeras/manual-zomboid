---
ep: 75
tema: Criação: profissão e pontos (Alfaiate, Mecânico, Soldador)
responsavel: bruno
status: validado
nicho: Mecânica e veículos
build: B42.22
fatos: [criacao-pontos-v2, criacao-saldo-negativo, perso-profissao-pontos, prof-soldador, prof-mecanico, traco-sem-soldagem, traco-costureiro, cost-tempo-nivel, barr-custo-metal]
gancho_tipo: perda
serie: Antes que seja tarde
proximo: Apocalipse ou Surto, o que muda no jogo
luz: manhã de outono no ferro-velho (9 h 00 → 9 h 36), exterior; só o sol, sem fonte do jogo acesa
estacao: outono
acao: soldar a porta que treme (`Lua:ISBarricadeAction`), costurar (`SewingCloth`) e mexer no táxi (`VehicleWorkOnTire`)
destaque: nível A na T0 (+2 verde × −4 vermelho) e na T6 (SOLDAGEM: SÓ PROFISSÃO, prata); o resto B
variacoes: objeto.w_blowtorch, objeto.wrench, objeto.needle, veiculo.car_taxi
tomadas: aprovadas 27/12 (revisor)
---

# EP75 — Nenhum traço dá Soldagem · ROTEIRO v2

**Gancho:** "Começar sabendo soldar custa quatro pontos. O Alfaiate dá dois."
**Virada (capa):** Soldagem nenhum traço dá: na criação, só a profissão.
**Regra prática:** escolha a profissão pelo uso e pague quatro pontos só se precisar.
**Convite:** "Segue o Manual: no próximo, Apocalipse ou Surto, o que muda no jogo."
**Duração:** 174 palavras ÷ 2,5 = 72.8 s de voz, 12 tomadas. Virada em 59% do texto ("nenhum traço"); convite em 66%.

## Por que este ângulo
- **EP13 já disse** (fica fora): a tela, Veterano, Lenhador, Profissão Personalizada, Atlético, Fumante, Surdo (aqui só em nota lateral).
- **EP60 já disse** (fica fora): bônus inicial de XP.
- **Novo:** nenhum traço dá Soldagem; Costura, sim.

## Ganchos testados
Notas de 0 a 5 por coluna, máximo 25. Os 5 melhores de 8.

| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | verdade | soma |
|---|---|---|---|---|---|---|---|---|
| 1 | **Começar sabendo soldar custa quatro pontos.** | perda | 5 | 5 | 5 | 5 | 5 | **25** |
| 1b | O Soldador custa quatro pontos. O Alfaiate dá dois. Os dois começam no nível quatro. | contradicao | 4 | 5 | 4 | 5 | 5 | 23 |
| 2 | Alfaiate dá pontos, Soldador tira. Os dois começam fortes. | contradicao | 5 | 5 | 3 | 4 | 4 | 21 |
| 3 | Essa habilidade nenhum traço te dá. | misterio | 4 | 4 | 4 | 5 | 4 | 21 |
| 4 | Quatro pontos a menos para soldar uma porta? | perda | 5 | 4 | 5 | 3 | 4 | 21 |
| 5 | Costurar ou soldar: só um dá para pegar com traço. | comparacao | 4 | 5 | 3 | 4 | 4 | 20 |

28/12: o 1 trocado a pedido do Klistro (ganchos fracos); o 1b é o anterior.

Abaixo do corte: "Você criou o personagem sem saber soldar" (18), "Não gaste pontos antes de ver isto" (16), "A profissão mais cara nem sempre é a pior" (17).

## Curva de retenção
| s | T | o que prende |
|---|---|---|
| 0 | T0 | a porta batendo e o preço de começar sabendo soldar |
| 7,6 | T1 | o que é profissão |
| 17,2 | T2 | traço: o que gasta e o que devolve |
| 22,8 | T3 | Alfaiate: o que entrega |
| 30,0 | T4 | Soldador: metal na porta |
| 38,4 | T5 | re-gancho "só que": Costura tem outro caminho |
| 43,2 | T6 | **virada:** nenhum traço dá Soldagem |
| 48,0 | T7 | convite logo depois do susto |
| 53,2 | T8 | o mesmo preço, carro e um zumbi chegando |
| 60,0 | T9 | a Soldagem pequena do Mecânico |
| 64,8 | T10 | regra no imperativo |
| 69,2 | T11 | pergunta; o quadro volta ao 1º |

## Textos por rede
Título do YouTube: `Alfaiate ou Soldador no Project Zomboid? (B42)`

```json
"redes": {
  "proximo": "Apocalipse ou Surto, o que muda no jogo",
  "fixado": "Você pagaria 4 pontos para começar com Soldagem 4?",
  "playlist": "Antes que seja tarde",
  "relacionado": "EP74, arranhão, corte e mordida (anterior da série)",
  "instagram": {
    "abre": "Project Zomboid: nenhum traço dá Soldagem. Na criação, só a profissão.",
    "envio": "Manda pra quem gasta pontos sem olhar a habilidade.",
    "hashtags": ["jogosdesobrevivencia", "projectzomboidbuild42"]
  },
  "tiktok": {
    "busca": "Project Zomboid: qual profissão escolher para começar?",
    "hashtags": ["jogosdesobrevivencia", "projectzomboidbuild42"]
  }
}
```

```json
{
  "titulo": "Alfaiate ou Soldador no Project Zomboid? (B42)",
  "sem_sufixo": true,
  "pergunta": "Você pagaria 4 pontos para começar com Soldagem 4?",
  "youtube": {
    "resumo": "Como escolher a profissão no Project Zomboid: pontos e habilidades de Alfaiate, Soldador e Mecânico, e qual habilidade nenhum traço dá na criação do personagem.",
    "tags": ["profissão project zomboid", "melhor profissão project zomboid", "soldador project zomboid", "alfaiate project zomboid", "mecânico project zomboid", "como criar personagem project zomboid", "traços project zomboid", "project zomboid build 42"],
    "hashtags": ["jogosdesobrevivencia", "projectzomboidbuild42"]
  }
}
```

**Pontos (legenda):**
▪ Alfaiate: +2 pontos e Costura 4
▪ Soldador: −4 pontos e Soldagem 4
▪ Mecânico: −4 pontos, Mecânica 4 e Soldagem 1
▪ Nenhum traço dá Soldagem

## Capa
- **Título (2 linhas):** NENHUM TRAÇO / DÁ SOLDAGEM
- **Pose:** de perfil, maçarico e chapa na porta que treme, rosto de susto. **Ícones:** `profession_metalworker`, `profession_tailor`. **Chip:** −4 PONTOS. Grupo DESTINO.

## Cenário
- Fundo: chapa e carcaças do ferro-velho, parede do escritório com as duas portas.
- Meio: porta da frente (gancho e loop), porta lateral, caixa de ferramentas, bancada de chapa sobre pneus, chapa de aço do corredor, táxi.
- Frente: pneus e sucata na borda do quadro, sem tapar mão nem porta.
- Chão: cascalho com óleo, capim seco, folhas de outono, sucata largada.
- Paredes: portas e reboco gasto do escritório; chapa metálica do cercado.
- Fora: estrada e árvores de outono além do portão.
- Vivo: rato branco, porta que treme (zumbi preso no escritório, fora da vista) e um zumbi de gari na T8.
- Surpresa: urso de pelúcia sujo sobre um pneu junto da caixa (`objeto.toybear`); a fala não cita.
- Não entra: zumbis g113 a g117 e o sobrevivente g118 do mapa.

## Decupagem
### T0 · gancho · a porta batendo
| campo | decisão | motivo |
|---|---|---|
| fala | Começar sabendo soldar custa quatro pontos. O Alfaiate dá dois. | voz |
| lugar | `cenario.ferroVelho`*, porta da frente do escritório, 33.5,12.7, por fora | o problema acontece no 1º quadro: a porta treme e ele segura a chapa |
| luz | 9 h 00; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | `objeto.w_blowtorch` na direita; `objeto.metalsheet` na esquerda, já encostada na porta | os dois itens da barricada de metal |
| animação | `animacao.s_blowtorch`, com recuo do corpo a cada pancada | solda e se assusta |
| animais | `animal.rat-white` foge rente à parede | vida do lugar |
| objetos | `objeto.metalsheet`; `objeto.w_blowtorch`; `objeto.scrapmetal`; `objeto.toolbox_ground` | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | perto, de três quartos, mão, rosto e porta grandes no quadro 0 | o 1º quadro já é o problema; é o enquadramento que o fim repete |
| transição | início do vídeo, sem abertura | voz em até 0,4 s |
| duração | 4,4 s | 11 palavras ÷ 2,5 |
| som | `som.portas_e_janelas_thump1_wav`* porta; `som.jogo_b42_player_crafting_welding_loop_01_ogg`* maçarico | som com causa |
| modal | A · `Q.bloco` "SOLDAR: −4 PONTOS · ALFAIATE +2" | entra na palavra do bloco |
| gancho visual | até 1,5 s: a porta leva a pancada, a chapa salta e ele segura no corpo (em "custa"); quadro 0 de perto (h ≤ 4,8) e a câmera fecha ≥ 10% no estalo |
| fato | perso-profissao-pontos, prof-soldador | info-validada |
| linha do tempo | quadro 0: porta tremendo, chama acesa, ele encolhe o ombro. A cada pancada recua um palmo e volta. A modal entra em "quatro pontos" e completa em "dá dois" | o que o olho vê |

```tomada
{"fala": "Começar sabendo soldar custa quatro pontos. O Alfaiate dá dois.", "lugar": "cenario.ferroVelho:porta da frente do escritório", "hora": [9.0, 9.04], "acoes": [{"acao": "animacao.s_blowtorch", "alvo": "porta@33.5,12.0"}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": "objeto.metalsheet"}, "quem": ["S"], "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "dá dois", "numeros": ["2", "4"], "nivel": "A"}], "objetos": [{"id": "objeto.metalsheet", "onde": "mão esquerda, encostada na porta da frente do escritório"}, {"id": "objeto.w_blowtorch", "onde": "mão direita"}, {"id": "objeto.scrapmetal", "onde": "chão, 32.4,13.0"}, {"id": "objeto.toolbox_ground", "onde": "chão, 34.6,12.9"}, {"id": "animal.rat-white", "onde": "beira da parede, ao fundo"}], "sons": [{"id": "thump1", "causa": "porta treme"}, {"id": "welding_loop_01", "causa": "objeto.w_blowtorch"}], "entra_de": "abertura", "notas": {"titulo": "TAMBÉM DÁ PONTOS", "palavra": "Alfaiate", "itens": [{"icone": "profession_burgerflipper", "rotulo": "Chapista", "valor": "+2", "fato": "perso-profissao-pontos"}, {"icone": "profession_unemployed", "rotulo": "Os outros que dão", "valor": "só três ao todo", "fato": "perso-profissao-pontos"}]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "soldar", "onde": "cena", "ve": "o maçarico na mão, soldando a porta", "id": "objeto.w_blowtorch"}, {"palavra": "Alfaiate", "onde": "modal", "ve": "ALFAIATE +2"}]}, "termos": [], "bicho_acao": null, "costas": false, "fontes": [], "primeiro_plano": null, "passagem": null, "derivados": [], "gancho_visual": {"muda": "a porta leva a pancada, a chapa salta e ele segura no corpo", "palavra": "custa"}, "luz": "; maçarico no chão apagado"}
```

### T1 · fácil · o que é profissão
| campo | decisão | motivo |
|---|---|---|
| fala | Ao criar o personagem, você tem um saldo de pontos. Escolha a profissão, o trabalho antigo dele. Ela traz habilidade pronta. | voz |
| lugar | `cenario.ferroVelho`*, caixa de ferramentas, 26.6,17.7 | uma ferramenta por trabalho |
| luz | 9 h 02; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | pega `objeto.wrench` na direita | a ferramenta é o trabalho antigo |
| animação | `animacao.s_walk` → `animacao.s_lootmid` | chega e pega a ferramenta |
| animais | `animal.rat-white` parado ao fundo | vida do lugar |
| objetos | `objeto.toolbox_ground`; `objeto.needle`; `objeto.blowtorchground`; `objeto.wrench`; `objeto.wheel`; `objeto.toybear` (urso sujo sobre o pneu, surpresa) | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | médio, três quartos, acompanha a chegada | mãos e caixa |
| transição | corte: sai da porta para a caixa | começa a explicação |
| duração | 9,6 s | 24 palavras ÷ 2,5 |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* passos | som com causa |
| modal | B · `Q.bloco` "PROFISSÃO → HABILIDADE PRONTA" | entra na palavra do bloco |
| fato | criacao-pontos-v2 | info-validada |
| linha do tempo | chega à caixa em "básico"; agulha, maçarico e chave à vista em "profissão"; pega a chave em "trabalho"; levanta em "habilidade" | o que o olho vê |

```tomada
{"fala": "Ao criar o personagem, você tem um saldo de pontos. Escolha a profissão, o trabalho antigo dele. Ela traz habilidade pronta.", "lugar": "cenario.ferroVelho:caixa de ferramentas", "hora": [9.04, 9.09], "acoes": [{"acao": "animacao.s_walk", "alvo": "caixa@26.6,17.2"}, {"acao": "animacao.s_lootmid", "alvo": "chave@26.2,17.3", "palavra": "trabalho", "pega": {"item": "objeto.wrench", "mao": "R"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "habilidade pronta", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.toolbox_ground", "onde": "26.6,17.2"}, {"id": "objeto.needle", "onde": "tampa da caixa"}, {"id": "objeto.blowtorchground", "onde": "27.1,17.3"}, {"id": "objeto.wrench", "onde": "26.2,17.3 → mão direita"}, {"id": "objeto.wheel", "onde": "chão, junto da caixa"}, {"id": "objeto.toybear", "onde": "sobre o pneu junto da caixa"}, {"id": "animal.rat-white", "onde": "25.6,16.2, ao fundo"}], "sons": [{"id": "footsteps_concrete_01", "causa": "S"}], "entra_de": "corte", "notas": {"titulo": "NA CRIAÇÃO", "palavra": "personagem", "itens": [{"icone": "profession_unemployed", "rotulo": "Profissão Personalizada", "valor": "+8, sem bônus", "fato": "perso-profissao-pontos"}, {"icone": "profession_veteran", "rotulo": "Veterano", "valor": "−8", "fato": "perso-profissao-pontos"}]}, "exemplo": {"tipo": "termo", "partes": [{"palavra": "trabalho antigo", "onde": "cena", "ve": "a chave, a agulha e o maçarico: a ferramenta de cada trabalho", "id": "objeto.wrench"}, {"palavra": "habilidade pronta", "onde": "modal", "ve": "PROFISSÃO → HABILIDADE PRONTA"}]}, "termos": [{"termo": "profissão", "explica": "o trabalho antigo dele", "mostra": "objeto.wrench"}], "bicho_acao": null, "costas": false, "fontes": [{"id": "blowtorchground", "apagada": "maçarico desligado, no chão"}], "primeiro_plano": null, "passagem": null, "derivados": [], "luz": "; maçarico no chão apagado"}
```

### T2 · fácil · traços
| campo | decisão | motivo |
|---|---|---|
| fala | Já os traços são qualidades e defeitos. Qualidade gasta ponto do saldo, defeito devolve. | voz |
| lugar | `cenario.ferroVelho`*, caixa de ferramentas, 26.6,17.7 | continua a conversa |
| luz | 9 h 05; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | `objeto.wrench` na direita → larga na caixa; esquerda vazia | libera a mão |
| animação | `animacao.s_lootmid` | pousa a ferramenta enquanto explica |
| animais | `animal.rat-white` atravessa o fundo | vida do lugar |
| objetos | `objeto.toolbox_ground`; `objeto.wrench`; `objeto.needle` | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | perto, de perfil | mãos e rosto |
| transição | mistura | mesma caixa, plano mais perto |
| duração | 5,6 s | 14 palavras ÷ 2,5 |
| som | nenhum: sem som aprovado de pousar ferramenta | som com causa |
| modal | B · `Q.bloco` "QUALIDADE GASTA · DEFEITO DEVOLVE" | entra na palavra do bloco |
| fato | criacao-saldo-negativo | info-validada |
| linha do tempo | agacha em "traços", pousa a chave em "Qualidade", levanta e encara em "devolve" | o que o olho vê |

```tomada
{"fala": "Já os traços são qualidades e defeitos. Qualidade gasta ponto do saldo, defeito devolve.", "lugar": "cenario.ferroVelho:caixa de ferramentas", "hora": [9.09, 9.14], "acoes": [{"acao": "animacao.s_lootmid", "alvo": "caixa@26.6,17.2", "palavra": "Qualidade", "larga": {"item": "objeto.wrench", "mao": "R", "onde": "chão, ao lado da caixa"}}], "maos_inicio": {"R": "objeto.wrench", "L": null}, "quem": ["S"], "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "Qualidade gasta", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.toolbox_ground", "onde": "26.6,17.2"}, {"id": "objeto.wrench", "onde": "mão → chão, ao lado da caixa"}, {"id": "objeto.needle", "onde": "tampa da caixa"}, {"id": "animal.rat-white", "onde": "25.6,16.2, ao fundo"}, {"id": "objeto.blowtorchground", "onde": "ao fundo, do lugar"}, {"id": "objeto.toybear", "onde": "ao fundo, do lugar"}, {"id": "objeto.wheel", "onde": "ao fundo, do lugar"}], "sons": [], "entra_de": "T1.fim", "notas": {"titulo": "REGRA DO SALDO", "palavra": "defeitos", "itens": [{"icone": "trait_allthumbs", "rotulo": "Saldo abaixo de zero", "valor": "não continua", "fato": "criacao-saldo-negativo"}, {"icone": "trait_artisan", "rotulo": "Saldo zero ou mais", "valor": "continua", "fato": "criacao-saldo-negativo"}]}, "exemplo": {"tipo": "termo", "partes": [{"palavra": "Qualidade gasta", "onde": "modal", "ve": "a qualidade tira ponto do saldo"}, {"palavra": "defeito devolve", "onde": "modal", "ve": "o defeito soma ponto no saldo"}]}, "termos": [{"termo": "traço", "explica": "os traços são qualidades e defeitos", "mostra": "modal"}], "bicho_acao": null, "costas": false, "fontes": [{"id": "blowtorchground", "apagada": "maçarico desligado, no chão"}], "primeiro_plano": null, "passagem": null, "derivados": [], "luz": "; maçarico no chão apagado"}
```

### T3 · médio · Alfaiate
| campo | decisão | motivo |
|---|---|---|
| fala | O Alfaiate traz Costura quatro, a habilidade de remendar roupa. E os dois pontos dele entram no saldo. | voz |
| lugar | `cenario.ferroVelho`*, bancada de chapa sobre pneus no pátio norte, 29.0,12.5 | canto limpo para roupa |
| luz | 9 h 08; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | `objeto.needle` na direita; pega `objeto.rippedsheets` na esquerda | os itens do ofício |
| animação | `animacao.s_lootmid` → `SewingCloth` | pega o pano e costura |
| animais | nenhum: foco na mão | nada disputa o olho |
| objetos | `objeto.metalsheet`; `objeto.jacketleather_ground`; `objeto.thread`; `objeto.scissors`; `objeto.rippedsheets`; `objeto.needle` | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | médio, três quartos | mãos e jaqueta |
| transição | corte: muda de ofício e de lugar | um lugar por profissão |
| duração | 7,2 s | 18 palavras ÷ 2,5 |
| som | nenhum: som de costura ainda não importado | som com causa |
| modal | B · `Q.bloco` "COSTURA 4 · +2 PONTOS" | entra na palavra do bloco |
| fato | perso-profissao-pontos, cost-tempo-nivel | info-validada |
| linha do tempo | pega o pano em "Alfaiate", primeiro ponto em "Costura", puxa a linha em "remendar", ajeita a jaqueta em "saldo" | o que o olho vê |

```tomada
{"fala": "O Alfaiate traz Costura quatro, a habilidade de remendar roupa. E os dois pontos dele entram no saldo.", "lugar": "cenario.ferroVelho:bancada de chapa sobre pneus no pátio norte", "hora": [9.14, 9.19], "acoes": [{"acao": "animacao.s_lootmid", "alvo": "pano@29.0,12.5", "palavra": "Alfaiate", "pega": {"item": "objeto.rippedsheets", "mao": "L"}}, {"acao": "SewingCloth", "alvo": "jaqueta@29.0,12.5", "palavra": "Costura"}], "maos_inicio": {"R": "objeto.needle", "L": null}, "quem": ["S"], "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "Costura quatro", "numeros": ["4"], "nivel": "B"}], "objetos": [{"id": "objeto.metalsheet", "onde": "29.0,12.5, sobre dois pneus"}, {"id": "objeto.jacketleather_ground", "onde": "sobre a chapa"}, {"id": "objeto.thread", "onde": "na chapa"}, {"id": "objeto.scissors", "onde": "na chapa"}, {"id": "objeto.rippedsheets", "onde": "chapa → mão esquerda"}, {"id": "objeto.needle", "onde": "mão direita"}, {"id": "objeto.wheel", "onde": "ao fundo, do lugar"}], "sons": [], "entra_de": "corte", "notas": {"titulo": "TEMPO DO REMENDO", "palavra": "remendar", "itens": [{"icone": "Item_Needle", "rotulo": "Cada nível de Costura", "valor": "remendo mais rápido", "fato": "cost-tempo-nivel"}, {"icone": "Item_Needle", "rotulo": "No nível 4", "valor": "16% menos tempo", "fato": "cost-tempo-nivel"}]}, "exemplo": {"tipo": "termo", "partes": [{"palavra": "Costura quatro", "onde": "modal", "ve": "COSTURA 4"}, {"palavra": "remendar roupa", "onde": "animacao", "ve": "a agulha passa na jaqueta"}, {"palavra": "dois pontos", "onde": "modal", "ve": "+2 PONTOS"}]}, "termos": [{"termo": "Costura", "explica": "a habilidade de remendar roupa", "mostra": "objeto.jacketleather_ground"}], "bicho_acao": null, "costas": false, "fontes": [], "primeiro_plano": null, "passagem": null, "derivados": [{"numero": "16", "motivo": "remendo no nível 4: 126 contra 150 no nível 0"}], "luz": "; maçarico no chão apagado"}
```

### T4 · médio · Soldador
| campo | decisão | motivo |
|---|---|---|
| fala | O Soldador traz Soldagem quatro, o trabalho em metal. Um exemplo é barricar porta, ou seja, reforçar com Chapa de Aço. | voz |
| lugar | `cenario.ferroVelho`*, segunda porta do escritório, 35.5,12.0, por fora | barricar do começo ao fim, sem gastar a porta do gancho |
| luz | 9 h 11; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | `objeto.w_blowtorch` na direita; `objeto.metalsheet` na esquerda | o que a barricada pede |
| animação | `Lua:ISBarricadeAction` | a ação do jogo para prender a chapa |
| animais | nenhum: foco na mão | nada disputa o olho |
| objetos | `objeto.metalsheet`; `objeto.w_blowtorch`; `objeto.scrapmetal` | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | perto, de perfil para a porta | mão, chama e chapa sem ele tapar |
| transição | corte: muda de ofício e de lugar | ofício novo |
| duração | 8,4 s | 21 palavras ÷ 2,5 |
| som | `som.jogo_b42_player_crafting_welding_loop_01_ogg`* maçarico; `som.jogo_b42_object_barricade_metal_place_01_ogg`* chapa | som com causa |
| modal | B · `Q.bloco` "SOLDAGEM 4 · METAL" | entra na palavra do bloco |
| fato | prof-soldador, barr-custo-metal | info-validada |
| linha do tempo | encosta a chapa em "Soldador", chama no canto de cima em "Soldagem", desce em "metal", fecha em "Chapa de Aço" | o que o olho vê |

```tomada
{"fala": "O Soldador traz Soldagem quatro, o trabalho em metal. Um exemplo é barricar porta, ou seja, reforçar com Chapa de Aço.", "lugar": "cenario.ferroVelho:porta lateral do escritório", "hora": [9.19, 9.24], "acoes": [{"acao": "Lua:ISBarricadeAction", "alvo": "porta lateral@35.5,12.0", "palavra": "Soldador", "larga": {"item": "objeto.metalsheet", "mao": "L", "onde": "porta lateral"}}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": "objeto.metalsheet"}, "quem": ["S"], "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "Soldagem quatro", "numeros": ["4"], "nivel": "B"}], "objetos": [{"id": "objeto.metalsheet", "onde": "mão esquerda → porta lateral"}, {"id": "objeto.w_blowtorch", "onde": "mão direita"}, {"id": "objeto.scrapmetal", "onde": "chão, ao pé da porta"}], "sons": [{"id": "welding_loop_01", "causa": "objeto.w_blowtorch"}, {"id": "barricade_metal_place_01", "causa": "objeto.metalsheet"}], "entra_de": "corte", "notas": {"titulo": "SOLDADOR", "palavra": "metal", "itens": [{"icone": "profession_metalworker", "rotulo": "Receitas que já sabe", "valor": "36", "fato": "prof-soldador"}, {"icone": "Item_MetalBar", "rotulo": "Barras de metal pedem", "valor": "3 Haste de Aço", "fato": "barr-custo-metal"}]}, "exemplo": {"tipo": "termo", "partes": [{"palavra": "Soldagem", "onde": "cena", "ve": "o maçarico na mão", "id": "objeto.w_blowtorch"}, {"palavra": "barricar porta", "onde": "animacao", "ve": "a chapa é presa na porta"}]}, "termos": [{"termo": "Soldagem", "explica": "o trabalho em metal", "mostra": "objeto.w_blowtorch"}], "bicho_acao": null, "costas": false, "fontes": [], "primeiro_plano": null, "passagem": null, "derivados": [], "luz": "; maçarico no chão apagado"}
```

### T5 · extra · o outro caminho
| campo | decisão | motivo |
|---|---|---|
| fala | Só que Costura tem outro caminho: o traço Costureiro dá Costura um. | voz |
| lugar | `cenario.ferroVelho`*, fim do corredor, junto da chapa de aço, 31.6,16.6 | a virada em outro canto |
| luz | 9 h 14; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | `objeto.needle` na direita; `objeto.rippedsheets` na esquerda | o traço também costura |
| animação | `animacao.s_walk` → `SewingCloth` | chega costurando |
| animais | nenhum: foco na mão | nada disputa o olho |
| objetos | `objeto.needle`; `objeto.rippedsheets`; `objeto.metalsheet`; `objeto.wirestack` | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | alto, desce ao médio quando ele para | mostra o corredor e chega nele |
| transição | corte: volta à costura em outro lugar | re-gancho |
| duração | 4,8 s | 12 palavras ÷ 2,5 |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* passos | som com causa |
| modal | B · `Q.bloco` "TRAÇO COSTUREIRO → COSTURA 1" | entra na palavra do bloco |
| fato | traco-costureiro | info-validada |
| linha do tempo | entra andando em "Só que", para em "caminho", primeiro ponto em "Costureiro" | o que o olho vê |

```tomada
{"fala": "Só que Costura tem outro caminho: o traço Costureiro dá Costura um.", "lugar": "cenario.ferroVelho:fim do corredor", "hora": [9.24, 9.29], "acoes": [{"acao": "animacao.s_walk", "alvo": "chapa@31.6,16.6"}, {"acao": "SewingCloth", "alvo": "pano na mão", "palavra": "Costureiro"}], "maos_inicio": {"R": "objeto.needle", "L": "objeto.rippedsheets"}, "quem": ["S"], "camera": {"tipo": "alto-desce", "excecao": null}, "modais": [{"palavra": "Costureiro", "numeros": ["1"], "nivel": "B"}], "objetos": [{"id": "objeto.needle", "onde": "mão direita"}, {"id": "objeto.rippedsheets", "onde": "mão esquerda"}, {"id": "objeto.metalsheet", "onde": "chapa do corredor"}, {"id": "objeto.wirestack", "onde": "ao lado da chapa"}, {"id": "objeto.wheel", "onde": "ao fundo, do lugar"}, {"id": "objeto.scrapmetal", "onde": "ao fundo, do lugar"}, {"id": "objeto.blowtorchground", "onde": "ao fundo, do lugar"}], "sons": [{"id": "footsteps_concrete_01", "causa": "S"}], "entra_de": "corte", "notas": {"titulo": "COSTUREIRO", "palavra": "traço", "itens": [{"icone": "Item_Needle", "rotulo": "Custa", "valor": "4 pontos", "fato": "traco-costureiro"}, {"icone": "profession_tailor", "rotulo": "Somado ao Alfaiate", "valor": "Costura 5", "fato": "traco-costureiro"}]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "traço", "onde": "animacao", "ve": "ele costura: a habilidade que o traço dá"}, {"palavra": "Costura um", "onde": "modal", "ve": "COSTUREIRO → COSTURA 1"}]}, "termos": [], "bicho_acao": null, "costas": false, "fontes": [{"id": "blowtorchground", "apagada": "maçarico desligado, no chão"}], "primeiro_plano": null, "passagem": null, "derivados": [], "luz": "; maçarico no chão apagado"}
```

### T6 · extra · VIRADA
| campo | decisão | motivo |
|---|---|---|
| fala | Já Soldagem, nenhum traço dá. Na criação, ela só vem de profissão. | voz |
| lugar | `cenario.ferroVelho`*, fim do corredor, 31.6,16.6 | o metal do Soldador |
| luz | 9 h 17; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | larga `objeto.rippedsheets` e `objeto.needle`; pega `objeto.w_blowtorch` na direita | troca a costura pela ferramenta do ofício |
| animação | `animacao.s_lootmid` → `animacao.s_emoteno` → `animacao.s_forage` | larga o pano, nega e troca a agulha pelo maçarico |
| animais | `animal.rat-white` cruza o corredor | vida do lugar |
| objetos | `objeto.blowtorchground`; `objeto.metalsheet`; `objeto.wirestack` | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | perto, de frente para o rosto e o maçarico | a frase que a pessoa conta |
| transição | mistura | mesmo lugar, larga a costura |
| duração | 4,8 s | 12 palavras ÷ 2,5 |
| som | nenhum: silêncio para a virada | som com causa |
| modal | A · `Q.bloco` "COSTURA: TRAÇO OU PROFISSÃO / SOLDAGEM: SÓ PROFISSÃO" | entra na palavra do bloco |
| fato | traco-sem-soldagem | info-validada |
| linha do tempo | larga o pano na chapa em "Já", nega em "nenhum traço", agacha, larga a agulha e pega o maçarico em "profissão" | o que o olho vê |

```tomada
{"fala": "Já Soldagem, nenhum traço dá. Na criação, ela só vem de profissão.", "lugar": "cenario.ferroVelho:fim do corredor", "hora": [9.29, 9.34], "acoes": [{"acao": "animacao.s_lootmid", "alvo": "chapa@31.6,16.6", "palavra": "Já", "larga": {"item": "objeto.rippedsheets", "mao": "L", "onde": "chapa do corredor"}}, {"acao": "animacao.s_emoteno", "alvo": "camera", "palavra": "nenhum"}, {"acao": "animacao.s_forage", "alvo": "macarico@31.6,17.3", "palavra": "profissão", "larga": {"item": "objeto.needle", "mao": "R", "onde": "chapa do corredor"}, "pega": {"item": "objeto.w_blowtorch", "mao": "R"}}], "maos_inicio": {"R": "objeto.needle", "L": "objeto.rippedsheets"}, "quem": ["S"], "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "nenhum traço", "numeros": [], "nivel": "A"}], "objetos": [{"id": "objeto.blowtorchground", "onde": "31.6,17.3"}, {"id": "objeto.w_blowtorch", "onde": "chão → mão direita"}, {"id": "objeto.metalsheet", "onde": "chapa do corredor"}, {"id": "objeto.wirestack", "onde": "ao lado"}, {"id": "objeto.needle", "onde": "mão direita → chapa"}, {"id": "objeto.rippedsheets", "onde": "mão esquerda → chapa"}, {"id": "animal.rat-white", "onde": "corredor"}, {"id": "objeto.wheel", "onde": "ao fundo, do lugar"}, {"id": "objeto.scrapmetal", "onde": "ao fundo, do lugar"}], "sons": [], "entra_de": "corte", "notas": {"titulo": "BARRICADA DE METAL", "palavra": "Soldagem", "itens": [{"icone": "Item_BlowTorch", "rotulo": "Cada barricada", "valor": "gasta 1 uso", "fato": "barr-custo-metal"}, {"icone": "Item_SheetMetal", "rotulo": "Chapa de metal pede", "valor": "1 Chapa de Aço", "fato": "barr-custo-metal"}]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Soldagem", "onde": "cena", "ve": "o maçarico, ferramenta do ofício", "id": "objeto.w_blowtorch"}, {"palavra": "nenhum traço", "onde": "modal", "ve": "SOLDAGEM: SÓ PROFISSÃO"}]}, "termos": [], "bicho_acao": null, "costas": false, "fontes": [{"id": "blowtorchground", "apagada": "maçarico desligado, no chão"}], "primeiro_plano": null, "passagem": null, "derivados": [], "luz": "; maçarico no chão apagado"}
```

### T7 · convite
| campo | decisão | motivo |
|---|---|---|
| fala | Segue o Manual: no próximo, Apocalipse ou Surto, o que muda no jogo. | voz |
| lugar | `cenario.ferroVelho`*, corredor, 31.6,16.6 | logo depois da virada |
| luz | 9 h 20; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | `objeto.w_blowtorch` na direita | continua com o maçarico |
| animação | `animacao.s_walk` | já sai andando para a solução |
| animais | nenhum: o rato já saiu | foco no convite |
| objetos | `objeto.metalsheet`; `objeto.wirestack`; `objeto.scrapmetal` | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | segue, de lado, médio | ação continua |
| transição | mistura | sai do lugar da virada |
| duração | 5,2 s | 13 palavras ÷ 2,5 |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* passos | som com causa |
| modal | B · `Q.bloco` "ANTES QUE SEJA TARDE · APOCALIPSE OU SURTO?" | entra na palavra do bloco |
| fato | nenhum: convite | info-validada |
| linha do tempo | anda rumo à porta do escritório; a modal do próximo entra em "Segue" | o que o olho vê |

```tomada
{"fala": "Segue o Manual: no próximo, Apocalipse ou Surto, o que muda no jogo.", "lugar": "cenario.ferroVelho:corredor", "hora": [9.34, 9.39], "acoes": [{"acao": "animacao.s_walk", "alvo": "escritorio@33.5,13.0"}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": null}, "quem": ["S"], "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "Segue", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.w_blowtorch", "onde": "mão direita"}, {"id": "objeto.metalsheet", "onde": "chapa do corredor"}, {"id": "objeto.wirestack", "onde": "ao lado"}, {"id": "objeto.scrapmetal", "onde": "chão, 31.3,17.2"}, {"id": "objeto.wheel", "onde": "ao fundo, do lugar"}, {"id": "objeto.needle", "onde": "ao fundo, do lugar"}, {"id": "objeto.rippedsheets", "onde": "ao fundo, do lugar"}], "sons": [{"id": "footsteps_concrete_01", "causa": "S"}], "entra_de": "corte: anda até outro ponto", "notas": {"titulo": "VETERANO COMEÇA COM", "palavra": "Segue", "itens": [{"icone": "profession_veteran", "rotulo": "Pontaria", "valor": "nível 2", "fato": "criacao-pontos-v2"}, {"icone": "Item_Pistol", "rotulo": "Recarga", "valor": "nível 2", "fato": "criacao-pontos-v2"}]}, "exemplo": "nenhum: convite, sem dado de jogo", "termos": [], "bicho_acao": null, "costas": false, "fontes": [], "primeiro_plano": null, "passagem": null, "derivados": [], "luz": "; maçarico no chão apagado"}
```

### T8 · solução · Soldador ou Mecânico
| campo | decisão | motivo |
|---|---|---|
| fala | Para Soldagem alta, escolha o Soldador. O Mecânico custa o mesmo, mas traz Mecânica quatro, para carro. | voz |
| lugar | `cenario.ferroVelho`*, roda dianteira do táxi, 15.5,11.1 | o ofício do Mecânico com o carro |
| luz | 9 h 23; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | `objeto.w_blowtorch` na direita; larga e pega `objeto.wrench` | a ferramenta acompanha o nome falado |
| animação | `animacao.s_blowtorch` → `VehicleWorkOnTire` → `animacao.s_attack1h2` | solda, depois mexe na roda e se defende |
| animais | nenhum: foco na ação | nada disputa o olho |
| objetos | `veiculo.car_taxi`; `objeto.w_blowtorch`; `objeto.metalsheetsmall`; `objeto.wrench`; `objeto.lugwrench`; `objeto.wheel` | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | alto, desce até a roda | roda, golpe e rosto |
| transição | corte: muda de ofício e de lugar | solução depois do convite |
| duração | 6,8 s | 17 palavras ÷ 2,5 |
| som | `som.casa_e_construcao_player_building_wrench_start_01_ogg`* roda; `jogo:WrenchHit` chave no zumbi | som com causa |
| modal | B · `Q.bloco` "SOLDADOR: SOLDAGEM / MECÂNICO −4 · MECÂNICA 4" | entra na palavra do bloco |
| fato | prof-mecanico | info-validada |
| linha do tempo | maçarico numa chapa em "Soldador"; em "Mecânico" pousa o maçarico, pega a chave e aperta a roda; acerta o zumbi que chega em "custa"; volta à roda em "carro" | o que o olho vê |

```tomada
{"fala": "Para Soldagem alta, escolha o Soldador. O Mecânico custa o mesmo, mas traz Mecânica quatro, para carro.", "lugar": "cenario.ferroVelho:roda dianteira do táxi", "hora": [9.39, 9.44], "acoes": [{"acao": "animacao.s_blowtorch", "alvo": "chapa@15.2,11.4", "palavra": "Soldador"}, {"acao": "VehicleWorkOnTire", "alvo": "roda@15.5,10.2", "palavra": "Mecânico", "larga": {"item": "objeto.w_blowtorch", "mao": "R", "onde": "chão, ao lado da roda"}, "pega": {"item": "objeto.wrench", "mao": "R"}}, {"acao": "animacao.s_attack1h2", "alvo": "zumbi.traje_sanitation_m", "palavra": "custa"}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": null}, "quem": ["S", "zumbi.traje_sanitation_m"], "camera": {"tipo": "alto-desce", "excecao": null}, "modais": [{"palavra": "Mecânica quatro", "numeros": ["4"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_taxi", "onde": "g59 do mapa"}, {"id": "objeto.w_blowtorch", "onde": "mão direita → chão"}, {"id": "objeto.metalsheetsmall", "onde": "chão, 15.2,11.4"}, {"id": "objeto.wrench", "onde": "chão, 15.0,11.0 → mão direita"}, {"id": "objeto.lugwrench", "onde": "chão, 14.6,11.4"}, {"id": "objeto.wheel", "onde": "chão, 13.6,11.4"}, {"id": "zumbi.traje_sanitation_m", "onde": "chega andando pelo portão até 17.0,10.8 (clipe z_walk) e cai de costas no golpe (z_staggerbackfall)"}, {"id": "objeto.blowtorchground", "onde": "chão, ao lado da roda"}], "sons": [{"id": "welding_loop_01", "causa": "objeto.w_blowtorch"}, {"id": "wrench_start_01", "causa": "objeto.wrench"}, {"id": "jogo:WrenchHit", "causa": "chave no zumbi"}], "entra_de": "corte", "notas": {"titulo": "TAMBÉM CUSTAM MUITO", "palavra": "Soldador", "itens": [{"icone": "profession_blacksmith", "rotulo": "Ferreiro", "valor": "−6", "fato": "perso-profissao-pontos"}, {"icone": "profession_burglar", "rotulo": "Ladrão", "valor": "−6", "fato": "perso-profissao-pontos"}]}, "exemplo": {"tipo": "termo", "partes": [{"palavra": "Mecânica quatro", "onde": "modal", "ve": "MECÂNICA 4"}, {"palavra": "carro", "onde": "cena", "ve": "o táxi que ele conserta", "id": "veiculo.car_taxi"}]}, "termos": [{"termo": "Mecânica", "explica": "traz Mecânica quatro, para carro", "mostra": "veiculo.car_taxi"}], "bicho_acao": null, "costas": false, "fontes": [{"id": "blowtorchground", "apagada": "maçarico desligado, no chão"}], "primeiro_plano": null, "passagem": null, "derivados": [], "luz": "; maçarico no chão apagado"}
```

### T9 · solução · o Soldagem do Mecânico
| campo | decisão | motivo |
|---|---|---|
| fala | Ele também começa com Soldagem um, bem abaixo do quatro do Soldador. | voz |
| lugar | `cenario.ferroVelho`*, capô do táxi, 15.9,10.1 | o mesmo carro, outra parte |
| luz | 9 h 26; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | `objeto.wrench` na direita | segue no serviço |
| animação | `VehicleWorkOnMid` | mexe no motor |
| animais | nenhum: foco na ação | nada disputa o olho |
| objetos | `veiculo.car_taxi`; `objeto.wrench`; `objeto.wheel` | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | perto, de perfil no capô | mãos e motor |
| transição | mistura | mesmo carro |
| duração | 4,8 s | 12 palavras ÷ 2,5 |
| som | `som.casa_e_construcao_player_building_wrench_start_01_ogg`* capô | som com causa |
| modal | B · `Q.bloco` lados, dois cartões: "MECÂNICO · SOLDAGEM 1" e "SOLDADOR · SOLDAGEM 4" | entra na palavra do bloco |
| fato | traco-sem-soldagem | info-validada |
| linha do tempo | vai ao capô em "Ele", aperta em "Soldagem um", olha a porta do escritório em "Soldador" | o que o olho vê |

```tomada
{"fala": "Ele também começa com Soldagem um, bem abaixo do quatro do Soldador.", "lugar": "cenario.ferroVelho:capô do táxi", "hora": [9.44, 9.49], "acoes": [{"acao": "VehicleWorkOnMid", "alvo": "capo@15.9,10.1", "palavra": "Ele"}], "maos_inicio": {"R": "objeto.wrench", "L": null}, "quem": ["S"], "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "Soldagem um", "numeros": ["1", "4"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_taxi", "onde": "g59 do mapa"}, {"id": "objeto.wrench", "onde": "mão direita"}, {"id": "objeto.wheel", "onde": "chão, 13.6,11.4"}], "sons": [{"id": "wrench_start_01", "causa": "objeto.wrench"}], "entra_de": "corte: anda até outro ponto do táxi", "notas": {"titulo": "MECÂNICO JÁ SABE", "palavra": "começa", "itens": [{"icone": "profession_mechanic", "rotulo": "Manutenção de veículos", "valor": "populares e pesados", "fato": "prof-mecanico"}, {"icone": "Item_Wrench", "rotulo": "E também", "valor": "esportivos", "fato": "prof-mecanico"}]}, "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "Soldagem um", "onde": "modal", "ve": "MECÂNICO: SOLDAGEM 1"}, {"palavra": "quatro", "onde": "modal", "ve": "SOLDADOR: SOLDAGEM 4"}]}, "termos": [], "bicho_acao": null, "costas": false, "fontes": [], "primeiro_plano": null, "passagem": null, "derivados": [], "luz": "; maçarico no chão apagado"}
```

### T10 · fecho · regra
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: escolha pelo uso e pague quatro pontos só se precisar. | voz |
| lugar | `cenario.ferroVelho`*, porta da frente do escritório, 33.5,12.7 | volta ao lugar do gancho |
| luz | 9 h 29; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | pega `objeto.w_blowtorch` na direita e `objeto.metalsheet` na esquerda | refaz o quadro 0 |
| animação | `animacao.s_forage` → `animacao.s_lootmid` | pega as duas coisas e encosta a chapa |
| animais | `animal.rat-white` parado à parede | vida do lugar |
| objetos | `objeto.metalsheet`; `objeto.blowtorchground`; `objeto.toolbox_ground`; `objeto.scrapmetal` | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | médio, chegando ao enquadramento do 1º quadro | prepara o loop |
| transição | corte: volta à porta | fecha onde começou |
| duração | 4,4 s | 11 palavras ÷ 2,5 |
| som | nenhum: sem som aprovado de pegar | som com causa |
| modal | B · `Q.bloco` "ESCOLHA PELO USO · 4 PONTOS SÓ SE PRECISAR" | entra na palavra do bloco |
| fato | nenhum: resumo | info-validada |
| linha do tempo | agacha e pega o maçarico em "uso"; pega a chapa em "quatro"; encosta na porta em "precisar" | o que o olho vê |

```tomada
{"fala": "Resumindo: escolha pelo uso e pague quatro pontos só se precisar.", "lugar": "cenario.ferroVelho:porta da frente do escritório", "hora": [9.49, 9.54], "acoes": [{"acao": "animacao.s_forage", "alvo": "macarico@33.0,13.0", "palavra": "uso", "pega": {"item": "objeto.w_blowtorch", "mao": "R"}}, {"acao": "animacao.s_lootmid", "alvo": "chapa@33.8,13.0", "palavra": "quatro", "pega": {"item": "objeto.metalsheet", "mao": "L"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "escolha", "numeros": ["4"], "nivel": "B"}], "objetos": [{"id": "objeto.blowtorchground", "onde": "33.0,13.0"}, {"id": "objeto.w_blowtorch", "onde": "chão → mão direita"}, {"id": "objeto.metalsheet", "onde": "encostada na parede → mão esquerda"}, {"id": "objeto.toolbox_ground", "onde": "34.6,12.9"}, {"id": "objeto.scrapmetal", "onde": "32.4,13.0"}, {"id": "animal.rat-white", "onde": "rente à parede"}], "sons": [], "entra_de": "corte", "notas": {"titulo": "PARA GANHAR PONTOS", "palavra": "pontos", "itens": [{"icone": "profession_burgerflipper", "rotulo": "Chapista traz", "valor": "Culinária 2", "fato": "perso-profissao-pontos"}, {"icone": "Item_Pan", "rotulo": "E o traço", "valor": "Cozinheiro", "fato": "perso-profissao-pontos"}]}, "exemplo": {"tipo": "recap", "partes": [{"palavra": "escolha", "onde": "animacao", "ve": "ele pega o maçarico do ofício"}, {"palavra": "quatro pontos", "onde": "modal", "ve": "4 PONTOS SÓ SE PRECISAR"}]}, "termos": [], "bicho_acao": null, "costas": false, "fontes": [{"id": "blowtorchground", "apagada": "maçarico desligado, no chão"}], "primeiro_plano": null, "passagem": null, "derivados": [], "luz": "; maçarico no chão apagado"}
```

### T11 · fecho · pergunta em loop
| campo | decisão | motivo |
|---|---|---|
| fala | E você, pagaria quatro pontos para soldar essa porta? | voz |
| lugar | `cenario.ferroVelho`*, porta da frente do escritório, 33.5,12.7, mesmo ponto do 1º quadro | o vídeo recomeça sem emenda |
| luz | 9 h 32; outono, céu aberto, sol da manhã a leste; nenhuma fonte acesa; maçarico no chão apagado | exterior de dia: só o sol (V4) |
| roupa | por cenário (P20): roupa de oficina, camisa, calça e bota do jogo, sem mochila e sem chapéu; a mesma no vídeo inteiro | ofício no ferro-velho |
| mão | `objeto.w_blowtorch` na direita; `objeto.metalsheet` na esquerda, encostada na porta | igual ao quadro 0 |
| animação | `animacao.s_blowtorch`, com recuo na pancada | volta à pose do quadro 0 |
| animais | `animal.rat-white` foge rente à parede | igual ao quadro 0 |
| objetos | `objeto.metalsheet`; `objeto.w_blowtorch`; `objeto.scrapmetal`; `objeto.toolbox_ground` | o que a fala cita fica à vista |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa (A2) |
| câmera | perto, o mesmo enquadramento da T0, sem subir | loop (G6) |
| transição | mistura | da chegada para a solda |
| duração | 3,6 s | 9 palavras ÷ 2,5 |
| som | `som.portas_e_janelas_thump1_wav`* porta; `som.jogo_b42_player_crafting_welding_loop_01_ogg`* maçarico | som com causa |
| modal | sem modal: pergunta ao público, a porta é a resposta a dar | entra na palavra do bloco |
| fato | nenhum: pergunta | info-validada |
| linha do tempo | porta bate em "pagaria", ele recua e volta em "porta"; o último quadro é o 1º: mesma pose, mesma distância, sem subir nem acenar; 1 s depois da voz | o que o olho vê |

```tomada
{"fala": "E você, pagaria quatro pontos para soldar essa porta?", "lugar": "cenario.ferroVelho:porta da frente do escritório", "hora": [9.54, 9.6], "acoes": [{"acao": "animacao.s_blowtorch", "alvo": "porta@33.5,12.0"}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": "objeto.metalsheet"}, "quem": ["S"], "camera": {"tipo": "perto", "excecao": null}, "modais": [], "sem_modal": "nenhum: pergunta ao público", "objetos": [{"id": "objeto.metalsheet", "onde": "mão esquerda, encostada na porta da frente do escritório"}, {"id": "objeto.w_blowtorch", "onde": "mão direita"}, {"id": "objeto.scrapmetal", "onde": "chão, 32.4,13.0"}, {"id": "objeto.toolbox_ground", "onde": "chão, 34.6,12.9"}, {"id": "animal.rat-white", "onde": "beira da parede, ao fundo"}], "sons": [{"id": "thump1", "causa": "porta treme"}, {"id": "welding_loop_01", "causa": "objeto.w_blowtorch"}], "entra_de": "corte", "notas": {"titulo": "ZERO PONTOS", "palavra": "quatro", "itens": [{"icone": "profession_lumberjack", "rotulo": "Lenhador custa", "valor": "0", "fato": "criacao-pontos-v2"}, {"icone": "profession_lumberjack", "rotulo": "Vem com", "valor": "Machado 2", "fato": "criacao-pontos-v2"}]}, "exemplo": "nenhum: pergunta ao público, sem dado", "termos": [], "bicho_acao": null, "costas": false, "fontes": [], "primeiro_plano": null, "passagem": null, "derivados": [], "luz": "; maçarico no chão apagado"}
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
| T0 | solda a chapa; a porta treme e ele cede um nada | faísca fora da ponta do maçarico |
| T1 | anda até a caixa e pega a chave | chave na mão antes de abaixar |
| T2 | devolve a chave e gesticula de frente | chave flutuando |
| T3 | pega o pano e costura a jaqueta | costurar sem agulha na mão |
| T4 | põe a chapa na porta lateral e solda | chapa atravessar a porta |
| T5 | entra andando e começa a costurar | costurar andando |
| T6 | larga pano e agulha, nega, pega o maçarico | item sumir sem ser largado |
| T7 | anda para o escritório | deslizar |
| T8 | solda, troca pela chave, o zumbi chega e leva o golpe | zumbi cair antes do golpe |
| T9 | mexe no capô com a chave | corpo dentro do carro |
| T10 | volta à porta e pega maçarico e chapa | chapa aparecer pronta na mão |
| T11 | solda na porta, como no quadro 0 | terminar em outra pose |

### Conferir no render (ainda acontece hoje)
- T5: cabeça baixa por 2 s (só o cabelo aparece).
- T8: parado 3 s sem ação.
- Arbusto fica quadriculado de perto em T0.

## Voz (ElevenLabs)
[curioso] Começar sabendo soldar custa quatro pontos. O Alfaiate dá dois.

[calmo] Ao criar o personagem, você tem um saldo de pontos. Escolha a profissão, o trabalho antigo dele. Ela traz habilidade pronta. Já os traços são qualidades e defeitos. Qualidade gasta ponto do saldo, defeito devolve.

[calmo] O Alfaiate traz Costura quatro, a habilidade de remendar roupa. E os dois pontos dele entram no saldo. O Soldador traz Soldagem quatro, o trabalho em metal. Um exemplo é barricar porta, ou seja, reforçar com Chapa de Aço.

[sério] Só que Costura tem outro caminho: o traço Costureiro dá Costura um. Já Soldagem, nenhum traço dá. Na criação, ela só vem de profissão.

[confiante] Segue o Manual: no próximo, Apocalipse ou Surto, o que muda no jogo. Para Soldagem alta, escolha o Soldador. O Mecânico custa o mesmo, mas traz Mecânica quatro, para carro. Ele também começa com Soldagem um, bem abaixo do quatro do Soldador.

[confiante] Resumindo: escolha pelo uso e pague quatro pontos só se precisar.

[animado] E você, pagaria quatro pontos para soldar essa porta?

## Ideias para outros vídeos
- Quanto XP o nível 4 da profissão poupa.
- Ferreiro: a profissão de produção que custa 6.
- Alfaiate + Costureiro: começar com Costura 5.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Montagem: criar as duas portas do escritório (o mapa só tem parede; porta lateral em 36.0,14.0 não conferida na tela) e importar `WrenchHit`.
- `cenario.ferroVelho`*, zumbi e sons ainda sem aprovação no catálogo.
- Ícones `profession_*` e `trait_*` das notas: conferir os nomes na montagem.
