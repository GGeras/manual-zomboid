---
ep: 75
tema: Criação: profissão e pontos (Alfaiate, Mecânico, Soldador)
responsavel: bruno
status: validado
nicho: Mecânica e veículos
estacao: outono
build: B42.22
fatos: [criacao-pontos-v2, criacao-saldo-negativo, perso-profissao-pontos, prof-soldador, prof-mecanico, traco-sem-soldagem, traco-costureiro, cost-tempo-nivel, barr-custo-metal]
luz: manhã no ferro-velho (9 h 00 → 10 h 27), exterior; sol a leste, luz quase neutra da tabela, sem fonte do jogo acesa
acao: abre matando e recuando no portão com a Chave Inglesa; depois um ofício por profissão (`Lua:ISBarricadeAction` com metal, `SewingCloth`, `VehicleWorkOnTire`), sem tomada parada
destaque: nível A em T0 (+2 verde × −4 vermelho) e T7 (Soldagem só com profissão, prata); o resto B/C
variacoes: objeto.w_blowtorch, objeto.wrench, objeto.needle, veiculo.car_taxi
tomadas: falas reescritas 22/12 (a revisar)
---

# EP75 — A profissão que custa mais pode valer mais · ROTEIRO v1

> **Formato antigo** (25/12): antes de montar, passar pelo agente `roteirista` (sem abertura, gancho próprio, convite). Número novo: `canal/pauta-ep67-76.md`.

**Gancho:** "O Alfaiate te dá dois pontos. O Soldador custa quatro. Os dois começam com habilidade quatro. Qual vale mais?"
**Virada (capa):** Soldagem nenhum traço dá: na criação, só a profissão.
**Regra prática:** escolha a profissão pela habilidade que você mais vai usar: Mecânico pra carro, Soldador pra metal, Alfaiate pra ter pontos extras.
**Voz:** 175 palavras, 10 falas, cerca de 78 s com as pausas.

## Por que este ângulo
- **EP13 já disse** (fica fora): a tela, Veterano, Lenhador, Profissão Personalizada, Atlético, Fumante, Surdo.
- **EP60 já disse** (fica fora): bônus inicial de XP (×0,25 e ×1). Aqui não entra nem como número.
- **XP por nível** (EP61): cortado deste vídeo para caber a explicação.
- **Novo:** nenhum traço dá Soldagem; Costura, sim.
- Três profissões, cada uma com lugar, clipe e item próprios. Sem lista.

## Curva de retenção
| trecho | o que segura |
|---|---|
| T0 | briga no portão + dois preços opostos, mesma habilidade, pergunta aberta |
| T1–T2 | onde se escolhe, o que é profissão, traço e saldo |
| T3–T5 | três profissões, cada uma com a habilidade e o uso |
| T6–T7 | virada: Costura tem dois caminhos, Soldagem só profissão |
| T8–T9 | escolha pelo uso e a pergunta |

## Falas na escada
| fala | degrau | texto |
|---|---|---|
| 0 | gancho | O Alfaiate te dá dois pontos. O Soldador custa quatro. Os dois começam com habilidade quatro. Qual vale mais? |
| 1 | fácil | Primeiro, o básico. Ao criar o personagem, escolha a profissão: o trabalho antigo dele. Ela traz habilidade pronta e dá ou tira pontos. |
| 2 | fácil | Já os traços são qualidades e defeitos. Qualidade gasta ponto, defeito devolve. Com saldo negativo, o jogo não começa. |
| 3 | médio | O Alfaiate traz Costura quatro, a habilidade de remendar roupa. |
| 4 | médio | O Mecânico custa quatro e traz Mecânica quatro, para mexer em carro. Ele já sabe manter veículos populares, pesados e esportivos. |
| 5 | médio | O Soldador traz Soldagem quatro: trabalho em metal, como barricar porta com Chapa de Aço. E começa sabendo trinta e seis receitas. |
| 6 | extra | Só que Costura tem outro caminho: o traço Costureiro. Ele gasta quatro pontos e dá Costura um. |
| 7 | extra | Já Soldagem, nenhum traço dá: na criação, só a profissão. Para metal, o Soldador compensa. |
| 8 | fecho | Resumindo: escolha pelo uso. Mecânico pra carro, Soldador pra metal, Alfaiate pra ganhar pontos. |
| 9 | fecho | Qual você escolhe? Manda pra quem sempre cria o mesmo personagem. |

