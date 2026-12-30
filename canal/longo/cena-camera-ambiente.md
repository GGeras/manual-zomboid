# Vídeo longo 16:9: câmera, ambiente, personagem e som (LC, LA, LP, LS)

Tirado de "O caminho da comida" (25/12). Roteiro: `canal/longo/roteiro-e-historia.md`. Retenção e modal: `canal/longo/retencao-e-modal.md`.
Já vale e não se repete aqui: dado do jogo (`CLAUDE.md` 1), malha e textura do jogo (14), volume (13, `canal/padrao-audio.md`), lógica da ação (`canal/regras-de-cena.md` P e O).
Zonas de tela, altura de câmera e portões de `regras-de-cena.md` são do 9:16: `revisar.py` não lê o longo. Os revisores recebem este doc e uma folha de quadros (1 por fala).
Módulos: direção (`longo/dir.js`), mundo (`longo/mundo.js`), look (`longo/look.js`), tomadas (`longo-comida.js`). Tudo é função pura do tempo.

## Câmera (LC)
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LC1 | 1920×1080 e 60 fps no final. Os clipes do jogo (30) são interpolados: nada anda em degrau. | `ffprobe` do arquivo final | manual | Bruno 25/12: "faz o ajuste para 60 fps" |
| LC2 | Planos por fala: 8 s ou mais, 3; de 4,3 a 8 s, 2; menos que isso, 1. Cortes em 38% e 69%, ou em 54%. Média perto de 3 s por plano. | contar os planos da direção | manual | 25/12: "maior variação de ângulos/perspectivas"; vídeo 1: cerca de 215 planos |
| LC3 | O primeiro plano é sempre aberto. Corte só em tomada de 4,5 s ou mais (2 planos) e de 8,5 s ou mais (3), sempre do mesmo lado da ação; o ajuste contra obstáculo do 2º plano tenta primeiro o do 1º. Sem close de rosto automático. | nenhum corte que pule para o outro lado | revisor: revisor-camera-luz-cenario | 29/12: "takes mais longe do personagem, trabalhando melhor a duração" |
| LC4 | Um movimento calmo por plano: avanço lento, giro até 10° e altura até 8°. Câmera na mão só em luta; o resto é tripé com respiro que mal se vê. Zoom de soco e chicote discretos; a câmera segue a média de meio segundo do personagem. | assistir sem enjoo; zoom sem pulsar | revisor: revisor-camera-luz-cenario | 29/12: "câmera mais fluida, meio tontura" |
| LC5 | Ângulo livre no começo, meio e fim do plano: sem copa nem peça entre o olho e o assunto, câmera fora de objeto. Aviso "sem ângulo livre" se corrige. | 0 achado de câmera; console sem o aviso | portão: colisoes.mjs | 25/12: "evite personagem atravessando elementos" |
| LC6 | Parede entre a câmera e o assunto some (parede móvel). A cerca fica. | olhar os planos internos | revisor: revisor-camera-luz-cenario | vídeo 1: cozinha |
| LC7 | Profundidade: cada capítulo tem plano aberto com primeiro plano, assunto e fundo (relevo ou horizonte). Plano distante desce a câmera. | 1 plano assim por capítulo na folha | revisor: revisor-camera-luz-cenario | 25/12: "falta dimensão no vídeo" |
| LC8 | Quando ele se levanta, a câmera sobe e abre: a cabeça não sai do quadro. | folha de quadros | revisor: revisor-camera-luz-cenario | vídeo 1 |
| LC9 | Com o painel lateral, o assunto fica no meio da área livre (quadro deslocado 248 px). | assunto nunca atrás do painel | revisor: revisor-camera-luz-cenario | vídeo 1 |
| LC10 | Entre falas, corte seco. Capítulo abre com o mapa por 3,2 s sobre o mundo vivo. O fim apaga em 1 s. | ver os cortes de capítulo | manual | vídeo 1 |
| LC11 | Afastada: ao ar livre 1,6× a distância da decupagem e entre paredes 1,3×. A primeira tomada de um lugar é a mais aberta. Telhado e casa do fundo saem quando tapam o assunto ou colam na câmera; poste e fio, quando caem no quadro na frente do assunto. | plano aberto mostra o lugar | revisor: revisor-camera-luz-cenario | 29/12: "uso do cenário para ângulos cinematográficos" |

Tipos de plano (distância em quadrados):
| Plano | Elevação | Distância | Campo de visão |
|---|---|---|---|
| baixa | 5° | 4,0 → 3,2 | 46° |
| rosto | 6° | 2,05 → 1,65 | 31° |
| ombro | 24° | 2,7 → 2,2 | 40° |
| lado | 4° | 3,5 | 42° |
| perto | 20 a 42° | 0,75 a 3,2 | 30° |
| rasante | 10° | 1,1 a 4,5 | 40° |
| alta | 60° | 1,9 a 9 | 36° |
| órbita | 14 a 34° | a da tomada | 40° |

