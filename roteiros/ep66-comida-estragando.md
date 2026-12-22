---
ep: 66
tema: Comida estragando (estoque de carne e o corte de energia)
responsavel: bruno
status: validado
nicho: Interior da casa
estacao: verão
build: B42.22
fatos: [est-estados, est-geladeira, est-congela, est-descongela, est-idade-guardada, est-batata, comida-carne-bovina, ene-corte-luz, movel-appliances-refrigeration-01-0]
luz: meio-dia 12 h → 15 h 24, interior; sol de verão e luminária da bancada até o corte de energia (T5); depois sol e lampião aceso na mesa
acao: `Loot:high` / `Loot` (guardar e tirar do freezer e da geladeira)
destaque: verde-mofo; nível A em T0 (40 carnes podres) e T7 (congelar guarda a idade)
variacoes: objeto.beefrotten, objeto.potato_ground, objeto.eggcarton
tomadas: aguardando — revisor-roteiro SEM ACHADO em 22/12 (10 tomadas, T0–T9); falta conferir_roteiro.py, que roda com o cfg
---

# EP66 — 40 carnes no freezer, 4 dias · ROTEIRO v1

**Gancho:** "Você tem quarenta carnes no freezer, a energia cai, e em pouco mais de quatro dias tudo está podre."
**Virada (capa):** congelar não rejuvenesce: a carne volta de onde parou
**Regra prática:** congele a carne ainda fresca e guarde batata para o corte de energia.
**Duração:** 165 palavras ÷ 2,6 = 63 s de voz + 8,8 s de pausas = 72 s; 10 tomadas.

## Por que este ângulo
- **"Comida que estraga" foi tema fraco** (`canal/regras-conteudo-redes.md` §4). Aqui o assunto é o **estoque com data para sumir**: 40 carnes, 1 h 30 para descongelar, 4 dias para apodrecer.
- **EP06** disse que a geladeira dobra o prazo: na B42.22 são 5 vezes. Não repetir o número antigo.
- **EP46** já disse geladeira 5 vezes e congelar em 4 horas. Aqui são só a ponte para o que ele não disse: o que acontece quando a energia cai.
- **EP35 (pote de conserva) e EP56 (composteira e podre como adubo)** ficam fora.
- **EP65 (pratos)** é vizinho: aqui ninguém cozinha.

## Exceção registrada: o lugar
- `cenario_para.py "Cozinha"` não achou cenário adaptado e o nicho "Interior da casa" não lista `casaSuburbio`. A pauta EP61–72 pede este lugar para não repetir o `casaDentro` do EP65. Vale só para este vídeo.

## Curva de retenção
Segundos do vídeo (abertura de 0 a 2 s), estimados por palavras ÷ 2,6, sem as pausas entre degraus.

| s | o que prende |
|---|---|
| 2,0 | **gancho**: 40 carnes perdidas |
| 9,3 | a regra base em uma tela |
| 13,5 | 2 dias, 4 dias |
| 19,7 | ponte: ganho de 5 vezes |
| 26,6 | parece resolvido |
| 32,0 | **laço**: a data do prejuízo |
| 39,7 | 1 h 30 e o relógio volta |
| 45,1 | **virada**: congelar guarda a idade |
| 52,0 | 4 contra 280 dias |
| 58,5 | regra, pergunta e envio |
| 65,4 | fim da voz |

## Elenco do catálogo
`*` = não aprovado na Central em 22/12. `jogo:` = existe no jogo, falta trazer pelo pipeline.

| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.sb_casaSuburbio`* | não | casa; cozinha em x 6 a 12, z 17 a 20 |
| móvel | `movel.appliances_refrigeration_01_0` | sim | Geladeira Branca: 40 embaixo, freezer 20 em cima |
| móvel | `movel.appliances_cooking_01_12`, `movel.fixtures_counters_01_26`, `movel.furniture_tables_high_01_8` | sim | fogão, bancada e mesa do mapa |
| objeto | `objeto.beef`, `objeto.beefrotten` | sim | os estados da carne |
| objeto | `objeto.potato_ground` | sim | estoque sem energia |
| objeto | `objeto.eggcarton` | sim | já no mapa; aqui dentro da geladeira |
| objeto | `objeto.lamp` | sim | luminária que apaga no corte |
| objeto | `objeto.lantern_hurricane` | sim | luz depois do corte |
| animação | `animacao.s_loothigh`, `animacao.s_lootmid`, `animacao.s_walk` | sim | guardar, tirar e andar |
| animação | `animacao.s_emotesmellbad`, `animacao.s_emotespooked`, `animacao.s_emotethumbsdown`, `animacao.s_emoteshrug`, `animacao.s_emotewavehi` | sim | reações |
| animal | nenhum | | `animal.mouse` do mapa fica fora do quadro |
| efeito | `efeito.luz_lampiao` | sim | luz do lampião |
| som | `som.casa_e_construcao_fridgehum_ogg`*, `som.ambiente_e_clima_ambientinsidewind_ogg`* | nenhum som está aprovado | geladeira ligada, casa sem energia |
| som | `som.jogo_b42_object_container_fridge_door_open_01_ogg`, `som.jogo_b42_object_container_fridge_door_close_01_ogg`, `som.jogo_b42_object_container_fridge_transfer_items_01_ogg` | não existem no catálogo | sons da própria geladeira no jogo |

## Identidade
- **Paleta:** azulejo claro e sol quase neutro de verão (tabela do jogo, 12 h a 15 h 24); verde-mofo só no que estragou.
- **Luz:** a luminária e o zumbido da geladeira morrem juntos em "cai"; dali em diante, lampião.
- **Câmera:** altura do freezer e da bancada; de cima só para mostrar quantidade.
- **Ação:** guardar e tirar da geladeira.
- **Objeto-símbolo:** a Geladeira Branca. **Acessório:** nenhum.
- **Diferença do vizinho:** EP65 é cozinha à noite, inverno, fogão e vermelho-tomate; aqui é meio-dia, verão, geladeira e verde-mofo. EP67 é horta aberta.

## Decupagem
### T0 · gancho · o freezer cheio
| campo | decisão | motivo |
|---|---|---|
| fala | Você tem quarenta carnes no freezer, a energia cai, e em pouco mais de quatro dias tudo está podre. | perda concreta com dois números |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@6,19 | o assunto e o lugar no mesmo quadro |
| luz | 12 h 00 → 12 h 06; sol de verão do alto e luminária acesa na bancada (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.beef` na direita; guarda no freezer (porta de cima) | item pousado antes do gesto |
| animação | `Loot:high` em "freezer" | ação-assinatura; o freezer do jogo fica no alto (FreezerPosition = High) |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `movel.appliances_refrigeration_01_0` parede sul@6,20; `objeto.beef` freezer@6,20 (cheio, visível com a porta aberta); `movel.appliances_cooking_01_12` parede sul@8,20; `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.lamp` bancada@7,20 (acesa); `objeto.lantern_hurricane` mesa@9.3,18.5 (apagado: ainda há energia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | abre do alto e desce até o médio: a cozinha inteira, depois o freezer aberto cheio de carne | tipo diferente da tomada anterior |
| transição | corte (da abertura) | troca com motivo |
| duração | 7,3 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.jogo_b42_object_container_fridge_door_open_01_ogg` abre a porta; `som.jogo_b42_object_container_fridge_transfer_items_01_ogg` a carne entra; `som.casa_e_construcao_fridgehum_ogg`* zumbido da geladeira ligada | no quadro da ação |
| modal | A · `Q.bloco`: 40 CARNES → +4 DIAS → PODRE (cada parte na sua palavra) em "quarenta" | entra na palavra |
| fato | movel-appliances-refrigeration-01-0, comida-carne-bovina, est-descongela | 20 ÷ 0,5 = 40; 1,5 h descongelando + 4 dias |

```tomada
{"fala": "Você tem quarenta carnes no freezer, a energia cai, e em pouco mais de quatro dias tudo está podre.",
 "lugar": "cenario.sb_casaSuburbio:geladeira@6,19",
 "hora": [12, 12.1],
 "acoes": [{"acao": "Loot:high", "palavra": "freezer", "alvo": "freezer@6,20", "larga": {"item": "objeto.beef", "mao": "R", "onde": "freezer@6,20"}}],
 "maos_inicio": {"R": "objeto.beef", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": null},
 "modais": [{"palavra": "quarenta", "numeros": [40, 4], "nivel": "A"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede sul@6,20"}, {"id": "objeto.beef", "onde": "freezer@6,20", "estado": "cheio, visível com a porta aberta", "dentro": "movel.appliances_refrigeration_01_0"}, {"id": "movel.appliances_cooking_01_12", "onde": "parede sul@8,20"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "acesa"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "apagado: ainda há energia"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda há energia"}],
 "derivados": [{"numero": 40, "motivo": "freezer 20 ÷ Carne Bovina 0,5"}],
 "sons": [{"id": "som.jogo_b42_object_container_fridge_door_open_01_ogg", "causa": "abre a porta"}, {"id": "som.jogo_b42_object_container_fridge_transfer_items_01_ogg", "causa": "a carne entra"}, {"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "zumbido da geladeira ligada"}],
 "entra_de": "abertura",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "freezer", "onde": "cena", "id": "objeto.beef", "ve": "o freezer aberto, cheio de carne"}, {"palavra": "quatro", "onde": "modal", "ve": "+4 DIAS entra depois das 40 carnes"}, {"palavra": "podre", "onde": "modal", "ve": "o ícone da carne vira o da carne podre"}]}}
```

### T1 · fácil · três estados
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, a comida tem três estados: Fresco, Não Fresco e Podre. | os nomes que o jogo mostra |
| lugar | `cenario.sb_casaSuburbio`*, mesa@9,17.3 | o assunto e o lugar no mesmo quadro |
| luz | 12 h 12 → 12 h 18; sol de verão do alto e luminária acesa na bancada (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia: três carnes na mesa | item pousado antes do gesto |
| animação | `animacao.s_emotesmellbad` em "Podre" | reage ao cheiro da podre |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.beef` mesa@8.7,18.1 (Fresco); `objeto.beef` mesa@9,18.1 (Não Fresco: mesma malha, separada); `objeto.beefrotten` mesa@9.3,18.1 (Podre); `objeto.lamp` bancada@7,20 (acesa); `objeto.lantern_hurricane` mesa@9.3,18.5 (apagado: ainda há energia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | médio, na altura do peito: ele de frente, as três carnes na mesa diante dele | tipo diferente da tomada anterior |
| transição | corte: foi até a mesa | troca com motivo |
| duração | 4,2 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.casa_e_construcao_fridgehum_ogg`* zumbido da geladeira ligada | no quadro da ação |
| modal | B · `Q.bloco`: FRESCO · NÃO FRESCO · PODRE (cada nome na sua palavra) em "três" | entra na palavra |
| fato | est-estados | sem conta |

```tomada
{"fala": "Primeiro, a comida tem três estados: Fresco, Não Fresco e Podre.",
 "lugar": "cenario.sb_casaSuburbio:mesa@9,17.3",
 "hora": [12.2, 12.3],
 "acoes": [{"acao": "animacao.s_emotesmellbad", "palavra": "Podre", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "três", "numeros": [3], "nivel": "B"}],
 "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.beef", "onde": "mesa@8.7,18.1", "estado": "Fresco"}, {"id": "objeto.beef", "onde": "mesa@9,18.1", "estado": "Não Fresco: mesma malha, separada"}, {"id": "objeto.beefrotten", "onde": "mesa@9.3,18.1", "estado": "Podre"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "acesa"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "apagado: ainda há energia"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda há energia"}],
 "sons": [{"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "zumbido da geladeira ligada"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Fresco", "onde": "cena", "id": "objeto.beef", "ve": "a 1ª carne da mesa"}, {"palavra": "Não Fresco", "onde": "modal", "ve": "o nome do estado, em amarelo, entre os outros dois"}, {"palavra": "Podre", "onde": "cena", "id": "objeto.beefrotten", "ve": "a carne podre na ponta da mesa"}]}}
```

### T2 · fácil · o prazo da carne
| campo | decisão | motivo |
|---|---|---|
| fala | Fora da geladeira, a Carne Bovina fica fresca dois dias, e no quarto já está podre. | número base do vídeo |
| lugar | `cenario.sb_casaSuburbio`*, mesa@9,17.3 | o assunto e o lugar no mesmo quadro |
| luz | 12 h 24 → 12 h 30; sol de verão do alto e luminária acesa na bancada (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | pega `objeto.beef` da mesa com a direita | item pousado antes do gesto |
| animação | `Loot` em "Carne" | pega a carne fresca para guardar |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.beef` mesa@8.7,18.1 (a que ele pega); `objeto.beef` mesa@9,18.1 (Não Fresco); `objeto.beefrotten` mesa@9.3,18.1; `objeto.lamp` bancada@7,20 (acesa); `objeto.lantern_hurricane` mesa@9.3,18.5 (apagado: ainda há energia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | perto, item e mãos em destaque: a mão e a carne | tipo diferente da tomada anterior |
| transição | mistura: baixa o braço e pega | troca com motivo |
| duração | 6,2 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.casa_e_construcao_fridgehum_ogg`* zumbido da geladeira ligada | no quadro da ação |
| modal | B · `Q.bloco`: CARNE BOVINA: contador de dias 0 → 2 (verde) em "dois", 2 → 4 (amarelo; no 4 vira PODRE, verde-mofo) em "quarto" | entra na palavra |
| fato | comida-carne-bovina | sem conta |

```tomada
{"fala": "Fora da geladeira, a Carne Bovina fica fresca dois dias, e no quarto já está podre.",
 "lugar": "cenario.sb_casaSuburbio:mesa@9,17.3",
 "hora": [12.4, 12.5],
 "acoes": [{"acao": "Loot", "palavra": "Carne", "alvo": "mesa@8.7,18.1", "pega": {"item": "objeto.beef", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "dois", "numeros": [2, 4], "nivel": "B"}],
 "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.beef", "onde": "mesa@8.7,18.1", "estado": "a que ele pega"}, {"id": "objeto.beef", "onde": "mesa@9,18.1", "estado": "Não Fresco"}, {"id": "objeto.beefrotten", "onde": "mesa@9.3,18.1"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "acesa"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "apagado: ainda há energia"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda há energia"}],
 "sons": [{"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "zumbido da geladeira ligada"}],
 "entra_de": "T1.fim",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "dois", "onde": "modal", "ve": "contador de dias sobe de 0 a 2, em verde"}, {"palavra": "quarto", "onde": "modal", "ve": "o contador sobe de 2 a 4 em amarelo (Não Fresco) e, no 4, vira PODRE em verde-mofo"}, {"palavra": "podre", "onde": "cena", "id": "objeto.beefrotten", "ve": "a carne podre ao lado da fresca"}]}}
```

### T3 · médio · geladeira ligada
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, como ganhar tempo: na geladeira ligada, ela envelhece cinco vezes mais devagar, e dois dias viram dez. | o ganho com a conta feita |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@6,19 | o assunto e o lugar no mesmo quadro |
| luz | 12 h 36 → 12 h 42; sol de verão do alto e luminária acesa na bancada (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.beef` na direita; guarda na porta de baixo | item pousado antes do gesto |
| animação | `Loot` em "geladeira" | guardar: ação-assinatura |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `movel.appliances_refrigeration_01_0` parede sul@6,20; `objeto.eggcarton` geladeira@6,20; `movel.appliances_cooking_01_12` parede sul@8,20; `objeto.lamp` bancada@7,20 (acesa); `objeto.lantern_hurricane` mesa@9.3,18.5 (apagado: ainda há energia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | médio, de perfil, na altura do peito: de perfil, a porta de baixo aberta | tipo diferente da tomada anterior |
| transição | corte: andou até a geladeira | troca com motivo |
| duração | 6,9 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.jogo_b42_object_container_fridge_door_open_01_ogg` abre a porta; `som.jogo_b42_object_container_fridge_transfer_items_01_ogg` a carne entra; `som.casa_e_construcao_fridgehum_ogg`* zumbido da geladeira ligada; `som.jogo_b42_object_container_fridge_door_close_01_ogg` fecha a porta | no quadro da ação |
| modal | B · `Q.bloco`: selo ×5 · FORA 2 DIAS em "dois" · GELADEIRA contador 2 → 10 DIAS em "dez" em "cinco" | entra na palavra |
| fato | est-geladeira, comida-carne-bovina | 2 ÷ 0,2 = 10 |

```tomada
{"fala": "Agora, como ganhar tempo: na geladeira ligada, ela envelhece cinco vezes mais devagar, e dois dias viram dez.",
 "lugar": "cenario.sb_casaSuburbio:geladeira@6,19",
 "hora": [12.6, 12.7],
 "acoes": [{"acao": "Loot", "palavra": "geladeira", "alvo": "geladeira@6,20", "larga": {"item": "objeto.beef", "mao": "R", "onde": "geladeira@6,20"}}],
 "maos_inicio": {"R": "objeto.beef", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "cinco", "numeros": [5, 2, 10], "nivel": "B"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede sul@6,20"}, {"id": "objeto.eggcarton", "onde": "geladeira@6,20", "dentro": "movel.appliances_refrigeration_01_0"}, {"id": "movel.appliances_cooking_01_12", "onde": "parede sul@8,20"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "acesa"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "apagado: ainda há energia"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda há energia"}],
 "sons": [{"id": "som.jogo_b42_object_container_fridge_door_open_01_ogg", "causa": "abre a porta"}, {"id": "som.jogo_b42_object_container_fridge_transfer_items_01_ogg", "causa": "a carne entra"}, {"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "zumbido da geladeira ligada"}, {"id": "som.jogo_b42_object_container_fridge_door_close_01_ogg", "causa": "fecha a porta"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "geladeira", "onde": "cena", "id": "movel.appliances_refrigeration_01_0", "ve": "a carne entra na geladeira ligada"}, {"palavra": "dois", "onde": "modal", "ve": "FORA: 2 dias, parado"}, {"palavra": "dez", "onde": "modal", "ve": "GELADEIRA: contador sobe de 2 a 10 dias"}]}}
```

### T4 · médio · congelar para o relógio
| campo | decisão | motivo |
|---|---|---|
| fala | No freezer, em cima, a carne congela em quatro horas e para de envelhecer. | por que todo mundo estoca |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@6,19 | o assunto e o lugar no mesmo quadro |
| luz | 12 h 48 → 12 h 54; sol de verão do alto e luminária acesa na bancada (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | outra `objeto.beef` na direita; guarda em cima | item pousado antes do gesto |
| animação | `Loot:high` em "freezer" | mesma ação, na altura do freezer |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `movel.appliances_refrigeration_01_0` parede sul@6,20; `objeto.beef` freezer@6,20 (cheio); `movel.fixtures_counters_01_26` parede sul@10,20; `objeto.lamp` bancada@7,20 (acesa); `objeto.lantern_hurricane` mesa@9.3,18.5 (apagado: ainda há energia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | do alto, parado: o freezer cheio visto de cima | tipo diferente da tomada anterior |
| transição | corte: segunda carne | troca com motivo |
| duração | 5,4 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.jogo_b42_object_container_fridge_door_open_01_ogg` abre a porta; `som.jogo_b42_object_container_fridge_transfer_items_01_ogg` a carne entra; `som.jogo_b42_object_container_fridge_door_close_01_ogg` fecha a porta | no quadro da ação |
| modal | B · `Q.bloco`: 4 HORAS → CONGELADO · IDADE PARADA em "quatro" | entra na palavra |
| fato | est-congela | sem conta |

```tomada
{"fala": "No freezer, em cima, a carne congela em quatro horas e para de envelhecer.",
 "lugar": "cenario.sb_casaSuburbio:geladeira@6,19",
 "hora": [12.8, 12.9],
 "acoes": [{"acao": "Loot:high", "palavra": "freezer", "alvo": "freezer@6,20", "larga": {"item": "objeto.beef", "mao": "R", "onde": "freezer@6,20"}}],
 "maos_inicio": {"R": "objeto.beef", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "quatro", "numeros": [4], "nivel": "B"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede sul@6,20"}, {"id": "objeto.beef", "onde": "freezer@6,20", "estado": "cheio", "dentro": "movel.appliances_refrigeration_01_0"}, {"id": "movel.fixtures_counters_01_26", "onde": "parede sul@10,20"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "acesa"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "apagado: ainda há energia"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda há energia"}],
 "sons": [{"id": "som.jogo_b42_object_container_fridge_door_open_01_ogg", "causa": "abre a porta"}, {"id": "som.jogo_b42_object_container_fridge_transfer_items_01_ogg", "causa": "a carne entra"}, {"id": "som.jogo_b42_object_container_fridge_door_close_01_ogg", "causa": "fecha a porta"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "freezer", "onde": "cena", "id": "objeto.beef", "ve": "a carne entra no freezer, em cima"}, {"palavra": "quatro", "onde": "modal", "ve": "4 HORAS → CONGELADO"}, {"palavra": "envelhecer", "onde": "modal", "ve": "IDADE PARADA"}]}}
```

### T5 · médio · a energia cai
| campo | decisão | motivo |
|---|---|---|
| fala | Mas tudo isso pede energia, e no modo de jogo Apocalipse ela cai entre o dia catorze e o trinta. | o prazo que o jogador não vê |
| lugar | `cenario.sb_casaSuburbio`*, da geladeira à mesa@8,17.5 | o assunto e o lugar no mesmo quadro |
| luz | 13 h 00 → 13 h 06; sol de verão e luminária acesa, que apaga em "cai" (4,6 s da tomada; acertar pela voz) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia: porta fechada | item pousado antes do gesto |
| animação | `animacao.s_walk` → `animacao.s_emotespooked` em "cai" | anda da geladeira à mesa e leva um susto quando a luz apaga |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `movel.appliances_refrigeration_01_0` parede sul@6,20; `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.lamp` bancada@7,20 (apaga em "cai"); `objeto.lantern_hurricane` mesa@9.3,18.5 (apagado; ele acende na passagem para T6) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | segue o personagem de lado: acompanha da geladeira até perto da mesa; a luminária fica no quadro e apaga atrás dele | tipo diferente da tomada anterior |
| transição | corte: porta fechada, ele sai da geladeira | troca com motivo |
| duração | 7,7 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.casa_e_construcao_fridgehum_ogg`* o zumbido para em "cai" | no quadro da ação |
| modal | B · `Q.bloco`: CORTE DE ENERGIA · DIA 14 A 30 · APOCALIPSE em "catorze" | entra na palavra |
| fato | ene-corte-luz | sem conta |

```tomada
{"fala": "Mas tudo isso pede energia, e no modo de jogo Apocalipse ela cai entre o dia catorze e o trinta.",
 "lugar": "cenario.sb_casaSuburbio:da geladeira à mesa@8,17.5",
 "hora": [13, 13.1],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "mesa@8,17.5"}, {"acao": "animacao.s_emotespooked", "palavra": "cai", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "catorze", "numeros": [14, 30], "nivel": "B"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede sul@6,20"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "apaga em \"cai\""}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "apagado; ele acende na passagem para T6"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true, "apaga": 4.6}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "a energia só cai no meio da fala; ele acende na passagem para T6"}],
 "sons": [{"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "o zumbido para em \"cai\""}],
 "entra_de": "corte",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "cai", "onde": "cena", "id": "objeto.lamp", "ve": "a luminária apaga e ele se assusta"}, {"palavra": "catorze", "onde": "modal", "ve": "CORTE DE ENERGIA · DIA 14 A 30"}]}}
