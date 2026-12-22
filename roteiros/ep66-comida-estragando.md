---
ep: 66
tema: Comida estragando (estoque de carne e o corte de energia)
responsavel: bruno
status: validado
nicho: Interior da casa
estacao: verão
build: B42.22
fatos: [est-estados, est-congela, est-descongela, est-idade-guardada, est-batata, comida-carne-bovina, ene-corte-luz, movel-appliances-refrigeration-01-0]
luz: meio-dia 12 h → 15 h 24, interior; sol de verão e luminária da bancada até o corte de energia (T4); depois sol e lampião aceso na mesa
acao: `Loot:high` / `Loot` (guardar e tirar do freezer e da geladeira)
destaque: verde-mofo; nível A em T0 (40 carnes podres) e T6 (congelar guarda a idade)
variacoes: objeto.beefrotten, objeto.potato_ground, objeto.eggcarton
tomadas: cena viva 22/12 (a revisar); falas reescritas 22/12
---

# EP66 — 40 carnes no freezer, 4 dias · ROTEIRO v1

**Gancho:** "Você tem quarenta carnes no freezer, e a energia cai. Em pouco mais de quatro dias, tudo apodrece."
**Virada (capa):** congelar não rejuvenesce: a carne volta de onde parou
**Regra prática:** congele a carne ainda fresca e guarde batata para o corte de energia.
**Duração:** 166 palavras ÷ 2,6 = 64 s de voz + 9,2 s de pausas; 10 tomadas. Passando de 75 s na voz real, encurtar pausa.

## Por que este ângulo
- **"Comida que estraga" foi tema fraco** (`canal/regras-conteudo-redes.md` §4). Aqui o assunto é o **estoque com data para sumir**: 40 carnes, 1 h 30 para descongelar, 4 dias para apodrecer.
- **EP06** disse que a geladeira dobra o prazo: na B42.22 são 5 vezes. Não repetir o número antigo.
- **EP46** já disse geladeira 5 vezes e congelar em 4 horas. A geladeira saiu das falas (22/12); o congelar é só a ponte para o que ele não disse: o que acontece quando a energia cai.
- **EP35 (pote de conserva) e EP56 (composteira e podre como adubo)** ficam fora.
- **EP65 (pratos)** é vizinho: aqui ninguém cozinha.

## Exceção registrada: o lugar
- `cenario_para.py "Cozinha"` não achou cenário adaptado e o nicho "Interior da casa" não lista `casaSuburbio`. A pauta EP61–72 pede este lugar para não repetir o `casaDentro` do EP65. Vale só para este vídeo.

## Curva de retenção
Segundos do vídeo (abertura de 0 a 2 s), estimados por palavras ÷ 2,6, sem as pausas entre degraus.

| s | o que prende |
|---|---|
| 2,0 | **gancho**: 40 carnes perdidas |
| 8,9 | a comida envelhece: três estados |
| 13,5 | 2 dias, 4 dias |
| 18,9 | como parar o prazo |
| 26,6 | **problema**: a energia cai |
| 33,9 | 1 h 30 e volta a envelhecer |
| 39,3 | **virada**: recomeça de onde parou |
| 45,8 | o que fazer |
| 53,2 | 4 contra 280 dias |
| 58,9 | regra, pergunta e envio |
| 65,8 | fim da voz |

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
| zumbi | `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f`, `zumbi.traje_mechanic_m`, `zumbi.07` | a revisar | quintal e janela oeste (T0 a T8); invadem na T9 |
| objeto | `objeto.baseballbat` | sim | arma, encostada na mesa; usada na T9 |
| animação | `animacao.s_attackfloorbat`, `animacao.s_attackbat02_hit`, `animacao.s_shove_bat`, `animacao.s_walkbwdaimbat`, `animacao.s_lootlow`, `animacao.s_emotesmellgag`, `animacao.z_walk`, `animacao.z_doorbang`, `animacao.z_climbwindowobstacle`, `animacao.z_getup`, `animacao.z_staggerbackfall`, `animacao.z_shovefall` | ver Central | cena viva |
| som | `som.portas_e_janelas_thump1_wav`*, `som.portas_e_janelas_smashwindow_wav`*, `som.combate_batswing_wav`*, `som.combate_bathit_wav`* | não | janela e luta |
| animal | nenhum | | `animal.mouse` do mapa fica fora do quadro |
| efeito | `efeito.luz_lampiao` | sim | luz do lampião |
| som | `som.casa_e_construcao_fridgehum_ogg`*, `som.ambiente_e_clima_ambientinsidewind_ogg`* | nenhum som está aprovado | geladeira ligada, casa sem energia |
| som | `som.jogo_b42_object_container_fridge_door_open_01_ogg`, `som.jogo_b42_object_container_fridge_door_close_01_ogg`, `som.jogo_b42_object_container_fridge_transfer_items_01_ogg` | não existem no catálogo | sons da própria geladeira no jogo |

## Identidade
- **Paleta:** azulejo claro e sol quase neutro de verão (tabela do jogo, 12 h a 15 h 24); verde-mofo só no que estragou.
- **Luz:** a luminária e o zumbido da geladeira morrem juntos em "cai"; dali em diante, lampião.
- **Câmera:** altura do freezer e da bancada; de cima só para mostrar quantidade.
- **Ação:** guardar e tirar da geladeira; zumbis cercam a janela oeste o vídeo todo e invadem no fecho (taco).
- **Objeto-símbolo:** a Geladeira Branca. **Acessório:** nenhum.
- **Diferença do vizinho:** EP65 é cozinha à noite, inverno, fogão e vermelho-tomate; aqui é meio-dia, verão, geladeira e verde-mofo. EP67 é horta aberta.

