---
ep: 72
tema: Apocalipse ou Surto (predefinições do sandbox)
responsavel: bruno
status: validado
nicho: Cidade e rua
estacao: inverno
build: B42.22
fatos: [sbx-predefinicao, sbx-zumbi-igual, zum-padrao, zum-velocidade, combate-ataque-multiplo, sbx-taco-alvos, sbx-pico-tamanho, sbx-pico-dia, barr-ferr]
luz: noite de inverno na rua (21 h 00 → 22 h 30), exterior e, no fecho, interior; cinza-escuro neutro da tabela; lampião do jogo aceso perto dele em todas as tomadas; postes apagados
acao: fugir e lutar com zumbis (`animacao.s_attackbat`, `animacao.s_runlowsneak_bat`, `animacao.s_runbat`)
destaque: nível A em T0 (diferença 0) e T6 (pico no dia 28 × 20, vermelho no 20); o resto B/C
variacoes: objeto.baseballbat, objeto.lantern_hurricane_handleupon, veiculo.car_ambulance_burnt, zumbi.traje_nurse_f
tomadas: falas reescritas 22/12 (a revisar)
---

# EP72 — No Surto, o zumbi é o mesmo e o pico chega antes · ROTEIRO v2

**Gancho:** "Você escolheu o modo Surto esperando um zumbi mais fraco? A diferença de força é zero."
**Virada (capa):** no Surto, o pico de zumbis chega no dia 20, oito dias antes.
**Regra prática:** com pouco tempo pra jogar, escolha Surto e feche a base antes do dia 20; quer calma, escolha Apocalipse.
**Voz:** 172 palavras, 10 falas, cerca de 75 s com as pausas.

## Por que este ângulo
- O próprio jogo descreve o Surto como "mesma letalidade". O código confirma: o bloco do zumbi é idêntico nos dois arquivos.
- **Já dito e fora daqui:** golpe múltiplo por arma (EP45), aqui só o taco; bônus inicial de XP (EP60).
- **EP70** usa a rua de tarde, no verão. **Ponto registrado para o EP72: lado leste do mapa, x 40–49** (rua entre o furgão l185 e a ambulância l186, calçada sul e casa leste). O EP70 usa a praça central, x 14–28.
- **Não dizemos que o Surto é mais fácil.** O golpe do taco pega dois, mas o pico chega antes.
- **Falas reescritas em 22/12 para quem nunca jogou:** saíram ferida, saque e XP (não cabiam explicados); entraram o que é o pico e como fechar a base.

## Curva de retenção
| trecho | o que segura |
|---|---|
| T0 | golpe e "zero" no mesmo instante |
| T1–T2 | o que é o Surto e o que não muda, com zumbis perto |
| T3–T4 | o mesmo golpe duas vezes: um zumbi, depois dois |
| T5–T6 | o grupo cresce, as duas datas e a fuga |
| T7 | como fechar a base, passo a passo |
| T8–T9 | escolha e pergunta |

## Falas na escada
| fala | degrau | texto |
|---|---|---|
| 0 | gancho | Você escolheu o modo Surto esperando um zumbi mais fraco? A diferença de força é zero. |
| 1 | fácil | Primeiro, o que é o Surto? É o pacote de regras acelerado do Novo Jogo. O Apocalipse é o clássico. |
| 2 | fácil | O que fica igual? O zumbi: mesma velocidade, força e visão. Nenhum corre. |
| 3 | médio | E o que muda? No Apocalipse, cada golpe corpo a corpo acerta um zumbi só. |
| 4 | médio | O Surto liga o Ataque Múltiplo com Armas. Assim, o Taco de Beisebol acerta até dois. O segundo zumbi leva metade do dano. |
| 5 | extra | Agora o problema: o dia do pico. Nele, o jogo pede metade a mais de zumbis que no começo. |
| 6 | extra | No Apocalipse, esse dia é o vinte e oito. No Surto, chega oito dias antes: no dia vinte. |
| 7 | extra | No Surto, feche a base antes do dia vinte. Leve martelo, tábua e pregos soltos. Clique direito na porta ou janela e escolha Barricar. |
| 8 | fecho | Resumindo: pouco tempo? Surto, com a base fechada antes do dia vinte. Quer calma? Apocalipse. |
| 9 | fecho | Qual dos dois você joga? Manda pra quem acha Surto moleza. |