```

### T6 · extra · descongela em 1 h 30
| campo | decisão | motivo |
|---|---|---|
| fala | Sem energia, a carne descongela em uma hora e meia e volta a envelhecer. | o começo da perda |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@6,19 | o assunto e o lugar no mesmo quadro |
| luz | 13 h 12 → 14 h 42; sol de verão mais de lado; luminária apagada (sem energia); lampião aceso na mesa (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia; tira `objeto.beef` do freezer com a direita | item pousado antes do gesto |
| animação | `Loot:high` em "descongela"; reação do kit: decepção em "descongela" | abre o freezer, tira a carne e baixa a cabeça: ela volta a envelhecer, mas ainda não estragou |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `movel.appliances_refrigeration_01_0` parede sul@6,20; `objeto.beef` freezer@6,20 (descongelada); `movel.appliances_cooking_01_12` parede sul@8,20; `objeto.lamp` bancada@7,20 (apagada: sem energia); `objeto.lantern_hurricane` mesa@9.3,18.5 (acende no começo da tomada) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | perto, item e mãos em destaque: a carne saindo do freezer apagado | tipo diferente da tomada anterior |
| transição | corte com passagem de 1 h 30 | é o tempo de descongelar falado; ele acende o lampião nesse intervalo |
| duração | 5,4 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.jogo_b42_object_container_fridge_door_open_01_ogg` abre a porta; `som.jogo_b42_object_container_fridge_door_close_01_ogg` fecha a porta | no quadro da ação |
| modal | B · `Q.bloco`: 1 H 30 → DESCONGELADA · VOLTA A ENVELHECER em "uma" | entra na palavra |
| fato | est-descongela | sem conta |