## Decupagem
### T0 · gancho · mesmo nível, preço oposto
| campo | decisão | motivo |
|---|---|---|
| fala | O Alfaiate te dá dois pontos. O Soldador custa quatro. Os dois começam com habilidade quatro. Qual vale mais? | número na primeira palavra e pergunta aberta até a T7 |
| lugar | `cenario.ferroVelho`*, ponto 1: portão aberto na chapa do norte (x 18–22, z 7), ele por dentro, 19.5,10.0, recuando para o sudoeste | o ferro-velho no 1º quadro, já com a briga |
| luz | 9 h 00; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.wrench` na direita o tempo todo; esquerda livre | a Chave Inglesa é arma do jogo (contundente pequena) e é a ferramenta do Mecânico |
| animação | `animacao.s_attack1h` → `animacao.s_walkbwdaim1hand` → `animacao.s_attack1hand01_hitb` → `animacao.s_attack1hand01_crithit` → `animacao.s_shove` → `animacao.s_stomp` | bate, recua, bate de novo, empurra e pisa: um zumbi por golpe |
| animais | nenhum: o rato sai desta tomada | os zumbis são o fundo vivo |
| zumbis | 5: `zumbi.traje_mechanic_m`, `zumbi.traje_redneck_f`, `zumbi.traje_fossoil_m` morrem; `zumbi.traje_metalworker_m` e `zumbi.traje_trucker_f` entram pela estrada | skins de oficina e estrada, um por vez no alcance |
| linha do tempo | 0–1 s: visto do alto, o mecânico entra pelo portão (`z_walk`) e leva a 1ª chavada; outros dois vêm 2 ladrilhos atrás. 1–2 s: passo atrás, 2ª chavada, o mecânico cai (`z_death`); a modal ALFAIATE +2 / SOLDADOR −4 entra. 2–3 s: recua; a redneck chega (`z_walk2`). 3–4 s: chavada, ela cambaleia (`z_hit`). 4–5 s: chavada crítica, ela cai (`z_death_2`); HABILIDADE 4 entra. 5–6 s: o frentista chega (`z_walk3`), empurrão, ele vai ao chão (`z_shovestaggerfall_3m`). 6–7 s: pisão. 7–7,7 s: passo atrás, chave erguida; o soldador e a caminhoneira morta-viva passam o portão ao fundo | um fato de jogo por segundo, sem parada |
| objetos | `objeto.wrench`; `veiculo.car_taxi` à esquerda; carcaças queimadas além | o táxi já planta o ofício do Mecânico |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | alto do portão e desce ao médio, a briga na horizontal da tela | lugar antes do assunto (C5); perfil |
| transição | corte (da abertura) | lugar novo |
| duração | 7,7 s | 19 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `jogo:WrenchHit` em cada chavada; `som.zumbis_pz_female_zombie_01_wav`* na redneck; `som.zumbis_pz_female_zombie_death_01_wav`* quando ela cai | som com causa |
| modal | A · `Q.bloco` "ALFAIATE +2 / SOLDADOR −4 · HABILIDADE 4 NOS DOIS" em "dois pontos" | duas contas lado a lado |
| fato | perso-profissao-pontos, prof-soldador | +2 e −4; nível 4 nas duas |

```tomada
{"fala": "O Alfaiate te dá dois pontos. O Soldador custa quatro. Os dois começam com habilidade quatro. Qual vale mais?", "lugar": "cenario.ferroVelho:ponto 1", "hora": [9.0, 9.05], "acoes": [{"acao": "animacao.s_attack1h", "alvo": "zumbi.traje_mechanic_m"}, {"acao": "animacao.s_walkbwdaim1hand", "alvo": "sudoeste"}, {"acao": "animacao.s_attack1hand01_hitb", "palavra": "custa", "alvo": "zumbi.traje_redneck_f"}, {"acao": "animacao.s_attack1hand01_crithit", "palavra": "habilidade", "alvo": "zumbi.traje_redneck_f"}, {"acao": "animacao.s_shove", "palavra": "Qual", "alvo": "zumbi.traje_fossoil_m"}, {"acao": "animacao.s_stomp", "palavra": "mais", "alvo": "zumbi.traje_fossoil_m"}, {"acao": "animacao.z_walk", "de": "zumbi.traje_mechanic_m", "alvo": "S"}, {"acao": "animacao.z_death", "de": "zumbi.traje_mechanic_m", "palavra": "pontos", "alvo": "chão"}, {"acao": "animacao.z_walk2", "de": "zumbi.traje_redneck_f", "alvo": "S"}, {"acao": "animacao.z_hit", "de": "zumbi.traje_redneck_f", "palavra": "Soldador", "alvo": "chão"}, {"acao": "animacao.z_death_2", "de": "zumbi.traje_redneck_f", "palavra": "habilidade", "alvo": "chão"}, {"acao": "animacao.z_walk3", "de": "zumbi.traje_fossoil_m", "alvo": "S"}, {"acao": "animacao.z_shovestaggerfall_3m", "de": "zumbi.traje_fossoil_m", "palavra": "Qual", "alvo": "chão"}, {"acao": "animacao.z_walk4", "de": "zumbi.traje_metalworker_m", "alvo": "S"}, {"acao": "animacao.z_walk5", "de": "zumbi.traje_trucker_f", "alvo": "S"}], "maos_inicio": {"R": "objeto.wrench", "L": null}, "quem": ["S", "zumbi.traje_mechanic_m", "zumbi.traje_redneck_f", "zumbi.traje_fossoil_m", "zumbi.traje_metalworker_m", "zumbi.traje_trucker_f"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "dois pontos", "numeros": ["2", "4"], "nivel": "A"}], "objetos": [{"id": "objeto.wrench", "onde": "mão direita"}, {"id": "veiculo.car_taxi", "onde": "g59 do mapa"}, {"id": "zumbi.traje_mechanic_m", "onde": "portão, 20.5,8.2"}, {"id": "zumbi.traje_redneck_f", "onde": "estrada → portão, 21.5,7.0"}, {"id": "zumbi.traje_fossoil_m", "onde": "estrada → portão, 20.0,5.8"}, {"id": "zumbi.traje_metalworker_m", "onde": "estrada, 22.0,4.0"}, {"id": "zumbi.traje_trucker_f", "onde": "estrada, 18.5,3.5"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "jogo:WrenchHit", "causa": "chave no zumbi"}, {"id": "female_zombie_01", "causa": "zumbi.traje_redneck_f"}, {"id": "female_zombie_death_01", "causa": "zumbi.traje_redneck_f"}], "derivados": [], "entra_de": "abertura", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Alfaiate", "onde": "modal", "ve": "ALFAIATE +2"}, {"palavra": "Soldador", "onde": "modal", "ve": "SOLDADOR −4"}, {"palavra": "habilidade quatro", "onde": "modal", "ve": "HABILIDADE 4 NOS DOIS"}]}, "termos": []}
```

### T1 · fácil · o que é profissão
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico. Ao criar o personagem, escolha a profissão: o trabalho antigo dele. Ela traz habilidade pronta e dá ou tira pontos. | onde se escolhe, o que é e o que muda |
| lugar | `cenario.ferroVelho`*, ponto 2: mesma caixa, 26.6,17.7 | as ferramentas são as habilidades |
| luz | 9 h 03; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.wrench` na direita → larga na tampa da caixa → pega `objeto.w_blowtorch` | troca de ferramenta, de ofício |
| animação | `animacao.s_walk` → `animacao.s_lootlow` (larga a chave) → `animacao.s_lootlow` (pega o maçarico) | volta da briga e mexe nas ferramentas |
| animais | `animal.rat-white` do mapa (g91) foge de perto da caixa quando ele chega | fundo vivo |
| linha do tempo | 0–1 s: entra no quadro andando, chave na mão. 1–2 s: chega à caixa; o rato sai. 2–3 s: agacha. 3–4 s: pousa a chave na tampa, ao lado da agulha, em "personagem". 4–5 s: mexe na caixa em "profissão". 5–6 s: toca a agulha e o fio. 6–7 s: pega o maçarico em "trabalho". 7–8 s: levanta com ele; PROFISSÃO → HABILIDADE PRONTA entra. 8–9,2 s: anda dois passos com o maçarico, olhando a chapa | as três ferramentas passam pela mão |
| objetos | `objeto.toolbox_ground`; `objeto.wrench`; `objeto.needle`; `objeto.thread`; `objeto.w_blowtorch`; `veiculo.car_van_burnt`; `objeto.metalsheetsmall`; `veiculo.car_suvcrash_front` | as ferramentas dos três ofícios juntas |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | médio, três quartos, acompanha a chegada | mãos e caixa no quadro |
| transição | corte: do portão para a caixa | a briga acabou, começa a explicação |
| duração | 9,2 s | 23 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* nos passos | som com causa |
| modal | B · `Q.bloco` "PROFISSÃO → HABILIDADE PRONTA" em "habilidade pronta" | define o termo |
| fato | criacao-pontos-v2 | profissão soma ou tira do saldo |

