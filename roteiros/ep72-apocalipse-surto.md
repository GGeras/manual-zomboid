---
ep: 72
tema: Apocalipse ou Surto (predefinições do sandbox)
responsavel: bruno
status: validado
nicho: Cidade e rua
estacao: inverno
build: B42.22
fatos: [sbx-predefinicao, sbx-zumbi-igual, sbx-pico-dia, sbx-ferimento, sbx-saque-muda, sbx-saque-igual, sbx-taco-alvos, zum-padrao, zum-velocidade, combate-ataque-multiplo, xp-sandbox-surto]
luz: noite de inverno na rua (21 h 00 → 22 h 30), exterior e, no fecho, interior; cinza-escuro neutro da tabela; lampião do jogo aceso perto dele em todas as tomadas; postes apagados
acao: fugir e lutar com zumbis (`animacao.s_attackbat`, `animacao.s_runlowsneak_bat`, `animacao.s_runbat`)
destaque: nível A em T0 (diferença 0) e T9 (pico no dia 20 × 28, vermelho); o resto B/C
variacoes: objeto.baseballbat, objeto.lantern_hurricane_handleupon, veiculo.car_ambulance_burnt, zumbi.traje_nurse_f
tomadas: aguardando — revisor-roteiro SEM ACHADO em 22/12 (12 tomadas, T0–T11); falta conferir_roteiro.py, que roda com o cfg
---

# EP72 — No Surto, o zumbi é o mesmo e o pico chega antes · ROTEIRO v1

**Gancho:** "Escolheu o modo Surto pra pegar zumbi mais fraco? A diferença na força dele é zero."
**Virada (capa):** no Surto, o pico de zumbis chega no dia 20, oito dias antes.
**Regra prática:** com pouco tempo pra jogar, escolha Surto e feche a base antes do dia 20; quer calma, escolha Apocalipse.
**Voz:** 168 palavras, cerca de 75 s com as pausas.

## Por que este ângulo
- O próprio jogo descreve o Surto como "mesma letalidade". O código confirma: o bloco do zumbi é idêntico nos dois arquivos.
- **Já dito e fora daqui:** golpe múltiplo por arma (EP45), aqui só o taco; bônus inicial de XP (EP60).
- **EP70** usa a rua de tarde, no verão. **Ponto registrado para o EP72: lado leste do mapa, x 40–49** (rua entre o furgão l185 e a ambulância l186, calçada sul e casa leste). O EP70 usa a praça central, x 14–28.
- **Não dizemos que o Surto é mais fácil.** Ele dá mais saque e XP e corte e arranhão começam com menos tempo de cura, mas o pico chega antes.
- Só entra o que difere entre `Apocalypse.lua` e `Outbreak.lua`, mais o que o iniciante acha que difere e é igual.

## Curva de retenção
| trecho | o que segura |
|---|---|
| T0 | golpe e "zero" no mesmo instante |
| T1–T2 | o que são os dois e o que não muda, com zumbis perto |
| T3–T4 | o mesmo golpe duas vezes: um zumbi, depois dois |
| T5–T8 | uma diferença por cena, com o objeto dela à vista |
| T9 | virada: a horda entra, o dia 20 aparece e ele foge |
| T10–T11 | base fechada, escolha e pergunta |

## Falas na escada
| fala | degrau | texto |
|---|---|---|
| 0 | gancho | Escolheu o modo Surto pra pegar zumbi mais fraco? A diferença na força dele é zero. |
| 1 | fácil | Primeiro, o básico: Apocalipse e Surto são pacotes prontos de regras. Escolha um ao criar o mundo. |
| 2 | fácil | Nos dois, o zumbi tem a mesma velocidade, força e visão. |
| 3 | médio | Agora veja o que muda. No Apocalipse, todo golpe corpo a corpo acerta só um zumbi. |
| 4 | médio | No Surto, o Taco de Beisebol acerta dois. |
| 5 | médio | No Surto, corte e arranhão pedem metade do tempo de cura. |
| 6 | médio | Saque é o que você acha pelo mapa. No Surto vem mais ferramenta e livro de habilidade. |
| 7 | médio | Mas comida, remédio e munição ficam iguais. |
| 8 | médio | A XP, que sobe habilidades, rende pelo menos vinte por cento a mais na maioria delas. |
| 9 | extra | Só que o Surto cobra: o pico de zumbis chega no dia vinte, oito dias antes do Apocalipse. |
| 10 | fecho | Resumindo: tem pouco tempo? Escolha Surto e feche a base antes do dia vinte. Quer calma? Escolha Apocalipse. |
| 11 | fecho | Qual dos dois você joga? Manda pra quem acha que Surto é moleza. |

## Decupagem
### T0 · gancho · a mesma força
| campo | decisão | motivo |
|---|---|---|
| fala | Escolheu o modo Surto pra pegar zumbi mais fraco? A diferença na força dele é zero. | desmente o que muita gente supõe, com número |
| lugar | `cenario.rua`*, ponto 1: rua leste, junto do bueiro (l199), 42.0,23.8 | asfalto aberto, fora do furgão e longe do ponto do EP70 |
| luz | 21 h 00; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.baseballbat` na direita | arma do vídeo |
| animação | `animacao.s_idleaimbat` → `animacao.s_attackbat` em "zero" | espera o zumbi e golpeia |
| animais | `zumbi.traje_waiter_diner_f` chega andando (`animacao.z_walk`) → `animacao.z_hitreact_headright` | um só, para o golpe ler |
| objetos | `objeto.lantern_hurricane_handleupon`; `veiculo.car_van_burnt`; `objeto.garbagebag_ground` | rua abandonada |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | alto da rua com neve e desce ao médio no golpe | lugar antes do assunto (C5) |
| transição | corte (da abertura) | lugar novo |
| duração | 6,6 s | 16 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.combate_batswing_wav`* no taco; `som.combate_bathit_wav`* no contato com o zumbi | som no quadro do golpe |
| modal | A · `Q.bloco` "FORÇA DO ZUMBI: APOCALIPSE NORMAL / SURTO NORMAL · DIFERENÇA 0" em "zero" | prova na tela |
| fato | sbx-zumbi-igual, zum-padrao | Strength = 2 nos dois arquivos |

