---
ep: heli
tema: curta cinematográfico — o helicóptero que passa e não desce
responsavel: bruno
status: rascunho
nicho: Mata e sobrevivência
camera: cinematografica (longe, marco, 3ª pessoa, 1ª pessoa, olhos do zumbi, ponto de vista do helicóptero)
fatos: []
abertura: nenhuma (curta 3D: logo no fim)
---

# Curta: "Helicóptero"

Curta em 3D, ~50 s, skill `cinema-3d`. Arquivos: `projeto/epheli.plano.json` (planos e falas), `epheli.js` (mundo), `epheli.cfg.js` + `epheli.html`, `epheli.sfx.py`.
Nenhum fato do jogo é dito. Fiel ao jogo: o helicóptero **nunca aparece** (no jogo ele é invisível, só som); o barulho dele puxa os zumbis da região.

**Cenário (v4, Bruno 13/12):** `cenario.sb_acampamentoHelicoptero` (Central › Mapas), cópia adaptada do `sb_acampamentoMata`: mapa 80×80 de **mata fechada**
(~2.400 árvores do jogo, normais, JUMBO e XL), o acampamento **compacto** como **a única clareira**: cabana de toras com **telhado 3D** (tábuas do jogo
`roofs_01_54/55`, empenas com a própria parede de tora), **porta 3D do jogo** (`porta_madeira`, aberta) e **janelas barricadas** com 4 tábuas do jogo
(`carpentry_01_14/15`; a da frente fica ao lado da porta), fogueira na frente da porta (malha `campfirematerials`, anel de pedras e galhos do jogo),
lenha empilhada na parede, banco de tora, panela e chaleira nas pedras, mochila do lado dele. Um **anel de árvores grandes (XL/XXL)** colado na clareira
(ele não vê o que vem da mata), 7 trilhas de bicho (nenhuma passa pela cabana), 2.100 moitas e arbustos de fruta, 420 mudas entre os troncos e 1.300 elementos 3D do jogo no chão
(capim, cogumelos, flores, frutas silvestres, pedras, galhos, pinhas), todos na **escala real** (`escala` na cena: a malha do item no chão do jogo vem ~2× maior). Chão da mata em manchas largas (do alto, o sorteio por ladrilho virava xadrez).
Copa e moita balançam no vento; o mato perto do fogo faz sombra. Gerador: `gera_cena4.py` (fora do repo).

**Luz:** noite muito escura; a **fogueira é a luz da cena** (os objetos não têm brilho próprio: só o fogo e a lua os iluminam) (chamas novas em três camadas, a luz respira nos troncos, com sombra); a mata em volta some no escuro.
Do alto (abertura, helicóptero, final) a lua desenha as copas e as árvores do jogo ficam **de frente para a câmera**, como o desenho isométrico do jogo
(a câmera do alto fica no ângulo do jogo, ~35–40°, nunca de cima a pino). No final, a árvore que está na frente de um zumbi fica translúcida e a horda aparece através dela.

**Personagem do curta** (Bruno, 13/12: personagem diferente do manual de dicas; a roupa faz sentido na história) — caçador acampado, peças do jogo:
chapéu camuflado `Hat_BonnieHat_CamoGreen`, colete de caça laranja `Vest_Hunting_Orange` (feito para ser visto: é o que ele quer do helicóptero),
camisa `Tshirt_LongSleeve_HuntingCamo`, calça `Trousers_HuntingCamo`, bota `Shoes_HikingBoots`, cabelo `Bob_Hair_ShortHat`, cavanhaque `Bob_Beard_Goatee`.
Voz: ElevenLabs "Ronaldo Martins" (forte, 45 anos); a voz na cabeça é a mesma, sussurrada.

## História (v5, Bruno 13/12)

Mesmo mundo do vídeo do ferro-velho. Ele não está acampado por acaso: espera os amigos na cabana, num ponto combinado. Um deles passou a tarde
no ferro-velho arrumando um carro; o plano era chegarem à noite e saírem juntos para uma cidade pequena, longe da metrópole. **Eles nunca chegam.**
O barulho primeiro dá esperança ("é o carro?"); quando ele entende que é um helicóptero, gela: esse barulho puxa todos os zumbis da região. Não grita,
não acena, não pede socorro: trava em pé olhando o céu, torcendo para ir embora. Do primeiro zumbi em diante, a história segue igual à v4.
Detalhe de cenário: o **mapa rodoviário dobrado** ao lado da mochila (malha `Map` do jogo, `modelo.map`). Fica no ar: quem viu o ferro-velho entende
por que eles não vêm; quem só vê este sente a ausência.

## Roteiro