```tomada
{"fala": "Primeiro, o básico. Ao criar o personagem, escolha a profissão: o trabalho antigo dele. Ela traz habilidade pronta e dá ou tira pontos.", "lugar": "cenario.ferroVelho:ponto 2", "hora": [9.05, 9.1], "acoes": [{"acao": "animacao.s_walk", "alvo": "caixa@26.6,17.2"}, {"acao": "animacao.s_lootlow", "palavra": "personagem", "alvo": "caixa@26.6,17.2", "larga": {"item": "objeto.wrench", "mao": "R", "onde": "tampa da caixa"}}, {"acao": "animacao.s_lootlow", "palavra": "trabalho", "alvo": "macarico@27.1,17.3", "pega": {"item": "objeto.w_blowtorch", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "pontos", "alvo": "chapa@26.4,16.4"}], "maos_inicio": {"R": "objeto.wrench", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "habilidade pronta", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.toolbox_ground", "onde": "26.6,17.2"}, {"id": "objeto.wrench", "onde": "26.2,17.3"}, {"id": "objeto.thread", "onde": "tampa da caixa"}, {"id": "veiculo.car_van_burnt", "onde": "g51 do mapa"}, {"id": "objeto.needle", "onde": "tampa da caixa"}, {"id": "objeto.w_blowtorch", "onde": "mão direita → 27.1,17.3"}, {"id": "animal.rat-white", "onde": "g91 do mapa, 25.6,16.2, parado ao fundo"}, {"id": "objeto.metalsheetsmall", "onde": "g63 do mapa, 26.4,16.4"}, {"id": "veiculo.car_suvcrash_front", "onde": "g49 do mapa"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "footsteps_concrete_01", "causa": "S"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "termo", "partes": [{"palavra": "trabalho antigo", "onde": "cena", "ve": "a chave, a agulha e o maçarico: a ferramenta de cada trabalho", "id": "objeto.wrench"}, {"palavra": "habilidade pronta", "onde": "modal", "ve": "PROFISSÃO → HABILIDADE PRONTA"}]}, "termos": [{"termo": "profissão", "explica": "o trabalho antigo dele", "mostra": "modal"}]}
```

### T2 · fácil · o saldo
| campo | decisão | motivo |
|---|---|---|
| fala | Já os traços são qualidades e defeitos. Qualidade gasta ponto, defeito devolve. Com saldo negativo, o jogo não começa. | explica traço e fecha a regra da conta |
| lugar | `cenario.ferroVelho`*, ponto 2: mesma caixa, 26.6,17.7 | continua a conversa |
| luz | 9 h 06; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_blowtorch` na direita → larga junto da caixa → pega `objeto.scrapmetal` → larga no monte ao lado → vazia | arruma sucata enquanto explica |
| animação | `animacao.s_lootlow` (larga o maçarico) → `animacao.s_lootlow` (pega sucata) → `animacao.s_walk` → `animacao.s_lootlow` (larga no monte) | ação encadeada do jogo, sem gesto parado |
| animais | `animal.rat-white` atravessa o fundo | fundo vivo |
| linha do tempo | 0–1 s: agacha. 1–2 s: larga o maçarico; a modal QUALIDADE GASTA entra em "Qualidade". 2–3 s: pega a sucata. 3–4 s: levanta; DEFEITO DEVOLVE entra. 4–5 s: anda até o monte. 5–6 s: agacha; SALDO ABAIXO DE 0 entra em "negativo". 6–7,7 s: larga a sucata e já se vira para o pátio | a mão nunca para |
| objetos | `objeto.toolbox_ground`; `objeto.needle`; `objeto.wrench`; `objeto.blowtorchground`; `objeto.scrapmetal`; `objeto.metalsheetsmall`; `objeto.thread`; `veiculo.car_van_burnt` e `veiculo.car_suvcrash_front` ao fundo | as ferramentas ficam onde ele largou |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | perto, de perfil, segue os dois passos | mãos e rosto |
| transição | mistura | levanta da caixa e encara |
| duração | 7,7 s | 19 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* nos passos | som com causa |
| modal | B · `Q.bloco` "QUALIDADE GASTA / DEFEITO DEVOLVE · SALDO ABAIXO DE 0 NÃO JOGA" em "qualidade gasta" | os dois lados; o saldo entra em "negativo" |
| fato | criacao-pontos-v2, criacao-saldo-negativo | botão de jogar desativado com saldo < 0 |

```tomada
{"fala": "Já os traços são qualidades e defeitos. Qualidade gasta ponto, defeito devolve. Com saldo negativo, o jogo não começa.", "lugar": "cenario.ferroVelho:ponto 2", "hora": [9.1, 9.15], "acoes": [{"acao": "animacao.s_lootlow", "palavra": "traços", "alvo": "caixa@26.6,17.2", "larga": {"item": "objeto.w_blowtorch", "mao": "R", "onde": "junto da caixa, 27.1,17.3"}}, {"acao": "animacao.s_lootlow", "palavra": "Qualidade", "alvo": "sucata@26.0,17.9", "pega": {"item": "objeto.scrapmetal", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "defeito", "alvo": "monte@25.2,17.6"}, {"acao": "animacao.s_lootlow", "palavra": "negativo", "alvo": "monte@25.2,17.6", "larga": {"item": "objeto.scrapmetal", "mao": "R", "onde": "monte, 25.2,17.6"}}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "qualidade gasta", "numeros": ["0"], "nivel": "B"}], "objetos": [{"id": "objeto.toolbox_ground", "onde": "26.6,17.2"}, {"id": "veiculo.car_van_burnt", "onde": "g51 do mapa"}, {"id": "objeto.metalsheetsmall", "onde": "g63 do mapa"}, {"id": "objeto.needle", "onde": "tampa da caixa"}, {"id": "objeto.wrench", "onde": "26.2,17.3"}, {"id": "objeto.blowtorchground", "onde": "27.1,17.3"}, {"id": "animal.rat-white", "onde": "g91 do mapa, 25.6,16.2, parado ao fundo"}, {"id": "objeto.thread", "onde": "tampa da caixa"}, {"id": "veiculo.car_suvcrash_front", "onde": "g49 do mapa"}, {"id": "objeto.scrapmetal", "onde": "26.0,17.9 → mão → monte 25.2,17.6"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "footsteps_concrete_01", "causa": "S"}], "derivados": [{"numero": "0", "motivo": "negativo = abaixo de zero"}], "entra_de": "T1.fim", "exemplo": {"tipo": "termo", "partes": [{"palavra": "Qualidade gasta", "onde": "modal", "ve": "cartão da qualidade, que gasta ponto"}, {"palavra": "defeito devolve", "onde": "modal", "ve": "cartão do defeito, que devolve ponto"}, {"palavra": "não começa", "onde": "modal", "ve": "SALDO ABAIXO DE 0 NÃO JOGA"}]}, "termos": [{"termo": "traço", "explica": "os traços são qualidades e defeitos", "mostra": "modal"}]}
```

### T3 · médio · Alfaiate
| campo | decisão | motivo |
|---|---|---|
| fala | O Alfaiate traz Costura quatro, a habilidade de remendar roupa. | ofício 1: a habilidade e o que ela muda |
| lugar | `cenario.ferroVelho`*, ponto 3: pátio norte, cascalho livre, 28.6,12.0 | canto limpo para roupa |
| luz | 9 h 24; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.needle` na direita; pega `objeto.rippedsheets` com a esquerda | item do Alfaiate |
| animação | `animacao.s_lootlow` (pega o pano) → `animacao.s_sewing` | pega e costura |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| linha do tempo | 0–1 s: agacha e pega o pano da chapa. 1–2 s: levanta já com o pano; +2 PONTOS / COSTURA 4 entra em "Costura quatro". 2–3 s: agulha entra no pano. 3–4 s: puxa a linha. 4–5 s: novo ponto em "remendar". 5–6,2 s: ajeita o pano sobre a jaqueta e dá outro ponto. Ao fundo, o soldador morto-vivo anda na estrada, além do portão | costura contínua, perigo longe |
| zumbis | 1 longe: `zumbi.traje_metalworker_m` na estrada, fora do alcance | fundo vivo |
| objetos | `objeto.jacketleather_ground`; `objeto.thread`; `objeto.scissors`; `objeto.metalsheet` | a bancada do costureiro improvisada na chapa |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | médio, três quartos | mãos e jaqueta no quadro |
| transição | corte: muda de ofício e de lugar | um lugar por profissão |
| duração | 6,2 s | 15 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: som ainda não importado (o jogo toca Sewing, `ISRepairClothing.lua:40`) | sem som inventado |
| modal | B · `Q.bloco` "ALFAIATE +2 PONTOS · COSTURA 4" em "Costura quatro" | ficha do ofício |
| fato | perso-profissao-pontos, cost-tempo-nivel | Costura 4; tempo do remendo cai 6 por nível |