```tomada
{"fala": "Escolheu o modo Surto pra pegar zumbi mais fraco? A diferença na força dele é zero.", "lugar": "cenario.rua:ponto 1", "hora": [21.0, 21.05], "acoes": [{"acao": "animacao.s_idleaimbat", "alvo": "Z1@43.7,23.8"}, {"acao": "animacao.s_attackbat", "palavra": "zero", "alvo": "Z1@43.1,23.8"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "zero", "numeros": ["0"], "nivel": "A"}], "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 41.0,24.4", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "objeto.garbagebag_ground", "onde": "46.2,20.2"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "batswing", "causa": "objeto.baseballbat"}, {"id": "bathit", "causa": "Z1"}], "derivados": [], "entra_de": "abertura", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "zumbi", "onde": "cena", "ve": "um zumbi chega andando e leva o golpe", "id": "Z1"}, {"palavra": "zero", "onde": "modal", "ve": "FORÇA NORMAL nos dois modos, DIFERENÇA 0"}]}, "termos": []}
```

### T1 · fácil · o que são os dois
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: Apocalipse e Surto são pacotes prontos de regras. Escolha um ao criar o mundo. | explica o termo |
| lugar | `cenario.rua`*, ponto 2: traseira do furgão queimado (l185), 43.0,20.4 | abrigo do golpe para a conversa |
| luz | 21 h 06; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.baseballbat` na direita, baixo | descansa a arma |
| animação | `animacao.s_walk` → `animacao.s_emoteyes` | recua até o furgão e explica |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `veiculo.car_van_burnt`; `objeto.lantern_hurricane_handleupon`; `objeto.doll` | a boneca do mapa na neve |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | médio, de frente | outro plano |
| transição | corte: já junto do furgão, outro ponto da rua | sai do corpo no chão |
| duração | 6,9 s | 17 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* no pé dele | passo no asfalto: o som mais próximo do passo na neve |
| modal | B · `Q.bloco` "APOCALIPSE / SURTO · PACOTES DE REGRAS" em "Apocalipse" | os dois nomes lado a lado, desenho que volta até o fim |
| fato | sbx-predefinicao | NewGameScreen aplica o pacote do modo |

```tomada
{"fala": "Primeiro, o básico: Apocalipse e Surto são pacotes prontos de regras. Escolha um ao criar o mundo.", "lugar": "cenario.rua:ponto 2", "hora": [21.1, 21.15], "acoes": [{"acao": "animacao.s_walk", "alvo": "furgao@43.0,20.4"}, {"acao": "Emote:yes", "palavra": "pacotes", "alvo": "camera"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "Apocalipse", "numeros": [], "nivel": "B"}], "objetos": [{"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 43.8,20.0", "estado": "aceso"}, {"id": "objeto.doll", "onde": "l230 do mapa, ao fundo"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "footsteps_concrete_01", "causa": "S"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "termo", "partes": [{"palavra": "Apocalipse", "onde": "modal", "ve": "cartão APOCALIPSE"}, {"palavra": "Surto", "onde": "modal", "ve": "cartão SURTO ao lado"}, {"palavra": "pacotes prontos", "onde": "modal", "ve": "PACOTES DE REGRAS embaixo dos dois"}]}, "termos": [{"termo": "Apocalipse", "explica": "são pacotes prontos de regras", "mostra": "modal"}, {"termo": "Surto", "explica": "são pacotes prontos de regras", "mostra": "modal"}]}
```

### T2 · fácil · o que fica igual
| campo | decisão | motivo |
|---|---|---|
| fala | Nos dois, o zumbi tem a mesma velocidade, força e visão. | fecha a dúvida do gancho |
| lugar | `cenario.rua`*, ponto 3: lado da ambulância queimada (l186), 44.3,26.8 | esconderijo com vista para a rua |
| luz | 21 h 15; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.baseballbat` na direita | arma do vídeo |
| animação | `animacao.s_runlowsneak_bat` | fugir agachado, a outra metade da ação do vídeo |
| animais | `zumbi.traje_police_m`, `zumbi.traje_nurse_f`, `zumbi.traje_farmer_m` andando a 6–8 m (`animacao.z_walk`) | três roupas diferentes, mesmo passo |
| objetos | `veiculo.car_ambulance_burnt`; `objeto.lantern_hurricane_handleupon`; `objeto.garbagebag_ground` | cobertura do nicho |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | alto: ele de um lado, os zumbis do outro | mostra distância |
| transição | corte: muda de esconderijo | outro ponto da rua |
| duração | 4,6 s | 11 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg`* no zumbi mais perto | som com causa |
| modal | B · `Q.bloco` "NOS DOIS: MESMA VELOCIDADE / MESMA FORÇA / MESMA VISÃO" em "mesma velocidade" | cada célula entra na sua palavra |
| fato | sbx-zumbi-igual, zum-velocidade | ficha do zumbi idêntica; 0% de corredores |

```tomada
{"fala": "Nos dois, o zumbi tem a mesma velocidade, força e visão.", "lugar": "cenario.rua:ponto 3", "hora": [21.25, 21.3], "acoes": [{"acao": "animacao.s_runlowsneak_bat", "alvo": "ambulancia@44.3,26.8"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "mesma velocidade", "numeros": [], "nivel": "B"}], "objetos": [{"id": "veiculo.car_ambulance_burnt", "onde": "l186 do mapa"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 43.6,27.6", "estado": "aceso"}, {"id": "objeto.garbagebag_ground", "onde": "44.2,24.4"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombie_vocal_b_aggro_01", "causa": "Z1"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "velocidade", "onde": "cena", "ve": "os zumbis andam na rua, sem correr", "id": "Z1"}, {"palavra": "força", "onde": "modal", "ve": "célula MESMA FORÇA"}, {"palavra": "visão", "onde": "modal", "ve": "célula MESMA VISÃO"}]}, "termos": []}
```

### T3 · médio · um golpe, um zumbi
| campo | decisão | motivo |
|---|---|---|
| fala | Agora veja o que muda. No Apocalipse, todo golpe corpo a corpo acerta só um zumbi. | primeira diferença, a mais visível |
| lugar | `cenario.rua`*, ponto 4: rua em frente à casa, 44.0,21.2 | espaço para o arco do taco, a 1,8 m do furgão |
| luz | 21 h 24; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.baseballbat` na direita | arma do vídeo |
| animação | `animacao.s_idleaimbat` → `animacao.s_attackbat` em "golpe" | um golpe, um alvo só |
| animais | `zumbi.traje_constructionworker_m` e `zumbi.traje_waiter_market_f` lado a lado, chegam andando (`animacao.z_walk`); só o 1º leva o golpe (`animacao.z_hitreact_headright`), o 2º continua | o 2º intacto é a regra à vista |
| objetos | `objeto.lantern_hurricane_handleupon`; `veiculo.car_van_burnt`; `objeto.garbagebag_ground` | mesma rua |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | médio de lado, os dois zumbis e o taco no quadro | o arco do golpe pede perfil |
| transição | corte: agora em luta | muda a ação |
| duração | 6,6 s | 16 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.combate_batswing_wav`* no taco; `som.combate_bathit_wav`* no contato com o 1º zumbi | som no quadro do golpe |
| modal | B · `Q.bloco` "APOCALIPSE: 1 ZUMBI POR GOLPE" em "um zumbi" | 1º cartão da comparação |
| fato | combate-ataque-multiplo | Ataque Múltiplo com Armas vem desligado no Apocalipse |

```tomada
{"fala": "Agora veja o que muda. No Apocalipse, todo golpe corpo a corpo acerta só um zumbi.", "lugar": "cenario.rua:ponto 4", "hora": [21.4, 21.45], "acoes": [{"acao": "animacao.s_idleaimbat", "alvo": "Z1@45.4,21.0"}, {"acao": "animacao.s_attackbat", "palavra": "golpe", "alvo": "Z1@45.0,21.0"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "um zumbi", "numeros": ["1"], "nivel": "B"}], "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 43.2,22.0", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "objeto.garbagebag_ground", "onde": "44.6,19.6"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "batswing", "causa": "objeto.baseballbat"}, {"id": "bathit", "causa": "Z1"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "causa", "partes": [{"palavra": "golpe", "onde": "animacao", "ve": "o taco passa pelos dois zumbis"}, {"palavra": "um zumbi", "onde": "cena", "ve": "só o 1º reage; o 2º continua de pé", "id": "Z1"}]}, "termos": []}
```

### T4 · médio · um golpe, dois zumbis
| campo | decisão | motivo |
|---|---|---|
| fala | No Surto, o Taco de Beisebol acerta dois. | o outro lado da comparação, a diferença mais visível |
| lugar | `cenario.rua`*, ponto 4: rua em frente à casa, 44.0,21.2 | espaço para o arco do taco, a 1,8 m do furgão |
| luz | 21 h 27; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.baseballbat` na direita | arma do vídeo |
| animação | `animacao.s_idleaimbat` → `animacao.s_attackbat02_hit` em "dois" | o mesmo golpe, dois alvos |
| animais | `zumbi.traje_constructionworker_m` e `zumbi.traje_waiter_market_f` lado a lado, chegam andando (`animacao.z_walk`) → `animacao.z_hitreact_headright` | os dois reagem ao mesmo golpe |
| objetos | `objeto.lantern_hurricane_handleupon`; `veiculo.car_van_burnt`; `objeto.garbagebag_ground` | mesma rua |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | alto, os dois zumbis no arco do taco | de cima se vê o golpe pegar os dois |
| transição | corte: mesmo ponto, os dois zumbis de volta ao lugar | o golpe recomeça com a regra do Surto |
| duração | 3,5 s | 8 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.combate_batswing_wav`* no taco; `som.combate_bathit_wav`* no contato com o 1º zumbi | som no quadro do golpe |
| modal | B · `Q.bloco` "ZUMBIS POR GOLPE COM O TACO: APOCALIPSE 1 / SURTO 2" em "dois" | o 2º cartão entra ao lado do 1º |
| fato | sbx-taco-alvos | MaxHitcount do taco = 2, com Ataque Múltiplo ligado |

```tomada
{"fala": "No Surto, o Taco de Beisebol acerta dois.", "lugar": "cenario.rua:ponto 4", "hora": [21.45, 21.5], "acoes": [{"acao": "animacao.s_idleaimbat", "alvo": "Z1@45.4,21.0"}, {"acao": "animacao.s_attackbat02_hit", "palavra": "dois", "alvo": "Z1@45.0,21.0"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "dois", "numeros": ["1", "2"], "nivel": "B"}], "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 43.2,22.0", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "objeto.garbagebag_ground", "onde": "44.6,19.6"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "batswing", "causa": "objeto.baseballbat"}, {"id": "bathit", "causa": "Z1"}], "derivados": [{"numero": "1", "motivo": "dito na T3"}], "entra_de": "corte", "exemplo": {"tipo": "causa", "partes": [{"palavra": "Taco de Beisebol", "onde": "cena", "ve": "o mesmo taco, os mesmos dois zumbis", "id": "objeto.baseballbat"}, {"palavra": "dois", "onde": "animacao", "ve": "um golpe e os dois reagem"}]}, "termos": []}
```

### T5 · médio · ferida mais curta
| campo | decisão | motivo |
|---|---|---|
| fala | No Surto, corte e arranhão pedem metade do tempo de cura. | segunda diferença, no corpo |
| lugar | `cenario.rua`*, ponto 5: calçada sul, junto do hidrante (l195), 41.2,29.2 | pausa depois da luta |
| luz | 21 h 36; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.bandage` na direita; o taco fica encostado no hidrante | as mãos cuidam da ferida |
| animação | `animacao.s_emotepainleftarm` → `animacao.s_band_larm` em "arranhão" → `animacao.s_emoteyes` em "cura" | sente a dor, enfaixa o braço e aprova |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.baseballbat`; `objeto.lantern_hurricane_handleupon`; `efeito.marca_ferimento_arranhao_antebraco_e` | ferida à vista |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | perto, no braço | a ferida é o assunto |
| transição | corte: longe da luta, na calçada sul | outro ponto |
| duração | 4,6 s | 11 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: sem som aprovado de curativo | não inventar |
| modal | C · `Q.bloco` "CORTE E ARRANHÃO NO SURTO: METADE DO TEMPO" em "metade" | sem hora exata |
| fato | sbx-ferimento | InjurySeverity 1 = × 0,5 |

```tomada
{"fala": "No Surto, corte e arranhão pedem metade do tempo de cura.", "lugar": "cenario.rua:ponto 5", "hora": [21.6, 21.65], "acoes": [{"acao": "animacao.s_emotepainleftarm", "alvo": "S.antebraco_e"}, {"acao": "Bandage:leftarm", "palavra": "arranhão", "alvo": "S.antebraco_e"}, {"acao": "Emote:yes", "palavra": "cura", "alvo": "camera"}], "maos_inicio": {"R": "objeto.bandage", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "metade", "numeros": [], "nivel": "C"}], "objetos": [{"id": "objeto.baseballbat", "onde": "encostado no hidrante l195, 40.7,29.2"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 42.2,29.6", "estado": "aceso"}, {"id": "efeito.marca_ferimento_arranhao_antebraco_e", "onde": "antebraço esquerdo"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "arranhão", "onde": "cena", "ve": "a marca no antebraço esquerdo", "id": "efeito.marca_ferimento_arranhao_antebraco_e"}, {"palavra": "metade", "onde": "modal", "ve": "METADE DO TEMPO"}]}, "termos": []}
```

### T6 · médio · mais saque
| campo | decisão | motivo |
|---|---|---|
| fala | Saque é o que você acha pelo mapa. No Surto vem mais ferramenta e livro de habilidade. | explica saque e mostra o que cresce |
| lugar | `cenario.rua`*, ponto 6: lixeiras da calçada (l203), 46.4,20.0 | saque de rua |
| luz | 21 h 48; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | vazia → `objeto.bookbrown` na direita | o livro é o que aparece mais |
| animação | `animacao.s_lootmid` em "acha" | revira a lixeira e tira o livro |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.bookbrown`; `objeto.toolbox_ground`; `objeto.lantern_hurricane_handleupon`; `objeto.cannedsardines_ground`; `objeto.bandage`; `objeto.handgunammobox` | o que aparece mais |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | alto, desce ao médio na lixeira | mostra a rua vazia e a mão |
| transição | corte: já saqueando a calçada | outra ação |
| duração | 6,9 s | 17 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: sem som aprovado de lixeira | não inventar |
| modal | B · `Q.bloco` "MAIS NO SURTO: FERRAMENTA / LIVRO DE HABILIDADE" em "mais ferramenta" | cada célula na sua palavra |
| fato | sbx-saque-muda | 0,6 → 1,0 em ferramentas e livros de habilidade |

```tomada
{"fala": "Saque é o que você acha pelo mapa. No Surto vem mais ferramenta e livro de habilidade.", "lugar": "cenario.rua:ponto 6", "hora": [21.8, 21.85], "acoes": [{"acao": "Loot", "palavra": "acha", "alvo": "lixeira@46.4,19.4", "pega": {"item": "objeto.bookbrown", "mao": "R"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": null}, "modais": [{"palavra": "mais ferramenta", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.bookbrown", "onde": "lixeira → mão direita"}, {"id": "objeto.toolbox_ground", "onde": "calçada, 45.4,19.6"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "calçada, 46.0,20.9", "estado": "aceso"}, {"id": "objeto.cannedsardines_ground", "onde": "calçada, 47.0,20.6"}, {"id": "objeto.bandage", "onde": "calçada, 47.3,20.7"}, {"id": "objeto.handgunammobox", "onde": "calçada, 47.6,20.6"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "termo", "partes": [{"palavra": "acha", "onde": "animacao", "ve": "ele revira a lixeira"}, {"palavra": "ferramenta", "onde": "cena", "ve": "a caixa de ferramentas na calçada", "id": "objeto.toolbox_ground"}, {"palavra": "livro", "onde": "cena", "ve": "o livro sai da lixeira na mão dele", "id": "objeto.bookbrown"}]}, "termos": [{"termo": "Saque", "explica": "é o que você acha pelo mapa", "mostra": "objeto.bookbrown"}]}
```

### T7 · médio · o que não aumenta
| campo | decisão | motivo |
|---|---|---|
| fala | Mas comida, remédio e munição ficam iguais. | corta a expectativa errada |
| lugar | `cenario.rua`*, ponto 6: lixeiras da calçada (l203), 46.4,20.0 | saque de rua |
| luz | 21 h 51; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.bookbrown` na direita | o livro achado na T6 |
| animação | `animacao.s_emoteno` em "iguais" | nega com a cabeça: isso não aumenta |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.cannedsardines_ground`; `objeto.bandage`; `objeto.handgunammobox`; `objeto.bookbrown`; `objeto.lantern_hurricane_handleupon`; `objeto.toolbox_ground` | os três nomes da fala lado a lado |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | perto, nos três itens e no rosto | cada nome aponta para um item |
| transição | mistura | vira da lixeira para os três itens |
| duração | 3,1 s | 7 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: só o vento do ambiente | respiro |
| modal | B · `Q.bloco` "IGUAL NOS DOIS: COMIDA / REMÉDIO / MUNIÇÃO" em "comida" | cada célula na sua palavra |
| fato | sbx-saque-igual | comida, itens médicos e munição iguais nos dois |

```tomada
{"fala": "Mas comida, remédio e munição ficam iguais.", "lugar": "cenario.rua:ponto 6", "hora": [21.85, 21.9], "acoes": [{"acao": "Emote:no", "palavra": "iguais", "alvo": "camera"}], "maos_inicio": {"R": "objeto.bookbrown", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "comida", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.bookbrown", "onde": "mão direita"}, {"id": "objeto.cannedsardines_ground", "onde": "calçada, 47.0,20.6"}, {"id": "objeto.bandage", "onde": "calçada, 47.3,20.7"}, {"id": "objeto.handgunammobox", "onde": "calçada, 47.6,20.6"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "calçada, 46.0,20.9", "estado": "aceso"}, {"id": "objeto.toolbox_ground", "onde": "calçada, 45.4,19.6"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "T6.fim", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "comida", "onde": "cena", "ve": "a lata de sardinha", "id": "objeto.cannedsardines_ground"}, {"palavra": "remédio", "onde": "cena", "ve": "o curativo", "id": "objeto.bandage"}, {"palavra": "munição", "onde": "cena", "ve": "a caixa de munição", "id": "objeto.handgunammobox"}]}, "termos": []}
```

### T8 · médio · XP
| campo | decisão | motivo |
|---|---|---|
| fala | A XP, que sobe habilidades, rende pelo menos vinte por cento a mais na maioria delas. | quarta diferença, sem ir além do fato |
| lugar | `cenario.rua`*, ponto 8: calçada sul, junto do poste (l193), 43.8,29.4 | respiro antes da virada |
| luz | 22 h 00; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.bookbrown` na direita; esquerda livre | o livro achado na T6; a esquerda faz o gesto |
| animação | `animacao.s_thumbsup` em "vinte" | aprova o ganho |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.bookbrown`; `objeto.lantern_hurricane_handleupon`; `objeto.baseballbat` | o livro achado na T6 |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | médio, de frente | gesto inteiro |
| transição | corte: da calçada das lixeiras à calçada sul | respiro |
| duração | 6,6 s | 16 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: só o vento do ambiente | pausa antes da virada |
| modal | B · `Q.bloco` com `conta` "XP NO SURTO: +20% OU MAIS NA MAIORIA" em "vinte por cento" | o número sobe de 0 a 20 |
| fato | xp-sandbox-surto | 1,2 a 1,5 na maioria; armas, Agilidade e Furtividade ficam em 1,0 e a fala não as inclui |

```tomada
{"fala": "A XP, que sobe habilidades, rende pelo menos vinte por cento a mais na maioria delas.", "lugar": "cenario.rua:ponto 8", "hora": [22.0, 22.05], "acoes": [{"acao": "Emote:thumbsup", "palavra": "vinte", "alvo": "camera"}], "maos_inicio": {"R": "objeto.bookbrown", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "vinte por cento", "numeros": ["20"], "nivel": "B"}], "objetos": [{"id": "objeto.bookbrown", "onde": "mão direita"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 44.8,29.6", "estado": "aceso"}, {"id": "objeto.baseballbat", "onde": "chão, 42.8,29.7"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "20", "motivo": "multiplicador ×1,2 − 1, menor ganho da maioria (xp-sandbox-surto)"}], "entra_de": "corte", "exemplo": {"tipo": "numero", "partes": [{"palavra": "habilidades", "onde": "cena", "ve": "o livro de habilidade na mão", "id": "objeto.bookbrown"}, {"palavra": "vinte por cento", "onde": "modal", "ve": "contador de 0 a +20%"}]}, "termos": [{"termo": "XP", "explica": "que sobe habilidades", "mostra": "modal"}]}
```

### T9 · extra · VIRADA: o pico chega antes
| campo | decisão | motivo |
|---|---|---|
| fala | Só que o Surto cobra: o pico de zumbis chega no dia vinte, oito dias antes do Apocalipse. | o preço que o jogador não vê; capa |
| lugar | `cenario.rua`*, ponto 7: rua, 43.6,21.6 | de frente para a horda que vem do leste, fora do furgão |
| luz | 22 h 12; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.baseballbat` na direita | arma do vídeo |
| animação | `animacao.s_idleaimbat` → `animacao.s_emotespooked` em "dia vinte" → `animacao.s_runbat` em "antes" | firme, assusta e foge para a casa |
| animais | horda de 10, todos diferentes, entra pelo leste andando (`animacao.z_walk`): `zumbi.traje_waiter_diner_f`, `zumbi.traje_police_m`, `zumbi.traje_nurse_f`, `zumbi.traje_farmer_m`, `zumbi.traje_constructionworker_m`, `zumbi.traje_waiter_market_f`, `zumbi.traje_chef_m`, `zumbi.traje_mechanic_m`, `zumbi.traje_hobbo_m`, `zumbi.traje_fireman_m` | horda variada (O11) |
| objetos | `objeto.lantern_hurricane_handleupon`; `veiculo.car_van_burnt`; `veiculo.car_ambulance_burnt` | os esconderijos do começo agora cercados |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | perto no rosto e sobe até mostrar a horda | causa e tamanho no mesmo plano |
| transição | corte: da calçada sul à rua | entra a horda |
| duração | 7,3 s | 18 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_03_ogg`* no zumbi da frente; `som.jogo_b42_zombie_vocal_b_aggro_v2_05_ogg`* no segundo | a horda se ouve antes de encher o quadro |
| modal | A · `Q.bloco` com `conta` "PICO DE ZUMBIS: SURTO DIA 20 / APOCALIPSE DIA 28" em "dia vinte" e "oito dias" | o 2º cartão conta de 20 a 28; vermelho no 20 |
| fato | sbx-pico-dia | PopulationPeakDay 20 × 28 |

```tomada
{"fala": "Só que o Surto cobra: o pico de zumbis chega no dia vinte, oito dias antes do Apocalipse.", "lugar": "cenario.rua:ponto 7", "hora": [22.2, 22.25], "acoes": [{"acao": "animacao.s_idleaimbat", "alvo": "horda@50.0,22.0"}, {"acao": "animacao.s_emotespooked", "palavra": "dia vinte", "alvo": "camera"}, {"acao": "animacao.s_runbat", "palavra": "antes", "alvo": "casa@43.2,19.0"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3", "Z4", "Z5", "Z6", "Z7", "Z8", "Z9", "Z10"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "dia vinte", "numeros": ["20", "28"], "nivel": "A"}], "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 42.8,21.4", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "veiculo.car_ambulance_burnt", "onde": "l186 do mapa"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombie_vocal_b_aggro_03", "causa": "Z1"}, {"id": "zombie_vocal_b_aggro_05", "causa": "Z2"}], "derivados": [{"numero": "8", "motivo": "28 − 20, sbx-pico-dia"}], "entra_de": "corte", "exemplo": {"tipo": "numero", "partes": [{"palavra": "zumbis", "onde": "cena", "ve": "a horda entra pelo leste", "id": "Z1"}, {"palavra": "dia vinte", "onde": "modal", "ve": "contador do SURTO de 0 ao DIA 20"}, {"palavra": "oito dias", "onde": "modal", "ve": "contador do APOCALIPSE do 20 ao DIA 28"}]}, "termos": []}
```

### T10 · fecho · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: tem pouco tempo? Escolha Surto e feche a base antes do dia vinte. Quer calma? Escolha Apocalipse. | uma escolha para cada jogador |
| lugar | `cenario.rua`*, ponto 9: dentro da casa leste, junto da porta da frente, 43.5,12.9 | a base sendo fechada |
| luz | 22 h 24; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados; interior: o lampião entrou com ele | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_hammer` na direita; `objeto.plank` na esquerda | barricada |
| animação | `animacao.s_hammer` → `animacao.s_emoteyes` em "Apocalipse" | prega a tábua, clipe da barricada do jogo |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.plank`; `objeto.toolbox_ground`; `objeto.lantern_hurricane_handleupon` | material de barricada |
| chão | piso da casa leste (`cenario.rua`*) | interior do mapa |
| câmera | médio, de lado para a porta | mão e tábua |
| transição | corte: da rua para dentro da casa, já pregando | fugiu para a base |
| duração | 7,3 s | 18 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.casa_e_construcao_hammernail_wav`* no martelo ao bater no prego | som com causa |
| modal | B · `Q.bloco` "POUCO TEMPO: SURTO / CALMA: APOCALIPSE" em "pouco tempo" | os dois cartões do começo, resolvidos |
| fato | sbx-predefinicao, sbx-pico-dia | descrições dos modos no jogo |

```tomada
{"fala": "Resumindo: tem pouco tempo? Escolha Surto e feche a base antes do dia vinte. Quer calma? Escolha Apocalipse.", "lugar": "cenario.rua:ponto 9", "hora": [22.4, 22.45], "acoes": [{"acao": "animacao.s_hammer", "alvo": "porta@43.5,13.8", "larga": {"item": "objeto.plank", "mao": "L", "onde": "porta"}}, {"acao": "Emote:yes", "palavra": "Apocalipse", "alvo": "camera"}], "maos_inicio": {"R": "objeto.w_hammer", "L": "objeto.plank"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "pouco tempo", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.plank", "onde": "mão esquerda → porta, 43.5,13.8"}, {"id": "objeto.toolbox_ground", "onde": "piso, 42.4,12.6"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "piso, 44.8,12.0", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "hammernail", "causa": "objeto.w_hammer"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "recap", "partes": [{"palavra": "pouco tempo", "onde": "modal", "ve": "POUCO TEMPO: SURTO"}, {"palavra": "feche a base", "onde": "animacao", "ve": "ele prega a tábua na porta"}, {"palavra": "Quer calma", "onde": "modal", "ve": "CALMA: APOCALIPSE"}]}, "termos": []}
```

### T11 · fecho · pergunta
| campo | decisão | motivo |
|---|---|---|
| fala | Qual dos dois você joga? Manda pra quem acha que Surto é moleza. | comentário e envio |
| lugar | `cenario.rua`*, ponto 9: mesma sala, 43.4,12.4 | último plano segura |
| luz | 22 h 27; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados; interior | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_hammer` na direita; esquerda livre | acena |
| animação | `animacao.s_emotewavehi` | despedida (P14) |
| animais | três da horda batendo na porta por fora (`animacao.z_doorbang`): `zumbi.traje_police_m`, `zumbi.traje_nurse_f`, `zumbi.traje_farmer_m` | responde à palavra "moleza" |
| objetos | `objeto.plank`; `objeto.toolbox_ground`; `objeto.lantern_hurricane_handleupon` | porta já barricada |
| chão | piso da casa leste (`cenario.rua`*) | interior do mapa |
| câmera | sobe e segura 1 s, casa e rua no quadro | fecho (G6) |
| transição | mistura | do martelo ao aceno |
| duração | 5,4 s | 13 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.jogo_b42_object_barricade_plank_hit_01_ogg`* no zumbi que bate na porta | ameaça do lado de fora |
| modal | nenhum: pergunta sem dado | título com a pergunta |
| fato | nenhum: pergunta | sem dado novo |

```tomada
{"fala": "Qual dos dois você joga? Manda pra quem acha que Surto é moleza.", "lugar": "cenario.rua:ponto 9", "hora": [22.45, 22.5], "acoes": [{"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}], "maos_inicio": {"R": "objeto.w_hammer", "L": null}, "quem": ["S", "Z1", "Z2", "Z3"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [], "sem_modal": "nenhum: pergunta sem dado", "objetos": [{"id": "objeto.plank", "onde": "pregada na porta, 43.5,13.8"}, {"id": "objeto.toolbox_ground", "onde": "piso, 42.4,12.6"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "piso, 44.8,12.0", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "barricade_plank_hit_01", "causa": "Z1"}], "derivados": [], "entra_de": "T10.fim", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Surto é moleza", "onde": "cena", "ve": "três zumbis batem na porta barricada", "id": "Z1"}]}, "termos": []}
```

## Voz (ElevenLabs)
[curioso] Escolheu o modo Surto pra pegar zumbi mais fraco? A diferença na força dele é zero.

[calmo] Primeiro, o básico: Apocalipse e Surto são pacotes prontos de regras. Escolha um ao criar o mundo. Nos dois, o zumbi tem a mesma velocidade, força e visão.

[confiante] Agora veja o que muda. No Apocalipse, todo golpe corpo a corpo acerta só um zumbi. No Surto, o Taco de Beisebol acerta dois. No Surto, corte e arranhão pedem metade do tempo de cura. Saque é o que você acha pelo mapa. No Surto vem mais ferramenta e livro de habilidade. Mas comida, remédio e munição ficam iguais. A XP, que sobe habilidades, rende pelo menos vinte por cento a mais na maioria delas.

[sério] Só que o Surto cobra: o pico de zumbis chega no dia vinte, oito dias antes do Apocalipse.

[confiante] Resumindo: tem pouco tempo? Escolha Surto e feche a base antes do dia vinte. Quer calma? Escolha Apocalipse. [curioso] Qual dos dois você joga? Manda pra quem acha que Surto é moleza.

## Elenco do catálogo
Sem `*` = na lista `--aprovados`; `*` = não está.
| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.rua`* | não | lugar travado da pauta |
| veículo | `veiculo.car_van_burnt`, `veiculo.car_ambulance_burnt` | sim | esconderijos e saque |
| objeto | `objeto.baseballbat`, `objeto.w_hammer`, `objeto.plank` | sim | luta e barricada |
| objeto | `objeto.lantern_hurricane_handleupon` | sim | fonte de luz em toda tomada |
| objeto | `objeto.bandage`, `objeto.toolbox_ground`, `objeto.cannedsardines_ground`, `objeto.handgunammobox`, `objeto.garbagebag_ground`, `objeto.doll` | sim | saque e rua |
| objeto | `objeto.bookbrown` | não * (importado 22/12) | livro de habilidade (T6 a T8): malha BookHand, textura BookBrown_New |
| móvel | os do mapa (hidrante l195, lixeira l203, casa leste) | — | posição real do mapa |
| animação | `animacao.s_idleaimbat`, `animacao.s_attackbat`, `animacao.s_attackbat02_hit`, `animacao.s_runlowsneak_bat`, `animacao.s_runbat`, `animacao.s_walk` | sim | lutar e fugir |
| animação | `animacao.s_band_larm`, `animacao.s_lootmid`, `animacao.s_hammer` | sim | curar, saquear, barricar |
| animação | `animacao.s_emoteyes`, `animacao.s_emoteno`, `animacao.s_emotepainleftarm`, `animacao.s_thumbsup`, `animacao.s_emotespooked`, `animacao.s_emotewavehi` | sim | reações |
| zumbi | `zumbi.traje_waiter_diner_f`, `zumbi.traje_police_m`, `zumbi.traje_nurse_f`, `zumbi.traje_farmer_m`, `zumbi.traje_constructionworker_m`, `zumbi.traje_waiter_market_f`, `zumbi.traje_chef_m`, `zumbi.traje_mechanic_m`, `zumbi.traje_hobbo_m`, `zumbi.traje_fireman_m` | sim | horda sem repetição |
| animação de zumbi | `animacao.z_walk`, `animacao.z_hitreact_headright`, `animacao.z_doorbang` | sim | andar, levar golpe, bater na porta |
| efeito | `efeito.hitFx`, `efeito.luz_lampiao`, `efeito.marca_ferimento_arranhao_antebraco_e` | sim | golpe, luz, ferida |
| clima | `clima.neve`, `clima.manchasNeve`, `clima.nevada` | sim | inverno; neve fina, sem cobrir o rosto |
| som | `som.combate_batswing_wav`*, `som.combate_bathit_wav`*, `som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg`*, `som.jogo_b42_zombie_vocal_b_aggro_v2_03_ogg`*, `som.jogo_b42_zombie_vocal_b_aggro_v2_05_ogg`*, `som.casa_e_construcao_hammernail_wav`*, `som.jogo_b42_object_barricade_plank_hit_01_ogg`*, `som.personagem_pz_footsteps_concrete_01_wav`* | não | taco, zumbi, martelo, porta, passo |

## Identidade
- **Paleta:** cinza-noite, neve e lampião; acento verde-tóxico só nos cartões do vírus e do pico. Zumbi nunca verde.
- **Luz:** uma poça quente de lampião por ponto.
- **Câmera:** alto da rua para medir distância, perto só na reação.
- **Ação:** lutar, esconder, fugir e fechar a base.
- **Objeto-símbolo:** o Taco de Beisebol (`objeto.baseballbat`).
- **Acessório:** o lampião que ele leva de ponto a ponto.
- **Diferente do vizinho:** o EP70 é tarde de verão, feridas; o EP71 é manhã de outono, sem zumbi.

## Modais
| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | zero | `Q.bloco` 2 células + frase | FORÇA NORMAL nos dois, DIFERENÇA 0 | `Mood_Zombified` | verde-tóxico | A |
| 1 | Apocalipse | `Q.bloco` 2 células | APOCALIPSE, SURTO, PACOTES DE REGRAS | Apocalipse `Mood_Zombified`, Surto `Item_BaseballBat` | bege | B |
| 2 | mesma velocidade | `Q.bloco` 3 células | MESMA VELOCIDADE, MESMA FORÇA, MESMA VISÃO | `Mood_Zombified` | verde-tóxico | B |
| 3 | um zumbi | `Q.bloco` 1 célula | APOCALIPSE: 1 ZUMBI POR GOLPE | `Item_BaseballBat` | bege | B |
| 4 | dois | `Q.bloco` 2 células | ZUMBIS POR GOLPE COM O TACO: APOCALIPSE 1, SURTO 2 | `Item_BaseballBat` | verde no 2 | B |
| 5 | metade | `Q.bloco` frase | CORTE E ARRANHÃO NO SURTO: METADE DO TEMPO | `Status_InjuredMinor`, `Item_Bandage` | verde | C |
| 6 | mais ferramenta | `Q.bloco` 2 células | MAIS NO SURTO: FERRAMENTA, LIVRO DE HABILIDADE | `Item_Toolbox`, `Item_Book8` | verde | B |
| 7 | comida | `Q.bloco` 3 células | IGUAL NOS DOIS: COMIDA, REMÉDIO, MUNIÇÃO | `Item_CannedChili`, `Item_Pills`, `Item_AmmoCase` | bege | B |
| 8 | vinte por cento | `Q.bloco` com `conta` (0 até 20) | +20% OU MAIS NA MAIORIA | `Item_Book8` | verde | B |
| 9 | dia vinte, oito dias | `Q.bloco` com `conta` (0 até 20; 20 até 28) | SURTO DIA 20, APOCALIPSE DIA 28 | `Mood_Zombified` | vermelho no 20 | A |
| 10 | pouco tempo, Quer calma | `Q.bloco` com `lista` | POUCO TEMPO: SURTO; CALMA: APOCALIPSE | Surto `Item_BaseballBat`, Apocalipse `Mood_Zombified` | bege | B |

## Capa
- **Título:** NO SURTO O PICO / CHEGA DIA 20
- **Pose:** `animacao.s_idleaimbat` de perfil, três zumbis variados chegando ao fundo.
- **Na mão:** Taco de Beisebol (`objeto.baseballbat`).
- **Ícones:** `Mood_Zombified`, `Item_BaseballBat`. **Chip:** SURTO 20, APOCALIPSE 28.
- **Grupo:** DESTINO `#FF8FA3` (proposta, aguarda ok do Jose), posição da esquerda (`□□■`), dados de seis lados maiores que no EP71.

## Textos por rede
**Instagram:** Escolheu o modo Surto pra pegar zumbi mais fraco? A força dele é a mesma do Apocalipse.
▪ Zumbi com a mesma velocidade, força e visão
▪ Surto: Taco de Beisebol acerta 2 num golpe
▪ No Surto, mais ferramenta e livro de habilidade; comida, remédio e munição iguais
▪ O pico de zumbis chega no dia 20, não no 28
Qual dos dois você joga? Salva e manda pra quem joga com você. Canal de fã, não oficial.

**TikTok:** Começando agora? No Surto o zumbi é o mesmo e o pico chega no dia 20. Você joga qual?

**YouTube (título):** Apocalipse ou Surto: qual modo escolher para começar (B42)

## Ideias para outros vídeos
- No pico, a população desejada é 1,5 vez a do começo, nos dois modos (cortado daqui).
- Água e luz: Apocalipse corta de 14 a 30 dias, Surto de 14 dias a 2 meses.
- Horta no Surto: colheita 1,5 e planta fora da estação.
- O que a opção "Personalizado" deixa você mexer sem estragar o desafio.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Som de passo na neve, resolvido: usa o passo aprovável mais próximo (`som.personagem_pz_footsteps_concrete_01_wav`*).
- `objeto.bookbrown` importado em 22/12 (`models_items.txt`, model BookBrown), a revisar na Central. O ícone `Item_Book8` já está no repo.
- Tela Novo Jogo, resolvido: sem print, fica em cartões.
- A cena é de inverno por identidade; a partida padrão começa em julho. Nenhuma fala cita data nem estação.
- A curva da população até o pico não foi lida (biblioteca nativa); a fala só usa o dia.
- Na fuga (T9) a horda anda; conferir na montagem que ninguém alcança o personagem.
- `cenario.rua`* e os sons ainda sem aprovação na lista do catálogo.
