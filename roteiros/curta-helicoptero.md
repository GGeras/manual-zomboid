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

**Cenário (v2, Bruno 13/12):** `cenario.sb_acampamentoHelicoptero` (Central › Mapas), cópia adaptada do `sb_acampamentoMata`: mapa 80×80 de **mata fechada**
(~1.650 árvores do jogo, normais, JUMBO e XL), o acampamento pequeno (cabana de toras, fogueira, bancos de tronco, lenha, panelas) como **a única clareira**,
um **anel de árvores grandes (XL/XXL)** colado nela (ele não vê o que vem da mata), 7 trilhas de bicho saindo da clareira (por onde as hordas chegam),
sub-bosque com 520 moitas e arbustos de fruta e 620 elementos 3D do jogo no chão (cogumelos, flores, frutas silvestres, pedras, galhos, pinhas, troncos).
Sem o sobrevivente, os zumbis e os bichos da cena original (o curta põe os seus). Gerador: `gera_cena2.py` (fora do repo).

**Luz:** noite muito escura; a **fogueira é a luz da cena** (chão, mato, árvores e cabana recebem a luz dela, com sombra); a lua só desenha as copas.
Do alto (abertura, helicóptero, final) a lua aparece mais (o olho se acostuma) e as árvores deitam para a câmera como no desenho do jogo.

**Personagem do curta** (Bruno, 13/12: personagem diferente do manual de dicas; a roupa faz sentido na história) — caçador acampado, peças do jogo:
chapéu camuflado `Hat_BonnieHat_CamoGreen`, colete de caça laranja `Vest_Hunting_Orange` (feito para ser visto: é o que ele quer do helicóptero),
camisa `Tshirt_LongSleeve_HuntingCamo`, calça `Trousers_HuntingCamo`, bota `Shoes_HikingBoots`, cabelo `Bob_Hair_ShortHat`, cavanhaque `Bob_Beard_Goatee`.
Voz: ElevenLabs "Ronaldo Martins" (forte, 45 anos); a voz na cabeça é a mesma, sussurrada.

## Roteiro

| # | Tempo | Câmera | Imagem | Fala | Som |
|---|---|---|---|---|---|
| 0 | 0–4,6 s | longe, desce do alto | Mata fechada no escuro e um só ponto de luz: a fogueira. | — | vento, grilos, lobo longe, coruja; o fogo é um estalo distante |
| 1 | 4,6–8,2 s | **marco** (fogueira) | As chamas em primeiro plano, ele sentado atrás do fogo. | "Mais uma noite." | fogo alto, perto |
| 2 | 8,2–10,8 s | rosto | O rosto na luz do fogo. | "Esse barulho..." | suspiro; rotor começa longe |
| 3 | 10,8–12,8 s | **zumbi** | Entre as árvores grandes, um zumbi parado olha o acampamento. Ele não vê. | — | respiração do zumbi colada, fogo longe |
| 4 | 12,8–15 s | frente | Levanta do chão olhando o céu. | "Helicóptero!" | esforço |
| 5 | 15–18,4 s | andando (1ª pessoa) | Vai ao meio da clareira; os olhos sobem para o céu emoldurado pelas copas. | — | passos no capim, pássaros fogem |
| 6 | 18,4–21,8 s | frente, de baixo | Grita e acena para o céu, a fogueira atrás. | "Ei!" … "Ei! Aqui!" | rotor chegando, eco da mata |
| 7 | 21,8–26,8 s | **aereo** (olhos do helicóptero) | Só a fogueira acesa no mar de árvores, ele pequeno acenando. Não desce. | "Aqui embaixo!" (abafado, lá de baixo) | só o rotor: o chão some |
| 8 | 26,8–29,8 s | rosto | O som some; o grito quebra. | "Volta..." | rotor indo embora |
| 9 | 29,8–33,6 s | olhos (1ª pessoa) | Segue o som no céu; um mato mexe atrás; ele vira para a mata. | (na cabeça) "Ele não vai voltar." | **os grilos param**; mato, batida longe |
| 10 | 33,6–37 s | **marco** (mata) | O primeiro zumbi sai do escuro entre os troncos para a luz do fogo. | — | gemido de frente, passos nas folhas, coração |
| 11 | 37–41 s | medo | Gemidos por todo lado; a câmera fecha e treme. | (na cabeça) "E não foi só ele que ouviu." | respiração curta, gemidos dos dois lados |
| 12 | 41–50 s | **longe**, sobe e recua | **Virada:** hordas de tamanhos e velocidades diferentes pelas trilhas e pela mata, todas indo para a fogueira. Preto. | — | coro de gemidos e passos crescendo |

Publicar só com o ok do Jose (personagem, voz, música `the_inevitable`, capa e textos).