```tomada
{"fala": "Sem energia, a carne descongela em uma hora e meia e volta a envelhecer.",
 "lugar": "cenario.sb_casaSuburbio:geladeira@6,19",
 "hora": [13.2, 14.7],
 "acoes": [{"acao": "Loot:high", "palavra": "descongela", "alvo": "freezer@6,20", "pega": {"item": "objeto.beef", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "uma", "numeros": [1.5], "nivel": "B"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede sul@6,20"}, {"id": "objeto.beef", "onde": "freezer@6,20", "estado": "descongelada", "dentro": "movel.appliances_refrigeration_01_0"}, {"id": "movel.appliances_cooking_01_12", "onde": "parede sul@8,20"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "apagada: sem energia"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "acende no começo da tomada"}],
 "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "a energia caiu em T5"}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "aceso por ele na passagem", "acende": 0.1}],
 "passagem": "passa 1 h 30: é o tempo de descongelar falado",
 "sons": [{"id": "som.jogo_b42_object_container_fridge_door_open_01_ogg", "causa": "abre a porta"}, {"id": "som.jogo_b42_object_container_fridge_door_close_01_ogg", "causa": "fecha a porta"}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "passagem de 1 h 30: o tempo de descongelar falado"},
 "reacoes": [{"tipo": "decepcao", "palavra": "descongela"}],
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Sem energia", "onde": "cena", "id": "objeto.lamp", "ve": "a luminária apagada na bancada"}, {"palavra": "descongela", "onde": "animacao", "ve": "tira a carne do freezer e baixa a cabeça"}, {"palavra": "uma hora", "onde": "modal", "ve": "1 H 30 → DESCONGELADA"}, {"palavra": "envelhecer", "onde": "modal", "ve": "VOLTA A ENVELHECER"}]}}
```