```tomada
{"fala": "O Alfaiate traz Costura quatro, a habilidade de remendar roupa.", "lugar": "cenario.ferroVelho:ponto 3", "hora": [9.4, 9.45], "acoes": [{"acao": "animacao.s_lootlow", "alvo": "pano@29.0,12.5", "pega": {"item": "objeto.rippedsheets", "mao": "L"}}, {"acao": "SewingCloth", "palavra": "Costura", "alvo": "jaqueta@29.0,12.5"}, {"acao": "animacao.z_walk4", "de": "zumbi.traje_metalworker_m", "alvo": "estrada"}], "maos_inicio": {"R": "objeto.needle", "L": null}, "quem": ["S", "zumbi.traje_metalworker_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "Costura quatro", "numeros": ["2", "4"], "nivel": "B"}], "objetos": [{"id": "objeto.jacketleather_ground", "onde": "sobre a chapa, 29.0,12.5"}, {"id": "objeto.thread", "onde": "na chapa"}, {"id": "objeto.scissors", "onde": "na chapa"}, {"id": "objeto.metalsheet", "onde": "29.0,12.5, apoiada em dois pneus (`objeto.wheel`)"}, {"id": "objeto.rippedsheets", "onde": "na chapa → mão esquerda"}, {"id": "zumbi.traje_metalworker_m", "onde": "estrada, 22.0,4.0"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "2", "motivo": "dito na T0"}], "entra_de": "corte", "exemplo": {"tipo": "termo", "partes": [{"palavra": "Costura quatro", "onde": "modal", "ve": "+2 PONTOS e COSTURA 4"}, {"palavra": "remendar roupa", "onde": "animacao", "ve": "a agulha passa no pano sobre a jaqueta"}]}, "termos": [{"termo": "Costura", "explica": "a habilidade de remendar roupa", "mostra": "objeto.jacketleather_ground"}]}
```

### T4 · médio · Mecânico
| campo | decisão | motivo |
|---|---|---|
| fala | O Mecânico custa quatro e traz Mecânica quatro, para mexer em carro. Ele já sabe manter veículos populares, pesados e esportivos. | ofício 2, preço junto do que entrega |
| lugar | `cenario.ferroVelho`*, ponto 4: canto dianteiro do táxi (g59), 15.5,11.1 | roda e capô ao alcance, sem andar |
| luz | 9 h 42; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.wrench` na direita o tempo todo | ferramenta e arma |
| animação | `animacao.s_makinglow` (roda) → `animacao.s_attack1h2` → `animacao.s_attackfloor1hand` → `animacao.s_making` (capô) em "populares" | trabalha, se defende, volta ao carro |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| zumbis | 1 novo, `zumbi.traje_sanitation_m`, entra pelo portão; os 3 mortos da T0 seguem no chão | o mesmo lugar lembra a briga |
| linha do tempo | 0–1 s: agachado na roda, chave na porca; o gari morto-vivo passa o portão ao fundo. 1–2 s: −4 PONTOS / MECÂNICA 4 entra em "Mecânica quatro"; ele olha e levanta. 2–3 s: chavada no zumbi que chega. 3–4 s: segunda chavada, ele cai de costas. 4–5 s: golpe no chão, fim dele. 5–6 s: dois passos até o capô. 6–7 s: mexe no motor em "populares"; a 2ª célula entra. 7–8,1 s: segue apertando em "esportivos" | o zumbi nunca fica ao lado sem resposta |
| objetos | `veiculo.car_taxi`; `objeto.lugwrench`; `objeto.wheel`; corpos ao portão | oficina de rua |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | alto, desce até a roda; a briga na horizontal | roda, golpe e capô no quadro |
| transição | corte: muda de ofício e de lugar | ofício novo |
| duração | 8,1 s | 20 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.casa_e_construcao_player_building_wrench_start_01_ogg`* na roda; `jogo:WrenchHit` nas chavadas | som com causa |
| modal | B · `Q.bloco` "MECÂNICO −4 PONTOS · MECÂNICA 4 / ENTENDE DE: POPULARES, PESADOS E ESPORTIVOS" em "Mecânica quatro" | a habilidade numa célula, os três tipos em outra, que entra em "populares" |
| fato | prof-mecanico | Cost −4; Mecânica 4; 3 receitas de manutenção |

```tomada
{"fala": "O Mecânico custa quatro e traz Mecânica quatro, para mexer em carro. Ele já sabe manter veículos populares, pesados e esportivos.", "lugar": "cenario.ferroVelho:ponto 4", "hora": [9.7, 9.75], "acoes": [{"acao": "VehicleWorkOnTire", "alvo": "roda dianteira do g59@15.5,10.2"}, {"acao": "animacao.s_attack1h2", "palavra": "quatro", "alvo": "zumbi.traje_sanitation_m"}, {"acao": "animacao.s_attackfloor1hand", "palavra": "carro", "alvo": "zumbi.traje_sanitation_m"}, {"acao": "VehicleWorkOnMid", "palavra": "populares", "alvo": "capo do g59@15.9,10.1"}, {"acao": "animacao.z_walk", "de": "zumbi.traje_sanitation_m", "alvo": "S"}, {"acao": "animacao.z_staggerbackfall", "de": "zumbi.traje_sanitation_m", "palavra": "mexer", "alvo": "chão"}], "maos_inicio": {"R": "objeto.wrench", "L": null}, "quem": ["S", "zumbi.traje_sanitation_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": null}, "modais": [{"palavra": "Mecânica quatro", "numeros": ["4"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_taxi", "onde": "g59 do mapa"}, {"id": "objeto.lugwrench", "onde": "chão, 14.6,11.4"}, {"id": "objeto.wheel", "onde": "chão, 13.6,11.4"}, {"id": "zumbi.traje_sanitation_m", "onde": "portão → 17.0,10.8"}, {"id": "zumbi.traje_mechanic_m", "onde": "corpo no portão, da T0"}, {"id": "zumbi.traje_redneck_f", "onde": "corpo no portão, da T0"}, {"id": "zumbi.traje_fossoil_m", "onde": "corpo no portão, da T0"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "wrench_start_01", "causa": "objeto.wrench"}, {"id": "jogo:WrenchHit", "causa": "chave no zumbi"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "termo", "partes": [{"palavra": "Mecânica quatro", "onde": "modal", "ve": "−4 PONTOS e MECÂNICA 4"}, {"palavra": "carro", "onde": "cena", "ve": "o táxi inteiro ao lado dele", "id": "veiculo.car_taxi"}, {"palavra": "manter veículos", "onde": "animacao", "ve": "ele trabalha na roda e no capô do táxi"}]}, "termos": [{"termo": "Mecânica", "explica": "para mexer em carro", "mostra": "veiculo.car_taxi"}]}
```