## Decupagem
### T0 · gancho · o freezer cheio
| campo | decisão | motivo |
|---|---|---|
| fala | Você tem quarenta carnes no freezer, e a energia cai. Em pouco mais de quatro dias, tudo apodrece. | perda em cena, com dois números |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@6,19 | o assunto e o lugar no mesmo quadro |
| luz | 12 h 00 → 12 h 06; sol de verão do alto e luminária acesa na bancada (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.beef` na direita; guarda no freezer (porta de cima) | item pousado antes do gesto |
| animação | `Loot:high` (abre o freezer) → `Loot:high` em "freezer" (guarda) → `Loot:high` (empurra para o fundo) → `Loot:high` (fecha) | ação-assinatura; o freezer do jogo fica no alto (FreezerPosition = High) |
| linha do tempo | 0–1 s abre o freezer; 1–2 s guarda a carne ("freezer"); 2–3 s arruma a pilha; 3–4 s pega outra do freezer para conferir; 4–5 s devolve; 5–6,9 s empurra e fecha a porta ("apodrece"). Fundo: `zumbi.traje_postal_m` e `zumbi.traje_bathrobe_f` cruzam o quintal (`animacao.z_walk`) até a janela oeste. Modal: 40 CARNES → +4 DIAS → PODRE | cada segundo tem ação do jogo |
| animais | nenhum; zumbis: `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f`, fora, atrás da janela oeste (x < 6, z 18) | fundo vivo, fora da casa |
| objetos | `movel.appliances_refrigeration_01_0` parede sul@6,20; `objeto.beef` freezer@6,20 (cheio, visível com a porta aberta); `movel.appliances_cooking_01_12` parede sul@8,20; `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.lamp` bancada@7,20 (acesa); `objeto.lantern_hurricane` mesa@9.3,18.5 (apagado: ainda há energia); `objeto.baseballbat` encostado na mesa@8.6,18.7 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | abre do alto e desce até o médio: a cozinha inteira, depois o freezer aberto cheio de carne | tipo diferente da tomada anterior |
| transição | corte (da abertura) | troca com motivo |
| duração | 6,9 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.jogo_b42_object_container_fridge_door_open_01_ogg` abre a porta; `som.jogo_b42_object_container_fridge_transfer_items_01_ogg` a carne entra; `som.casa_e_construcao_fridgehum_ogg` zumbido da geladeira ligada | no quadro da ação |
| modal | A · `Q.bloco`: 40 CARNES → +4 DIAS → PODRE (cada parte na sua palavra) em "quarenta" | entra na palavra |
| fato | movel-appliances-refrigeration-01-0, comida-carne-bovina, est-descongela | 20 ÷ 0,5 = 40; 1,5 h descongelando + 4 dias |

```tomada
{"fala": "Você tem quarenta carnes no freezer, e a energia cai. Em pouco mais de quatro dias, tudo apodrece.",
 "lugar": "cenario.sb_casaSuburbio:geladeira@6,19",
 "hora": [12, 12.1],
 "acoes": [{"acao": "Loot:high", "palavra": "freezer", "alvo": "freezer@6,20", "larga": {"item": "objeto.beef", "mao": "R", "onde": "freezer@6,20"}}, {"acao": "Loot:high", "palavra": "quatro", "alvo": "freezer@6,20", "pega": {"item": "objeto.beef", "mao": "R"}}, {"acao": "Loot:high", "palavra": "apodrece", "alvo": "freezer@6,20", "larga": {"item": "objeto.beef", "mao": "R", "onde": "freezer@6,20"}}],
 "maos_inicio": {"R": "objeto.beef", "L": null},
 "quem": ["S", "zumbi.traje_postal_m", "zumbi.traje_bathrobe_f"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": null},
 "modais": [{"palavra": "quarenta", "numeros": [40, 4], "nivel": "A"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede sul@6,20"}, {"id": "objeto.beef", "onde": "freezer@6,20", "estado": "cheio, visível com a porta aberta", "dentro": "movel.appliances_refrigeration_01_0"}, {"id": "movel.appliances_cooking_01_12", "onde": "parede sul@8,20"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "acesa"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "apagado: ainda há energia"}, {"id": "objeto.baseballbat", "onde": "chão@8.6,18.7", "estado": "em pé, encostado na mesa; pega na T9"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda há energia"}],
 "derivados": [{"numero": 40, "motivo": "freezer 20 ÷ Carne Bovina 0,5"}],
 "sons": [{"id": "som.jogo_b42_object_container_fridge_door_open_01_ogg", "causa": "abre a porta"}, {"id": "som.jogo_b42_object_container_fridge_transfer_items_01_ogg", "causa": "a carne entra"}, {"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "zumbido da geladeira ligada"}],
 "entra_de": "abertura",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "freezer", "onde": "cena", "ve": "o freezer aberto, cheio de carne", "id": "objeto.beef"}, {"palavra": "quatro", "onde": "modal", "ve": "+4 DIAS entra depois das 40 carnes"}, {"palavra": "apodrece", "onde": "modal", "ve": "o ícone da carne vira o da carne podre"}]}}
```

### T1 · fácil · a comida envelhece
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro: a comida envelhece. Passa de Fresco a Não Fresco, depois Podre. | responde por que apodrece: os nomes que o jogo mostra |
| lugar | `cenario.sb_casaSuburbio`*, mesa@9,17.3 | o assunto e o lugar no mesmo quadro |
| luz | 12 h 12 → 12 h 18; sol de verão do alto e luminária acesa na bancada (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia: três carnes na mesa; pega a fresca e devolve | item pousado antes do gesto |
| animação | `animacao.s_walk` → `Loot` em "Fresco" → `Loot` em "Não Fresco" → `animacao.s_emotesmellbad` em "Podre" | reage ao cheiro da podre |
| linha do tempo | 0–1 s anda até a mesa; 1–2 s pega a carne fresca ("Fresco"); 2–3 s pousa e arrasta a segunda ("Não Fresco"); 3–4,6 s cheira a podre e afasta o rosto ("Podre"). Fundo: `zumbi.traje_postal_m` chega à janela oeste, `zumbi.traje_bathrobe_f` atrás (`animacao.z_walk`). Modal: os três nomes | cada segundo tem ação do jogo |
| animais | nenhum; zumbis: `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f`, fora, atrás da janela oeste (x < 6, z 18) | fundo vivo, fora da casa |
| objetos | `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.beef` mesa@8.7,18.1 (Fresco); `objeto.beef` mesa@9,18.1 (Não Fresco: mesma malha, separada); `objeto.beefrotten` mesa@9.3,18.1 (Podre); `objeto.lamp` bancada@7,20 (acesa); `objeto.lantern_hurricane` mesa@9.3,18.5 (apagado: ainda há energia); `objeto.baseballbat` encostado na mesa@8.6,18.7 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | médio, na altura do peito: ele de frente, as três carnes na mesa diante dele | tipo diferente da tomada anterior |
| transição | corte: foi até a mesa | troca com motivo |
| duração | 4,6 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.casa_e_construcao_fridgehum_ogg` zumbido da geladeira ligada | no quadro da ação |
| modal | B · `Q.bloco`: FRESCO · NÃO FRESCO · PODRE (cada nome na sua palavra) em "Fresco" | entra na palavra |
| fato | est-estados | sem conta |

```tomada
{"fala": "Primeiro: a comida envelhece. Passa de Fresco a Não Fresco, depois Podre.",
 "lugar": "cenario.sb_casaSuburbio:mesa@9,17.3",
 "hora": [12.2, 12.3],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "mesa@9,17.3"}, {"acao": "Loot", "palavra": "Fresco", "alvo": "mesa@8.7,18.1", "pega": {"item": "objeto.beef", "mao": "R"}}, {"acao": "Loot", "palavra": "Não Fresco", "alvo": "mesa@8.7,18.1", "larga": {"item": "objeto.beef", "mao": "R", "onde": "mesa@8.7,18.1"}}, {"acao": "animacao.s_emotesmellbad", "palavra": "Podre", "alvo": "mesa@9.3,18.1"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_postal_m", "zumbi.traje_bathrobe_f"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Fresco", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.beef", "onde": "mesa@8.7,18.1", "estado": "Fresco"}, {"id": "objeto.beef", "onde": "mesa@9,18.1", "estado": "Não Fresco: mesma malha, separada"}, {"id": "objeto.beefrotten", "onde": "mesa@9.3,18.1", "estado": "Podre"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "acesa"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "apagado: ainda há energia"}, {"id": "objeto.baseballbat", "onde": "chão@8.6,18.7", "estado": "em pé, encostado na mesa; pega na T9"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda há energia"}],
 "sons": [{"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "zumbido da geladeira ligada"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Fresco", "onde": "cena", "ve": "a 1ª carne da mesa", "id": "objeto.beef"}, {"palavra": "Não Fresco", "onde": "modal", "ve": "o nome do estado, em amarelo, entre os outros dois"}, {"palavra": "Podre", "onde": "cena", "ve": "a carne podre na ponta da mesa", "id": "objeto.beefrotten"}]}}