### T7 · extra · de onde parou
| campo | decisão | motivo |
|---|---|---|
| fala | E volta de onde parou: se congelou no primeiro dia, ainda dura; se congelou quase podre, já era. | virada: a hora de congelar decide |
| lugar | `cenario.sb_casaSuburbio`*, mesa@9,17.3 | o assunto e o lugar no mesmo quadro |
| luz | 14 h 48 → 14 h 54; sol de verão mais de lado; luminária apagada (sem energia); lampião aceso na mesa (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.beef` na direita; pousa na mesa ao lado da podre | item pousado antes do gesto |
| animação | `Loot` em "parou" → `Emote:thumbsdown` em "podre" | compara as duas e reprova a segunda |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.beef` mesa@8.7,18.1 (a que ele pousa); `objeto.beefrotten` mesa@9.1,18.1; `objeto.lamp` bancada@7,20 (apagada: sem energia); `objeto.lantern_hurricane` mesa@9.3,18.5 (aceso) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | do alto, parado: as duas carnes na mesa, ele de frente | tipo diferente da tomada anterior |
| transição | corte: foi até a mesa | troca com motivo |
| duração | 6,9 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg`* casa sem o zumbido da geladeira | no quadro da ação |
| modal | A · `Q.bloco`: duas barras: CONGELOU NO DIA 1 (sobra quase tudo) · CONGELOU QUASE PODRE (sobra um fio) em "primeiro" | entra na palavra |
| fato | est-idade-guardada | sem conta |

```tomada
{"fala": "E volta de onde parou: se congelou no primeiro dia, ainda dura; se congelou quase podre, já era.",
 "lugar": "cenario.sb_casaSuburbio:mesa@9,17.3",
 "hora": [14.8, 14.9],
 "acoes": [{"acao": "Loot", "palavra": "parou", "alvo": "mesa@8.7,18.1", "larga": {"item": "objeto.beef", "mao": "R", "onde": "mesa@8.7,18.1"}}, {"acao": "Emote:thumbsdown", "palavra": "podre", "alvo": "camera"}],
 "maos_inicio": {"R": "objeto.beef", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "primeiro", "numeros": [1], "nivel": "A"}],
 "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.beef", "onde": "mesa@8.7,18.1", "estado": "a que ele pousa"}, {"id": "objeto.beefrotten", "onde": "mesa@9.1,18.1"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "apagada: sem energia"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "aceso"}],
 "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "a energia caiu em T5"}, {"id": "objeto.lantern_hurricane", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem o zumbido da geladeira"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "primeiro", "onde": "cena", "id": "objeto.beef", "ve": "a carne que congelou no primeiro dia, ainda boa"}, {"palavra": "já era", "onde": "cena", "id": "objeto.beefrotten", "ve": "a que congelou quase podre: podre na mesa"}]}}