## Ambiente, cenário e luz (LA)
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LA1 | Mundo 3D montado com o desenho dos mapas da Sandbox. Nenhum sprite isométrico nem placa plana em pé. | folha de quadros sem peça chapada | revisor: revisor-camera-luz-cenario | Bruno 25/12: "DEVEM ser TOTALMENTE removidos" |
| LA2 | Cada peça, na ordem: malha e textura do jogo; piso do jogo transformado em textura repetível; volume 3D com textura pintada. No longo, não se cola o sprite do móvel numa caixa. | olhar móveis, paredes e cercas de lado | revisor: revisor-camera-luz-cenario | 25/12: "de preferência a melhor textura"; exceção ao `CLAUDE.md` 14 |
| LA3 | Relevo: morros além de 20 m do mapa, lago cavado (0,14 a 1,39 m) e mata fechando o horizonte (grade de 3,4 m). | plano aberto sem chão reto até o céu | revisor: revisor-camera-luz-cenario | 25/12: "remova o aspecto de mundo liso/super plano" |
| LA4 | Chão misturado (grama, terra, areia, lavrado, madeira) com grão. Nada de um ladrilho repetido e chapado. | plano alto | revisor: revisor-camera-luz-cenario | vídeo 1 |
| LA5 | Vegetação em camadas: árvores (11 espécies), arbusto, capim, flores (620; 260 no pátio), junco, planta d'água, pedra e folha. Lavoura em canteiro com malha do jogo. Tudo balança; na chuva, 2,4 vezes mais. | folha de quadros; 2 quadros seguidos mexem | revisor: revisor-camera-luz-cenario | 25/12: "Sinto falta de vegetação" |
| LA6 | Cada lugar tem os objetos do ofício (cesta e regador na horta; balde e barril no lago; potes e panelas na cozinha; tronco e fogo na mata) e detalhe curioso (`regras-de-cena.md` A20). | ao menos 3 objetos do assunto por capítulo | revisor: revisor-camera-luz-cenario | 25/12: "objetos que fazem sentido no cenário" |
| LA7 | O item da fala está na cena, apoiado. Entra com um salto e um anel gira nele na hora em que é dito. | folha de quadros com o áudio | revisor: revisor-personagem-objetos | vídeo 1 |
| LA8 | Água com reflexo, ondas, espuma na beira, sombra de peixe, pingo de chuva e onda na boia. Nunca azul chapado. | capítulo do lago, com sol e chuva | revisor: revisor-camera-luz-cenario | 25/12: "Revise a agua do jogo" |
| LA9 | Uma luz só para tudo: tabela por hora e clima. O mesmo sol vale para céu, sombra, água, neblina e acabamento. Nenhuma luz ajustada por tomada. | tomada só informa `h` e `ceu` | revisor: revisor-camera-luz-cenario | 25/12: "cada take/elemento está reagindo com a iluminação de uma forma" |
| LA10 | A hora anda com a história e o clima tem causa na fala (chuva quando se fala de chuva). | `h` e `ceu` por fala | revisor: revisor-continuidade | vídeo 1: manhã ao entardecer e noite de lua |
| LA11 | Profundidade: sombra projetada e de contato, contraluz, neblina de distância e rasteira, fundo desfocado. | plano perto e plano aberto | revisor: revisor-camera-luz-cenario | 25/12: "iluminação respectiva"; "falta dimensão" |
| LA16 | VARIEDADE: nunca 1 bicho, 1 planta ou 1 parede repetidos. Ao ar livre, um grupo diferente de bichos por tomada (`longo/bichos.js`: pastam, percebem e fogem de gente e zumbi); capim, folha larga, flor, moita e árvore misturados; paredes e cercas diferentes; hora, céu e sol mudam por capítulo, nunca no meio dele. | folha de quadros | revisor: revisor-camera-luz-cenario | 30/12: "ISSO NÃO É ACEITÁVEL, existe uma GRANDE variação de itens" |
| LA15 | Casa dos mapas tem telhado (telhado.js, achada pelas paredes); lugar aberto tem casa vizinha e postes com fios ao fundo (R.cidade). | plano aberto sem caixa sem teto | revisor: revisor-camera-luz-cenario | 29/12: "revise os telhados das casas" |
| LA12 | Acabamento de cinema liberado no longo: brilho, cor pela hora, vinheta leve e grão. A regra L14 (sem vinheta) segue só nas dicas 9:16. | igual no vídeo inteiro | manual | 25/12: "mais shaders/bonito"; `CLAUDE.md` 17 |
| LA13 | Brilho médio de 55 a 85; cada meio segundo entre 35 e 140, inclusive mapas e folhas de papel. | `medir_video.py <final.mp4>` sem achado | portão: medir_video.py | padrão do canal; vídeo 1: média 78, mapa aos 00:14 estourou (141) |
| LA14 | Mundo vivo: pólen, pássaros, borboletas e folhas de dia; vaga-lumes à noite; fogo e vapor onde se cozinha; bichos andam e comem. | 2 quadros mudam mesmo sem o personagem | revisor: revisor-camera-luz-cenario | 25/12: "como se cada segundo fosse um segundo da vida real" |

