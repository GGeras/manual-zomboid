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

**Cenário (v3, Bruno 13/12):** `cenario.sb_acampamentoHelicoptero` (Central › Mapas), cópia adaptada do `sb_acampamentoMata`: mapa 80×80 de **mata fechada**
(~2.400 árvores do jogo, normais, JUMBO e XL), o acampamento **compacto** como **a única clareira**: cabana de toras com **telhado 3D** (tábuas do jogo
`roofs_01_54/55`, empenas com a própria parede de tora), fogueira na frente da porta (malha `campfirematerials`, anel de pedras e galhos do jogo),
lenha empilhada na parede, banco de tora, panela e chaleira nas pedras, mochila do lado dele. Um **anel de árvores grandes (XL/XXL)** colado na clareira
(ele não vê o que vem da mata), 7 trilhas de bicho (nenhuma passa pela cabana), 1.150 moitas e arbustos de fruta e 820 elementos 3D do jogo no chão
(cogumelos, flores, frutas silvestres, pedras, galhos, pinhas). Chão da mata em manchas largas (do alto, o sorteio por ladrilho virava xadrez).
Gerador: `gera_cena3.py` (fora do repo).

**Luz:** noite muito escura; a **fogueira é a luz da cena** (chamas novas em três camadas, a luz respira nos troncos, com sombra); a mata em volta some no escuro.
Do alto (abertura, helicóptero, final) a lua desenha as copas e as árvores do jogo ficam **de frente para a câmera**, como o desenho isométrico do jogo
(a câmera do alto fica no ângulo do jogo, ~35–40°, nunca de cima a pino). No final, a árvore que está na frente de um zumbi fica translúcida e a horda aparece através dela.

**Personagem do curta** (Bruno, 13/12: personagem diferente do manual de dicas; a roupa faz sentido na história) — caçador acampado, peças do jogo:
chapéu camuflado `Hat_BonnieHat_CamoGreen`, colete de caça laranja `Vest_Hunting_Orange` (feito para ser visto: é o que ele quer do helicóptero),
camisa `Tshirt_LongSleeve_HuntingCamo`, calça `Trousers_HuntingCamo`, bota `Shoes_HikingBoots`, cabelo `Bob_Hair_ShortHat`, cavanhaque `Bob_Beard_Goatee`.
Voz: ElevenLabs "Ronaldo Martins" (forte, 45 anos); a voz na cabeça é a mesma, sussurrada.

## Roteiro

| # | Tempo | Câmera | Imagem | Fala | Som |
|---|---|---|---|---|---|
| 0 | 0–4,4 s | longe, desce do alto | Mata fechada no escuro e um só ponto de luz: a fogueira na frente da cabana. | — | vento, grilos, lobo longe, coruja; o fogo é um estalo distante |
| 1 | 4,4–7,4 s | **marco** (fogueira) | As chamas em primeiro plano, ele sentado do outro lado do fogo. | "Mais uma noite." | fogo alto, estalos |
| 2 | 7,4–9,2 s | lado (perfil, baixo) | O rosto laranja do fogo, a cabana atrás. | — | suspiro; rotor começa longe |
| 3 | 9,2–11 s | rosto | Ele ouve, levanta os olhos. | "Esse barulho..." | rotor crescendo |
| 4 | 11–12,8 s | **zumbi** | Entre as árvores grandes, um zumbi parado olha o acampamento. Ele não vê. | — | respiração do zumbi colada, fogo longe |
| 5 | 12,8–15 s | frente | Levanta do chão olhando o céu. | "Helicóptero!" | esforço |
| 6 | 15–18,4 s | andando (1ª pessoa) | Vai ao meio da clareira; os olhos sobem para o céu emoldurado pelas copas. | — | passos no capim, pássaros fogem |
| 7 | 18,4–20 s | frente, rente ao chão | De baixo para cima: grita para o céu, o círculo de copas em volta. | "Ei!" | rotor chegando, eco da mata |
| 8 | 20–21,8 s | longe, por trás | Acena no escuro, a fogueira e a cabana ao lado. | "Ei! Aqui!" | rotor perto |
| 9 | 21,8–26,8 s | **aereo** (olhos do helicóptero, de lado) | Só a fogueira acesa no mar de copas, ele pequeno acenando. Não desce. | "Aqui embaixo!" (abafado, lá de baixo) | só o rotor: o chão some |
| 10 | 26,8–29,8 s | rosto (outro lado) | O som some; o grito quebra. | "Volta..." | rotor indo embora |
| 11 | 29,8–32,2 s | olhos (1ª pessoa) | O céu vazio; um mato mexe; ele vira para a mata escura. | (na cabeça) "Ele não vai voltar." | **os grilos param**; mato, batida longe |
| 12 | 32,2–35,4 s | **zumbi** (sobre o ombro) | O primeiro zumbi sai da neblina para a luz; ele **recua** de costas. | — | gemido de frente, passos nas folhas, passos dele recuando |
| 13 | 35,4–37,6 s | medo | Ele **olha para um lado e para o outro**; a câmera fecha e treme. | (na cabeça) "E não foi só ele que ouviu." | respiração curta, coração, gemidos dos dois lados |
| 14 | 37,6–39,4 s | longe, por trás | Zumbis saindo da mata em vários pontos do anel de árvores. | — | gemidos de todos os lados |
| 15 | 39,4–41,2 s | **marco** (ao lado da porta, fixo) | Ele **corre** para a câmera e entra na cabana. | — | passos correndo, piso de madeira |
| 16 | 41,2–50 s | **longe**, sobe e recua | **Virada:** a cabana com a fogueira acesa e hordas de tamanhos e velocidades diferentes chegando por todas as trilhas. Preto. | — | ofegante lá dentro; coro de gemidos e passos crescendo |

**Som (v3):** cada efeito num grupo com peso fixo de importância — helicóptero −1 dB, zumbi −3, personagem −5, fogo −7, natureza −9 — e um compressor
por grupo que segura o nível; repetição controlada (gemidos, passos e coração em menor número, alternando arquivos, com tom e volume variando).

Publicar só com o ok do Jose (personagem, voz, música `the_inevitable`, capa e textos).