```

### T8 · extra · a batata segura
| campo | decisão | motivo |
|---|---|---|
| fala | Quem segura a base é a batata: fora da geladeira, só apodrece em duzentos e oitenta dias. | produção que não depende de energia |
| lugar | `cenario.sb_casaSuburbio`*, bancada@10,19 | o assunto e o lugar no mesmo quadro |
| luz | 15 h 00 → 15 h 06; sol de verão mais de lado; luminária apagada (sem energia); lampião aceso na mesa (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | pega `objeto.potato_ground` da bancada com a direita e devolve | item pousado antes do gesto |
| animação | `Loot` em "batata" → `Loot` em "oitenta" | mostra a batata e devolve à bancada |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `movel.fixtures_counters_01_26` parede sul@10,20; `objeto.potato_ground` bancada@10,20 (quatro batatas); `movel.appliances_cooking_01_12` parede sul@8,20; `objeto.lamp` bancada@7,20 (apagada: sem energia); `objeto.lantern_hurricane` mesa@9.3,18.5 (aceso) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | perto, item e mãos em destaque: as batatas e a mão | tipo diferente da tomada anterior |
| transição | corte: foi até a bancada | troca com motivo |
| duração | 6,5 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg`* casa sem o zumbido da geladeira | no quadro da ação |
| modal | B · `Q.bloco`: CARNE 4 DIAS · BATATA contador 0 → 280 DIAS em "duzentos" | entra na palavra |
| fato | est-batata | sem conta |