## Personagem, figurino e ação (LP)
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LP1 | O sobrevivente do canal: mesmo rosto e cabelo, sem mochila, em todos os capítulos. | folha de quadros | revisor: revisor-personagem-objetos | `CLAUDE.md` 3 |
| LP2 | Roupa por cenário, hora e tarefa (tabela abaixo). Prioridade: pedido da tomada, chuva, cozinha, capítulo. Mesmo momento, mesma roupa. | roupa de cada fala | revisor: revisor-continuidade | Bruno 25/12: "melhoria na escolha de roupa" |
| LP3 | Nunca parado: cada ação vira rotina de trechos de 0,9 a 2,7 s (agir, enxugar a testa, olhar, virar), com mistura de 0,35 s. A espera começa em ponto diferente a cada fala. | nenhum clipe igual por mais de 3 s | revisor: revisor-personagem-objetos | 25/12: "evitando ao máximo de deixar o personagem parado"; no vídeo 1, clipe sem rotina roda a fala inteira |
| LP4 | Gesto uma vez só, na palavra dita; antes e depois, olhando o assunto. | ver a fala com o áudio | revisor: revisor-personagem-objetos | vídeo 1 |
| LP5 | A ação é a do assunto; a ferramenta aparece na mão só no trecho que a usa. | item na mão × clipe | revisor: revisor-personagem-objetos | `regras-de-cena.md` P1 e P5 |
| LP6 | Nada atravessa nada: corpo, item na mão e câmera. Varredura a cada 0,2 s, zero achado. | `node pipeline/colisoes.mjs longo-comida.html` | portão: colisoes.mjs | 25/12: "evite personagem atravessando elementos"; vídeo 1: sem colisão |
| LP8 | Golpe, mão e pé ENCOSTAM no alvo; na luta, cada golpe tem a reação do outro e logo vem a próxima ação. | `conferir.mjs` (golpe a mais de 0,35 m = erro); `window.__alcance()` | portão: conferir.mjs | 30/12: "muito longe quando bate"; "uma reação/ação após a outra" |
| LP9 | Regra dita = demonstração na cena na hora da palavra (`longo/simula.js`: ondas de barulho, campo de visão, pilha de peso, corrida, linha de visão; avisos do jogo na tela). | folha de quadros com o áudio | revisor: revisor-fala-e-tela | 30/12: "simulações fracas, rápidas, sem sincronia" |
| LP7 | O rosto reage no perigo e no ganho (`projeto/expressoes.js`). | ao menos 1 por capítulo | manual | melhoria: no vídeo 1 só a capa usa; Bruno 22/12 (P27) |

| Capítulo ou situação | Roupa |
|---|---|
| horta / composteira | chapéu de palha, camisa xadrez verde, jeans, galocha / mais luvas de couro |
| chuva | poncho amarelo |
| lago | chapéu de pescador, colete, bermuda jeans, galocha |
| armadilhas | camuflado com chapéu e bota de trilha |
| mata | gorro, blusa de gola, colete laranja, calça camuflada |
| curral | chapéu de caubói, xadrez, bota de caubói |
| abate | avental branco, luvas, galocha |
| cozinha / despensa | avental de churrasco / avental preto |
| fecho | jaqueta de lã e gorro |

## Som (LS)
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LS1 | Uma música do jogo por capítulo, a -33 LUFS, cruzando 1,5 s na troca. Nunca a mesma em capítulos vizinhos. | lista `MUS` da trilha | portão: longo/som.py | `CLAUDE.md` 13; vídeo 1: 6 faixas em 11 blocos |
| LS2 | Ambiente do lugar em todo capítulo: pássaros ou vento (-39 a -42), chuva (-31), fogo (-37), geladeira (-36). | ouvir cada capítulo | portão: longo/som.py (aplica; não acusa capítulo sem ambiente) | melhoria: no vídeo 1 o capítulo 9 saiu sem ambiente |
| LS3 | Som de ação do jogo, preso ao começo do texto da fala, com atraso curto (-18 a -26). Virar página no início de capítulo e em cada passo do ciclo. | cada som acha uma fala só | portão: longo/som.py | vídeo 1; `CLAUDE.md` 14 |
| LS4 | Mistura final a -16 LUFS e pico -1,5 dBTP; entra em 0,3 s e sai em 1,2 s. Música 13 LU ou mais abaixo da voz. | `medir_video.py <final.mp4>` | portão: medir_video.py | `canal/padrao-audio.md`; vídeo 1: -16,0 e -1,5 |
| LS5 | Legenda `.srt` (uma por fala) sai junto com a trilha. | arquivo em `out/longo/` | portão: longo/som.py | vídeo 1 |

## Ordem de montagem
1. `ferramentas\longo.bat <id> --so-conferir --colisoes` (roteiro, voz, trilha, página e colisões) até não sobrar erro.
2. `ferramentas\longo.bat <id>` (rascunho 480p) e folha de quadros para os revisores.
3. `ferramentas\longo.bat <id> final` (1080p, 60 fps; roda o portão de retenção). Mudou luz, shader, CSS ou página 2D: `--tudo`.
4. `python ferramentas/medir_video.py <final.mp4>` (brilho e volume). Técnico: `projeto/longo/README.md`.
