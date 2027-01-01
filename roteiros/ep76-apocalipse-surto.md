---
ep: 76
tema: Apocalipse ou Surto (predefinições do sandbox)
responsavel: bruno
status: aprovado
nicho: Cidade e rua
estacao: inverno
build: B42.22
fatos: [sbx-zumbi-igual, sbx-pico-dia, zum-padrao, sbx-predefinicao, sbx-saque-muda, zum-velocidade, combate-ataque-multiplo, combate-empurrao-derrubar, combate-golpes-acumulados, sbx-taco-alvos, combate-zumbi-caido, combate-costas-dano, sbx-pico-tamanho, sbx-ferimento, sbx-saque-igual, sono-cama-mult, barr-resistencia, zum-barricada-dano, barr-custo-tabua, barr-lados, barr-tabuas-soma, barr-ferr, barr-visao, barr-luz]
gancho_tipo: contradicao
serie: Antes que seja tarde
proximo: o preço de dormir no chão
luz: noite de inverno na rua (21 h 00 → 22 h 25), exterior e, na solução, interior; lampião aceso perto dele em todas as tomadas; postes apagados
acao: lutar recuando, fugir e barricar (`animacao.s_walkbwdaimbat`, `animacao.s_attackbat`, `animacao.s_hammer`)
destaque: nível A só na T6 (pico no dia 28 × 20, vermelho no 20); o resto B
variacoes: objeto.baseballbat, objeto.lantern_hurricane_handleupon, veiculo.car_ambulance_burnt, zumbi.traje_nurse_f
tomadas: aprovadas 27/12 (revisor)
---

# EP76 — O mesmo zumbi, o pico mais cedo · ROTEIRO v3

**Gancho:** "No Surto: mesmo zumbi, oito dias a menos."
**Virada (capa):** no Surto, o pico de zumbis é no dia 20, oito dias antes.
**Regra prática:** no Surto, feche a base antes do dia 20.
**Convite:** "Segue o Manual: no próximo, o preço de dormir no chão."
**Duração:** 177 palavras, 12 falas, cerca de 71 s de voz.

## Ganchos testados
Nota de 0 a 5 em cada coluna, máximo 25.

| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | verdade | soma |
|---|---|---|---|---|---|---|---|---|
| 1 | **No Surto: mesmo zumbi, oito dias a menos.** | contradicao | 4 | 5 | 5 | 5 | 5 | **24** |
| 1b | No Surto, o pico de zumbis chega antes. | comparacao | 5 | 5 | 4 | 5 | 5 | 24 |
| 2 | Tem uma data que o modo Surto adianta. | misterio | 4 | 5 | 3 | 5 | 5 | 22 |
| 3 | O zumbi do Surto não é mais fraco. | contradicao | 5 | 5 | 4 | 3 | 5 | 22 |
| 4 | Dois modos, o mesmo zumbi, duas datas diferentes. | comparacao | 4 | 4 | 4 | 4 | 5 | 21 |
| 5 | No Surto, a horda aperta antes de você fechar a base. | perda | 4 | 4 | 5 | 3 | 3 | 19 |

28/12: o 1 trocado a pedido do Klistro (ganchos fracos); o 1b é o anterior.

- **Venceu o 1:** dá a diferença e mostra o zumbi; a T6 diz os dias 28 e 20. O 5 perde em verdade: depende de quando cada um fecha a base.
- Abaixo do corte: "Você escolheu o Surto esperando um zumbi mais fraco?" (supõe o que a pessoa pensou) · "O taco muda de um modo para o outro" (entrega o meio) · "Qual modo começa mais difícil?" (serve a qualquer vídeo).

## Curva de retenção
| s | T | o que prende |
|---|---|---|
| 0–6 | T0 | mesmo zumbi, oito dias a menos: a menos para quê? |
| 6–10 | T1 | novidade: o que são os dois modos e onde se escolhe |
| 10–17 | T2 | metade da resposta: o zumbi é o mesmo |
| 17–21 | T3 | novidade de ação: um golpe, um zumbi |
| 21–30 | T4 | o mesmo golpe pega dois; limite: metade do dano |
| 30–39 | T5 | re-gancho "só que": o dia do pico, a horda cresce |
| 39–47 | T6 | VIRADA: 28 contra 20 |
| 47–51 | T7 | CONVITE, fugindo do cerco para a casa |
| 51–57 | T8 | re-gancho: o que levar para se salvar |
| 57–63 | T9 | o comando no menu |
| 63–69 | T10 | quadro para salvar |
| 69–73 | T11 | pergunta; o zumbi volta à pose do 1º quadro |

Virada em 54% do texto; convite em 64%; a solução vem depois dele.

## Por que este ângulo
- O próprio jogo descreve o Surto como "mesma letalidade", e o bloco do zumbi é idêntico nos dois arquivos.
- **Já dito e fora daqui:** golpe múltiplo por arma (EP45), aqui só o taco; bônus inicial de XP (EP60).
- **EP74** usa a praça central (x 14–28). Este episódio fica no lado leste, x 40–49.
- **Não dizemos que o Surto é mais fácil:** o taco pega dois, mas o pico chega antes.

## Textos por rede
```json
{
 "redes": {
  "proximo": "o preço de dormir no chão",
  "fixado": "Qual modo você joga: Apocalipse ou Surto?",
  "playlist": "Antes que seja tarde",
  "relacionado": "",
  "instagram": {
   "abre": "Project Zomboid: no Surto o zumbi é o mesmo, mas o pico chega antes.",
   "envio": "Manda pra quem escolheu o Surto achando o zumbi mais fraco.",
   "hashtags": ["jogodezumbi", "jogosdesobrevivencia", "projectzomboidbase"]
  },
  "tiktok": {
   "busca": "Project Zomboid: Apocalipse ou Surto, o que muda.",
   "hashtags": ["jogodezumbi", "jogosdesobrevivencia"]
  }
 }
}
```
```json
{
 "titulo": "Apocalipse ou Surto no Project Zomboid: o que muda (B42)",
 "sem_sufixo": true,
 "pergunta": "Você fecha a base antes ou depois do dia 20?",
 "youtube": {
  "resumo": "Apocalipse ou Surto no Project Zomboid: o que fica igual no zumbi, o que muda no golpe, o dia do pico em cada modo e como barricar a base.",
  "tags": ["project zomboid apocalipse ou surto", "modo surto", "modo apocalipse", "sandbox project zomboid", "pico de zumbis", "como barricar", "ataque múltiplo", "project zomboid b42"],
  "hashtags": ["jogodezumbi", "jogosdesobrevivencia"]
 }
}
```

## Ajustes de 30/12 (montagem)
- A barricada da T8 a T10 é na **janela oeste** da casa (não na porta).
- Edição do EP73: troca com ícone do jogo em T2, T3, T5 e T8; closes no fim de T1, T6 e T10.

## Cenário
- Fundo: furgão e ambulância queimados (l185 e l186), casas do lado leste e postes apagados.
- Meio: asfalto onde ele luta; na casa leste, a porta com a caixa de ferramentas e a tábua no chão.
- Frente: o zumbi que chega perto na T0 e na T11; no resto, nenhum: a ação precisa ficar limpa.
- Chão: asfalto com neve e manchas, sacos de lixo (`objeto.garbagebag_ground`); piso do mapa dentro da casa.
- Paredes: porta e janela da casa leste, com os móveis do mapa.
- Fora: rua escura com neve, outros zumbis ao longe.
- Vivo: horda andando, nevada fina e a chama do lampião.
- Surpresa: a boneca na neve (`objeto.doll`, T1); a fala não cita.
- Não entra: fonte de luz além do lampião, zumbi dentro da casa, sangue no 1º quadro que tape o rosto, árvore grande perto da câmera.