```

### T2 · fácil · o prazo da carne
| campo | decisão | motivo |
|---|---|---|
| fala | Fora da geladeira, a Carne Bovina fica fresca dois dias. No quarto dia, apodrece. | responde em quanto tempo: número base |
| lugar | `cenario.sb_casaSuburbio`*, mesa@9,17.3 | o assunto e o lugar no mesmo quadro |
| luz | 12 h 24 → 12 h 30; sol de verão do alto e luminária acesa na bancada (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | pega `objeto.beef` da mesa com a direita e leva para a geladeira | item pousado antes do gesto |
| animação | `Loot` (afasta a podre) → `Loot` em "Carne" (pega a fresca) → `animacao.s_walk` até a geladeira | pega a carne fresca para guardar |
| linha do tempo | 0–1 s empurra a podre para a ponta; 1–2 s pega a carne fresca ("Carne"); 2–3 s vira para a geladeira; 3–5,4 s anda até ela com a carne na mão ("quarto"). Fundo: `zumbi.traje_postal_m` bate na janela (`animacao.z_doorbang`), `zumbi.traje_bathrobe_f` e `zumbi.traje_mechanic_m` chegam. Modal: contador 0 → 2 → 4 | cada segundo tem ação do jogo |
| animais | nenhum; zumbis: `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f`, `zumbi.traje_mechanic_m`, fora, atrás da janela oeste (x < 6, z 18) | fundo vivo, fora da casa |
| objetos | `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.beef` mesa@8.7,18.1 (a que ele pega); `objeto.beef` mesa@9,18.1 (Não Fresco); `objeto.beefrotten` mesa@9.3,18.1; `objeto.lamp` bancada@7,20 (acesa); `objeto.lantern_hurricane` mesa@9.3,18.5 (apagado: ainda há energia); `objeto.baseballbat` encostado na mesa@8.6,18.7 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | perto, item e mãos em destaque: a mão e a carne, e acompanha até a geladeira | tipo diferente da tomada anterior |
| transição | mistura: baixa o braço e pega | troca com motivo |
| duração | 5,4 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.casa_e_construcao_fridgehum_ogg` zumbido da geladeira ligada | no quadro da ação |
| modal | B · `Q.bloco`: CARNE BOVINA: contador de dias 0 → 2 (verde) em "dois", 2 → 4 (amarelo; no 4 vira PODRE, verde-mofo) em "quarto" | entra na palavra |
| fato | comida-carne-bovina | sem conta |

```tomada
{"fala": "Fora da geladeira, a Carne Bovina fica fresca dois dias. No quarto dia, apodrece.",
 "lugar": "cenario.sb_casaSuburbio:da mesa@9,17.3 à geladeira@6,19",
 "hora": [12.4, 12.5],
 "acoes": [{"acao": "Loot", "alvo": "mesa@9.3,18.1"}, {"acao": "Loot", "palavra": "Carne", "alvo": "mesa@8.7,18.1", "pega": {"item": "objeto.beef", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "quarto", "alvo": "geladeira@6,19"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_postal_m", "zumbi.traje_bathrobe_f", "zumbi.traje_mechanic_m"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "dois", "numeros": [2, 4], "nivel": "B"}],
 "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.beef", "onde": "mesa@8.7,18.1", "estado": "a que ele pega"}, {"id": "objeto.beef", "onde": "mesa@9,18.1", "estado": "Não Fresco"}, {"id": "objeto.beefrotten", "onde": "mesa@9.3,18.1"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "acesa"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "apagado: ainda há energia"}, {"id": "objeto.baseballbat", "onde": "chão@8.6,18.7", "estado": "em pé, encostado na mesa; pega na T9"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda há energia"}],
 "sons": [{"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "zumbido da geladeira ligada"}],
 "entra_de": "T1.fim",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "dois", "onde": "modal", "ve": "contador de dias sobe de 0 a 2, em verde"}, {"palavra": "quarto", "onde": "modal", "ve": "o contador sobe de 2 a 4 em amarelo (Não Fresco) e, no 4, vira PODRE em verde-mofo"}, {"palavra": "apodrece", "onde": "cena", "ve": "a carne podre ao lado da fresca", "id": "objeto.beefrotten"}]}}
```