### T5 · médio · Soldador
| campo | decisão | motivo |
|---|---|---|
| fala | O Soldador traz Soldagem quatro: trabalho em metal, como barricar porta com Chapa de Aço. E começa sabendo trinta e seis receitas. | ofício 3, o do gancho: o termo, as receitas e um uso concreto |
| lugar | `cenario.ferroVelho`*, ponto 5: porta do escritório (33,12), por fora, 33.5,12.7 | barricar com metal: trabalho de solda que o jogo faz sem máscara |
| luz | 10 h 00; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.w_blowtorch` na direita; `objeto.metalsheet` na esquerda | os dois itens que a ação do jogo exige na mão |
| animação | `animacao.s_blowtorch`, com a porta levando pancadas por dentro | barricar a porta com Chapa de Aço, sem Máscara de Solda |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| zumbis | 1 preso no escritório, fora da vista: a porta treme a cada pancada | perigo atrás da porta, sem ele parado ao lado |
| linha do tempo | 0–1 s: encosta a chapa; a porta treme. 1–2 s: acende o maçarico. 2–3 s: solda o canto de cima. 3–4 s: pancada, a porta treme, ele segue; −4 PONTOS / SOLDAGEM 4 entra. 4–5 s: desce a chama pela lateral. 5–6 s: outra pancada em "Chapa de Aço". 6–7 s: canto de baixo. 7–8 s: 36 RECEITAS entra em "trinta e seis". 8–8,9 s: afasta o maçarico, a chapa fica presa e a porta só estala | ação inteira do jogo, do começo ao fim |
| objetos | `objeto.metalsheet`; `objeto.scrapmetal`; `objeto.toolbox_ground` | material de solda |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | perto, de perfil para a porta | mão, chama e chapa no quadro, sem ele tapar a ação |
| transição | corte: muda de ofício e de lugar | ofício novo |
| duração | 8,9 s | 22 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.jogo_b42_player_crafting_welding_loop_01_ogg`* no maçarico; `som.portas_e_janelas_thump1_wav`* na porta; `som.jogo_b42_player_crafting_welding_end_01_ogg`* ao afastar; `som.jogo_b42_object_barricade_metal_place_01_ogg`* na chapa | som com causa |
| modal | B · `Q.bloco` "SOLDADOR −4 PONTOS · SOLDAGEM 4 · 36 RECEITAS QUE JÁ SABE" em "trinta e seis" | fecha as três fichas iguais |
| fato | prof-soldador, barr-custo-metal | −4; 36 receitas; a barricada de metal usa maçarico e Chapa de Aço |

```tomada
{"fala": "O Soldador traz Soldagem quatro: trabalho em metal, como barricar porta com Chapa de Aço. E começa sabendo trinta e seis receitas.", "lugar": "cenario.ferroVelho:ponto 5", "hora": [10.0, 10.05], "acoes": [{"acao": "Lua:ISBarricadeAction", "alvo": "porta@33.5,12.0", "larga": {"item": "objeto.metalsheet", "mao": "L", "onde": "porta"}}], "maos_inicio": {"R": "objeto.w_blowtorch", "L": "objeto.metalsheet"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "trinta e seis", "numeros": ["4", "36"], "nivel": "B"}], "objetos": [{"id": "objeto.metalsheet", "onde": "mão esquerda → porta, 33.5,12.0"}, {"id": "objeto.scrapmetal", "onde": "chão, 32.4,13.0"}, {"id": "objeto.toolbox_ground", "onde": "chão, 34.6,12.9"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "welding_loop_01", "causa": "objeto.w_blowtorch"}, {"id": "thump1", "causa": "porta treme"}, {"id": "welding_end_01", "causa": "objeto.w_blowtorch"}, {"id": "barricade_metal_place_01", "causa": "objeto.metalsheet"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "termo", "partes": [{"palavra": "Soldagem", "onde": "cena", "ve": "o maçarico na mão", "id": "objeto.w_blowtorch"}, {"palavra": "trabalho em metal", "onde": "animacao", "ve": "a chama prende a Chapa de Aço na porta"}, {"palavra": "trinta e seis", "onde": "modal", "ve": "36 RECEITAS QUE JÁ SABE"}]}, "termos": [{"termo": "Soldagem", "explica": "trabalho em metal", "mostra": "objeto.w_blowtorch"}]}
```