## Decupagem
### T0 · gancho · a mesma força
| campo | decisão | motivo |
|---|---|---|
| fala | Você escolheu o modo Surto esperando um zumbi mais fraco? A diferença de força é zero. | a surpresa: quem escolhe o Surto pode esperar zumbi mais fraco |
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
{"fala": "Você escolheu o modo Surto esperando um zumbi mais fraco? A diferença de força é zero.", "lugar": "cenario.rua:ponto 1", "hora": [21.0, 21.05], "acoes": [{"acao": "animacao.s_idleaimbat", "alvo": "Z1@43.7,23.8"}, {"acao": "animacao.s_attackbat", "palavra": "zero", "alvo": "Z1@43.1,23.8"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "zero", "numeros": ["0"], "nivel": "A"}], "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 41.0,24.4", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "objeto.garbagebag_ground", "onde": "46.2,20.2"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "batswing", "causa": "objeto.baseballbat"}, {"id": "bathit", "causa": "Z1"}], "derivados": [], "entra_de": "abertura", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "zumbi", "onde": "cena", "ve": "um zumbi chega andando e leva o golpe", "id": "Z1"}, {"palavra": "zero", "onde": "modal", "ve": "FORÇA NORMAL nos dois modos, DIFERENÇA 0"}]}, "termos": []}
```

### T1 · fácil · o que é o Surto
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o que é o Surto? É o pacote de regras acelerado do Novo Jogo. O Apocalipse é o clássico. | o que é e onde se escolhe, antes das diferenças |
| lugar | `cenario.rua`*, ponto 2: traseira do furgão queimado (l185), 43.0,20.4 | abrigo do golpe para a conversa |
| luz | 21 h 06; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.baseballbat` na direita, baixo | descansa a arma |
| animação | `animacao.s_walk` → `animacao.s_emoteyes` em "acelerado" | recua até o furgão e explica |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `veiculo.car_van_burnt`; `objeto.lantern_hurricane_handleupon`; `objeto.doll` | a boneca do mapa na neve |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | médio, de frente | outro plano |
| transição | corte: já junto do furgão, outro ponto da rua | sai do corpo no chão |
| duração | 8,1 s | 20 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* no pé dele | passo no asfalto: o som mais próximo do passo na neve |
| modal | B · `Q.bloco` "NOVO JOGO: SURTO ACELERADO / APOCALIPSE CLÁSSICO · PACOTES DE REGRAS" em "Surto" | os dois nomes lado a lado |
| fato | sbx-predefinicao | NewGameScreen aplica o pacote do modo; descrições dos modos no jogo |

```tomada
{"fala": "Primeiro, o que é o Surto? É o pacote de regras acelerado do Novo Jogo. O Apocalipse é o clássico.", "lugar": "cenario.rua:ponto 2", "hora": [21.1, 21.15], "acoes": [{"acao": "animacao.s_walk", "alvo": "furgao@43.0,20.4"}, {"acao": "Emote:yes", "palavra": "acelerado", "alvo": "camera"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "Surto", "numeros": [], "nivel": "B"}], "objetos": [{"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 43.8,20.0", "estado": "aceso"}, {"id": "objeto.doll", "onde": "l230 do mapa, ao fundo"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "footsteps_concrete_01", "causa": "S"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "termo", "partes": [{"palavra": "Surto", "onde": "modal", "ve": "cartão SURTO"}, {"palavra": "pacote de regras", "onde": "modal", "ve": "PACOTE DE REGRAS embaixo do cartão"}, {"palavra": "Apocalipse", "onde": "modal", "ve": "cartão APOCALIPSE ao lado"}]}, "termos": [{"termo": "Surto", "explica": "É o pacote de regras acelerado", "mostra": "modal"}]}
```