### T3 · médio · o freezer para o prazo
| campo | decisão | motivo |
|---|---|---|
| fala | Para a carne não estragar, ponha a carne no freezer, em cima. Em quatro horas, ela congela e para de envelhecer. | responde como parar o prazo: onde e quanto |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@6,19 | o assunto e o lugar no mesmo quadro |
| luz | 12 h 48 → 12 h 54; sol de verão do alto e luminária acesa na bancada (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.beef` na direita (a que pegou na mesa); guarda em cima | item pousado antes do gesto |
| animação | `Loot:high` (abre) → `Loot:high` em "freezer" (guarda) → `Loot:high` (fecha) → `Loot` (arruma a geladeira de baixo) | mesma ação, na altura do freezer |
| linha do tempo | 0–1 s abre o freezer; 1–2 s ajeita espaço; 2–3 s guarda a carne ("freezer"); 3–4 s fecha; 4–5 s abre a porta de baixo ("quatro"); 5–6 s ajeita a caixa de ovos; 6–7,7 s fecha ("envelhecer"). Fundo: `zumbi.traje_postal_m` e `zumbi.traje_bathrobe_f` batem na janela ao lado dele, do lado de fora; `zumbi.traje_mechanic_m` anda atrás. Modal: 4 HORAS → CONGELADO | cada segundo tem ação do jogo |
| animais | nenhum; zumbis: `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f`, `zumbi.traje_mechanic_m`, fora, atrás da janela oeste (x < 6, z 18) | fundo vivo, fora da casa |
| objetos | `movel.appliances_refrigeration_01_0` parede sul@6,20; `objeto.beef` freezer@6,20 (cheio); `movel.fixtures_counters_01_26` parede sul@10,20; `objeto.lamp` bancada@7,20 (acesa); `objeto.lantern_hurricane` mesa@9.3,18.5 (apagado: ainda há energia); `objeto.eggcarton` geladeira@6,20; `objeto.baseballbat` encostado na mesa@8.6,18.7 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | do alto, parado: o freezer cheio visto de cima | tipo diferente da tomada anterior |
| transição | mistura: chega à geladeira com a carne na mão | troca com motivo |
| duração | 7,7 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.jogo_b42_object_container_fridge_door_open_01_ogg` abre a porta; `som.jogo_b42_object_container_fridge_transfer_items_01_ogg` a carne entra; `som.jogo_b42_object_container_fridge_door_close_01_ogg` fecha a porta; `som.portas_e_janelas_thump1_wav` zumbi bate na janela oeste | no quadro da ação |
| modal | B · `Q.bloco`: FREEZER: 4 HORAS → CONGELADO · PARA DE ENVELHECER em "quatro" | entra na palavra |
| fato | est-congela | sem conta |

```tomada
{"fala": "Para a carne não estragar, ponha a carne no freezer, em cima. Em quatro horas, ela congela e para de envelhecer.",
 "lugar": "cenario.sb_casaSuburbio:geladeira@6,19",
 "hora": [12.8, 12.9],
 "acoes": [{"acao": "Loot:high", "palavra": "freezer", "alvo": "freezer@6,20", "larga": {"item": "objeto.beef", "mao": "R", "onde": "freezer@6,20"}}, {"acao": "Loot", "palavra": "quatro", "alvo": "geladeira@6,20", "pega": {"item": "objeto.eggcarton", "mao": "R"}}, {"acao": "Loot", "palavra": "envelhecer", "alvo": "geladeira@6,20", "larga": {"item": "objeto.eggcarton", "mao": "R", "onde": "geladeira@6,20"}}],
 "maos_inicio": {"R": "objeto.beef", "L": null},
 "quem": ["S", "zumbi.traje_postal_m", "zumbi.traje_bathrobe_f", "zumbi.traje_mechanic_m"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "quatro", "numeros": [4], "nivel": "B"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede sul@6,20"}, {"id": "objeto.beef", "onde": "freezer@6,20", "estado": "cheio", "dentro": "movel.appliances_refrigeration_01_0"}, {"id": "objeto.eggcarton", "onde": "geladeira@6,20", "dentro": "movel.appliances_refrigeration_01_0"}, {"id": "movel.fixtures_counters_01_26", "onde": "parede sul@10,20"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "acesa"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "apagado: ainda há energia"}, {"id": "objeto.baseballbat", "onde": "chão@8.6,18.7", "estado": "em pé, encostado na mesa; pega na T9"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda há energia"}],
 "sons": [{"id": "som.jogo_b42_object_container_fridge_door_open_01_ogg", "causa": "abre a porta"}, {"id": "som.jogo_b42_object_container_fridge_transfer_items_01_ogg", "causa": "a carne entra"}, {"id": "som.jogo_b42_object_container_fridge_door_close_01_ogg", "causa": "fecha a porta"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "zumbi bate na janela oeste"}],
 "entra_de": "T2.fim",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "freezer", "onde": "cena", "ve": "a carne entra no freezer, em cima", "id": "objeto.beef"}, {"palavra": "quatro", "onde": "modal", "ve": "4 HORAS → CONGELADO"}, {"palavra": "envelhecer", "onde": "modal", "ve": "PARA DE ENVELHECER"}]}}
```

### T4 · médio · a energia cai
| campo | decisão | motivo |
|---|---|---|
| fala | Só que o freezer precisa de energia. No modo Apocalipse, ela cai entre o dia catorze e o trinta. | o problema: o freezer depende de energia |
| lugar | `cenario.sb_casaSuburbio`*, da geladeira à mesa@8,17.5 | o assunto e o lugar no mesmo quadro |
| luz | 13 h 00 → 13 h 06; sol de verão e luminária acesa, que apaga em "cai" (4,8 s); ele acende o lampião a 6,3 s | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia: porta fechada | item pousado antes do gesto |
| animação | `animacao.s_walk` → `Loot` (mexe na mesa) → `animacao.s_emotespooked` em "cai" → `Loot` (acende o lampião) | anda da geladeira à mesa e leva um susto quando a luz apaga |
| linha do tempo | 0–1 s sai da geladeira; 1–2 s anda até a mesa; 2–3 s junta as carnes; 3–4 s pega o lampião; 4–5 s a luminária apaga ("cai") e ele se assusta; 5–6 s vira para a mesa; 6–7,3 s acende o lampião. Fundo: três zumbis na janela oeste batendo, `zumbi.07` chega pelo quintal. Modal: CORTE DE ENERGIA · DIA 14 A 30 | cada segundo tem ação do jogo |
| animais | nenhum; zumbis: `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f`, `zumbi.traje_mechanic_m`, `zumbi.07`, fora, atrás da janela oeste (x < 6, z 18) | fundo vivo, fora da casa |
| objetos | `movel.appliances_refrigeration_01_0` parede sul@6,20; `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.lamp` bancada@7,20 (apaga em "cai"); `objeto.lantern_hurricane` mesa@9.3,18.5 (apagado; ele acende na passagem para T5); `objeto.baseballbat` encostado na mesa@8.6,18.7 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | segue o personagem de lado: acompanha da geladeira até perto da mesa; a luminária fica no quadro e apaga atrás dele | tipo diferente da tomada anterior |
| transição | corte: porta fechada, ele sai da geladeira | troca com motivo |
| duração | 7,3 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.casa_e_construcao_fridgehum_ogg` o zumbido para em "cai"; `som.portas_e_janelas_thump1_wav` zumbi bate na janela oeste | no quadro da ação |
| modal | B · `Q.bloco`: CORTE DE ENERGIA · DIA 14 A 30 · APOCALIPSE em "catorze" | entra na palavra |
| fato | ene-corte-luz | sem conta |

```tomada
{"fala": "Só que o freezer precisa de energia. No modo Apocalipse, ela cai entre o dia catorze e o trinta.",
 "lugar": "cenario.sb_casaSuburbio:da geladeira à mesa@8,17.5",
 "hora": [13, 13.1],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "mesa@9,17.3"}, {"acao": "Loot", "palavra": "energia", "alvo": "mesa@9,18"}, {"acao": "animacao.s_emotespooked", "palavra": "cai", "alvo": "bancada@7,20"}, {"acao": "Loot", "palavra": "trinta", "alvo": "mesa@9.3,18.5"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_postal_m", "zumbi.traje_bathrobe_f", "zumbi.traje_mechanic_m", "zumbi.07"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "catorze", "numeros": [14, 30], "nivel": "B"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede sul@6,20"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "apaga em \"cai\""}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "apagado; ele acende no fim da tomada"}, {"id": "objeto.baseballbat", "onde": "chão@8.6,18.7", "estado": "em pé, encostado na mesa; pega na T9"}],
 "fontes": [{"id": "objeto.lamp", "acesa": true, "apaga": 4.8}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda há energia até \"cai\"", "acende": 6.3}],
 "sons": [{"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "o zumbido para em \"cai\""}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "zumbi bate na janela oeste"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "energia", "onde": "cena", "ve": "a geladeira ligada, que depende da energia", "id": "movel.appliances_refrigeration_01_0"}, {"palavra": "cai", "onde": "cena", "ve": "a luminária apaga e ele se assusta", "id": "objeto.lamp"}, {"palavra": "catorze", "onde": "modal", "ve": "CORTE DE ENERGIA · DIA 14 A 30"}]}}