## Decupagem
### T0 · gancho · o mesmo zumbi, na cara
| campo | decisão | motivo |
|---|---|---|
| fala | No Surto: mesmo zumbi, oito dias a menos. | mesmo zumbi, menos tempo até o pico; a T6 diz o dia |
| lugar | `cenario.rua`*, ponto 1 | rua leste (42,0; 23,8), fora do furgão e longe do ponto do EP74 |
| luz | 21 h 00; noite de inverno, exterior; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.baseballbat` na direita | o item da ação |
| animação | `animacao.s_shove_bat` → `animacao.s_walkbwdaimbat` → `animacao.s_attackbat`; rosto de susto | ação do jogo para o que a fala diz |
| linha do tempo | 0 s: Z1 já a um palmo do rosto dele, grande no quadro; 0–1 s: ele empurra com o taco; 1–2,5 s: recua, mais dois zumbis aparecem atrás; 2,5–3,5 s: golpe no segundo em "menos" | cada segundo com ação |
| animais | `zumbi.traje_waiter_diner_f` (Z1), `zumbi.traje_postal_m` (Z2) e `zumbi.traje_teacher_f` (Z3), andando pelo leste (`animacao.z_walk`) | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `objeto.lantern_hurricane_handleupon` (chão, 41.0,24.4); `veiculo.car_van_burnt` (l185 do mapa) | luz e referência do lugar |
| chão | asfalto com neve e manchas (`clima.neve`, `clima.manchasNeve`) | inverno de verdade |
| câmera | perto: gancho (C5): fechado no rosto e no zumbi; recua ao plano médio; é o quadro que a T11 repete | muda de uma fala para a outra, salvo a que chega |
| transição | início do vídeo: sem abertura: o quadro 0 já é o zumbi na cara | continuidade |
| duração | 3,5 s (8 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg`* em: Z1 gemendo na cara dele; `som.combate_batswing_wav`* em: o taco; `som.combate_bathit_wav`* em: Z2 | som do jogo com causa à vista |
| modal | B · `Q.bloco` (cel): "MESMO ZUMBI" em "zumbi" · "8 DIAS A MENOS ATÉ O PICO" em "menos". Nota lateral em "Surto": "IGUAL EM AMBOS" · "TRANSMISSÃO: SANGUE E SALIVA" · "COGNIÇÃO: NAVEGAÇÃO BÁSICA" | o que a cena não diz sozinha |
| gancho visual | até 1,5 s: o zumbi da cara é empurrado e três surgem atrás dele de uma vez (em "zumbi"); quadro 0 de perto (h ≤ 4,8) e a câmera fecha ≥ 10% no estalo |
| fato | sbx-zumbi-igual, sbx-pico-dia | só info-validada/ |

```tomada
{"fala": "No Surto: mesmo zumbi, oito dias a menos.", "lugar": "cenario.rua:ponto 1", "hora": [21.0, 21.05], "acoes": [{"acao": "animacao.s_shove_bat", "alvo": "Z1@42.7,23.8", "de": 0}, {"acao": "animacao.s_walkbwdaimbat", "alvo": "recuo@42.0,23.8", "palavra": "zumbi"}, {"acao": "animacao.s_attackbat", "alvo": "Z2@42.7,23.8", "palavra": "menos"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "perto", "excecao": "gancho (C5): fechado no rosto e no zumbi; recua ao plano médio; é o quadro que a T11 repete"}, "modais": [{"palavra": "zumbi", "numeros": [], "nivel": "B"}, {"palavra": "menos", "numeros": ["8"], "nivel": "B"}], "notas": {"titulo": "IGUAL EM AMBOS", "palavra": "Surto", "itens": [{"icone": "Mood_Zombified", "rotulo": "TRANSMITE", "valor": "SANGUE E SALIVA", "fato": "zum-padrao"}, {"icone": "Mood_Zombified", "rotulo": "COGNIÇÃO", "valor": "NAVEGAÇÃO BÁSICA", "fato": "zum-padrao"}]}, "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 41.0,24.4", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": "o zumbi na cara é o assunto do gancho (C5)", "passagem": null, "sons": [{"id": "som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg", "causa": "Z1 gemendo na cara dele"}, {"id": "som.combate_batswing_wav", "causa": "o taco"}, {"id": "som.combate_bathit_wav", "causa": "Z2"}], "derivados": [{"numero": "8", "motivo": "28 − 20 dias até o pico"}], "entra_de": "inicio", "transicao": {"tipo": "início do vídeo", "motivo": "sem abertura: o quadro 0 já é o zumbi na cara"}, "fato": {"ids": ["sbx-zumbi-igual", "sbx-pico-dia"]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "zumbi", "onde": "cena", "ve": "o zumbi colado no rosto e mais dois atrás", "id": "Z1"}, {"palavra": "oito", "onde": "modal", "ve": "8 DIAS A MENOS ATÉ O PICO"}]}, "termos": [], "gancho_visual": {"muda": "o zumbi da cara é empurrado e três surgem atrás dele de uma vez", "palavra": "zumbi"}}
```