### T2 · fácil · o que fica igual
| campo | decisão | motivo |
|---|---|---|
| fala | O que fica igual? O zumbi: mesma velocidade, força e visão. Nenhum corre. | responde à dúvida do gancho: o zumbi não muda |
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
| duração | 5,4 s | 13 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg`* no zumbi mais perto | som com causa |
| modal | B · `Q.bloco` "NOS DOIS: MESMA VELOCIDADE / MESMA FORÇA / MESMA VISÃO" em "mesma velocidade" | cada célula entra na sua palavra |
| fato | sbx-zumbi-igual, zum-velocidade | ficha do zumbi idêntica; 0% de corredores |

```tomada
{"fala": "O que fica igual? O zumbi: mesma velocidade, força e visão. Nenhum corre.", "lugar": "cenario.rua:ponto 3", "hora": [21.25, 21.3], "acoes": [{"acao": "animacao.s_runlowsneak_bat", "alvo": "ambulancia@44.3,26.8"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "mesma velocidade", "numeros": [], "nivel": "B"}], "objetos": [{"id": "veiculo.car_ambulance_burnt", "onde": "l186 do mapa"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 43.6,27.6", "estado": "aceso"}, {"id": "objeto.garbagebag_ground", "onde": "44.2,24.4"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombie_vocal_b_aggro_01", "causa": "Z1"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "velocidade", "onde": "cena", "ve": "os zumbis andam na rua", "id": "Z1"}, {"palavra": "força", "onde": "modal", "ve": "célula MESMA FORÇA"}, {"palavra": "Nenhum corre", "onde": "cena", "ve": "os três andam, nenhum dispara", "id": "Z1"}]}, "termos": []}
```

### T3 · médio · um golpe, um zumbi
| campo | decisão | motivo |
|---|---|---|
| fala | E o que muda? No Apocalipse, cada golpe corpo a corpo acerta um zumbi só. | primeira diferença, a que se vê na luta |
| lugar | `cenario.rua`*, ponto 4: rua em frente à casa, 44.0,21.2 | espaço para o arco do taco, a 1,8 m do furgão |
| luz | 21 h 24; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.baseballbat` na direita | arma do vídeo |
| animação | `animacao.s_idleaimbat` → `animacao.s_attackbat` em "acerta" | um golpe, um alvo só |
| animais | `zumbi.traje_constructionworker_m` e `zumbi.traje_waiter_market_f` lado a lado, chegam andando (`animacao.z_walk`); só o 1º leva o golpe (`animacao.z_hitreact_headright`), o 2º continua | o 2º intacto é a regra à vista |
| objetos | `objeto.lantern_hurricane_handleupon`; `veiculo.car_van_burnt`; `objeto.garbagebag_ground` | mesma rua |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | médio de lado, os dois zumbis e o taco no quadro | o arco do golpe pede perfil |
| transição | corte: agora em luta | muda a ação |
| duração | 6,2 s | 15 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.combate_batswing_wav`* no taco; `som.combate_bathit_wav`* no contato com o 1º zumbi | som no quadro do golpe |
| modal | B · `Q.bloco` "APOCALIPSE: 1 ZUMBI POR GOLPE" em "um zumbi" | 1º cartão da comparação |
| fato | combate-ataque-multiplo | Ataque Múltiplo com Armas vem desligado no Apocalipse |

```tomada
{"fala": "E o que muda? No Apocalipse, cada golpe corpo a corpo acerta um zumbi só.", "lugar": "cenario.rua:ponto 4", "hora": [21.4, 21.45], "acoes": [{"acao": "animacao.s_idleaimbat", "alvo": "Z1@45.4,21.0"}, {"acao": "animacao.s_attackbat", "palavra": "acerta", "alvo": "Z1@45.0,21.0"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "um zumbi", "numeros": ["1"], "nivel": "B"}], "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 43.2,22.0", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "objeto.garbagebag_ground", "onde": "44.6,19.6"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "batswing", "causa": "objeto.baseballbat"}, {"id": "bathit", "causa": "Z1"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "causa", "partes": [{"palavra": "golpe", "onde": "animacao", "ve": "o taco passa pelos dois zumbis"}, {"palavra": "um zumbi", "onde": "cena", "ve": "só o 1º reage; o 2º continua de pé", "id": "Z1"}]}, "termos": []}
```

### T4 · médio · um golpe, dois zumbis
| campo | decisão | motivo |
|---|---|---|
| fala | O Surto liga o Ataque Múltiplo com Armas. Assim, o Taco de Beisebol acerta até dois. O segundo zumbi leva metade do dano. | o motivo (a opção ligada), o efeito e o limite |
| lugar | `cenario.rua`*, ponto 4: rua em frente à casa, 44.0,21.2 | espaço para o arco do taco, a 1,8 m do furgão |
| luz | 21 h 27; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.baseballbat` na direita | arma do vídeo |
| animação | `animacao.s_idleaimbat` → `animacao.s_attackbat02_hit` em "até dois" | o mesmo golpe, dois alvos |
| animais | `zumbi.traje_constructionworker_m` e `zumbi.traje_waiter_market_f` lado a lado, chegam andando (`animacao.z_walk`) → `animacao.z_hitreact_headright` | os dois reagem ao mesmo golpe |
| objetos | `objeto.lantern_hurricane_handleupon`; `veiculo.car_van_burnt`; `objeto.garbagebag_ground` | mesma rua |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | alto, os dois zumbis no arco do taco | de cima se vê o golpe pegar os dois |
| transição | corte: mesmo ponto, os dois zumbis de volta ao lugar | o golpe recomeça com a regra do Surto |
| duração | 9,2 s | 23 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.combate_batswing_wav`* no taco; `som.combate_bathit_wav`* no contato com o 1º zumbi | som no quadro do golpe |
| modal | B · `Q.bloco` "ATAQUE MÚLTIPLO COM ARMAS: LIGADO NO SURTO" em "Ataque Múltiplo"; "TACO: APOCALIPSE 1 / SURTO 2" em "até dois"; "2º ZUMBI: METADE DO DANO" em "metade" | causa, resultado e limite, um por vez |
| fato | combate-ataque-multiplo, sbx-taco-alvos | MaxHitcount do taco = 2 com a opção ligada; o 2º alvo leva metade do 1º |

```tomada
{"fala": "O Surto liga o Ataque Múltiplo com Armas. Assim, o Taco de Beisebol acerta até dois. O segundo zumbi leva metade do dano.", "lugar": "cenario.rua:ponto 4", "hora": [21.45, 21.5], "acoes": [{"acao": "animacao.s_idleaimbat", "alvo": "Z1@45.4,21.0"}, {"acao": "animacao.s_attackbat02_hit", "palavra": "até dois", "alvo": "Z1@45.0,21.0"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "Ataque Múltiplo", "numeros": [], "nivel": "B"}, {"palavra": "até dois", "numeros": ["1", "2"], "nivel": "B"}, {"palavra": "metade", "numeros": [], "nivel": "C"}], "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 43.2,22.0", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "objeto.garbagebag_ground", "onde": "44.6,19.6"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "batswing", "causa": "objeto.baseballbat"}, {"id": "bathit", "causa": "Z1"}], "derivados": [{"numero": "1", "motivo": "dito na T3"}], "entra_de": "corte", "exemplo": {"tipo": "causa", "partes": [{"palavra": "Ataque Múltiplo", "onde": "modal", "ve": "a opção LIGADA no Surto"}, {"palavra": "até dois", "onde": "animacao", "ve": "um golpe e os dois reagem"}, {"palavra": "metade", "onde": "modal", "ve": "2º ZUMBI: METADE DO DANO"}]}, "termos": [], "fato": {"ids": ["combate-ataque-multiplo", "sbx-taco-alvos"]}}
```

### T5 · extra · o que é o pico
| campo | decisão | motivo |
|---|---|---|
| fala | Agora o problema: o dia do pico. Nele, o jogo pede metade a mais de zumbis que no começo. | apresenta o problema e explica o pico antes das datas |
| lugar | `cenario.rua`*, ponto 7: rua, 43.6,21.6 | de frente para a horda que vem do leste, fora do furgão |
| luz | 22 h 00; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.baseballbat` na direita | arma do vídeo |
| animação | `animacao.s_idleaimbat` → `animacao.s_emotespooked` em "metade a mais" | firme e depois assusta |
| animais | quatro andando (`animacao.z_walk`) e mais dois entram em "metade a mais": `zumbi.traje_waiter_diner_f`, `zumbi.traje_police_m`, `zumbi.traje_nurse_f`, `zumbi.traje_farmer_m`, `zumbi.traje_chef_m`, `zumbi.traje_mechanic_m` | o grupo cresce pela metade à vista |
| objetos | `objeto.lantern_hurricane_handleupon`; `veiculo.car_van_burnt`; `veiculo.car_ambulance_burnt` | os esconderijos do começo agora cercados |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | médio, ele de lado e os zumbis ao fundo | o grupo crescendo é o assunto |
| transição | corte: volta à rua, os zumbis chegando | abre o problema |
| duração | 7,7 s | 19 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_03_ogg`* no zumbi da frente | som com causa |
| modal | B · `Q.bloco` "COMEÇO DA PARTIDA → DIA DO PICO: METADE A MAIS DE ZUMBIS" em "dia do pico", "metade a mais" e "começo" | explica o que é o pico |
| fato | sbx-pico-tamanho | PopulationPeakMultiplier 1,5 × PopulationStartMultiplier 1,0, nos dois modos |

```tomada
{"fala": "Agora o problema: o dia do pico. Nele, o jogo pede metade a mais de zumbis que no começo.", "lugar": "cenario.rua:ponto 7", "hora": [22.0, 22.05], "acoes": [{"acao": "animacao.s_idleaimbat", "alvo": "horda@50.0,22.0"}, {"acao": "animacao.s_emotespooked", "palavra": "metade a mais", "alvo": "camera"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3", "Z4", "Z5", "Z6"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "dia do pico", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 42.8,21.4", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "veiculo.car_ambulance_burnt", "onde": "l186 do mapa"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombie_vocal_b_aggro_03", "causa": "Z1"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "metade a mais", "onde": "cena", "ve": "aos quatro zumbis se juntam mais dois", "id": "Z5"}, {"palavra": "começo", "onde": "modal", "ve": "COMEÇO ao lado de PICO"}]}, "termos": [], "fato": {"ids": ["sbx-pico-tamanho"]}}
```

### T6 · extra · VIRADA: o pico chega antes
| campo | decisão | motivo |
|---|---|---|
| fala | No Apocalipse, esse dia é o vinte e oito. No Surto, chega oito dias antes: no dia vinte. | a data nos dois modos; capa |
| lugar | `cenario.rua`*, ponto 7: rua, 43.6,21.6 | de frente para a horda que vem do leste, fora do furgão |
| luz | 22 h 12; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.baseballbat` na direita | arma do vídeo |
| animação | `animacao.s_idleaimbat` → `animacao.s_emotespooked` em "oito dias" → `animacao.s_runbat` em "no dia vinte" | firme, assusta e foge para a casa |
| animais | horda de 10, todos diferentes, entra pelo leste andando (`animacao.z_walk`): `zumbi.traje_waiter_diner_f`, `zumbi.traje_police_m`, `zumbi.traje_nurse_f`, `zumbi.traje_farmer_m`, `zumbi.traje_constructionworker_m`, `zumbi.traje_waiter_market_f`, `zumbi.traje_chef_m`, `zumbi.traje_mechanic_m`, `zumbi.traje_hobbo_m`, `zumbi.traje_fireman_m` | horda variada (O11) |
| objetos | `objeto.lantern_hurricane_handleupon`; `veiculo.car_van_burnt`; `veiculo.car_ambulance_burnt` | os esconderijos do começo agora cercados |
| chão | asfalto com neve do jogo (`clima.neve`, `clima.manchasNeve`), ao menos 30% do chão branco | inverno de verdade (A12) |
| câmera | perto no rosto e sobe até mostrar a horda | causa e tamanho no mesmo plano |
| transição | mistura | mesma rua, a horda termina de chegar |
| duração | 7,3 s | 18 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_03_ogg`* no zumbi da frente; `som.jogo_b42_zombie_vocal_b_aggro_v2_05_ogg`* no segundo | a horda se ouve antes de encher o quadro |
| modal | A · `Q.bloco` com `conta` "PICO DE ZUMBIS: APOCALIPSE DIA 28 / SURTO DIA 20" em "vinte e oito" e "no dia vinte" | um contador por modo, vermelho no 20 |
| fato | sbx-pico-dia | PopulationPeakDay 28 × 20 |

```tomada
{"fala": "No Apocalipse, esse dia é o vinte e oito. No Surto, chega oito dias antes: no dia vinte.", "lugar": "cenario.rua:ponto 7", "hora": [22.2, 22.25], "acoes": [{"acao": "animacao.s_idleaimbat", "alvo": "horda@50.0,22.0"}, {"acao": "animacao.s_emotespooked", "palavra": "oito dias", "alvo": "camera"}, {"acao": "animacao.s_runbat", "palavra": "no dia vinte", "alvo": "casa@43.2,19.0"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3", "Z4", "Z5", "Z6", "Z7", "Z8", "Z9", "Z10"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "vinte e oito", "numeros": ["28", "20"], "nivel": "A"}], "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 42.8,21.4", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "veiculo.car_ambulance_burnt", "onde": "l186 do mapa"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "luminaria", "acesa": false, "apagada": "poste sem energia"}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "zombie_vocal_b_aggro_03", "causa": "Z1"}, {"id": "zombie_vocal_b_aggro_05", "causa": "Z2"}], "derivados": [{"numero": "8", "motivo": "28 − 20, sbx-pico-dia"}], "entra_de": "T5.fim", "exemplo": {"tipo": "numero", "partes": [{"palavra": "vinte e oito", "onde": "modal", "ve": "contador do APOCALIPSE de 0 ao DIA 28"}, {"palavra": "no dia vinte", "onde": "modal", "ve": "contador do SURTO de 0 ao DIA 20, em vermelho"}]}, "termos": [], "fato": {"ids": ["sbx-pico-dia"]}}
```

### T7 · extra · o que fazer: fechar a base
| campo | decisão | motivo |
|---|---|---|
| fala | No Surto, feche a base antes do dia vinte. Leve martelo, tábua e pregos soltos. Clique direito na porta ou janela e escolha Barricar. | prazo, material e comando, na ordem de quem faz |
| lugar | `cenario.rua`*, ponto 9: dentro da casa leste, junto da porta da frente, 43.5,12.9 | a base sendo fechada |
| luz | 22 h 21; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados; interior: o lampião entrou com ele | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_hammer` na direita; `objeto.plank` na esquerda | barricada |
| animação | `animacao.s_hammer` em "Barricar" | prega a tábua, clipe da barricada do jogo |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.plank`; `objeto.toolbox_ground`; `objeto.lantern_hurricane_handleupon` | material de barricada |
| chão | piso da casa leste (`cenario.rua`*) | interior do mapa |
| câmera | médio, de lado para a porta | mão e tábua |
| transição | corte: da rua para dentro da casa, já pregando | fugiu para a base |
| duração | 8,9 s | 22 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.casa_e_construcao_hammernail_wav`* no martelo ao bater no prego | som com causa |
| modal | B · `Q.bloco` "MARTELO / TÁBUA / PREGOS SOLTOS" em "martelo", "tábua", "pregos"; "BARRICAR (TÁBUAS)" em "Barricar" | cada item na sua palavra e o nome do menu |
| fato | barr-ferr | martelo + tábua + pregos soltos, clique direito "Barricar (Tábuas)" |

```tomada
{"fala": "No Surto, feche a base antes do dia vinte. Leve martelo, tábua e pregos soltos. Clique direito na porta ou janela e escolha Barricar.", "lugar": "cenario.rua:ponto 9", "hora": [22.35, 22.4], "acoes": [{"acao": "animacao.s_hammer", "palavra": "Barricar", "alvo": "porta@43.5,13.8", "larga": {"item": "objeto.plank", "mao": "L", "onde": "porta"}}], "maos_inicio": {"R": "objeto.w_hammer", "L": "objeto.plank"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "martelo", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.plank", "onde": "mão esquerda → porta, 43.5,13.8"}, {"id": "objeto.toolbox_ground", "onde": "piso, 42.4,12.6"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "piso, 44.8,12.0", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "hammernail", "causa": "objeto.w_hammer"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "passo", "partes": [{"palavra": "martelo", "onde": "cena", "ve": "o martelo na mão direita", "id": "objeto.w_hammer"}, {"palavra": "tábua", "onde": "cena", "ve": "a tábua na mão esquerda", "id": "objeto.plank"}, {"palavra": "Barricar", "onde": "animacao", "ve": "ele prega a tábua"}]}, "termos": [], "fato": {"ids": ["barr-ferr"]}}
```

### T8 · fecho · resumo
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: pouco tempo? Surto, com a base fechada antes do dia vinte. Quer calma? Apocalipse. | uma escolha para cada jogador, sem dado novo |
| lugar | `cenario.rua`*, ponto 9: dentro da casa leste, junto da porta da frente, 43.5,12.9 | a base sendo fechada |
| luz | 22 h 24; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados; interior: o lampião entrou com ele | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_hammer` na direita; esquerda livre | a tábua já foi pregada |
| animação | `animacao.s_emoteyes`, `animacao.s_emotespooked`, `animacao.s_emotewavehi` | sim | reações |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| objetos | `objeto.plank` (pregada); `objeto.toolbox_ground`; `objeto.lantern_hurricane_handleupon` | a base fechada à vista |
| chão | piso da casa leste (`cenario.rua`*) | interior do mapa |
| câmera | perto, ele e a tábua na porta | resultado do passo anterior |
| transição | mistura | larga o martelo de lado e vira para a câmera |
| duração | 6,2 s | 15 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: só o vento do ambiente | o resumo respira |
| modal | B · `Q.bloco` com `lista` "POUCO TEMPO: SURTO, BASE ATÉ O DIA 20 / CALMA: APOCALIPSE" em "pouco tempo" e "Quer calma" | as duas escolhas |
| fato | sbx-predefinicao, sbx-pico-dia | já ditos; sem dado novo |

```tomada
{"fala": "Resumindo: pouco tempo? Surto, com a base fechada antes do dia vinte. Quer calma? Apocalipse.", "lugar": "cenario.rua:ponto 9", "hora": [22.4, 22.45], "acoes": [{"acao": "Emote:yes", "palavra": "Apocalipse", "alvo": "camera"}], "maos_inicio": {"R": "objeto.w_hammer", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "pouco tempo", "numeros": ["20"], "nivel": "B"}], "objetos": [{"id": "objeto.plank", "onde": "pregada na porta, 43.5,13.8"}, {"id": "objeto.toolbox_ground", "onde": "piso, 42.4,12.6"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "piso, 44.8,12.0", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "T7.fim", "exemplo": {"tipo": "recap", "partes": [{"palavra": "pouco tempo", "onde": "modal", "ve": "POUCO TEMPO: SURTO"}, {"palavra": "base fechada", "onde": "cena", "ve": "a tábua pregada na porta", "id": "objeto.plank"}, {"palavra": "Quer calma", "onde": "modal", "ve": "CALMA: APOCALIPSE"}]}, "termos": [], "fato": {"ids": ["sbx-predefinicao", "sbx-pico-dia"]}}
```

### T9 · fecho · pergunta
| campo | decisão | motivo |
|---|---|---|
| fala | Qual dos dois você joga? Manda pra quem acha Surto moleza. | comentário e envio |
| lugar | `cenario.rua`*, ponto 9: mesma sala, 43.4,12.4 | último plano segura |
| luz | 22 h 27; noite fechada de inverno: cinza-escuro neutro da tabela do jogo; `objeto.lantern_hurricane_handleupon` aceso no chão a menos de 2 m dele; postes apagados; interior | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_hammer` na direita; esquerda livre | acena |
| animação | `animacao.s_emotewavehi` | despedida (P14) |
| animais | três da horda batendo na porta por fora (`animacao.z_doorbang`): `zumbi.traje_police_m`, `zumbi.traje_nurse_f`, `zumbi.traje_farmer_m` | responde à palavra "moleza" |
| objetos | `objeto.plank`; `objeto.toolbox_ground`; `objeto.lantern_hurricane_handleupon` | porta já barricada |
| chão | piso da casa leste (`cenario.rua`*) | interior do mapa |
| câmera | sobe e segura 1 s, casa e rua no quadro | fecho (G6) |
| transição | mistura | da conversa ao aceno |
| duração | 4,6 s | 11 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.jogo_b42_object_barricade_plank_hit_01_ogg`* no zumbi que bate na porta | ameaça do lado de fora |
| modal | nenhum: pergunta sem dado | título com a pergunta |
| fato | nenhum: pergunta | sem dado novo |

```tomada
{"fala": "Qual dos dois você joga? Manda pra quem acha Surto moleza.", "lugar": "cenario.rua:ponto 9", "hora": [22.45, 22.5], "acoes": [{"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}], "maos_inicio": {"R": "objeto.w_hammer", "L": null}, "quem": ["S", "Z1", "Z2", "Z3"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [], "objetos": [{"id": "objeto.plank", "onde": "pregada na porta, 43.5,13.8"}, {"id": "objeto.toolbox_ground", "onde": "piso, 42.4,12.6"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "piso, 44.8,12.0", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "barricade_plank_hit_01", "causa": "Z1"}], "derivados": [], "entra_de": "T8.fim", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Surto moleza", "onde": "cena", "ve": "três zumbis batem na porta barricada", "id": "Z1"}]}, "termos": [], "sem_modal": "nenhum: pergunta sem dado"}
```

## Voz (ElevenLabs)
[curioso] Você escolheu o modo Surto esperando um zumbi mais fraco? A diferença de força é zero.

[calmo] Primeiro, o que é o Surto? É o pacote de regras acelerado do Novo Jogo. O Apocalipse é o clássico. O que fica igual? O zumbi: mesma velocidade, força e visão. Nenhum corre. E o que muda? No Apocalipse, cada golpe corpo a corpo acerta um zumbi só. O Surto liga o Ataque Múltiplo com Armas. Assim, o Taco de Beisebol acerta até dois. O segundo zumbi leva metade do dano.

[sério] Agora o problema: o dia do pico. Nele, o jogo pede metade a mais de zumbis que no começo. No Apocalipse, esse dia é o vinte e oito. No Surto, chega oito dias antes: no dia vinte.

[confiante] No Surto, feche a base antes do dia vinte. Leve martelo, tábua e pregos soltos. Clique direito na porta ou janela e escolha Barricar.

[animado] Resumindo: pouco tempo? Surto, com a base fechada antes do dia vinte. Quer calma? Apocalipse. Qual dos dois você joga? Manda pra quem acha Surto moleza.

## Elenco do catálogo
Sem `*` = na lista `--aprovados`; `*` = não está.
| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.rua`* | não | lugar travado da pauta |
| veículo | `veiculo.car_van_burnt`, `veiculo.car_ambulance_burnt` | sim | esconderijos e saque |
| objeto | `objeto.baseballbat`, `objeto.w_hammer`, `objeto.plank` | sim | luta e barricada |
| objeto | `objeto.lantern_hurricane_handleupon` | sim | fonte de luz em toda tomada |
| objeto | `objeto.toolbox_ground`, `objeto.garbagebag_ground`, `objeto.doll` | sim | barricada e rua |
| móvel | os do mapa (casa leste) | — | posição real do mapa |
| animação | `animacao.s_idleaimbat`, `animacao.s_attackbat`, `animacao.s_attackbat02_hit`, `animacao.s_runlowsneak_bat`, `animacao.s_runbat`, `animacao.s_walk` | sim | lutar e fugir |
| animação | `animacao.s_hammer` | sim | barricar |
| animação | `animacao.s_emoteyes`, `animacao.s_emoteno`, `animacao.s_emotepainleftarm`, `animacao.s_thumbsup`, `animacao.s_emotespooked`, `animacao.s_emotewavehi` | sim | reações |
| zumbi | `zumbi.traje_waiter_diner_f`, `zumbi.traje_police_m`, `zumbi.traje_nurse_f`, `zumbi.traje_farmer_m`, `zumbi.traje_constructionworker_m`, `zumbi.traje_waiter_market_f`, `zumbi.traje_chef_m`, `zumbi.traje_mechanic_m`, `zumbi.traje_hobbo_m`, `zumbi.traje_fireman_m` | sim | horda sem repetição |
| animação de zumbi | `animacao.z_walk`, `animacao.z_hitreact_headright`, `animacao.z_doorbang` | sim | andar, levar golpe, bater na porta |
| efeito | `efeito.hitFx`, `efeito.luz_lampiao` | sim | golpe, luz |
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
| 1 | Surto, pacote de regras, Apocalipse | `Q.bloco` 2 células + frase | SURTO ACELERADO, APOCALIPSE CLÁSSICO, PACOTE DE REGRAS DO NOVO JOGO | Apocalipse `Mood_Zombified`, Surto `Item_BaseballBat` | bege | B |
| 2 | mesma velocidade, força, visão | `Q.bloco` 3 células | MESMA VELOCIDADE, MESMA FORÇA, MESMA VISÃO | `Mood_Zombified` | verde-tóxico | B |
| 3 | um zumbi | `Q.bloco` 1 célula | APOCALIPSE: 1 ZUMBI POR GOLPE | `Item_BaseballBat` | bege | B |
| 4 | Ataque Múltiplo, até dois, metade | `Q.bloco` 3 linhas | ATAQUE MÚLTIPLO LIGADO; TACO: APOCALIPSE 1, SURTO 2; 2º ZUMBI: METADE DO DANO | `Item_BaseballBat` | verde no 2 | B/C |
| 5 | dia do pico, metade a mais, começo | `Q.bloco` com `muda` | COMEÇO, PICO: METADE A MAIS | `Mood_Zombified` | verde-tóxico | B |
| 6 | vinte e oito, no dia vinte | `Q.bloco` com `conta` (0 até 28; 0 até 20) | APOCALIPSE DIA 28, SURTO DIA 20 | `Mood_Zombified` | vermelho no 20 | A |
| 7 | martelo, tábua, pregos, Barricar | `Q.bloco` 3 células + frase | MARTELO, TÁBUA, PREGOS SOLTOS; BARRICAR (TÁBUAS) | `Item_Hammer`, `Item_Plank`, `Item_Nails` | bege | B |
| 8 | pouco tempo, Quer calma | `Q.bloco` com `lista` | POUCO TEMPO: SURTO, BASE ATÉ O DIA 20; CALMA: APOCALIPSE | Surto `Item_BaseballBat`, Apocalipse `Mood_Zombified` | bege | B |

## Capa
- **Título:** NO SURTO O PICO / CHEGA DIA 20
- **Pose:** `animacao.s_idleaimbat` de perfil, três zumbis variados chegando ao fundo.
- **Na mão:** Taco de Beisebol (`objeto.baseballbat`).
- **Ícones:** `Mood_Zombified`, `Item_BaseballBat`. **Chip:** SURTO 20, APOCALIPSE 28.
- **Grupo:** DESTINO `#FF8FA3` (proposta, aguarda ok do Jose), posição da esquerda (`□□■`), dados de seis lados maiores que no EP71.

## Textos por rede
**Instagram:** Escolheu o modo Surto esperando zumbi mais fraco? A força dele é a mesma do Apocalipse.
▪ Zumbi com a mesma velocidade, força e visão
▪ Surto: Taco de Beisebol acerta 2 num golpe
▪ Como fechar a base: martelo, tábua, pregos soltos e Barricar (Tábuas)
▪ O pico de zumbis chega no dia 20, não no 28
Qual dos dois você joga? Salva e manda pra quem joga com você. Canal de fã, não oficial.

**TikTok:** Começando agora? No Surto o zumbi é o mesmo e o pico chega no dia 20. Você joga qual?

**YouTube (título):** Apocalipse ou Surto: qual modo escolher para começar (B42)

## Ideias para outros vídeos
- O que mais muda no Surto: saque (mais ferramenta e livro de habilidade; comida, remédio e munição iguais), corte e arranhão com metade do tempo de cura, XP maior na maioria das habilidades (cortado daqui em 22/12).
- Água e luz: Apocalipse corta de 14 a 30 dias, Surto de 14 dias a 2 meses.
- Horta no Surto: colheita 1,5 e planta fora da estação.
- O que a opção "Personalizado" deixa você mexer sem estragar o desafio.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Som de passo na neve, resolvido: usa o passo aprovável mais próximo (`som.personagem_pz_footsteps_concrete_01_wav`*).
- Tela Novo Jogo, resolvido: sem print, fica em cartões.
- A cena é de inverno por identidade; a partida padrão começa em julho. Nenhuma fala cita data nem estação.
- A curva da população até o pico não foi lida (biblioteca nativa); a fala só usa o dia.
- Na fuga (T6) a horda anda; conferir na montagem que ninguém alcança o personagem.
- `cenario.rua`* e os sons ainda sem aprovação na lista do catálogo.