```

### T5 · extra · descongela em 1 h 30
| campo | decisão | motivo |
|---|---|---|
| fala | Sem energia, a carne descongela em uma hora e meia e volta a envelhecer. | o que acontece depois do corte, e em quanto tempo |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@6,19 | o assunto e o lugar no mesmo quadro |
| luz | 13 h 12 → 14 h 42; sol de verão mais de lado; luminária apagada (sem energia); lampião aceso na mesa (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia; tira `objeto.beef` do freezer com a direita e leva à mesa | item pousado antes do gesto |
| animação | `animacao.s_walk` → `Loot:high` em "descongela" (tira a carne) → `Loot:high` (fecha) → `animacao.s_walk` até a mesa; reação do kit: decepção em "descongela" | abre o freezer, tira a carne e baixa a cabeça: ela volta a envelhecer, mas ainda não estragou |
| linha do tempo | 0–1 s anda até a geladeira; 1–2 s abre o freezer e tira a carne ("descongela"); 2–3 s fecha a porta; 3–4 s baixa a cabeça, andando; 4–5,4 s leva a carne até a mesa ("envelhecer"). Fundo: `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f` e `zumbi.traje_mechanic_m` na janela. Modal: 1 H 30 → DESCONGELADA | cada segundo tem ação do jogo |
| animais | nenhum; zumbis: `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f`, `zumbi.traje_mechanic_m`, fora, atrás da janela oeste (x < 6, z 18) | fundo vivo, fora da casa |
| objetos | `movel.appliances_refrigeration_01_0` parede sul@6,20; `objeto.beef` freezer@6,20 (descongelada); `movel.appliances_cooking_01_12` parede sul@8,20; `objeto.lamp` bancada@7,20 (apagada: sem energia); `objeto.lantern_hurricane` mesa@9.3,18.5 (acende no começo da tomada); `objeto.baseballbat` encostado na mesa@8.6,18.7 | 3 ou mais objetos do lugar, apoiados na superfície |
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
 "acoes": [{"acao": "animacao.s_walk", "alvo": "geladeira@6,19"}, {"acao": "Loot:high", "palavra": "descongela", "alvo": "freezer@6,20", "pega": {"item": "objeto.beef", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "envelhecer", "alvo": "mesa@9,17.3"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_postal_m", "zumbi.traje_bathrobe_f", "zumbi.traje_mechanic_m"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "uma", "numeros": [1.5], "nivel": "B"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede sul@6,20"}, {"id": "objeto.beef", "onde": "freezer@6,20", "estado": "descongelada", "dentro": "movel.appliances_refrigeration_01_0"}, {"id": "movel.appliances_cooking_01_12", "onde": "parede sul@8,20"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "apagada: sem energia"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "aceso desde a T4"}, {"id": "objeto.baseballbat", "onde": "chão@8.6,18.7", "estado": "em pé, encostado na mesa; pega na T9"}],
 "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "a energia caiu em T4"}, {"id": "objeto.lantern_hurricane", "acesa": true}],
 "passagem": "passa 1 h 30: é o tempo de descongelar falado",
 "sons": [{"id": "som.jogo_b42_object_container_fridge_door_open_01_ogg", "causa": "abre a porta"}, {"id": "som.jogo_b42_object_container_fridge_door_close_01_ogg", "causa": "fecha a porta"}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "passagem de 1 h 30: o tempo de descongelar falado"},
 "reacoes": [{"tipo": "decepcao", "palavra": "descongela"}],
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Sem energia", "onde": "cena", "id": "objeto.lamp", "ve": "a luminária apagada na bancada"}, {"palavra": "descongela", "onde": "animacao", "ve": "tira a carne do freezer e baixa a cabeça"}, {"palavra": "uma hora", "onde": "modal", "ve": "1 H 30 → DESCONGELADA"}, {"palavra": "envelhecer", "onde": "modal", "ve": "VOLTA A ENVELHECER"}]}}
```