```tomada
{"fala": "Quem segura a base é a batata: fora da geladeira, só apodrece em duzentos e oitenta dias.",
 "lugar": "cenario.sb_casaSuburbio:bancada@10,19",
 "hora": [15, 15.1],
 "acoes": [{"acao": "Loot", "palavra": "batata", "alvo": "bancada@10,20", "pega": {"item": "objeto.potato_ground", "mao": "R"}}, {"acao": "Loot", "palavra": "oitenta", "alvo": "bancada@10,20", "larga": {"item": "objeto.potato_ground", "mao": "R", "onde": "bancada@10,20"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "duzentos", "numeros": [4, 280], "nivel": "B"}],
 "objetos": [{"id": "movel.fixtures_counters_01_26", "onde": "parede sul@10,20"}, {"id": "objeto.potato_ground", "onde": "bancada@10,20", "estado": "quatro batatas"}, {"id": "movel.appliances_cooking_01_12", "onde": "parede sul@8,20"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "apagada: sem energia"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "aceso"}],
 "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "a energia caiu em T5"}, {"id": "objeto.lantern_hurricane", "acesa": true}],
 "derivados": [{"numero": 4, "motivo": "prazo da carne falado em T2"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem o zumbido da geladeira"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "batata", "onde": "cena", "id": "objeto.potato_ground", "ve": "a batata na mão, tirada da bancada"}, {"palavra": "duzentos", "onde": "modal", "ve": "BATATA: contador sobe de 0 a 280 dias, com CARNE 4 DIAS ao lado"}]}}
```

### T9 · fecho · regra e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: congele carne fresca e guarde batata. Quantas carnes você já perdeu? Manda pra quem só estoca carne. | regra + pergunta + envio |
| lugar | `cenario.sb_casaSuburbio`*, cozinha@8,18.5 | o assunto e o lugar no mesmo quadro |
| luz | 15 h 18 → 15 h 24; sol de verão mais de lado; luminária apagada (sem energia); lampião aceso na mesa (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia | item pousado antes do gesto |
| animação | `Emote:shrug` em "Quantas" → `Emote:wavehi` em "Manda" | pergunta e despedida |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `movel.appliances_refrigeration_01_0` parede sul@6,20; `movel.fixtures_counters_01_26` parede sul@10,20; `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.potato_ground` bancada@10,20; `objeto.lamp` bancada@7,20 (apagada: sem energia); `objeto.lantern_hurricane` mesa@9.3,18.5 (aceso) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | sobe e abre até o lugar inteiro: da cozinha até a casa inteira sem luz | tipo diferente da tomada anterior |
| transição | corte: meio da cozinha | troca com motivo |
| duração | 6,9 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg`* casa sem energia | no quadro da ação |
| modal | C · `Q.bloco`: CONGELE AINDA FRESCA em "congele" | entra na palavra |
| fato | est-idade-guardada, est-batata | sem conta |

```tomada
{"fala": "Resumindo: congele carne fresca e guarde batata. Quantas carnes você já perdeu? Manda pra quem só estoca carne.",
 "lugar": "cenario.sb_casaSuburbio:cozinha@8,18.5",
 "hora": [15.3, 15.4],
 "acoes": [{"acao": "Emote:shrug", "palavra": "Quantas", "alvo": "camera"}, {"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null},
 "modais": [{"palavra": "congele", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede sul@6,20"}, {"id": "movel.fixtures_counters_01_26", "onde": "parede sul@10,20"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.potato_ground", "onde": "bancada@10,20"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "apagada: sem energia"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "aceso"}],
 "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "a energia caiu em T5"}, {"id": "objeto.lantern_hurricane", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem energia"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "congele", "onde": "cena", "id": "movel.appliances_refrigeration_01_0", "ve": "o freezer, onde a carne tem de entrar ainda fresca"}, {"palavra": "batata", "onde": "cena", "id": "objeto.potato_ground", "ve": "as batatas na bancada"}]}}
```

## Modais
Todas com `Q.bloco` (ícone + título; barras pela linha `barra`). Máximo de 2 nível A: T0 e T7.

| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| T0 | quarenta | `Q.bloco` | 40 CARNES → +4 DIAS → PODRE (cada parte na sua palavra) | `Item_BeefLoin` → `Item_BeefLoinRotten` | verde-mofo → vermelho | A |
| T1 | três | `Q.bloco` | FRESCO · NÃO FRESCO · PODRE (cada nome na sua palavra) | `Item_BeefLoin` | verde · amarelo · verde-mofo | B |
| T2 | dois | `Q.bloco` | CARNE BOVINA: contador de dias 0 → 2 (verde) em "dois", 2 → 4 (amarelo; no 4 vira PODRE, verde-mofo) em "quarto" | `Item_BeefLoin` | verde → amarelo → verde-mofo | B |
| T3 | cinco | `Q.bloco` | selo ×5 · FORA 2 DIAS em "dois" · GELADEIRA contador 2 → 10 DIAS em "dez" | `Item_BeefLoin` + `movel.appliances_refrigeration_01_0` | verde | B |
| T4 | quatro | `Q.bloco` | 4 HORAS → CONGELADO · IDADE PARADA | `Item_BeefLoin` | azul-gelo | B |
| T5 | catorze | `Q.bloco` | CORTE DE ENERGIA · DIA 14 A 30 · APOCALIPSE | `Item_Generator` | vermelho | B |
| T6 | uma | `Q.bloco` | 1 H 30 → DESCONGELADA · VOLTA A ENVELHECER | `Item_BeefLoin` | vermelho | B |
| T7 | primeiro | `Q.bloco` | duas barras: CONGELOU NO DIA 1 (sobra quase tudo) · CONGELOU QUASE PODRE (sobra um fio) | `Item_BeefLoin` | verde / verde-mofo | A |
| T8 | duzentos | `Q.bloco` | CARNE 4 DIAS · BATATA contador 0 → 280 DIAS | `Item_Potato` | verde | B |
| T9 | congele | `Q.bloco` | CONGELE AINDA FRESCA | `Item_BeefLoin` | verde | C |

## Capa
- **Título:** linha 1 `CARNE CONGELADA`, linha 2 `NÃO REJUVENESCE`.
- **Pose:** de perfil, a porta do freezer aberta, a outra mão no nariz.
- **Item na mão:** `objeto.beefrotten`.
- **Ícones:** Carne Bovina, Carne Bovina podre, Batata.
- **Chip:** `SEM ENERGIA`. Grupo PRATO, 3º de 3, cor do grupo `#C77DFF`; verde-mofo só nos elementos.