| # | Tempo | Câmera | Imagem | Fala | Som |
|---|---|---|---|---|---|
| 0 | 0–4,4 s | longe, desce do alto | Mata fechada no escuro e um só ponto de luz: a fogueira na frente da cabana. | — | vento, grilos, lobo longe, coruja; o fogo é um estalo distante |
| 1 | 4,4–7 s | **marco** (fogueira) | As chamas em primeiro plano, ele sentado do outro lado do fogo, esperando. | (na cabeça) "Anoiteceu... eles já deviam ter chegado com o carro." | suspiro; fogo alto, estalos |
| 2 | 7–9,2 s | **marco** (o mapa) | O mapa rodoviário dobrado ao lado da mochila, aceso pelo fogo: a rota da cidade que iam pegar juntos. | — | rotor começa longe |
| 3 | 9,2–11,6 s | rosto | Ele ouve algo longe e, por um instante, tem esperança. | "Esse barulho... é o carro?" | rotor crescendo |
| 4 | 11,6–12,8 s | longe, baixo, por trás | Ele pequeno no fogo, olhando a trilha por onde o carro viria; a mata escura em volta. Nenhum zumbi. | — | rotor crescendo |
| 5 | 12,8–15 s | frente | Levanta devagar olhando o céu: não é o carro. Ele gela. | "Não... não, não..." | esforço contido |
| 6 | 15–18,4 s | andando (1ª pessoa) | Vai devagar ao meio da clareira; os olhos sobem para o céu emoldurado pelas copas. | — | passos lentos no capim, coruja longe |
| 7 | 18,4–20 s | frente, rente ao chão | De baixo para cima: travado em pé olhando o céu, respiração curta. Não grita, não acena. | — | rotor chegando, respiração contida |
| 8 | 20–21,8 s | **marco** (câmera de segurança na quina de cima da cabana, parada, grande-angular) | Imóvel no meio da clareira, olhando o céu, visto do alto como por uma câmera de vigilância. | — | rotor perto |
| 9 | 21,8–26,8 s | **aereo** (olhos do helicóptero, de lado) | Só a fogueira acesa no mar de copas, ele **pequeno e imóvel, sem acenar**: o oposto de quem quer ser visto. Não desce. | — | só o rotor: o chão some |
| 10 | 26,8–29,8 s | rosto (outro lado) | Torcendo para o barulho ir embora. | "Vai embora... vai trazer eles pra cá." | rotor indo embora |
| 11 | 29,8–31 s | olhos (1ª pessoa) | O céu vazio; um mato mexe; ele vira para a trilha escura (em dois passos). | — | **os grilos param**; mato; passos dele virando |
| 11b | 31–32,2 s | **marco** (por cima do ombro dele, lente longa fechando) | Ao fundo, só a **silhueta** do primeiro zumbi saindo da neblina, chegando perto. | — | um gemido longe, abafado |
| 12 | 32,2–35,4 s | **zumbi** (sobre o ombro) | O primeiro zumbi sai **devagar da neblina** pela trilha; ele, **longe**, na luz do fogo, começa a **recuar** de costas. | — | passos do zumbi, passos dele recuando |
| 13 | 35,4–37,6 s | medo | Ele **olha para um lado e para o outro**; a câmera fecha e treme. | (na cabeça) "E não foi só ele que ouviu." | respiração curta, coração, um gemido de cada lado |
| 14 | 37,6–39,4 s | longe, por trás | Outros saindo da mata, um de cada vez, em vários pontos do anel de árvores. | — | gemido, ambiente de zumbi baixo |
| 15 | 39,4–43 s | **marco** (a porta, fixo) | Ele **corre** para a cabana, entra, vira e **fecha a porta** (bate e tranca). | — | passos correndo, piso de madeira, a porta bate, a tranca |
| 16 | 43–50 s | **longe**, pela frente, sobe e recua | **Virada:** a porta fechada, a janela barricada, a fogueira acesa e hordas de todos os tamanhos e velocidades chegando por todas as trilhas. Preto. | — | ofegante lá dentro; coro de gemidos e passos crescendo |

**Zumbis (v4, Bruno 13/12):** nenhum zumbi (nem som de zumbi) antes do helicóptero ir embora; os primeiros aparecem aos poucos, saindo da neblina.

**Som (v4):** cada efeito num grupo com peso fixo de importância — helicóptero −1 dB, personagem −4, zumbi −5, natureza −9, fogo −13 — e um compressor
por grupo que segura o nível; repetição controlada (cada gemido do final é um arquivo diferente, passos e coração em menor número, tom e volume variando).
**Corpo (v6):** sem pose agachada no ar (o olhar para o céu e para os lados mexe só tronco e cabeça), levanta com os pés plantados, vira sempre dando passos.
**Legenda (v6):** cada fala no lugar do take — pensamento em negrito itálico maior e com contorno, quente no fogo, fria no medo, sempre no escuro do quadro e longe do rosto.
**Som (v5):** cada som no tempo certo (o `adelay` corrigido: antes, falas e grupos inteiros adiantavam e o fim ficava mudo); sem pássaros de dia nem batida sem fonte; passos lentos e respiração contida quando ele trava.
O helicóptero é o sobrevoo do jogo (`chopper2.ogg`) como ele é: o próprio arquivo chega, passa e some (nada de envelope ou grave somados).

Publicar só com o ok do Jose (personagem, voz, música `the_inevitable`, capa e textos).