### T6 · extra · de onde parou
| campo | decisão | motivo |
|---|---|---|
| fala | Ela não volta nova: recomeça de onde parou. Congelada fresca, ainda dura. Congelada quase podre, apodrece logo. | virada: a hora de congelar decide |
| lugar | `cenario.sb_casaSuburbio`*, mesa@9,17.3 | o assunto e o lugar no mesmo quadro |
| luz | 14 h 48 → 14 h 54; sol de verão mais de lado; luminária apagada (sem energia); lampião aceso na mesa (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.beef` na direita; pousa na mesa ao lado da podre | item pousado antes do gesto |
| animação | `Loot` em "parou" (pousa) → `Loot` em "fresca" (levanta a boa) → `Loot` em "quase" (pega a podre) → `animacao.s_emotesmellgag` em "podre" → `Loot` (larga) | compara as duas e reprova a segunda |
| linha do tempo | 0–1 s pousa a carne ao lado da podre ("parou"); 1–2 s endireita as duas; 2–3 s levanta a boa ("fresca"); 3–4 s pousa e pega a podre ("quase"); 4–5 s engulha com o cheiro ("podre"); 5–6,5 s larga e limpa a mão. Fundo: os zumbis batem na janela, `zumbi.07` entre eles. Modal: duas barras | cada segundo tem ação do jogo |
| animais | nenhum; zumbis: `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f`, `zumbi.traje_mechanic_m`, `zumbi.07`, fora, atrás da janela oeste (x < 6, z 18) | fundo vivo, fora da casa |
| objetos | `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.beef` mesa@8.7,18.1 (a que ele pousa); `objeto.beefrotten` mesa@9.1,18.1; `objeto.lamp` bancada@7,20 (apagada: sem energia); `objeto.lantern_hurricane` mesa@9.3,18.5 (aceso); `objeto.baseballbat` encostado na mesa@8.6,18.7 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | do alto, parado: as duas carnes na mesa, ele de frente | tipo diferente da tomada anterior |
| transição | mistura: chega à mesa com a carne na mão | troca com motivo |
| duração | 6,5 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg` casa sem o zumbido da geladeira; `som.portas_e_janelas_thump1_wav` zumbi bate na janela oeste | no quadro da ação |
| modal | A · `Q.bloco`: duas barras: CONGELADA FRESCA (sobra quase tudo) · CONGELADA QUASE PODRE (sobra um fio) em "fresca" | entra na palavra |
| fato | est-idade-guardada | sem conta |

```tomada
{"fala": "Ela não volta nova: recomeça de onde parou. Congelada fresca, ainda dura. Congelada quase podre, apodrece logo.",
 "lugar": "cenario.sb_casaSuburbio:mesa@9,17.3",
 "hora": [14.8, 14.9],
 "acoes": [{"acao": "Loot", "palavra": "parou", "alvo": "mesa@8.7,18.1", "larga": {"item": "objeto.beef", "mao": "R", "onde": "mesa@8.7,18.1"}}, {"acao": "Loot", "palavra": "fresca", "alvo": "mesa@8.7,18.1", "pega": {"item": "objeto.beef", "mao": "R"}}, {"acao": "Loot", "alvo": "mesa@8.7,18.1", "larga": {"item": "objeto.beef", "mao": "R", "onde": "mesa@8.7,18.1"}}, {"acao": "Loot", "palavra": "quase", "alvo": "mesa@9.1,18.1", "pega": {"item": "objeto.beefrotten", "mao": "R"}}, {"acao": "animacao.s_emotesmellgag", "palavra": "podre", "alvo": "mesa@9.1,18.1"}, {"acao": "Loot", "palavra": "logo", "alvo": "mesa@9.1,18.1", "larga": {"item": "objeto.beefrotten", "mao": "R", "onde": "mesa@9.1,18.1"}}],
 "maos_inicio": {"R": "objeto.beef", "L": null},
 "quem": ["S", "zumbi.traje_postal_m", "zumbi.traje_bathrobe_f", "zumbi.traje_mechanic_m", "zumbi.07"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "fresca", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.beef", "onde": "mesa@8.7,18.1", "estado": "a que ele pousa"}, {"id": "objeto.beefrotten", "onde": "mesa@9.1,18.1"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "apagada: sem energia"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "aceso"}, {"id": "objeto.baseballbat", "onde": "chão@8.6,18.7", "estado": "em pé, encostado na mesa; pega na T9"}],
 "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "a energia caiu em T4"}, {"id": "objeto.lantern_hurricane", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem o zumbido da geladeira"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "zumbi bate na janela oeste"}],
 "entra_de": "T5.fim",
 "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "fresca", "onde": "cena", "ve": "a carne congelada ainda fresca, boa", "id": "objeto.beef"}, {"palavra": "quase podre", "onde": "cena", "ve": "a que foi congelada quase podre: podre na mesa", "id": "objeto.beefrotten"}]}}
```

### T7 · extra · o que fazer com a carne
| campo | decisão | motivo |
|---|---|---|
| fala | Então, congele a carne ainda fresca. Quando a energia cair, use essa carne primeiro: ela apodrece em quatro dias. | o passo a passo: antes e depois do corte |
| lugar | `cenario.sb_casaSuburbio`*, mesa@9,17.3 | o assunto e o lugar no mesmo quadro |
| luz | 14 h 55 → 14 h 59; sol de verão mais de lado; luminária apagada (sem energia); lampião aceso na mesa (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia; pega `objeto.beef` da mesa com a direita e deixa na bancada@7,20 | item pousado antes do gesto |
| animação | `Loot` em "congele" (separa a carne boa) → `Loot` em "use" (pega) → `animacao.s_walk` → `Loot` em "quatro" (deixa à mão na bancada) | pega a carne que vai usar primeiro e devolve à mesa |
| linha do tempo | 0–1 s afasta a podre ("congele"); 1–2 s ajeita a boa; 2–3 s olha a janela, sem parar as mãos; 3–4 s pega a boa ("use"); 4–5 s anda até a bancada; 5–6 s pousa separada, na frente ("quatro"); 6–7,3 s volta um passo para as batatas. Fundo: os quatro zumbis na janela, batendo mais forte. Modal: 1 CONGELE · 2 USE PRIMEIRO · 4 DIAS | cada segundo tem ação do jogo |
| animais | nenhum; zumbis: `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f`, `zumbi.traje_mechanic_m`, `zumbi.07`, fora, atrás da janela oeste (x < 6, z 18) | fundo vivo, fora da casa |
| objetos | `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.beef` mesa@8.7,18.1 (a que ele usa primeiro); `objeto.beefrotten` mesa@9.1,18.1; `objeto.lamp` bancada@7,20 (apagada: sem energia); `objeto.lantern_hurricane` mesa@9.3,18.5 (aceso); `objeto.baseballbat` encostado na mesa@8.6,18.7 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | médio, na altura do peito: ele de frente, com a carne na mão | tipo diferente da tomada anterior |
| transição | mistura: continua na mesa | mesmo momento |
| duração | 7,3 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg` casa sem o zumbido da geladeira; `som.portas_e_janelas_thump1_wav` zumbi bate na janela oeste | no quadro da ação |
| modal | B · `Q.bloco`: 1 CONGELE FRESCA (em "congele") · 2 SEM ENERGIA: USE PRIMEIRO (em "use") · 4 DIAS (em "quatro") | entra na palavra |
| fato | est-idade-guardada, comida-carne-bovina | sem conta |

```tomada
{"fala": "Então, congele a carne ainda fresca. Quando a energia cair, use essa carne primeiro: ela apodrece em quatro dias.",
 "lugar": "cenario.sb_casaSuburbio:da mesa@9,17.3 à bancada@10,19",
 "hora": [14.92, 14.98],
 "acoes": [{"acao": "Loot", "palavra": "congele", "alvo": "mesa@9.1,18.1"}, {"acao": "Loot", "palavra": "use", "alvo": "mesa@8.7,18.1", "pega": {"item": "objeto.beef", "mao": "R"}}, {"acao": "animacao.s_walk", "alvo": "bancada@7,19"}, {"acao": "Loot", "palavra": "quatro", "alvo": "bancada@7,20", "larga": {"item": "objeto.beef", "mao": "R", "onde": "bancada@7,20"}}, {"acao": "animacao.s_walk", "palavra": "dias", "alvo": "bancada@10,19"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_postal_m", "zumbi.traje_bathrobe_f", "zumbi.traje_mechanic_m", "zumbi.07"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "quatro", "numeros": [4], "nivel": "B"}],
 "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.beef", "onde": "mesa@8.7,18.1", "estado": "congelada fresca: a que ele usa primeiro"}, {"id": "objeto.beefrotten", "onde": "mesa@9.1,18.1"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "apagada: sem energia"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "aceso"}, {"id": "objeto.baseballbat", "onde": "chão@8.6,18.7", "estado": "em pé, encostado na mesa; pega na T9"}],
 "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "a energia caiu em T4"}, {"id": "objeto.lantern_hurricane", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem o zumbido da geladeira"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "zumbi bate na janela oeste"}],
 "entra_de": "T6.fim",
 "exemplo": {"tipo": "passo", "partes": [{"palavra": "congele", "onde": "modal", "ve": "passo 1: CONGELE FRESCA"}, {"palavra": "use", "onde": "animacao", "ve": "pega a carne e deixa separada, à mão"}, {"palavra": "quatro", "onde": "modal", "ve": "4 DIAS para apodrecer"}]},
 "derivados": [{"numero": 4, "motivo": "prazo da carne falado em T2"}]}
```

### T8 · extra · a batata segura
| campo | decisão | motivo |
|---|---|---|
| fala | Para as semanas seguintes, guarde batata. Sem geladeira, só apodrece em duzentos e oitenta dias. | o estoque que não depende de energia |
| lugar | `cenario.sb_casaSuburbio`*, bancada@10,19 | o assunto e o lugar no mesmo quadro |
| luz | 15 h 00 → 15 h 06; sol de verão mais de lado; luminária apagada (sem energia); lampião aceso na mesa (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | pega `objeto.potato_ground` da bancada e guarda no armário, duas vezes | item pousado antes do gesto |
| animação | `Loot` em "batata" (pega) → `animacao.s_lootlow` em "geladeira" (guarda no armário) → `Loot` (pega outra) → `animacao.s_lootlow` em "oitenta" | mostra a batata e devolve à bancada |
| linha do tempo | 0–1 s pega uma batata ("batata"); 1–2 s agacha com ela; 2–3 s guarda no armário ("geladeira"); 3–4 s levanta e pega outra; 4–5 s agacha e guarda ("oitenta"); 5–5,8 s levanta e olha para a janela. Fundo: `zumbi.traje_postal_m` e `zumbi.traje_bathrobe_f` batem na janela. Modal: BATATA 0 → 280 DIAS | cada segundo tem ação do jogo |
| animais | nenhum; zumbis: `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f`, `zumbi.traje_mechanic_m`, `zumbi.07`, fora, atrás da janela oeste (x < 6, z 18) | fundo vivo, fora da casa |
| objetos | `movel.fixtures_counters_01_26` parede sul@10,20; `objeto.potato_ground` bancada@10,20 (quatro batatas); `movel.appliances_cooking_01_12` parede sul@8,20; `objeto.lamp` bancada@7,20 (apagada: sem energia); `objeto.lantern_hurricane` mesa@9.3,18.5 (aceso); `objeto.baseballbat` encostado na mesa@8.6,18.7 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | perto, item e mãos em destaque: as batatas e a mão | tipo diferente da tomada anterior |
| transição | corte: foi até a bancada | troca com motivo |
| duração | 5,8 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg` casa sem o zumbido da geladeira | no quadro da ação |
| modal | B · `Q.bloco`: CARNE 4 DIAS · BATATA contador 0 → 280 DIAS em "duzentos" | entra na palavra |
| fato | est-batata | sem conta |