## Textos por rede
**Instagram**
```text
Você tem 40 carnes no freezer, a energia cai, e em pouco mais de 4 dias tudo está podre.

▪ Fora da geladeira: Carne Bovina fresca 2 dias, podre em 4
▪ Geladeira ligada: envelhece 5 vezes mais devagar
▪ Sem energia, descongela em 1 h 30 e volta da idade em que parou
▪ Congele no primeiro dia: congelar não rejuvenesce
▪ Batata: só apodrece em 280 dias, fora da geladeira

Quantas carnes você já perdeu?
Salva e manda pra quem joga com você.

Tempos do Apocalipse, em dias de jogo.
Tierlists e Comunidade no nosso site: link na bio.
Canal de fã, sem ligação com a The Indie Stone.
#projectzomboid #zomboid #pzdicas #build42 #sobrevivencia
```
**TikTok**
```text
Freezer cheio de carne? Sem energia, apodrece em pouco mais de 4 dias. Quantas você já perdeu?
Tierlists e Comunidade: manualzomboid.site
Canal de fã, sem ligação com a The Indie Stone.
#projectzomboid #zomboid #pzdicas #iniciante
```
**YouTube**
```text
Título: Como estocar comida antes do corte de energia: carne, freezer e batata (B42)

40 carnes no freezer apodrecem em pouco mais de 4 dias sem energia.
1. Carne Bovina: fresca 2 dias, podre em 4
2. Geladeira ligada: 5 vezes mais devagar
3. Freezer ligado: congela em 4 horas e para de envelhecer
4. Sem energia: descongela em 1 h 30 e volta de onde parou
5. Batata: só apodrece em 280 dias, fora da geladeira

Tempos do Apocalipse, em dias de jogo.
Inscreva-se para mais dicas. Jogo: https://projectzomboid.com
Canal de fã, sem ligação com a The Indie Stone.
#projectzomboid #zomboid #pzdicas #shorts
```

## Voz (ElevenLabs)
[preocupado] Você tem quarenta carnes no freezer, a energia cai, e em pouco mais de quatro dias tudo está podre.

[calmo] Primeiro, a comida tem três estados: Fresco, Não Fresco e Podre.
Fora da geladeira, a Carne Bovina fica fresca dois dias, e no quarto já está podre.

[didático] Agora, como ganhar tempo: na geladeira ligada, ela envelhece cinco vezes mais devagar, e dois dias viram dez.
No freezer, em cima, a carne congela em quatro horas e para de envelhecer.
Mas tudo isso pede energia, e no modo de jogo Apocalipse ela cai entre o dia catorze e o trinta.

[sério] Sem energia, a carne descongela em uma hora e meia e volta a envelhecer.
E volta de onde parou: se congelou no primeiro dia, ainda dura; se congelou quase podre, já era.
Quem segura a base é a batata: fora da geladeira, só apodrece em duzentos e oitenta dias.

[confiante] Resumindo: congele carne fresca e guarde batata. Quantas carnes você já perdeu? Manda pra quem só estoca carne.

## Ideias para outros vídeos
- O que nunca vence: lata fechada, cereal e feijão seco (`comida-lata-fechada`, `comida-cereal`, `comida-feijao-preto-seco`).
- Cozinhar carne não zera a idade dela (`est-cozinhar-idade`).
- Quanto combustível o gerador gasta só para manter a geladeira ligada (`ene-gerador-consumo`).
- O prato herda a idade só do item base: dá para usar ingrediente velho? (EP65)
- Abate no dia certo: quanta carne cabe no freezer antes de estragar.

## Pendências
- Clima: `casaSuburbio` nasce em inverno no mapa. Luz e clima seguem o roteiro (`lugares-de-gravacao.md`): montar com clima e chão de verão só neste vídeo; o mapa não muda.
- `cenario.sb_casaSuburbio` não está aprovado na Central: revisar lá (não para o vídeo).
- Não existe malha de carne "não fresca" nem congelada: `objeto.beef` serve às duas, com o estado escrito na modal.
- Som de pousar item na mesa (T7): escolher o do jogo na montagem.