### T6 · extra · o outro caminho
| campo | decisão | motivo |
|---|---|---|
| fala | Só que Costura tem outro caminho: o traço Costureiro. Ele gasta quatro pontos e dá Costura um. | abre a virada: Costura também se ganha com traço |
| lugar | `cenario.ferroVelho`*, ponto 6: fim do corredor, chapa de aço (g62), 31.6,16.6 | o metal do Soldador como prêmio |
| luz | 10 h 15; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.needle` na direita; `objeto.rippedsheets` na esquerda | o traço também costura |
| animação | `animacao.s_walk` → `animacao.s_sewing` | chega e costura: é a habilidade do traço |
| animais | nenhum: foco na mão e na ação | nada disputa o olho |
| zumbis | 2 longe, além do portão: `zumbi.traje_metalworker_m` e `zumbi.traje_trucker_f` | fundo vivo |
| linha do tempo | 0–1 s: entra andando no corredor com pano e agulha. 1–2 s: ainda anda; os dois zumbis vagam na estrada. 2–3 s: para junto da chapa e começa o ponto em "traço". 3–4 s: TRAÇO COSTUREIRO entra. 4–5 s: puxa a linha em "quatro pontos". 5–6 s: novo ponto; COSTURA 1 entra. 6–6,9 s: segue costurando | sem parar para a câmera |
| objetos | `objeto.metalsheet`; `objeto.wirestack`; `veiculo.car_smallcar02burnt`; `objeto.scrapmetal` | sucata em volta |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | alto, desce ao médio quando ele para | mostra o corredor e chega nele |
| transição | corte: volta à costura em outro lugar | a virada |
| duração | 6,9 s | 17 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* no pé dele | para antes de "traço" |
| modal | B · `Q.bloco` "TRAÇO COSTUREIRO −4 PONTOS · COSTURA 1" em "Costureiro" | o outro caminho, com custo e nível |
| fato | traco-costureiro | o traço Costureiro custa 4 e dá Costura 1 |

```tomada
{"fala": "Só que Costura tem outro caminho: o traço Costureiro. Ele gasta quatro pontos e dá Costura um.", "lugar": "cenario.ferroVelho:ponto 6", "hora": [10.25, 10.3], "acoes": [{"acao": "animacao.s_walk", "alvo": "chapa@31.6,16.6"}, {"acao": "SewingCloth", "palavra": "traço", "alvo": "pano na mão"}, {"acao": "animacao.z_walk4", "de": "zumbi.traje_metalworker_m", "alvo": "estrada"}, {"acao": "animacao.z_walk5", "de": "zumbi.traje_trucker_f", "alvo": "estrada"}], "maos_inicio": {"R": "objeto.needle", "L": "objeto.rippedsheets"}, "quem": ["S", "zumbi.traje_metalworker_m", "zumbi.traje_trucker_f"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": null}, "modais": [{"palavra": "Costureiro", "numeros": ["4", "1"], "nivel": "B"}], "objetos": [{"id": "objeto.metalsheet", "onde": "g62 do mapa"}, {"id": "objeto.wirestack", "onde": "g64 do mapa"}, {"id": "veiculo.car_smallcar02burnt", "onde": "g55 do mapa"}, {"id": "objeto.scrapmetal", "onde": "chão, 31.3,17.2"}, {"id": "objeto.needle", "onde": "mão direita"}, {"id": "objeto.rippedsheets", "onde": "mão esquerda"}, {"id": "zumbi.traje_metalworker_m", "onde": "estrada, 22.0,4.0"}, {"id": "zumbi.traje_trucker_f", "onde": "estrada, 18.5,3.5"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "footsteps_concrete_01", "causa": "S"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "traço", "onde": "animacao", "ve": "ele costura: a habilidade que o traço dá"}, {"palavra": "Costureiro", "onde": "modal", "ve": "TRAÇO COSTUREIRO −4 PONTOS, COSTURA 1"}]}, "termos": []}
```

### T7 · extra · VIRADA: Soldagem, nenhum traço dá
| campo | decisão | motivo |
|---|---|---|
| fala | Já Soldagem, nenhum traço dá: na criação, só a profissão. Para metal, o Soldador compensa. | a frase que se manda para o amigo; responde o gancho |
| lugar | `cenario.ferroVelho`*, ponto 6: fim do corredor, chapa de aço (g62), 31.6,16.6 | o metal do Soldador como prêmio |
| luz | 10 h 18; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | vazia → pega `objeto.metalsheetsmall` com a esquerda → pega `objeto.w_blowtorch` com a direita | o material do Soldador |
| animação | `animacao.s_lootlow` (chapa) → `animacao.s_lootlow` (maçarico) → `animacao.s_walk` | junta o material e sai para o próximo serviço |
| animais | `animal.rat-white` cruza o corredor | fundo vivo |
| linha do tempo | 0–1 s: agacha na sucata. 1–2 s: pega a chapa; SOLDAGEM entra na modal em "nenhum traço". 2–3 s: COSTURA: TRAÇO OU PROFISSÃO / SOLDAGEM: SÓ PROFISSÃO completa. 3–4 s: pega o maçarico em "profissão". 4–5 s: levanta com os dois. 5–6,2 s: anda rumo ao escritório em "Soldador compensa"; o rato cruza o corredor | mãos ocupadas até o fim |
| objetos | `objeto.metalsheet`; `objeto.wirestack`; `veiculo.car_smallcar02burnt`; `objeto.scrapmetal` | sucata em volta |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | médio baixo, de perfil, segue a saída | chapa e maçarico no quadro |
| transição | corte: muda o assunto para o metal | a virada |
| duração | 6,2 s | 15 palavras ÷ 2,6 + 0,4 s de respiro |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* nos passos | som com causa |
| modal | A · `Q.bloco` "COSTURA: TRAÇO OU PROFISSÃO / SOLDAGEM: SÓ PROFISSÃO" em "nenhum traço" | o 2º cartão fecha a comparação |
| fato | traco-sem-soldagem, prof-soldador | nenhum traço dá Soldagem; o Soldador traz nível 4 |

```tomada
{"fala": "Já Soldagem, nenhum traço dá: na criação, só a profissão. Para metal, o Soldador compensa.", "lugar": "cenario.ferroVelho:ponto 6", "hora": [10.3, 10.35], "acoes": [{"acao": "animacao.s_lootlow", "palavra": "Soldagem", "alvo": "chapa@31.3,17.2", "pega": {"item": "objeto.metalsheetsmall", "mao": "L"}}, {"acao": "animacao.s_lootlow", "palavra": "profissão", "alvo": "macarico@31.6,17.3", "pega": {"item": "objeto.w_blowtorch", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "metal", "alvo": "escritorio@33.5,13.0"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "nenhum traço", "numeros": [], "nivel": "A"}], "objetos": [{"id": "objeto.metalsheet", "onde": "g62 do mapa"}, {"id": "objeto.wirestack", "onde": "g64 do mapa"}, {"id": "veiculo.car_smallcar02burnt", "onde": "g55 do mapa"}, {"id": "objeto.scrapmetal", "onde": "chão, 31.3,17.2"}, {"id": "objeto.w_blowtorch", "onde": "31.6,17.3 → mão direita"}, {"id": "objeto.metalsheetsmall", "onde": "chão 31.3,17.2 → mão esquerda"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [{"id": "footsteps_concrete_01", "causa": "S"}], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Soldagem", "onde": "cena", "ve": "ele junta a chapa e o maçarico", "id": "objeto.w_blowtorch"}, {"palavra": "nenhum traço", "onde": "modal", "ve": "SOLDAGEM: SÓ PROFISSÃO"}]}, "termos": []}
```

### T8 · fecho · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: escolha pelo uso. Mecânico pra carro, Soldador pra metal, Alfaiate pra ganhar pontos. | o que fazer: escolher pelo uso |
| lugar | `cenario.ferroVelho`*, ponto 2: de lado para a caixa, 26.0,17.8 | as três ferramentas na frente |
| luz | 10 h 24; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | vazia → `objeto.wrench` na direita; `objeto.w_blowtorch` na esquerda e de volta ao chão | uma ferramenta por nome |
| animação | `animacao.s_lootlow` três vezes: chave, maçarico, agulha | cada nome, uma ação |
| animais | `animal.rat-white` do mapa (g91), parado ao fundo, sem ação | já está no mapa e entra no quadro deste ponto |
| linha do tempo | 0–1 s: chega agachando à caixa. 1–2 s: pega a chave em "Mecânico"; a linha CARRO entra. 2–3 s: pega o maçarico em "Soldador"; METAL entra. 3–4 s: pousa o maçarico. 4–5 s: mão na agulha em "Alfaiate"; PONTOS EXTRAS entra. 5–5,8 s: levanta com a chave e olha para o portão, onde chegam zumbis | recapitula fazendo |
| objetos | `objeto.toolbox_ground`; `objeto.needle`; `objeto.blowtorchground`; `objeto.thread`; `objeto.metalsheetsmall`; `veiculo.car_van_burnt`; `veiculo.car_suvcrash_front`; `objeto.wrench` | agulha e maçarico seguem no chão |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | alto, desce ao médio nas três ferramentas | cada nome aponta para um item |
| transição | corte: volta à caixa | fecha onde a conta começou |
| duração | 5,8 s | 14 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: sem som aprovado de pegar | não inventar |
| modal | B · `Q.bloco` "CARRO: MECÂNICO / METAL: SOLDADOR / PONTOS EXTRAS: ALFAIATE" em "Mecânico" | cada cartão entra no seu nome |
| fato | prof-mecanico, prof-soldador, perso-profissao-pontos | resumo |

```tomada
{"fala": "Resumindo: escolha pelo uso. Mecânico pra carro, Soldador pra metal, Alfaiate pra ganhar pontos.", "lugar": "cenario.ferroVelho:ponto 2", "hora": [10.4, 10.45], "acoes": [{"acao": "animacao.s_lootlow", "palavra": "Mecânico", "alvo": "chave@26.2,17.3", "pega": {"item": "objeto.wrench", "mao": "R"}}, {"acao": "animacao.s_lootlow", "palavra": "Soldador", "alvo": "macarico@27.1,17.3", "pega": {"item": "objeto.w_blowtorch", "mao": "L"}}, {"acao": "animacao.s_lootlow", "palavra": "Alfaiate", "alvo": "agulha@26.6,17.2", "larga": {"item": "objeto.w_blowtorch", "mao": "L", "onde": "junto da caixa"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": null}, "modais": [{"palavra": "Mecânico", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.toolbox_ground", "onde": "26.6,17.2"}, {"id": "objeto.needle", "onde": "tampa da caixa"}, {"id": "objeto.blowtorchground", "onde": "27.1,17.3"}, {"id": "animal.rat-white", "onde": "g91 do mapa, 25.6,16.2, parado ao fundo"}, {"id": "objeto.thread", "onde": "tampa da caixa"}, {"id": "objeto.metalsheetsmall", "onde": "g63 do mapa, 26.4,16.4"}, {"id": "veiculo.car_van_burnt", "onde": "g51 do mapa"}, {"id": "veiculo.car_suvcrash_front", "onde": "g49 do mapa"}, {"id": "objeto.wrench", "onde": "26.2,17.3 → mão direita"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "corte", "exemplo": {"tipo": "recap", "partes": [{"palavra": "Mecânico", "onde": "animacao", "ve": "ele pega a chave"}, {"palavra": "Soldador", "onde": "animacao", "ve": "ele pega o maçarico"}, {"palavra": "Alfaiate", "onde": "animacao", "ve": "ele leva a mão à agulha"}]}, "termos": []}
```

### T9 · fecho · pergunta
| campo | decisão | motivo |
|---|---|---|
| fala | Qual você escolhe? Manda pra quem sempre cria o mesmo personagem. | comentário e envio |
| lugar | `cenario.ferroVelho`*, ponto 2: mesmo lugar, 26.0,17.8 | último plano segura |
| luz | 10 h 27; céu aberto, sol da manhã a leste, outono; luz cheia, quase neutra, de leve tom rosado (tabela do jogo); nenhuma fonte do jogo acesa | exterior de dia: só o sol (V4) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo do canal |
| mão | `objeto.wrench` na direita; acena com a esquerda | sai armado |
| animação | `animacao.s_walk` → `animacao.s_emotewavehi` andando, em "Manda" | despedida (P14) sem parar |
| animais | `animal.rat-white` do mapa (g91) correndo para as carcaças | fundo vivo |
| zumbis | 3 longe, chegando pelo portão: `zumbi.traje_metalworker_m`, `zumbi.traje_trucker_f`, `zumbi.traje_constructionworker_m` | o próximo combate |
| linha do tempo | 0–1 s: sai da caixa rumo ao portão. 1–2 s: a câmera sobe; três zumbis passam o portão, longe. 2–3 s: aceno com a esquerda, sem parar, em "Manda". 3–4,6 s: segue com a chave na mão, o corredor inteiro no quadro | fecho em movimento |
| objetos | `objeto.toolbox_ground`; `objeto.needle`; `veiculo.car_van_burnt`; `objeto.thread`; `objeto.blowtorchground`; `objeto.metalsheetsmall`; `veiculo.car_suvcrash_front` | o corredor inteiro ao abrir |
| chão | cascalho com óleo, capim seco e folhas de outono nas bordas | chão do mapa, uma camada (A2) |
| câmera | sobe e segura 1 s | fecho (G6) |
| transição | mistura | da caixa à saída |
| duração | 4,6 s | 11 palavras ÷ 2,6 + 0,4 s de respiro |
| som | nenhum: só o ambiente | fecho limpo |
| modal | nenhum: pergunta sem dado | título com a pergunta |
| fato | nenhum: pergunta | sem dado novo |

```tomada
{"fala": "Qual você escolhe? Manda pra quem sempre cria o mesmo personagem.", "lugar": "cenario.ferroVelho:ponto 2", "hora": [10.45, 10.5], "acoes": [{"acao": "animacao.s_walk", "alvo": "portão@20.0,9.0"}, {"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}, {"acao": "animacao.z_walk4", "de": "zumbi.traje_metalworker_m", "alvo": "S"}, {"acao": "animacao.z_walk5", "de": "zumbi.traje_trucker_f", "alvo": "S"}, {"acao": "animacao.z_walk", "de": "zumbi.traje_constructionworker_m", "alvo": "S"}], "maos_inicio": {"R": "objeto.wrench", "L": null}, "quem": ["S", "zumbi.traje_metalworker_m", "zumbi.traje_trucker_f", "zumbi.traje_constructionworker_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [], "sem_modal": "nenhum: pergunta sem dado", "objetos": [{"id": "objeto.toolbox_ground", "onde": "26.6,17.2"}, {"id": "objeto.needle", "onde": "tampa da caixa"}, {"id": "veiculo.car_van_burnt", "onde": "g51 do mapa"}, {"id": "animal.rat-white", "onde": "g91 do mapa, 25.6,16.2, parado ao fundo"}, {"id": "objeto.thread", "onde": "tampa da caixa"}, {"id": "objeto.blowtorchground", "onde": "27.1,17.3"}, {"id": "objeto.metalsheetsmall", "onde": "g63 do mapa, 26.4,16.4"}, {"id": "veiculo.car_suvcrash_front", "onde": "g49 do mapa"}, {"id": "zumbi.traje_metalworker_m", "onde": "portão, longe"}, {"id": "zumbi.traje_trucker_f", "onde": "portão, longe"}, {"id": "zumbi.traje_constructionworker_m", "onde": "estrada, longe"}], "fontes": [], "ficha": null, "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "T8.fim", "exemplo": "nenhum: pergunta ao público, sem dado", "termos": []}
```

## Voz (ElevenLabs)
[curioso] O Alfaiate te dá dois pontos. O Soldador custa quatro. Os dois começam com habilidade quatro. Qual vale mais?

[calmo] Primeiro, o básico. Ao criar o personagem, escolha a profissão: o trabalho antigo dele. Ela traz habilidade pronta e dá ou tira pontos. Já os traços são qualidades e defeitos. Qualidade gasta ponto, defeito devolve. Com saldo negativo, o jogo não começa.

[calmo] O Alfaiate traz Costura quatro, a habilidade de remendar roupa. O Mecânico custa quatro e traz Mecânica quatro, para mexer em carro. Ele já sabe manter veículos populares, pesados e esportivos. O Soldador traz Soldagem quatro: trabalho em metal, como barricar porta com Chapa de Aço. E começa sabendo trinta e seis receitas.

[sério] Só que Costura tem outro caminho: o traço Costureiro. Ele gasta quatro pontos e dá Costura um. Já Soldagem, nenhum traço dá: na criação, só a profissão. Para metal, o Soldador compensa.

[confiante] Resumindo: escolha pelo uso. Mecânico pra carro, Soldador pra metal, Alfaiate pra ganhar pontos.

[animado] Qual você escolhe? Manda pra quem sempre cria o mesmo personagem.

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
| zumbi | `zumbi.traje_mechanic_m`*, `zumbi.traje_redneck_f`*, `zumbi.traje_fossoil_m`*, `zumbi.traje_metalworker_m`*, `zumbi.traje_trucker_f`*, `zumbi.traje_sanitation_m`*, `zumbi.traje_constructionworker_m`* | não | horda do portão |
| animação | `animacao.s_attack1h`, `animacao.s_attack1h2`, `animacao.s_attack1hand01_hitb`, `animacao.s_attack1hand01_crithit`, `animacao.s_attackfloor1hand`, `animacao.s_walkbwdaim1hand`, `animacao.s_shove`, `animacao.s_stomp`, `animacao.z_walk`…`z_walk5`, `animacao.z_hit`, `animacao.z_death`, `animacao.z_death_2`, `animacao.z_staggerbackfall`, `animacao.z_shovestaggerfall_3m` | conferir | combate |
| efeito | nenhum | — | só a chama do próprio clipe do maçarico |
| som | `som.jogo_b42_player_crafting_welding_loop_01_ogg`*, `som.jogo_b42_player_crafting_welding_end_01_ogg`*, `som.jogo_b42_object_barricade_metal_place_01_ogg`*, `som.casa_e_construcao_player_building_wrench_start_01_ogg`*, `som.personagem_pz_footsteps_concrete_01_wav`* | não | maçarico, chapa, chave, passo |

## Identidade
- **Paleta:** prata e ferrugem, folha seca de outono.
- **Luz:** sol de meio da manhã, sem fonte.
- **Zumbis:** 7 de skins diferentes (mecânico, redneck, frentista, soldador, caminhoneira, gari, pedreiro); 4 morrem.
- **Câmera:** corredor de carcaças visto do alto; perto só na mão que solda.
- **Ação:** briga no portão, depois três ofícios, um lugar cada.
- **Objeto-símbolo:** o Maçarico de Solda (`objeto.w_blowtorch`).
- **Acessório:** a caixa de ferramentas com os três itens.
- **Diferente do vizinho:** o EP76 é noite de inverno; aqui é manhã no ferro-velho, com o portão aberto.

## Modais
| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | dois pontos | `Q.bloco` 2 células + frase | ALFAIATE +2, SOLDADOR −4, HABILIDADE 4 NOS DOIS | `profession_tailor`, `profession_metalworker` | verde × vermelho | A |
| 1 | habilidade pronta | `Q.bloco` com → | PROFISSÃO → HABILIDADE PRONTA | `profession_mechanic`, `Item_Wrench` | prata | B |
| 2 | qualidade gasta | `Q.bloco` 2 células + frase | QUALIDADE GASTA, DEFEITO DEVOLVE, SALDO ABAIXO DE 0 NÃO JOGA | `trait_artisan`, `trait_allthumbs` | vermelho × verde | B |
| 3 | Costura quatro | `Q.bloco` | +2 PONTOS, COSTURA 4 | `profession_tailor`, `Item_Needle` | verde | B |
| 4 | Mecânica quatro | `Q.bloco` | célula 1: −4 PONTOS, MECÂNICA 4; célula 2 (em "populares"): MANUTENÇÃO DE VEÍCULOS POPULARES, PESADOS E ESPORTIVOS | `profession_mechanic`, `Item_Wrench` | vermelho | B |
| 5 | trinta e seis | `Q.bloco` | −4 PONTOS, SOLDAGEM 4, 36 RECEITAS QUE JÁ SABE | `profession_metalworker`, `Item_BlowTorch` | vermelho | B |
| 6 | Costureiro | `Q.bloco` 1 célula | TRAÇO COSTUREIRO −4 PONTOS, COSTURA 1 | `Item_Needle` | prata | B |
| 7 | nenhum traço | `Q.bloco` 2 células | COSTURA: TRAÇO OU PROFISSÃO; SOLDAGEM: SÓ PROFISSÃO | `Item_Needle`, `Item_BlowTorch` | prata | A |
| 8 | Mecânico | `Q.bloco` com `lista`: cada linha no seu nome | CARRO, METAL, PONTOS EXTRAS | os três `profession_*` | prata | B |

## Capa
- **Título:** NENHUM TRAÇO / DÁ SOLDAGEM
- **Pose:** `animacao.s_blowtorch` de perfil, diante da porta do escritório com a chapa.
- **Na mão:** Maçarico de Solda (`objeto.w_blowtorch`).
- **Ícones:** `profession_metalworker`, `profession_tailor`. **Chip:** −4 PONTOS.
- **Grupo:** DESTINO `#FF8FA3` (proposta, aguarda ok do Jose), posição do centro (`□■□`), dados de seis lados na linha-base.

## Textos por rede
**Instagram:** O Alfaiate dá 2 pontos, o Soldador custa 4, e os dois começam com habilidade 4. Qual vale mais?
▪ Qualidade gasta ponto, defeito devolve
▪ Mecânico: Mecânica 4 e os três tipos de carro
▪ Soldador: Soldagem 4 e 36 receitas de metal
▪ Nenhum traço dá Soldagem: na criação, só a profissão
Qual profissão você escolhe? Salva e manda pra quem joga com você. Canal de fã, não oficial.

**TikTok:** Começando no Zomboid? Tem habilidade que nenhum traço dá. Qual profissão você escolhe?

**YouTube (título):** Como escolher a profissão para começar: pontos e habilidades (B42)

## Ideias para outros vídeos
- Quanto XP o nível 4 da profissão poupa (1.275): cortado deste vídeo.
- Ferreiro: a profissão de produção que cobra 6 e traz 81 receitas.
- Traço que repete receita de profissão: Costureiro e Mecânico Amador valem o preço?
- Alfaiate + Costureiro: começar com Costura 5.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- **Máscara de Solda, resolvido:** desmontar carcaça exige a máscara, então a ação do Soldador virou barricar a porta com Chapa de Aço. O jogo faz isso com maçarico e sem máscara (`barr-custo-metal`; a isenção da máscara está em `barr-ordem`, que a fala não cita).
- Ocultar os zumbis g113–g117 e o sobrevivente g118 do mapa (a horda vem das fichas). Pontos escolhidos pelo mapa, sem conferência na tela.
- Montagem: criar a porta do escritório (o mapa só tem parede) e importar o som `WrenchHit` do jogo.
- `cenario.ferroVelho`* e os sons ainda sem aprovação na lista do catálogo.