```tomada
{"fala": "Para as semanas seguintes, guarde batata. Sem geladeira, só apodrece em duzentos e oitenta dias.",
 "lugar": "cenario.sb_casaSuburbio:bancada@10,19",
 "hora": [15, 15.1],
 "acoes": [{"acao": "Loot", "palavra": "batata", "alvo": "bancada@10,20", "pega": {"item": "objeto.potato_ground", "mao": "R"}}, {"acao": "animacao.s_lootlow", "palavra": "geladeira", "alvo": "armario@10,20", "larga": {"item": "objeto.potato_ground", "mao": "R", "onde": "armario@10,20"}}, {"acao": "Loot", "palavra": "duzentos", "alvo": "bancada@10,20", "pega": {"item": "objeto.potato_ground", "mao": "R"}}, {"acao": "animacao.s_lootlow", "palavra": "oitenta", "alvo": "armario@10,20", "larga": {"item": "objeto.potato_ground", "mao": "R", "onde": "armario@10,20"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_postal_m", "zumbi.traje_bathrobe_f", "zumbi.traje_mechanic_m", "zumbi.07"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "duzentos", "numeros": [4, 280], "nivel": "B"}],
 "objetos": [{"id": "movel.fixtures_counters_01_26", "onde": "parede sul@10,20"}, {"id": "objeto.potato_ground", "onde": "bancada@10,20", "estado": "quatro batatas"}, {"id": "movel.appliances_cooking_01_12", "onde": "parede sul@8,20"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "apagada: sem energia"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "aceso"}, {"id": "objeto.baseballbat", "onde": "chão@8.6,18.7", "estado": "em pé, encostado na mesa; pega na T9"}],
 "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "a energia caiu em T4"}, {"id": "objeto.lantern_hurricane", "acesa": true}],
 "derivados": [{"numero": 4, "motivo": "prazo da carne falado em T2"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem o zumbido da geladeira"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "batata", "onde": "cena", "ve": "a batata na mão, tirada da bancada", "id": "objeto.potato_ground"}, {"palavra": "duzentos", "onde": "modal", "ve": "BATATA: contador sobe de 0 a 280 dias, com CARNE 4 DIAS ao lado"}]}}
```

