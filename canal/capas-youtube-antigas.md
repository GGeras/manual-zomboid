# Capas antigas no YouTube — mapa (14/12)

Levantamento do canal (51 vídeos, miniatura `hqdefault` de cada um) contra o padrão v5 (`canal/padrao-capas.md`).
Troca da capa: YouTube Studio › Conteúdo › vídeo › Miniatura (sem API conectada aqui; o Windsor só tem TikTok).

## Resumo
| situação | vídeos |
|---|---|
| Já v5 no YouTube | EP28–46 (menos EP47, ainda não publicado) e os 3 vídeos 3D (teaser, curta ferro-velho, curta mata) |
| Capa antiga, v5 **pronta** no repo (`referencias/capas/oficiais/`) | EP01–18, EP20, EP21 (20 vídeos) |
| Capa antiga, v5 **só definida** (`projeto/capas/gerar_capas.py`, falta renderizar) | EP22–27 (grupos CORPO e MOODLES) |
| Capa antiga, v5 do Bruno | EP19 (`projeto/capa19.html`, falta renderizar) |
| Sem capa (quadro automático) | Bases 01 — Quartel de Bombeiros de Rosewood (sem padrão de capa definido para a série Bases) |
| Duplicado | EP08 combate publicado 2× (`0dCI-5TCuOU` e `cbq0PFr5DPM`, mesmo título): Jose decide se apaga um |

## Por vídeo (capa antiga ou sem capa)
| EP | YouTube | título no YouTube | v5 |
|---|---|---|---|
| 01 | jDfh6avFvQ8 | 5 erros que matam no dia 1 | pronta |
| 02 | yKAvayDQmHo | Sobreviveu ao dia 1? Faça isso no dia 2 | pronta |
| 03 | IMqoTucZ8mc | O som que chama a horda inteira | pronta |
| 04 | 3K8y7nOn-kw | Infeccao do ferimento x virus zumbi | pronta |
| 05 | 0ml1q2TcBZQ | Como passar pelos zumbis sem ser visto | pronta |
| 06 | x4tyxyuutRE | Comida que estraga (e te deixa doente) | pronta |
| 07 | Chemz5UMSiY | Como pegar um carro (com ou sem chave) | pronta |
| 08 | 0dCI-5TCuOU · cbq0PFr5DPM | Como lutar corpo a corpo sem morrer | pronta (as 2) |
| 09 | -75vrumgcYo | Sua água vai acabar: 5 regras pra não morrer de sede | pronta |
| 10 | PyGqk_vz-cM | Gerador: 5 regras pra não morrer | pronta |
| 11 | kavACNHAZdU | Arma de fogo: 5 regras pra não chamar a horda | pronta |
| 12 | oBkBCJbGvpw | Horta e pesca: 5 regras + o minigame da vara | pronta |
| 13 | hzx_LxpUpAw | Como montar o personagem sem errar | pronta |
| 14 | NthCXvkKYN8 | Como cozinhar sem estragar a comida | pronta |
| 15 | sUS70KoIGnc | Medicina: arranhão, vidro, bala e infecção | pronta |
| 16 | AqT8kd4OMXk | Animais de fazenda: como não deixar morrer | pronta |
| 17 | 7Sz-VEYpaTw | Barricadas: como fechar a base sem virar caixão | pronta |
| 18 | J7l3Oz_X6_4 | Frio e calor: como não morrer de clima | pronta |
| 19 | RZnbcClG6es | Livros de habilidade: como funcionam de verdade | renderizar `capa19.html` |
| 20 | 3l91DVr6ils | Sono: como descansar de verdade | pronta |
| 21 | adKx0nekzaw | Coleta: ache comida no mato | pronta |
| 22 | jDkuzZasKzM | Distensão muscular: como evitar | renderizar (CORPO) |
| 23 | L7V6PrJ4NbI | Carga e peso: a mochila certa | renderizar (CORPO) |
| 24 | QwXLQRhy52o | Pânico e estresse: por que você erra | renderizar (CORPO) |
| 25 | 2Dv-JddDJFE | Tédio e tristeza: livro ou garrafa? | renderizar (MOODLES) |
| 26 | Y6QB_1VO9-E | Comeu e emagreceu? Fome e peso | renderizar (MOODLES) |
| 27 | dHRBi7GJNts | Resfriado: como não chamar a horda | renderizar (MOODLES) |
| Bases 01 | E4QravgGgDQ | A MELHOR BASE… Quartel de Bombeiros de Rosewood | sem padrão: Jose decide |

## Implementar
1. Subir no Studio as 20 prontas (EP01–18, 20, 21).
2. Renderizar EP19 e EP22–27 no PC (`projeto/capas/README.md`, seção Windows: `python capas/r3d.py NN` + `EP=NN python capas/gerar_capas.py`), salvar em `referencias/capas/oficiais/epNN.jpg` e subir.
3. Bases 01 e o EP08 duplicado: ok do Jose.