### T1 · fácil · o que é o Surto
| campo | decisão | motivo |
|---|---|---|
| fala | Apocalipse e Surto são pacotes prontos do Novo Jogo. | situação antes da diferença: o que são e onde se escolhe |
| lugar | `cenario.rua`*, ponto 1 | mesmo ponto, ele ganha distância enquanto explica |
| luz | 21 h 06; noite de inverno, exterior; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.baseballbat` na direita | o item da ação |
| animação | `animacao.s_walkbwdaimbat` → `animacao.s_attackfloorbat` → `animacao.s_walkbwdaimbat` | ação do jogo para o que a fala diz |
| linha do tempo | 0–1,5 s: recua, entram os dois cartões; 1,5–3 s: finaliza o caído; 3–4,6 s: recua e o cartão NOVO JOGO entra | cada segundo com ação |
| animais | Z1 (`zumbi.traje_waiter_diner_f`) andando, Z2 (`zumbi.traje_postal_m`) caído, Z3 (`zumbi.traje_teacher_f`) atrás | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `objeto.lantern_hurricane_handleupon` (chão, 41.0,24.4); `objeto.doll` (l230 do mapa, ao fundo) | luz e referência do lugar |
| chão | asfalto com neve e manchas (`clima.neve`, `clima.manchasNeve`) | inverno de verdade |
| câmera | medio | muda de uma fala para a outra, salvo a que chega |
| transição | mistura: a luta continua no mesmo ponto | continuidade |
| duração | 4,6 s (11 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* em: o pé dele; `som.combate_bathit_wav`* em: Z2 | som do jogo com causa à vista |
| modal | B · `Q.bloco` (lados): "SURTO / APOCALIPSE" em "pacotes prontos" · "NOVO JOGO" em "Novo Jogo". Nota lateral em "pacotes": "SAQUE NO SURTO" · "FERRAMENTAS: APARECEM MAIS" · "LIVROS DE HABILIDADE: APARECEM MAIS" | o que a cena não diz sozinha |
| fato | sbx-predefinicao | só info-validada/ |

```tomada
{"fala": "Apocalipse e Surto são pacotes prontos do Novo Jogo.", "lugar": "cenario.rua:ponto 1", "hora": [21.1, 21.15], "acoes": [{"acao": "animacao.s_walkbwdaimbat", "alvo": "recuo@41.4,23.8", "de": 0}, {"acao": "animacao.s_attackfloorbat", "alvo": "Z2@42.2,23.8", "palavra": "pacotes"}, {"acao": "animacao.s_walkbwdaimbat", "alvo": "recuo@40.9,23.4", "palavra": "Novo Jogo"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3"], "bicho_acao": "Z2", "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "pacotes prontos", "numeros": [], "nivel": "B"}, {"palavra": "Novo Jogo", "numeros": [], "nivel": "B"}], "notas": {"titulo": "SAQUE NO SURTO", "palavra": "pacotes", "itens": [{"icone": "Item_Hammer", "rotulo": "FERRAMENTA", "valor": "APARECEM MAIS", "fato": "sbx-saque-muda"}, {"icone": "Item_Book", "rotulo": "LIVROS DE HABILIDADE", "valor": "APARECEM MAIS", "fato": "sbx-saque-muda"}]}, "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 41.0,24.4", "estado": "aceso"}, {"id": "objeto.doll", "onde": "l230 do mapa, ao fundo"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "o pé dele"}, {"id": "som.combate_bathit_wav", "causa": "Z2"}], "derivados": [], "entra_de": "T0.fim", "transicao": {"tipo": "mistura", "motivo": "a luta continua no mesmo ponto"}, "fato": {"ids": ["sbx-predefinicao"]}, "exemplo": {"tipo": "termo", "partes": [{"palavra": "pacotes prontos", "onde": "modal", "ve": "os cartões SURTO e APOCALIPSE lado a lado"}, {"palavra": "prontos", "onde": "modal", "ve": "NOVO JOGO embaixo dos dois"}]}, "termos": []}
```

### T2 · fácil · o zumbi é o mesmo
| campo | decisão | motivo |
|---|---|---|
| fala | O zumbi é o mesmo. Velocidade, força e visão são iguais, e nenhum deles corre. | responde à primeira parte do gancho antes de falar da diferença |
| lugar | `cenario.rua`*, ponto 2 | traseira do furgão queimado (43,0; 20,4): cobertura para recuar |
| luz | 21 h 12; noite de inverno, exterior; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.baseballbat` na direita | o item da ação |
| animação | `animacao.s_shove_bat` → `animacao.s_walkbwdaimbat` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2 s: empurra o da frente junto ao furgão, os três no mesmo passo; 2–3 s: célula VELOCIDADE; 3–4 s: FORÇA; 4–6 s: recua, VISÃO, e os três seguem andando em "corre" | cada segundo com ação |
| animais | `zumbi.traje_police_m` (Z1), `zumbi.traje_nurse_f` (Z2), `zumbi.traje_farmer_m` (Z3), no mesmo passo (`animacao.z_walk`) | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `veiculo.car_van_burnt` (l185 do mapa); `objeto.lantern_hurricane_handleupon` (chão, 42.6,20.2) | luz e referência do lugar |
| chão | asfalto com neve e manchas (`clima.neve`, `clima.manchasNeve`) | inverno de verdade |
| câmera | alto | muda de uma fala para a outra, salvo a que chega |
| transição | corte: outro ponto da rua e outros três zumbis | continuidade |
| duração | 6,2 s (15 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_03_ogg`* em: Z1; `som.combate_batswing_wav`* em: o taco | som do jogo com causa à vista |
| modal | B · `Q.bloco` (cel): "MESMA VELOCIDADE" em "Velocidade" · "MESMA FORÇA" em "força" · "MESMA VISÃO" em "visão". Nota lateral em "corre": "PASSO DO ZUMBI" · "METADE: CAMBALEANTE RÁPIDO" · "OUTRA METADE: CAMBALEANTE" | o que a cena não diz sozinha |
| fato | sbx-zumbi-igual | só info-validada/ |

```tomada
{"fala": "O zumbi é o mesmo. Velocidade, força e visão são iguais, e nenhum deles corre.", "lugar": "cenario.rua:ponto 2", "hora": [21.2, 21.25], "acoes": [{"acao": "animacao.s_shove_bat", "alvo": "Z1@43.2,20.7", "de": 0}, {"acao": "animacao.s_walkbwdaimbat", "alvo": "recuo@41.8,21.0", "palavra": "corre"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "Velocidade", "numeros": [], "nivel": "B"}, {"palavra": "força", "numeros": [], "nivel": "B"}, {"palavra": "visão", "numeros": [], "nivel": "B"}], "notas": {"titulo": "PASSO DO ZUMBI", "palavra": "corre", "itens": [{"icone": "Mood_Zombified", "rotulo": "METADE", "valor": "CAMBALEANTE RÁPIDO", "fato": "zum-velocidade"}, {"icone": "Mood_Zombified", "rotulo": "OUTRA METADE", "valor": "CAMBALEANTE", "fato": "zum-velocidade"}]}, "objetos": [{"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 42.6,20.2", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.jogo_b42_zombie_vocal_b_aggro_v2_03_ogg", "causa": "Z1"}, {"id": "som.combate_batswing_wav", "causa": "o taco"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "outro ponto da rua e outros três zumbis"}, "fato": {"ids": ["sbx-zumbi-igual"]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "zumbi", "onde": "cena", "ve": "os três zumbis no mesmo passo", "id": "Z1"}, {"palavra": "força", "onde": "modal", "ve": "célula MESMA FORÇA"}, {"palavra": "corre", "onde": "cena", "ve": "os três andam, nenhum dispara", "id": "Z2"}]}, "termos": []}
```

### T3 · médio · um golpe, um zumbi
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, a luta. No Apocalipse, cada golpe acerta só um zumbi. | primeira diferença, a que se vê na luta |
| lugar | `cenario.rua`*, ponto 4 | rua em frente à casa (44,0; 21,2): espaço para o arco do taco |
| luz | 21 h 21; noite de inverno, exterior; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.baseballbat` na direita | o item da ação |
| animação | `animacao.s_walkbwdaimbat` → `animacao.s_attackbat` → `animacao.s_shove_bat` | ação do jogo para o que a fala diz |
| linha do tempo | 0–1,5 s: a dupla se alinha no arco; 1,5–3 s: um golpe em "acerta": só Z1 cai; 3–4,6 s: Z2 nem reage, segue andando e leva o empurrão | cada segundo com ação |
| animais | `zumbi.traje_generic01_m` (Z1) e `zumbi.traje_constructionworker_m` (Z2) lado a lado, `zumbi.traje_waiter_market_f` (Z3) atrás | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `objeto.lantern_hurricane_handleupon` (chão, 43.2,22.0); `objeto.garbagebag_ground` (44.6,19.6) | luz e referência do lugar |
| chão | asfalto com neve e manchas (`clima.neve`, `clima.manchasNeve`) | inverno de verdade |
| câmera | medio | muda de uma fala para a outra, salvo a que chega |
| transição | corte: o assunto muda para o golpe; ponto com espaço para o taco | continuidade |
| duração | 4,6 s (11 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.combate_batswing_wav`* em: o taco; `som.combate_bathit_wav`* em: Z1 | som do jogo com causa à vista |
| modal | B · `Q.bloco` (cel): "APOCALIPSE: 1 ZUMBI POR GOLPE" em "um zumbi". Nota lateral em "golpe": "DICAS DE LUTA" · "ZUMBI CAMBALEANDO: EMPURRE E ELE CAI" · "4º GOLPE NO MESMO ZUMBI: DANO ×3" | o que a cena não diz sozinha |
| fato | combate-ataque-multiplo | só info-validada/ |

```tomada
{"fala": "Agora, a luta. No Apocalipse, cada golpe acerta só um zumbi.", "lugar": "cenario.rua:ponto 4", "hora": [21.35, 21.4], "acoes": [{"acao": "animacao.s_walkbwdaimbat", "alvo": "recuo@43.6,21.2", "de": 0}, {"acao": "animacao.s_attackbat", "alvo": "Z1@44.4,21.0", "palavra": "acerta"}, {"acao": "animacao.s_shove_bat", "alvo": "Z2@44.3,21.4", "palavra": "só"}], "expressao": "medo", "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "um zumbi", "numeros": ["1"], "nivel": "B"}], "notas": {"titulo": "DICAS DE LUTA", "palavra": "golpe", "itens": [{"icone": "Item_BaseballBat", "rotulo": "CAMBALEIA", "valor": "EMPURRE E ELE CAI", "fato": "combate-empurrao-derrubar"}, {"icone": "Item_BaseballBat", "rotulo": "4º GOLPE NO MESMO ZUMBI", "valor": "DANO ×3", "fato": "combate-golpes-acumulados"}]}, "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 43.2,22.0", "estado": "aceso"}, {"id": "objeto.garbagebag_ground", "onde": "44.6,19.6"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_batswing_wav", "causa": "o taco"}, {"id": "som.combate_bathit_wav", "causa": "Z1"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "o assunto muda para o golpe; ponto com espaço para o taco"}, "fato": {"ids": ["combate-ataque-multiplo"]}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "golpe", "onde": "animacao", "ve": "o taco passa pela dupla"}, {"palavra": "um zumbi", "onde": "cena", "ve": "só o primeiro cai; o segundo continua de pé", "id": "Z2"}]}, "termos": []}
```

### T4 · médio · um golpe, dois zumbis
| campo | decisão | motivo |
|---|---|---|
| fala | Já o Surto liga o Ataque Múltiplo com Armas. O Taco de Beisebol acerta até dois zumbis. No segundo, só metade do dano. | o motivo (a opção ligada), o efeito e o limite |
| lugar | `cenario.rua`*, ponto 4 | mesmo ponto: o mesmo golpe, outra regra |
| luz | 21 h 27; noite de inverno, exterior; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.baseballbat` na direita | o item da ação |
| animação | `animacao.s_walkbwdaimbat` → `animacao.s_attackbat02_hit` → `animacao.s_walkbwdaimbat` → `animacao.s_attackbat` | ação do jogo para o que a fala diz |
| linha do tempo | 0–3 s: dupla nova se junta, linha ATAQUE MÚLTIPLO LIGADO; 3–5 s: um golpe em "até dois": Z1 cai, Z2 cambaleia; 5–7 s: Z2 volta andando; 7–9 s: METADE DO DANO e o segundo golpe derruba Z2 | cada segundo com ação |
| animais | `zumbi.traje_fireman_m` (Z1), `zumbi.traje_hobbo_m` (Z2), `zumbi.traje_tourist_f` (Z3) atrás | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `objeto.lantern_hurricane_handleupon` (chão, 43.2,22.0); `objeto.garbagebag_ground` (44.6,19.6) | luz e referência do lugar |
| chão | asfalto com neve e manchas (`clima.neve`, `clima.manchasNeve`) | inverno de verdade |
| câmera | alto | muda de uma fala para a outra, salvo a que chega |
| transição | mistura: mesma rua, outra dupla chega | continuidade |
| duração | 9,2 s (23 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.combate_batswing_wav`* em: o taco; `som.combate_bathit_wav`* em: Z1; `som.jogo_b42_zombie_vocal_b_aggro_v2_05_ogg`* em: Z2 | som do jogo com causa à vista |
| modal | B · `Q.bloco`: "ATAQUE MÚLTIPLO: LIGADO NO SURTO" em "Ataque Múltiplo" · "TACO: ATÉ 2" em "até dois" · "2º ZUMBI: METADE DO DANO" em "metade". Nota lateral em "Surto": "ONDE BATER" · "ZUMBI NO CHÃO: MIRE NA CABEÇA" · "PEGANDO DE COSTAS: DANO ×1,5" | o que a cena não diz sozinha |
| fato | combate-ataque-multiplo, sbx-taco-alvos | só info-validada/ |

```tomada
{"fala": "Já o Surto liga o Ataque Múltiplo com Armas. O Taco de Beisebol acerta até dois zumbis. No segundo, só metade do dano.", "lugar": "cenario.rua:ponto 4", "hora": [21.45, 21.5], "acoes": [{"acao": "animacao.s_walkbwdaimbat", "alvo": "recuo@43.2,21.2", "de": 0}, {"acao": "animacao.s_attackbat02_hit", "alvo": "Z1@44.3,21.2", "palavra": "até dois"}, {"acao": "animacao.s_walkbwdaimbat", "alvo": "recuo@43.0,21.2", "palavra": "segundo"}, {"acao": "animacao.s_attackbat", "alvo": "Z2@44.0,21.3", "palavra": "metade"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3"], "bicho_acao": "Z2", "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "Ataque Múltiplo", "numeros": [], "nivel": "B"}, {"palavra": "até dois", "numeros": ["2"], "nivel": "B"}, {"palavra": "metade", "numeros": [], "nivel": "B"}, {"palavra": "dano", "numeros": [], "nivel": "B"}], "notas": {"titulo": "ONDE BATER", "palavra": "Surto", "itens": [{"icone": "Item_BaseballBat", "rotulo": "ZUMBI NO CHÃO", "valor": "MIRE NA CABEÇA", "fato": "combate-zumbi-caido"}, {"icone": "Item_BaseballBat", "rotulo": "PEGANDO DE COSTAS", "valor": "DANO ×1,5", "fato": "combate-costas-dano"}]}, "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 43.2,22.0", "estado": "aceso"}, {"id": "objeto.garbagebag_ground", "onde": "44.6,19.6"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_batswing_wav", "causa": "o taco"}, {"id": "som.combate_bathit_wav", "causa": "Z1"}, {"id": "som.jogo_b42_zombie_vocal_b_aggro_v2_05_ogg", "causa": "Z2"}], "derivados": [], "entra_de": "T3.fim", "transicao": {"tipo": "mistura", "motivo": "mesma rua, outra dupla chega"}, "fato": {"ids": ["combate-ataque-multiplo", "sbx-taco-alvos"]}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "Ataque Múltiplo", "onde": "modal", "ve": "a opção LIGADA no Surto"}, {"palavra": "até dois", "onde": "animacao", "ve": "um golpe e os dois reagem"}, {"palavra": "segundo", "onde": "modal", "ve": "2º ZUMBI: METADE DO DANO"}, {"palavra": "metade", "onde": "cena", "ve": "o segundo cambaleia e não cai", "id": "Z2"}]}, "termos": []}
```

### T5 · extra · o que é o pico
| campo | decisão | motivo |
|---|---|---|
| fala | Só que a partida tem um dia de pico. Nele, o jogo quer metade a mais de zumbis que no começo. | re-gancho e termo explicado antes das datas |
| lugar | `cenario.rua`*, ponto 7 | rua (43,6; 21,6), de frente para a horda que vem do leste |
| luz | 21 h 42; noite de inverno, exterior; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.baseballbat` na direita | o item da ação |
| animação | `animacao.s_shove_bat` → `animacao.s_walkbwdaimbat` → `animacao.s_shove_bat` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2 s: quatro zumbis andando, ele empurra o da frente; 2–3 s: cartão DIA DO PICO; 4–5 s: em "metade a mais" entram mais dois pelo leste; 5–8 s: COMEÇO ao lado de PICO, ele empurra outro | cada segundo com ação |
| animais | quatro: `zumbi.traje_chef_m` (Z1), `zumbi.traje_mechanic_m` (Z2), `zumbi.traje_doctor_m` (Z3), `zumbi.traje_gigamart_employee_f` (Z4); em "metade a mais" mais dois: `zumbi.traje_ranger_m` (Z5), `zumbi.traje_young_f` (Z6) | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `objeto.lantern_hurricane_handleupon` (chão, 42.8,21.4); `veiculo.car_van_burnt` (l185 do mapa); `veiculo.car_ambulance_burnt` (l186 do mapa) | luz e referência do lugar |
| chão | asfalto com neve e manchas (`clima.neve`, `clima.manchasNeve`) | inverno de verdade |
| câmera | medio | muda de uma fala para a outra, salvo a que chega |
| transição | corte: a horda chega à frente da casa: abre o problema | continuidade |
| duração | 8,5 s (21 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_03_ogg`* em: Z1; `som.combate_batswing_wav`* em: o taco | som do jogo com causa à vista |
| modal | B · `Q.bloco` (muda): "DIA DO PICO" em "dia de pico" · "METADE A MAIS" em "metade a mais" · "COMEÇO" em "começo". Nota lateral em "zumbis": "FERIMENTOS NO SURTO" · "GRAVIDADE DOS FERIMENTOS: BAIXA" · "CORTE E ARRANHÃO: METADE DO TEMPO DE CURA" | o que a cena não diz sozinha |
| fato | sbx-pico-tamanho | só info-validada/ |

```tomada
{"fala": "Só que a partida tem um dia de pico. Nele, o jogo quer metade a mais de zumbis que no começo.", "lugar": "cenario.rua:ponto 7", "hora": [21.7, 21.75], "acoes": [{"acao": "animacao.s_shove_bat", "alvo": "Z1@44.4,21.6", "de": 0}, {"acao": "animacao.s_walkbwdaimbat", "alvo": "recuo@43.0,21.6", "palavra": "metade a mais"}, {"acao": "animacao.s_shove_bat", "alvo": "Z2@43.8,21.6", "palavra": "começo"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3", "Z4", "Z5", "Z6"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "dia de pico", "numeros": [], "nivel": "B"}, {"palavra": "metade a mais", "numeros": [], "nivel": "B"}, {"palavra": "começo", "numeros": [], "nivel": "B"}], "notas": {"titulo": "FERIMENTOS NO SURTO", "palavra": "zumbis", "itens": [{"icone": "Item_Bandage", "rotulo": "GRAVIDADE DOS FERIMENTOS", "valor": "BAIXA", "fato": "sbx-ferimento"}, {"icone": "Item_Bandage", "rotulo": "CORTE E ARRANHÃO", "valor": "METADE DO TEMPO DE CURA", "fato": "sbx-ferimento"}]}, "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 42.8,21.4", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "veiculo.car_ambulance_burnt", "onde": "l186 do mapa"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.jogo_b42_zombie_vocal_b_aggro_v2_03_ogg", "causa": "Z1"}, {"id": "som.combate_batswing_wav", "causa": "o taco"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "a horda chega à frente da casa: abre o problema"}, "fato": {"ids": ["sbx-pico-tamanho"]}, "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "pico", "onde": "modal", "ve": "COMEÇO ao lado de PICO"}, {"palavra": "metade a mais", "onde": "cena", "ve": "aos quatro zumbis se juntam mais dois", "id": "Z5"}]}, "termos": []}
```

### T6 · extra · VIRADA: o pico chega antes
| campo | decisão | motivo |
|---|---|---|
| fala | No Apocalipse, esse pico é no dia vinte e oito. No Surto, é no dia vinte: oito dias antes. | paga o gancho e vira a capa |
| lugar | `cenario.rua`*, ponto 7 | mesmo ponto, a horda termina de chegar |
| luz | 21 h 48; noite de inverno, exterior; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.baseballbat` na direita | o item da ação |
| animação | `animacao.s_walkbwdaimbat` → `animacao.s_attackbat` → `animacao.s_walkbwdaimbat` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2 s: recua, a horda enche o leste; 2–3 s: contador do APOCALIPSE chega a 28; 4–6 s: contador do SURTO para em 20, vermelho; 6–8 s: ele vê a horda inteira e recua para o lado da casa | cada segundo com ação |
| animais | dez de pé: os cinco vivos da T5 (Z2 a Z6) e `zumbi.traje_officeworker_m`, `zumbi.traje_redneck_m`, `zumbi.traje_classy_f`, `zumbi.traje_priest_m`, `zumbi.traje_security_m` | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `objeto.lantern_hurricane_handleupon` (chão, 42.8,21.4); `veiculo.car_van_burnt` (l185 do mapa); `veiculo.car_ambulance_burnt` (l186 do mapa) | luz e referência do lugar |
| chão | asfalto com neve e manchas (`clima.neve`, `clima.manchasNeve`) | inverno de verdade |
| câmera | sobe | muda de uma fala para a outra, salvo a que chega |
| transição | mistura: mesma rua, a horda termina de chegar | continuidade |
| duração | 7,7 s (19 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_05_ogg`* em: Z2; `som.combate_batswing_wav`* em: o taco; `som.combate_bathit_wav`* em: Z1 | som do jogo com causa à vista |
| modal | A · `Q.bloco` (conta): contador "APOCALIPSE DIA 28" em "vinte e oito" · contador "SURTO DIA 20" em "dia vinte", vermelho. Nota lateral em "antes": "SAQUE IGUAL" · "REMÉDIO E MUNIÇÃO: IGUAIS NOS DOIS" · "COMIDA: IGUAL NOS DOIS" | o que a cena não diz sozinha |
| fato | sbx-pico-dia | só info-validada/ |

```tomada
{"fala": "No Apocalipse, esse pico é no dia vinte e oito. No Surto, é no dia vinte: oito dias antes.", "lugar": "cenario.rua:ponto 7", "hora": [21.8, 21.85], "acoes": [{"acao": "animacao.s_walkbwdaimbat", "alvo": "recuo@42.4,21.6", "de": 0}, {"acao": "animacao.s_attackbat", "alvo": "Z1@43.3,21.6", "palavra": "vinte e oito"}, {"acao": "animacao.s_walkbwdaimbat", "alvo": "recuo@42.0,21.4", "palavra": "No Surto"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3", "Z4", "Z5", "Z6"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "vinte e oito", "numeros": ["28"], "nivel": "A"}, {"palavra": "dia vinte:", "numeros": ["20"], "nivel": "A"}], "notas": {"titulo": "SAQUE IGUAL", "palavra": "antes", "itens": [{"icone": "Item_Bandage", "rotulo": "REMÉDIO E MUNIÇÃO", "valor": "IGUAIS NOS DOIS", "fato": "sbx-saque-igual"}, {"icone": "Item_Bread", "rotulo": "COMIDA", "valor": "IGUAL NOS DOIS", "fato": "sbx-saque-igual"}]}, "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 42.8,21.4", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}, {"id": "veiculo.car_ambulance_burnt", "onde": "l186 do mapa"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.jogo_b42_zombie_vocal_b_aggro_v2_05_ogg", "causa": "Z2"}, {"id": "som.combate_batswing_wav", "causa": "o taco"}, {"id": "som.combate_bathit_wav", "causa": "Z1"}], "derivados": [{"numero": "8", "motivo": "28 − 20, sbx-pico-dia"}], "entra_de": "T5.fim", "transicao": {"tipo": "mistura", "motivo": "mesma rua, a horda termina de chegar"}, "fato": {"ids": ["sbx-pico-dia"]}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "vinte e oito", "onde": "modal", "ve": "contador do APOCALIPSE de 0 ao DIA 28"}, {"palavra": "dia vinte:", "onde": "modal", "ve": "contador do SURTO de 0 ao DIA 20, vermelho"}]}, "termos": []}
```

### T7 · convite · o preço de dormir no chão
| campo | decisão | motivo |
|---|---|---|
| fala | Segue o Manual: no próximo, o preço de dormir no chão. | um pedido só, logo depois da virada; o próximo é outro problema, sem entregar a resposta |
| lugar | `cenario.rua`*, ponto 7 | os três da frente fecham o cerco e ele corre para a casa |
| luz | 21 h 54; noite de inverno, exterior; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.baseballbat` na direita | o item da ação |
| animação | `animacao.s_shove_bat` → `animacao.s_runbat` → `animacao.s_walkbwdaimbat` | ação do jogo para o que a fala diz |
| linha do tempo | 0–1,2 s: três fecham o cerco, ele empurra um (cartão ANTES QUE SEJA TARDE); 1,2–2,8 s: corre pela brecha (cartão O PREÇO DE DORMIR NO CHÃO); 2,8–4,6 s: chega à casa de costas para a porta, olhando os três | cada segundo com ação |
| animais | Z2 (`zumbi.traje_mechanic_m`), Z7 (`zumbi.traje_redneck_m`), Z8 (`zumbi.traje_classy_f`); ninguém o alcança | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `objeto.lantern_hurricane_handleupon` (mão do caminho até a porta, 43.0,17.0) | luz e referência do lugar |
| chão | asfalto com neve e manchas (`clima.neve`, `clima.manchasNeve`) | inverno de verdade |
| câmera | medio | muda de uma fala para a outra, salvo a que chega |
| transição | mistura: os da frente chegam: foge para a casa | continuidade |
| duração | 4,6 s (11 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg`* em: Z7; `som.personagem_pz_footsteps_concrete_01_wav`* em: a corrida dele | som do jogo com causa à vista |
| modal | B · cartão até 3 s: "ANTES QUE SEJA TARDE" em "Manual" · "O PREÇO DE DORMIR NO CHÃO" em "dormir no chão"; sem botão de seguir. Nota lateral em "Segue": "BARRICADA" · "UMA TÁBUA: 1.000 DE VIDA" · "UM ZUMBI SOZINHO: JÁ GASTA" | o que a cena não diz sozinha |
| fato | sono-cama-mult | só info-validada/ |

```tomada
{"fala": "Segue o Manual: no próximo, o preço de dormir no chão.", "lugar": "cenario.rua:ponto 7", "hora": [21.9, 21.95], "acoes": [{"acao": "animacao.s_shove_bat", "alvo": "Z2@42.8,21.4", "de": 0}, {"acao": "animacao.s_runbat", "alvo": "casa@43.2,19.0", "palavra": "próximo"}, {"acao": "animacao.s_walkbwdaimbat", "alvo": "porta@43.5,15.0", "palavra": "chão"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z2", "Z7", "Z8"], "bicho_acao": "Z2", "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "Manual", "numeros": [], "nivel": "B"}, {"palavra": "dormir no chão", "numeros": [], "nivel": "B"}], "notas": {"titulo": "BARRICADA", "palavra": "Segue", "itens": [{"icone": "Item_Plank", "rotulo": "UMA TÁBUA", "valor": "1.000 DE VIDA", "fato": "barr-resistencia"}, {"icone": "Item_Plank", "rotulo": "UM ZUMBI SOZINHO", "valor": "JÁ GASTA", "fato": "zum-barricada-dano"}]}, "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "mão do caminho até a porta, 43.0,17.0", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg", "causa": "Z7"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "a corrida dele"}], "derivados": [], "entra_de": "T6.fim", "transicao": {"tipo": "mistura", "motivo": "os da frente chegam: foge para a casa"}, "fato": {"ids": ["sono-cama-mult"]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Manual", "onde": "modal", "ve": "ANTES QUE SEJA TARDE"}, {"palavra": "chão", "onde": "cena", "ve": "o chão diante da porta da casa", "id": "lugar"}]}, "termos": []}
```

### T8 · solução · o material
| campo | decisão | motivo |
|---|---|---|
| fala | Então barrique portas e janelas. Leve um martelo, tábuas e dois pregos para cada uma. | o que fazer, com o que levar, depois do convite |
| lugar | `cenario.rua`*, ponto 9 | dentro da casa leste, junto da porta (43,5; 12,9) |
| luz | 22 h 00; noite de inverno, interior da casa; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.w_hammer` na direita; `objeto.plank` na esquerda | o item da ação |
| animação | `animacao.s_walk` → `animacao.s_hammer` | ação do jogo para o que a fala diz |
| linha do tempo | 0–1,5 s: anda até a porta com martelo e tábua; 1,5–4 s: encosta a tábua e prega (MARTELO, TÁBUA); 4–6,8 s: 2 PREGOS; três batem lá fora | cada segundo com ação |
| animais | três da horda do lado de fora (`animacao.z_doorbang`): Z2, Z7 e Z8 | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `objeto.plank` (mão esquerda → porta, 43.5,13.8); `objeto.toolbox_ground` (piso, 42.4,12.6); `objeto.lantern_hurricane_handleupon` (piso, 44.8,12.0) | luz e referência do lugar |
| chão | piso da casa do mapa | inverno de verdade |
| câmera | medio | muda de uma fala para a outra, salvo a que chega |
| transição | corte: da rua para dentro da casa: a base | continuidade |
| duração | 6,2 s (15 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.casa_e_construcao_hammernail_wav`* em: o martelo dele; `som.jogo_b42_object_barricade_plank_hit_01_ogg`* em: zumbi batendo na porta | som do jogo com causa à vista |
| modal | B · `Q.bloco` (cel): "MARTELO" em "martelo" · "TÁBUAS" em "tábuas" · "2 PREGOS" em "dois pregos". Nota lateral em "janelas": "POR LADO" · "CABEM ATÉ: 4 TÁBUAS" · "O DANO GASTA: UMA TÁBUA POR VEZ" | o que a cena não diz sozinha |
| fato | barr-custo-tabua | só info-validada/ |

```tomada
{"fala": "Então barrique portas e janelas. Leve um martelo, tábuas e dois pregos para cada uma.", "lugar": "cenario.rua:ponto 9", "hora": [22.0, 22.05], "acoes": [{"acao": "animacao.s_walk", "alvo": "porta@43.5,13.2", "de": 0}, {"acao": "animacao.s_hammer", "alvo": "porta@43.5,13.8", "palavra": "martelo", "larga": {"item": "objeto.plank", "mao": "L", "onde": "porta"}}], "maos_inicio": {"R": "objeto.w_hammer", "L": "objeto.plank"}, "quem": ["S", "Z2", "Z7", "Z8"], "bicho_acao": "Z2", "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "martelo", "numeros": [], "nivel": "B"}, {"palavra": "tábuas", "numeros": [], "nivel": "B"}, {"palavra": "dois pregos", "numeros": ["2"], "nivel": "B", "texto": "2 PREGOS"}], "notas": {"titulo": "POR LADO", "palavra": "janelas", "itens": [{"icone": "Item_Plank", "rotulo": "CABEM ATÉ", "valor": "4 TÁBUAS", "fato": "barr-lados"}, {"icone": "Item_Plank", "rotulo": "O DANO GASTA", "valor": "UMA TÁBUA POR VEZ", "fato": "barr-tabuas-soma"}]}, "objetos": [{"id": "objeto.plank", "onde": "mão esquerda → porta, 43.5,13.8"}, {"id": "objeto.toolbox_ground", "onde": "piso, 42.4,12.6"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "piso, 44.8,12.0", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.casa_e_construcao_hammernail_wav", "causa": "o martelo dele"}, {"id": "som.jogo_b42_object_barricade_plank_hit_01_ogg", "causa": "zumbi batendo na porta"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "da rua para dentro da casa: a base"}, "fato": {"ids": ["barr-custo-tabua"]}, "exemplo": {"tipo": "passo", "partes": [{"palavra": "martelo", "onde": "cena", "ve": "o martelo na mão", "id": "objeto.w_hammer"}, {"palavra": "tábuas", "onde": "cena", "ve": "a tábua encostada na porta", "id": "objeto.plank"}, {"palavra": "dois pregos", "onde": "modal", "ve": "2 PREGOS"}]}, "termos": []}
```

### T9 · solução · o comando
| campo | decisão | motivo |
|---|---|---|
| fala | Clique com o botão direito na porta ou janela e escolha Barricar, Tábuas. | o comando com o nome do menu |
| lugar | `cenario.rua`*, ponto 9 | mesma porta |
| luz | 22 h 06; noite de inverno, interior da casa; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.w_hammer` na direita | o item da ação |
| animação | `animacao.s_hammer` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2 s: aponta a porta (cartão CLIQUE DIREITO); 2–5,4 s: prega; a tábua fica presa em "Barricar" (BARRICAR (TÁBUAS)); as batidas seguem | cada segundo com ação |
| animais | Z2, Z7 e Z8 batendo do lado de fora (`animacao.z_doorbang`) | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `objeto.plank` (pregada na porta, 43.5,13.8); `objeto.toolbox_ground` (piso, 42.4,12.6); `objeto.lantern_hurricane_handleupon` (piso, 44.8,12.0) | luz e referência do lugar |
| chão | piso da casa do mapa | inverno de verdade |
| câmera | perto | muda de uma fala para a outra, salvo a que chega |
| transição | mistura: a obra continua | continuidade |
| duração | 5,4 s (13 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.casa_e_construcao_hammernail_wav`* em: o martelo dele; `som.jogo_b42_object_barricade_plank_hit_01_ogg`* em: zumbi batendo na porta | som do jogo com causa à vista |
| modal | B · `Q.bloco` (cel): "BOTÃO DIREITO" em "botão direito" · "BARRICAR (TÁBUAS)" em "Barricar". Nota lateral em "porta": "FRESTAS" · "COM 3 TÁBUAS: NÃO SE VÊ FORA" · "COM 2 TÁBUAS: AINDA SE VÊ" | o que a cena não diz sozinha |
| fato | barr-ferr | só info-validada/ |

```tomada
{"fala": "Clique com o botão direito na porta ou janela e escolha Barricar, Tábuas.", "lugar": "cenario.rua:ponto 9", "hora": [22.1, 22.15], "acoes": [{"acao": "animacao.s_hammer", "alvo": "porta@43.5,13.8", "de": 0}], "maos_inicio": {"R": "objeto.w_hammer", "L": null}, "quem": ["S", "Z2", "Z7", "Z8"], "bicho_acao": "Z7", "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "botão direito", "numeros": [], "nivel": "B"}, {"palavra": "Barricar", "numeros": [], "nivel": "B"}], "notas": {"titulo": "FRESTAS", "palavra": "porta", "itens": [{"icone": "Item_Plank", "rotulo": "COM 3 TÁBUAS", "valor": "NÃO SE VÊ FORA", "fato": "barr-visao"}, {"icone": "Item_Plank", "rotulo": "COM 2 TÁBUAS", "valor": "AINDA SE VÊ", "fato": "barr-visao"}]}, "objetos": [{"id": "objeto.plank", "onde": "pregada na porta, 43.5,13.8"}, {"id": "objeto.toolbox_ground", "onde": "piso, 42.4,12.6"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "piso, 44.8,12.0", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.casa_e_construcao_hammernail_wav", "causa": "o martelo dele"}, {"id": "som.jogo_b42_object_barricade_plank_hit_01_ogg", "causa": "zumbi batendo na porta"}], "derivados": [], "entra_de": "T8.fim", "transicao": {"tipo": "mistura", "motivo": "a obra continua"}, "fato": {"ids": ["barr-ferr"]}, "exemplo": {"tipo": "passo", "partes": [{"palavra": "porta", "onde": "cena", "ve": "a porta com a tábua", "id": "objeto.plank"}, {"palavra": "escolha", "onde": "modal", "ve": "BARRICAR (TÁBUAS)"}]}, "termos": []}
```

### T10 · fecho · resumo
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: no Surto, barrique a casa antes do dia vinte. Quer mais tempo? Escolha Apocalipse. | regra prática no imperativo, com o Surto do gancho |
| lugar | `cenario.rua`*, ponto 9 | mesma porta, já pregada |
| luz | 22 h 12; noite de inverno, interior da casa; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.w_hammer` na direita; esquerda livre | o item da ação |
| animação | `animacao.s_walkbwdnoaim1hand` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2 s: recua da porta pregada; 2–4 s: entra SURTO: CASA ATÉ O DIA 20; 4–6 s: a porta segura as batidas, entra MAIS TEMPO: APOCALIPSE | cada segundo com ação |
| animais | Z2, Z7 e Z8 batendo do lado de fora (`animacao.z_doorbang`) | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `objeto.plank` (pregada na porta, 43.5,13.8); `objeto.toolbox_ground` (piso, 42.4,12.6); `objeto.lantern_hurricane_handleupon` (piso, 44.8,12.0) | luz e referência do lugar |
| chão | piso da casa do mapa | inverno de verdade |
| câmera | medio | muda de uma fala para a outra, salvo a que chega |
| transição | mistura: ele se afasta para ver a porta pronta | continuidade |
| duração | 6,2 s (15 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.jogo_b42_object_barricade_plank_hit_01_ogg`* em: zumbi batendo na porta | som do jogo com causa à vista |
| modal | B · `Q.bloco` (lista): "SURTO: CASA ATÉ O DIA 20" em "Surto" · "MAIS TEMPO: APOCALIPSE" em "Apocalipse". Nota lateral em "casa": "À NOITE" · "COM LUZ ACESA: FECHE A CORTINA" · "PELA JANELA: ZUMBI TE VÊ" | o que a cena não diz sozinha |
| fato | sbx-pico-dia, sbx-predefinicao | só info-validada/ |

```tomada
{"fala": "Resumindo: no Surto, barrique a casa antes do dia vinte. Quer mais tempo? Escolha Apocalipse.", "lugar": "cenario.rua:ponto 9", "hora": [22.2, 22.25], "acoes": [{"acao": "animacao.s_walkbwdnoaim1hand", "alvo": "recuo@43.4,12.0", "de": 0}], "maos_inicio": {"R": "objeto.w_hammer", "L": null}, "quem": ["S", "Z2", "Z7", "Z8"], "bicho_acao": "Z8", "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "Surto", "numeros": ["20"], "nivel": "B"}, {"palavra": "Apocalipse", "numeros": [], "nivel": "B"}], "notas": {"titulo": "À NOITE", "palavra": "casa", "itens": [{"icone": "Item_Sheet", "rotulo": "COM LUZ ACESA", "valor": "FECHE A CORTINA", "fato": "barr-luz"}, {"icone": "Item_Sheet", "rotulo": "PELA JANELA", "valor": "ZUMBI TE VÊ", "fato": "barr-luz"}]}, "objetos": [{"id": "objeto.plank", "onde": "pregada na porta, 43.5,13.8"}, {"id": "objeto.toolbox_ground", "onde": "piso, 42.4,12.6"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "piso, 44.8,12.0", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.jogo_b42_object_barricade_plank_hit_01_ogg", "causa": "zumbi batendo na porta"}], "derivados": [], "entra_de": "T9.fim", "transicao": {"tipo": "mistura", "motivo": "ele se afasta para ver a porta pronta"}, "fato": {"ids": ["sbx-pico-dia", "sbx-predefinicao"]}, "exemplo": {"tipo": "recap", "partes": [{"palavra": "Surto", "onde": "cena", "ve": "a porta fechada com tábuas", "id": "objeto.plank"}, {"palavra": "Quer", "onde": "modal", "ve": "MAIS TEMPO: APOCALIPSE"}]}, "termos": []}
```

### T11 · fecho · pergunta que volta ao 1º quadro
| campo | decisão | motivo |
|---|---|---|
| fala | E você, vai encarar o Surto ou o Apocalipse? | pergunta curta que emenda na T0 |
| lugar | `cenario.rua`*, ponto 1 | o mesmo ponto, câmera e zumbi da T0 |
| luz | 22 h 24; noite de inverno, exterior; `objeto.lantern_hurricane_handleupon` aceso a menos de 2 m dele; postes apagados | noite com fonte do jogo a ≤ 3 m (L9) |
| roupa | `personagem.sobrevivente`, jaqueta verde, camiseta clara, jeans e bota marrom; sem chapéu e sem mochila | por cenário (P20): mesma noite, mesma roupa |
| mão | `objeto.baseballbat` na direita | o item da ação |
| animação | `animacao.s_walkbwdaimbat` → `animacao.s_shove_bat` (só o 1º quadro); rosto de susto | ação do jogo para o que a fala diz |
| linha do tempo | 0–2 s: ele recua até o ponto 1; 2–3,9 s: Z1 chega a um palmo do rosto e ele arma o empurrão; o vídeo corta no 1º quadro do empurrão, pose e enquadramento do quadro 0 | cada segundo com ação |
| animais | Z1 (`zumbi.traje_waiter_diner_f`), Z2 (`zumbi.traje_postal_m`), Z3 (`zumbi.traje_teacher_f`), como na T0 (`animacao.z_walk`) | nenhum bicho; os zumbis fazem o fundo vivo |
| objetos | `objeto.lantern_hurricane_handleupon` (chão, 41.0,24.4); `veiculo.car_van_burnt` (l185 do mapa) | luz e referência do lugar |
| chão | asfalto com neve e manchas (`clima.neve`, `clima.manchasNeve`) | inverno de verdade |
| câmera | perto | muda de uma fala para a outra, salvo a que chega |
| transição | corte: volta à rua, ao ponto do 1º quadro, para o vídeo recomeçar sem emenda | continuidade |
| duração | 3,9 s (9 palavras ÷ 2,6 + 0,4 s) | estimada; a voz real manda |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg`* em: Z1 gemendo na cara dele | som do jogo com causa à vista |
| modal | sem modal: a pergunta fica com a voz. Nota lateral em "Apocalipse": "MAIS SAQUE NO SURTO" · "GERADORES: DEIXAM DE SER RAROS" · "UTENSÍLIOS DE COZINHA: APARECEM BEM MAIS" | o que a cena não diz sozinha |
| fato | nenhum: pergunta, sem regra nova | só info-validada/ |

```tomada
{"fala": "E você, vai encarar o Surto ou o Apocalipse?", "lugar": "cenario.rua:ponto 1", "hora": [22.4, 22.45], "acoes": [{"acao": "animacao.s_walkbwdaimbat", "alvo": "recuo@42.0,23.8", "de": 0}, {"acao": "animacao.s_shove_bat", "alvo": "Z1@42.7,23.8", "palavra": "Apocalipse"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "Z1", "Z2", "Z3"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [], "sem_modal": "pergunta, sem dado", "notas": {"titulo": "MAIS SAQUE NO SURTO", "palavra": "Apocalipse", "itens": [{"icone": "Item_Backpack", "rotulo": "GERADORES", "valor": "DEIXAM DE SER RAROS", "fato": "sbx-saque-muda"}, {"icone": "Item_Pot", "rotulo": "UTENSÍLIOS DE COZINHA", "valor": "APARECEM BEM MAIS", "fato": "sbx-saque-muda"}]}, "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "chão, 41.0,24.4", "estado": "aceso"}, {"id": "veiculo.car_van_burnt", "onde": "l185 do mapa"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": "o zumbi na cara é o assunto do gancho (C5)", "passagem": null, "sons": [{"id": "som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg", "causa": "Z1 gemendo na cara dele"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "volta à rua, ao ponto do 1º quadro, para o vídeo recomeçar sem emenda"}, "fato": {"ids": []}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Surto", "onde": "cena", "ve": "o mesmo zumbi do 1º quadro chegando", "id": "Z1"}]}, "termos": []}
```

## Animação (plano por tomada)

Vale em toda tomada (regras de gancho, legibilidade e acabamento de canal/regras-de-cena.md):
- Toda animação tem causa e efeito: algo acontece, ele reage, algo muda.
- Golpe: taco arma, acerta, zumbi reage no mesmo quadro, com o som junto.
- Corpo que anda usa clipe de andar (pé não escorrega).
- Proibido: clipe que dobra o corpo (`s_bitedefend_bat`), item ou mão no rosto, textura ou roupa furando, atravessar zumbi ou móvel, ficar parado sem motivo, ficha em cima do personagem.
- Último quadro volta à pose e à câmera do quadro 0 (loop).

| T | o que acontece (causa → efeito) | não pode acontecer |
|---|---|---|
| T0 | empurra o zumbi da cara, recua e golpeia o 2º | golpe sem contato |
| T1 | recua, golpe no chão no caído, recua | golpear zumbi de pé com golpe de chão |
| T2 | empurra um, golpeia os outros, recua | três no mesmo ponto |
| T3 | um golpe, um zumbi | um golpe derrubar dois |
| T4 | um golpe pega dois | o 2º cair sem o taco alcançar |
| T5 | empurra, recua, empurra | zumbi atravessar o caído |
| T6 | horda cresce, golpeia e recua | encurralar e ele atravessar zumbi |
| T7 | larga a luta e foge para a casa | andar de frente para a horda |
| T8 | anda até a janela e prega a tábua | tábua pregada antes do martelo |
| T9 | segue pregando; comando no menu | martelo no rosto |
| T10 | recua, olha a porta pronta, limpa a testa | parado sem ação |
| T11 | zumbi chega, empurrão em "Apocalipse" | terminar fora do enquadramento do quadro 0 |

### Conferir no render (ainda acontece hoje)
- Pé escorrega em T0.
- T3: cara de medo rápida demais. T4: gira sem passo e encosta em outro zumbi. T5: parado 3 s.
- T8: martelo tapa o rosto.
- T11 não fecha o loop.

## Voz (ElevenLabs)
[curioso] No Surto: mesmo zumbi, oito dias a menos.

[calmo] Apocalipse e Surto são pacotes prontos do Novo Jogo. O zumbi é o mesmo. Velocidade, força e visão são iguais, e nenhum deles corre. Agora, a luta. No Apocalipse, cada golpe acerta só um zumbi. Já o Surto liga o Ataque Múltiplo com Armas. O Taco de Beisebol acerta até dois zumbis. No segundo, só metade do dano.

[sério] Só que a partida tem um dia de pico. Nele, o jogo quer metade a mais de zumbis que no começo. No Apocalipse, esse pico é no dia vinte e oito. No Surto, é no dia vinte: oito dias antes. Segue o Manual: no próximo, o preço de dormir no chão.

[confiante] Então barrique portas e janelas. Leve um martelo, tábuas e dois pregos para cada uma. Clique com o botão direito na porta ou janela e escolha Barricar, Tábuas.

[animado] Resumindo: no Surto, barrique a casa antes do dia vinte. Quer mais tempo? Escolha Apocalipse. E você, vai encarar o Surto ou o Apocalipse?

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
| animação | `animacao.s_idleaimbat` (capa), `animacao.s_walkbwdaimbat`, `animacao.s_walkbwdnoaim1hand`, `animacao.s_attackbat`, `animacao.s_attackbat02_hit`, `animacao.s_shove_bat`, `animacao.s_attackfloorbat`, `animacao.s_runbat`, `animacao.s_walk` | sim | lutar e fugir |
| animação | `animacao.s_hammer`, `animacao.s_forage` | sim | barricar |
| zumbi | `zumbi.traje_waiter_diner_f`, `zumbi.traje_postal_m`, `zumbi.traje_teacher_f`, `zumbi.traje_trucker_m`, `zumbi.traje_retiree_f`, `zumbi.traje_student_m`, `zumbi.traje_biker_m`, `zumbi.traje_police_m`, `zumbi.traje_nurse_f`, `zumbi.traje_farmer_m`, `zumbi.traje_generic01_m`, `zumbi.traje_constructionworker_m`, `zumbi.traje_waiter_market_f`, `zumbi.traje_fireman_m`, `zumbi.traje_hobbo_m`, `zumbi.traje_tourist_f`, `zumbi.traje_chef_m`, `zumbi.traje_mechanic_m`, `zumbi.traje_doctor_m`, `zumbi.traje_gigamart_employee_f`, `zumbi.traje_ranger_m`, `zumbi.traje_young_f`, `zumbi.traje_officeworker_m`, `zumbi.traje_redneck_m`, `zumbi.traje_classy_f`, `zumbi.traje_priest_m`, `zumbi.traje_security_m` | sim | horda sem repetir roupa |
| animação de zumbi | `animacao.z_walk`, `animacao.z_hitreact_headright`, `animacao.z_hitdeath_headright`, `animacao.z_shovefall`, `animacao.z_shovestagger_2m`, `animacao.z_staggerback`, `animacao.z_doorbang` | sim | andar, levar golpe, cair, morrer, bater na porta |
| efeito | `efeito.hitFx`, `efeito.luz_lampiao` | sim | golpe, luz |
| clima | `clima.neve`, `clima.manchasNeve`, `clima.nevada` | sim | inverno; neve fina, sem cobrir o rosto |
| som | `som.combate_batswing_wav`*, `som.combate_bathit_wav`*, `som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg`*, `som.jogo_b42_zombie_vocal_b_aggro_v2_03_ogg`*, `som.jogo_b42_zombie_vocal_b_aggro_v2_05_ogg`*, `som.casa_e_construcao_hammernail_wav`*, `som.jogo_b42_object_barricade_plank_hit_01_ogg`*, `som.personagem_pz_footsteps_concrete_01_wav`* | não | taco, zumbi, martelo, porta, passo |

## Modais
| T | nível | componente, conteúdo e palavra |
|---|---|---|
| 0 | B | `Q.bloco` (cel): "MESMO ZUMBI" em "zumbi" · "8 DIAS A MENOS ATÉ O PICO" em "menos" |
| 1 | B | `Q.bloco` (lados): "SURTO / APOCALIPSE" em "pacotes prontos" · "NOVO JOGO" em "Novo Jogo" |
| 2 | B | `Q.bloco` (cel): "MESMA VELOCIDADE" em "Velocidade" · "MESMA FORÇA" em "força" · "MESMA VISÃO" em "visão" |
| 3 | B | `Q.bloco` (cel): "APOCALIPSE: 1 ZUMBI POR GOLPE" em "um zumbi" |
| 4 | B | `Q.bloco`: "ATAQUE MÚLTIPLO: LIGADO NO SURTO" em "Ataque Múltiplo" · "TACO: ATÉ 2" em "até dois" · "2º ZUMBI: METADE DO DANO" em "metade" |
| 5 | B | `Q.bloco` (muda): "DIA DO PICO" em "dia de pico" · "METADE A MAIS" em "metade a mais" · "COMEÇO" em "começo" |
| 6 | A | `Q.bloco` (conta): contador "APOCALIPSE DIA 28" em "vinte e oito" · contador "SURTO DIA 20" em "dia vinte", vermelho |
| 7 | B | cartão até 3 s: "ANTES QUE SEJA TARDE" em "Manual" · "O PREÇO DE DORMIR NO CHÃO" em "dormir no chão"; sem botão de seguir |
| 8 | B | `Q.bloco` (cel): "MARTELO" em "martelo" · "TÁBUAS" em "tábuas" · "2 PREGOS" em "dois pregos" |
| 9 | B | `Q.bloco` (cel): "BOTÃO DIREITO" em "botão direito" · "BARRICAR (TÁBUAS)" em "Barricar" |
| 10 | B | `Q.bloco` (lista): "SURTO: CASA ATÉ O DIA 20" em "Surto" · "MAIS TEMPO: APOCALIPSE" em "Apocalipse" |
| 11 | nenhum | sem modal |

## Capa
- **Título:** NO SURTO O PICO / CHEGA DIA 20
- **Pose:** `animacao.s_idleaimbat` de perfil, três zumbis variados chegando ao fundo.
- **Na mão:** Taco de Beisebol (`objeto.baseballbat`).
- **Ícones:** `Mood_Zombified`, `Item_BaseballBat`. **Chip:** SURTO 20, APOCALIPSE 28.
- **Grupo:** DESTINO `#FF8FA3` (proposta), posição da esquerda, dados de seis lados maiores que no EP75.

## Ideias para outros vídeos
- O que mais muda no Surto: saque, ferimentos e XP.
- Água e luz: quando cada modo corta.
- Horta no Surto: colheita maior e planta fora da estação.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- A curva da população até o pico não foi lida (biblioteca nativa); a fala só usa o dia.
- Passar pelo `revisor-roteiro`.
- Montagem: horda, golpe, queda e corpo no chão de zumbi precisam estar no kit (`tomada.js`); ninguém alcança o personagem.
- Ícones das notas (`Item_*`, `Mood_Zombified`): conferir o nome em `assets` na montagem.
- `cenario.rua`* e os sons sem aprovação no catálogo.
