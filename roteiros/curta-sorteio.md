---
ep: curta-sorteio
tema: sorteio de 2 Project Zomboid na Steam (vídeo viral)
responsavel: klistro
status: rascunho
nicho: Mata e sobrevivência
camera: cinematografica
fatos: []
---
# Ele voltaria por você? (20 s, sem narração)

História em vez de dica: o amigo cai, a picape está ligada, ele volta. Fecho pede a marcação.

| s | take | texto na tela |
|---|---|---|
| 0,0 | amigo caído, horda chegando | ELE CAIU |
| 1,6 | ele na porta da picape | O CARRO TÁ LIGADO |
| 3,0 | close: olha para trás | VOCÊ VOLTARIA? |
| 4,4 | por trás dele: amigo e horda | (segue) |
| 5,6 | corre de volta | |
| 7,0 | golpe 1 (machado, duas mãos) | |
| 8,2 | golpe 2 | |
| 9,4 | de cima: o cerco | |
| 10,6 | amigo levanta | LEVANTA! |
| 11,8 | os dois correm | |
| 13,4 | a picape sai de ré | MARCA QUEM VOLTARIA POR VOCÊ |
| 15,2 | cartão do sorteio | 2 Project Zomboid na Steam · 1 pra você, 1 pra quem voltaria · sigam o perfil, os dois, e comente marcando @ · sorteio 20/01 |

Legenda e comentário fixado com as regras: `roteiros/promo-sorteio.md`.
Visual v2: herói de couro, jeans, coturno e luvas com machado; amigo de militar com taco de pregos; carro em chamas; estrada de terra do jogo.
Arquivos: `projeto/epsorteio.*` (planos em `epsorteio.plano.json`). Falta: trilha de sons do jogo e prévia.

## Edição de alta retenção (31/12)
21,5 s. Tempos do vídeo (o mundo é remapeado: `tempo` no plano).
| s | tomada | texto/efeito |
|---|---|---|
| 0–1,5 | golpe em câmera lenta | gancho "Você voltaria pelo seu amigo?" |
| 1,5–2 | rebobina | "8 segundos antes" |
| 2–3,4 | amigo caído | etiqueta "Seu amigo"; "Ele caiu." |
| 3,4–5,6 | você na picape | etiqueta "Você"; "O carro tá ligado." / "Fugir é fácil." |
| 5,6–7,2 | escolha | FUGIR × VOLTAR com relógio |
| 7,2–11,2 | volta e dois golpes | linhas de velocidade, tremor, clarão |
| 11,2–14,5 | cerco, levanta, corre | "Ninguém fica pra trás." |
| 14,5–16 | picape sai | "Marca quem voltaria por você" |
| 16–21,5 | sorteio | 3 passos, comentário digitado, "Comenta agora" |

Fixos: selo "Sorteio 2 Project Zomboid", barra de progresso, contador de zumbis e distância (lidos da cena).
Som: jogo + efeitos sintetizados (`projeto/epsorteio.sfx.py`), sem voz.
Prévia: `render_par.py` (ou `cinema/pos.py --rascunho`) e depois `python epsorteio.fecha.py --rascunho` (sem filtro de cinema).

v3 (31/12): placa "2 Project Zomboid de graça na Steam" no gancho e no convite, selo "2×" fixo, duas chaves e confete no cartão final. Golpes de lado, com parada no contato; vizinhos cambaleiam; terceiro golpe é um empurrão; o amigo se arrasta para trás e levanta apoiando.

v4 (31/12, 22,5 s): takes em velocidade real, câmera lenta só no contato (sem quadro congelado), cortes secos na luta. Final 16,2–22,5: título, "você" e "seu amigo" na frente da picape, 3 passos um a um e o botão "Comente agora".

v5 (31/12): pega sem IK no braço (gira o cabo para passar pelas duas palmas). Horda pré-simulada: velocidade medida no clipe (`PASSO`, m por quadro), viram aos poucos, esperam quem está na frente, mordem ou agarram ao chegar.

v6 (31/12): machado na orientação do clipe do jogo (o giro pelas duas palmas só vale para desvio pequeno), escala .9. Final 4 s mais longo (26,5 s), passos do "como participar" mais espaçados.

v7 (01/01): machado 0,85 m e taco 0,87 m; horizonte em anel (céu, mata e véu de névoa); sem glitch, clarão, chicote, linhas de velocidade e brilho no impacto; amigo com boné vermelho, barba e cabelo ruivos; expressões pintadas na textura do rosto.

v8 (01/01): lapidação. Vinheta vermelha reduzida; luz no rosto nos planos do carro, do close e do final; câmera do carro vê o rosto; close mais aberto; final com lente 29 (personagens maiores); golpes centrados no herói.

v9 (01/01): um comentário no meio da linha desligava o comando que escondia os dois no take do carro. Camisa sob o casaco, máscara de peito fora e corpo sem o recuo do pz.js (PR 473 corrige o recuo no motor). Pele com menos luz própria.