### T9 · fecho · regra e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: congele carne fresca e guarde batata. Quantas carnes você já perdeu? Manda pra quem só estoca carne. | regra + pergunta + envio |
| lugar | `cenario.sb_casaSuburbio`*, cozinha, da bancada@10,19 à janela oeste, recuando até @11,19 | o assunto e o lugar no mesmo quadro |
| luz | 15 h 18 → 15 h 24; sol de verão mais de lado; luminária apagada (sem energia); lampião aceso na mesa (até 3 m) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia; pega `objeto.baseballbat` com a direita | item pousado antes do gesto |
| animação | `animacao.s_walk` (pega o taco) → `animacao.s_attackfloorbat` → `animacao.s_walkbwdaimbat` → `animacao.s_attackbat02_hit` → `animacao.s_attackfloorbat` → `animacao.s_shove_bat` → `animacao.s_attackfloorbat` | fecho em luta: mata um por vez, recuando |
| linha do tempo | 0–1 s o vidro quebra ("Resumindo"), ele pega o taco e `zumbi.traje_postal_m` passa pela janela e cai (`animacao.z_climbwindowobstacle`); 1–2 s golpe no chão, `zumbi.traje_postal_m` morre ("congele"); 2–3 s recua um passo, `zumbi.traje_bathrobe_f` entra e levanta (`animacao.z_getup`); 3–4 s taco derruba `zumbi.traje_bathrobe_f` ("Quantas", `animacao.z_staggerbackfall`); 4–5 s golpe no chão, morre; 5–6 s recua para leste, `zumbi.traje_mechanic_m` chega e leva empurrão ("Manda", `animacao.z_shovefall`); 6–6,9 s golpe no chão, morre ("estoca"). Fundo: `zumbi.07` passa pela janela quebrada; lampião aceso. Modal: CONGELE AINDA FRESCA | cada segundo tem ação do jogo |
| animais | nenhum; zumbis: `zumbi.traje_postal_m`, `zumbi.traje_bathrobe_f`, `zumbi.traje_mechanic_m`, `zumbi.07`, entram pela janela oeste; morrem um por vez | a ameaça do fecho |
| objetos | `movel.appliances_refrigeration_01_0` parede sul@6,20; `movel.fixtures_counters_01_26` parede sul@10,20; `movel.furniture_tables_high_01_8` cozinha@9,18; `objeto.potato_ground` bancada@10,20; `objeto.lamp` bancada@7,20 (apagada: sem energia); `objeto.lantern_hurricane` mesa@9.3,18.5 (aceso); `objeto.baseballbat` encostado na mesa@8.6,18.7 (ele pega) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | piso de cozinha | piso real do mapa |
| câmera | sobe e abre até o lugar inteiro: da cozinha até a casa inteira sem luz | tipo diferente da tomada anterior |
| transição | corte: o vidro da janela quebra | troca com motivo |
| duração | 6,9 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg` casa sem energia; `som.portas_e_janelas_smashwindow_wav` o zumbi quebra a janela oeste; `som.combate_batswing_wav` taco no ar; `som.combate_bathit_wav` taco no zumbi | no quadro da ação |
| modal | C · `Q.bloco`: CONGELE AINDA FRESCA em "congele" | entra na palavra |
| fato | est-idade-guardada, est-batata | sem conta |

```tomada
{"fala": "Resumindo: congele carne fresca e guarde batata. Quantas carnes você já perdeu? Manda pra quem só estoca carne.",
 "lugar": "cenario.sb_casaSuburbio:cozinha, da bancada@10,19 à janela oeste",
 "hora": [15.3, 15.4],
 "acoes": [{"acao": "animacao.s_walk", "palavra": "Resumindo", "alvo": "mesa@8.6,18.7", "pega": {"item": "objeto.baseballbat", "mao": "R"}}, {"acao": "animacao.s_attackfloorbat", "palavra": "congele", "alvo": "zumbi.traje_postal_m"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "batata", "alvo": "zumbi.traje_bathrobe_f"}, {"acao": "animacao.s_attackbat02_hit", "palavra": "Quantas", "alvo": "zumbi.traje_bathrobe_f"}, {"acao": "animacao.s_attackfloorbat", "palavra": "perdeu", "alvo": "zumbi.traje_bathrobe_f"}, {"acao": "animacao.s_shove_bat", "palavra": "Manda", "alvo": "zumbi.traje_mechanic_m"}, {"acao": "animacao.s_attackfloorbat", "palavra": "estoca", "alvo": "zumbi.traje_mechanic_m"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_postal_m", "zumbi.traje_bathrobe_f", "zumbi.traje_mechanic_m", "zumbi.07"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null},
 "modais": [{"palavra": "congele", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede sul@6,20"}, {"id": "movel.fixtures_counters_01_26", "onde": "parede sul@10,20"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@9,18"}, {"id": "objeto.potato_ground", "onde": "bancada@10,20"}, {"id": "objeto.lamp", "onde": "bancada@7,20", "estado": "apagada: sem energia"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@9.3,18.5", "estado": "aceso"}, {"id": "objeto.baseballbat", "onde": "chão@8.6,18.7", "estado": "em pé, encostado na mesa; pega na T9"}],
 "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "a energia caiu em T4"}, {"id": "objeto.lantern_hurricane", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem energia"}, {"id": "som.portas_e_janelas_smashwindow_wav", "causa": "o zumbi quebra a janela oeste"}, {"id": "som.combate_batswing_wav", "causa": "taco no ar"}, {"id": "som.combate_bathit_wav", "causa": "taco no zumbi"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "congele", "onde": "cena", "id": "movel.appliances_refrigeration_01_0", "ve": "o freezer, onde a carne tem de entrar ainda fresca"}, {"palavra": "batata", "onde": "cena", "id": "objeto.potato_ground", "ve": "as batatas na bancada"}]}}
```

## Modais
Todas com `Q.bloco` (ícone + título; barras pela linha `barra`). Máximo de 2 nível A: T0 e T6.

| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| T0 | quarenta | `Q.bloco` | 40 CARNES → +4 DIAS → PODRE (cada parte na sua palavra) | `Item_BeefLoin` → `Item_BeefLoinRotten` | verde-mofo → vermelho | A |
| T1 | Fresco | `Q.bloco` | FRESCO · NÃO FRESCO · PODRE (cada nome na sua palavra) | `Item_BeefLoin` | verde · amarelo · verde-mofo | B |
| T2 | dois | `Q.bloco` | CARNE BOVINA: contador de dias 0 → 2 (verde) em "dois", 2 → 4 (amarelo; no 4 vira PODRE, verde-mofo) em "quarto" | `Item_BeefLoin` | verde → amarelo → verde-mofo | B |
| T3 | quatro | `Q.bloco` | FREEZER: 4 HORAS → CONGELADO · PARA DE ENVELHECER | `Item_BeefLoin` + `movel.appliances_refrigeration_01_0` | azul-gelo | B |
| T4 | catorze | `Q.bloco` | CORTE DE ENERGIA · DIA 14 A 30 · APOCALIPSE | `Item_Generator` | vermelho | B |
| T5 | uma | `Q.bloco` | 1 H 30 → DESCONGELADA · VOLTA A ENVELHECER | `Item_BeefLoin` | vermelho | B |
| T6 | fresca | `Q.bloco` | duas barras: CONGELADA FRESCA (sobra quase tudo) · CONGELADA QUASE PODRE (sobra um fio) | `Item_BeefLoin` | verde / verde-mofo | A |
| T7 | quatro | `Q.bloco` | 1 CONGELE FRESCA · 2 SEM ENERGIA: USE PRIMEIRO · 4 DIAS | `Item_BeefLoin` | verde | B |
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
▪ Freezer ligado: congela em 4 horas e para de envelhecer
▪ Sem energia, descongela em 1 h 30 e volta da idade em que parou
▪ Congele a carne ainda fresca: congelar não rejuvenesce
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
2. Freezer ligado: congela em 4 horas e para de envelhecer
3. Sem energia: descongela em 1 h 30 e volta de onde parou
4. Batata: só apodrece em 280 dias, fora da geladeira

Tempos do Apocalipse, em dias de jogo.
Inscreva-se para mais dicas. Jogo: https://projectzomboid.com
Canal de fã, sem ligação com a The Indie Stone.
#projectzomboid #zomboid #pzdicas #shorts
```

## Voz (ElevenLabs)
[curioso] Você tem quarenta carnes no freezer, e a energia cai. Em pouco mais de quatro dias, tudo apodrece.

[calmo] Primeiro: a comida envelhece. Passa de Fresco a Não Fresco, depois Podre.
Fora da geladeira, a Carne Bovina fica fresca dois dias. No quarto dia, apodrece.
Para a carne não estragar, ponha a carne no freezer, em cima. Em quatro horas, ela congela e para de envelhecer.

[sério] Só que o freezer precisa de energia. No modo Apocalipse, ela cai entre o dia catorze e o trinta.
Sem energia, a carne descongela em uma hora e meia e volta a envelhecer.
Ela não volta nova: recomeça de onde parou. Congelada fresca, ainda dura. Congelada quase podre, apodrece logo.

[confiante] Então, congele a carne ainda fresca. Quando a energia cair, use essa carne primeiro: ela apodrece em quatro dias.
Para as semanas seguintes, guarde batata. Sem geladeira, só apodrece em duzentos e oitenta dias.

[animado] Resumindo: congele carne fresca e guarde batata. Quantas carnes você já perdeu? Manda pra quem só estoca carne.

## Ideias para outros vídeos
- O que nunca vence: lata fechada, cereal e feijão seco (`comida-lata-fechada`, `comida-cereal`, `comida-feijao-preto-seco`).
- Geladeira ligada: envelhece 5 vezes mais devagar (`est-geladeira`); saiu das falas deste vídeo em 22/12.
- Cozinhar carne não zera a idade dela (`est-cozinhar-idade`).
- Quanto combustível o gerador gasta só para manter a geladeira ligada (`ene-gerador-consumo`).
- O prato herda a idade só do item base: dá para usar ingrediente velho? (EP65)
- Abate no dia certo: quanta carne cabe no freezer antes de estragar.

## Pendências
- Cena viva (22/12): montar no kit zumbi de fundo batendo na janela e atravessando-a, vidro quebrado na T9, golpe/queda/morte sincronizados e corpos no chão, recuo com golpe, luminária apagando e lampião aceso em cena.
- Janela oeste (6,18): conferir na prévia se aparece em cada câmera; se não aparecer, o zumbi é só fundo fora do quadro.
- Clima: `casaSuburbio` nasce em inverno no mapa. Luz e clima seguem o roteiro (`lugares-de-gravacao.md`): montar com clima e chão de verão só neste vídeo; o mapa não muda.
- `cenario.sb_casaSuburbio` não está aprovado na Central: revisar lá (não para o vídeo).
- Não existe malha de carne "não fresca" nem congelada: `objeto.beef` serve às duas, com o estado escrito na modal.
- Som de pousar item na mesa (T6 a T8): escolher o do jogo na montagem.
