---
ep: heli
tema: curta cinematográfico — o helicóptero que passa e não desce
responsavel: bruno
status: rascunho
nicho: Mata e sobrevivência
camera: cinematografica (longe, marco, 3ª pessoa, 1ª pessoa, olhos do zumbi, ponto de vista do helicóptero)
fatos: []
abertura: nenhuma (curta 3D: logo no fim)
luz: noite; exterior; fonte dominante = fogueira (até 00:47), depois a lua (céu noite-lua do ceu.js)
acao: apagar a fogueira com o balde d'água (s_dig do jogo + balde cheio Bucket_Ground_Fluid); v20: o cervo do catálogo (animal.deer, clipe deer_run) cruza a clareira no susto falso
destaque: sem modal (curta); a virada é visual: a fogueira apagando e as hordas chegando (00:46–00:58)
variacoes: nenhuma: curta de história, sem explicação de item (os elementos do acampamento são do catálogo e fixos); v20: animal.deer + sons do jogo (bufo de cervo, cascos na grama, galho rangendo, coruja, raposa)
legenda: linha (v19, padrão de curta: uma linha por vez no tempo da voz)
---

# Curta: "Helicóptero"

**v21 (Bruno 16/12: "refinar o que existe: transições suaves, sem teleporte, principalmente no 1º zumbi; câmera mais suave; personagem menos duro, ombros soltos"):** sem take novo. O mundo corre contínuo de um plano para o outro (velocidade de cada plano entre 0,86 e 1,15×; só o corte para a vista aérea pula tempo). A câmera acompanha com atraso de operador. O corpo dele fala pela emoção: solto e cansado na espera, ombros sobem no barulho, travam no susto, caem no alívio e voltam a travar com o galho.

**v20 (Bruno 15/12: "revisão geral para mais imersão e tensão; câmeras e filtros forçados demais; duração de cada take para o espectador
se assustar, sentir medo, leve alívio e mais medo"). Fixos: a fala do carro (b2) e a cabana.** Montagem por atos, as mesmas 7 falas gravadas:
| ato | vídeo | o que o espectador sente | planos |
|---|---|---|---|
| 1 imersão | 00:00–00:10 | a mata enorme, um só ponto de luz; espera | do alto descendo devagar (5 s) → de lado no fogo (4 s, "Anoiteceu...") → o mapa |
| 2 esperança | 00:10–00:28 | um motor: é o carro? não é | rosto ("é o carro?") → levanta → ombro andando, olhos no céu → de frente, travado → pelos olhos do helicóptero → rosto ("vai trazer os mortos") |
| 3 silêncio | 00:28–00:30.8 | os grilos calam; nada acontece (segura) | olhos dele → close lento no rosto |
| 4 susto | 00:30.8 | o mato de trás explode | do outro lado da clareira: um **cervo** cruza a frente da lente a 2 m (bufo + cascos do jogo) |
| 5 alívio | 00:31.8 | ele solta o ar | de lado, o cervo some na mata |
| 6 mais medo | 00:32.8 | o cervo fugia de alguma coisa | pelos olhos do 1º zumbi, do escuro; um galho estala → olhos dele param no zumbi → contraplano por cima do ombro → medo (lente fecha, tremor) → por trás, saem mais |
| 7 fuga e virada | 00:41.6–00:56 | ação, depois o vazio | balde → água no fogo → corre para a cabana → a cabana fechada e as hordas; preto |
Câmeras: saíram a câmera de segurança (lente 86), o contra-plongée rente ao chão e a teleobjetiva de silhueta; 3ª pessoa em 36–45, 1ª pessoa em 66–72, tremor só no plano do medo.
Filtro por ato (fogueira → céu de lua → tensão → ameaça → lua), não por take. Técnica: cada plano aponta para um trecho do tempo do mundo (`w` no plano);
o mundo do `epheli.js` é o mesmo, a trilha (`epheli.sfx.py`) monta os efeitos no tempo do mundo e leva cada trecho para o vídeo.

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
**v13: todas as falas** (b2, a7, a8, a9, c1, c2, c3) regravadas pelo Bruno numa voz só: ElevenLabs **Mauricio Nocce** (Deep, Mature), Eleven v3, estabilidade Natural; pensamento com `[whispers]`, em voz alta com `[quietly]`. (v12 usava Johnes Bittar `sJfod1k0iiI5CA9IP0R2` só nas três novas; as versões antigas ficam em `projeto/out/heli-voz/v12/`.)
**Identidade da voz (v7):** homem de uns 45 anos, cansado e contido — ele se esconde, nunca grita. Todas as falas passam pela mesma cadeia
(`epheli.sfx.py`, `IDENT`): meio tom mais grave (tempo corrigido), graves quentes, sem o brilho dos agudos, comprimida de perto. O pensamento é a
mesma voz, um pouco mais grave, centralizada e íntima. Próximas falas no ElevenLabs: estilo baixo e contido (estabilidade alta, sem gritar).

**v18 (Bruno, 14/12): falas com emoção.** A dublagem estava sem emoção para o vídeo. Prompt do ElevenLabs (Mauricio Nocce, Eleven v3, estabilidade **Creative**, uma geração por fala):
1. 00:05 `[whispers] [tired] Anoiteceu... [sighs] eles já deviam ter chegado com o carro.`
2. 00:09,6 `[quietly] [hopeful] Esse barulho... [excited] é o carro?`
3. 00:14,2 `[scared] [quietly] Não... não, não.`
4. 00:26,9 `[trembling] [whispers] Vai embora... [pleading] vai trazer os mortos pra cá.`
5. 00:41,35 `[whispers] [panicked] Todos eles... ouviram.`
6. 00:44,0 `[whispers] [urgent] A fogueira... vão me ver.`
7. 00:53,7 `[whispers] [breathless] [resigned] Eles não vêm mais.`
"O fogo." saiu: logo depois de "Eles ouviram" parecia que o barulho era do fogo. Zumbi = "os mortos"/"todos eles"; "eles" fica só para os amigos (fecha com "Eles não vêm mais."). Pausa interna de cada fala limitada a 0,65 s; compressão da voz mais leve (`IDENT`).

**v19 (15/12): revisão inteira pelas regras novas de vídeo 3D** (`canal/qualidade-de-take.md`, doc 16, `canal/video3d-pontos.json`, skill `cinema-3d`):
legenda no padrão de curta (`estilo: linha`, rev. 16 do Ferro-velho: uma linha por vez no tempo da voz; partes cortadas nas reticências, tiradas dos tempos medidos);
céu 360° `noite-lua` (`ceu.js`) no lugar da cor chapada de fundo, com a lua na direção da luz da lua (clareia pelos olhos dele, como o antigo `CEU_LUA`);
cabeçalho com `luz:`, `acao:`, `destaque:`, `variacoes:`; merge da main (206 commits). Falas, planos e tempos de ação mantidos (v18).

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
| 2 | 7–9,2 s | **marco** (o mapa) | O mapa rodoviário dobrado em cima do banco de tábuas, aceso pelo fogo: a rota da cidade que iam pegar juntos. | — | rotor começa longe |
| 3 | 9,2–11,6 s | rosto | Ele ouve algo longe e, por um instante, tem esperança. | "Esse barulho... é o carro?" | rotor crescendo |
| 4 | 11,6–12,8 s | longe, baixo, por trás | Ele pequeno no fogo, olhando a trilha por onde o carro viria; a mata escura em volta. Nenhum zumbi. | — | rotor crescendo |
| 5 | 12,8–15 s | frente | Levanta devagar olhando o céu: não é o carro. Ele gela. | "Não... não, não." | esforço contido |
| 6 | 15–18,4 s | andando (1ª pessoa, por cima do ombro: v16) | Vai devagar ao meio da clareira; os olhos sobem para o céu emoldurado pelas copas. | — | passos lentos no capim, coruja longe |
| 7 | 18,4–20 s | frente, rente ao chão | De baixo para cima: travado em pé olhando o céu, respiração curta. Não grita, não acena. | — | rotor chegando, respiração contida |
| 8 | 20–21,8 s | **marco** (câmera de segurança na quina de cima da cabana, parada, grande-angular) | Olhando o céu; o rotor chega por cima e ele **se encolhe** (agacha). | — | rotor perto; respiração tremida |
| 9 | 21,8–26,8 s | **aereo** (olhos do helicóptero, de lado) | Só a fogueira acesa no mar de copas, ele **pequeno e agachado, sem acenar**; o corpo **segue o helicóptero de verdade** (a direção dele a cada quadro, no ritmo em que passa), a cabeça na frente, os pés dando passos agachados: o oposto de quem quer ser visto. Não desce. | — | só o rotor: o chão some |
| 10 | 26,8–29,8 s | rosto (outro lado) | Já de pé de novo, tremendo, torcendo para o barulho ir embora. | "Vai embora... vai trazer os mortos pra cá." (v18) | rotor indo embora; levanta tremendo |
| 11 | 29,8–31 s | olhos (1ª pessoa, por cima do ombro: v16) | **Tensão (v7):** o céu vazio; os olhos descem para a mata; o mato mexe à esquerda e o olhar vai para lá. | — | **os grilos calam**; o mato mexe (esquerda) |
| 12 | 31–32,4 s | rosto | Respiração presa; um barulho atrás e a cabeça vira de repente. | — | respiração presa, coração baixo; o mato mexe (atrás, à direita) |
| 13 | 32,4–33,8 s | **marco** (clareira, de baixo, do outro lado) | Ele pequeno no meio da clareira, virando em passos para duas moitas que mexem atrás dele. | — | passos dele; o 2º arbusto |
| 14 | 33,8–35,2 s | lado | O mato parou. Um galho mexe longe, perto da trilha, e a cabeça vai devagar para lá. | — | o mato perto da trilha (é o 1º zumbi) |
| 15 | 35,2–37,3 s | olhos (1ª pessoa, pelo ombro esquerdo: v16) | Ele olha em volta e vira para a trilha em passos; o olhar **para no zumbi**, que sai **aos poucos** da neblina no fim da trilha (segura nele). | — | passos dele virando; um gemido longe quando o acha |
| 16 | 37,3–38,2 s | **marco** (por cima do ombro dele, lente longa fechando) | A **silhueta** do primeiro zumbi que ele acabou de achar. | — | — |
| 17 | 38,2–40,8 s | **zumbi** (sobre o ombro) | O primeiro zumbi sai **devagar da neblina** pela trilha; ele, **longe**, na luz do fogo, começa a **recuar** de costas. | — | passos do zumbi, passos dele recuando |
| 18 | 40,8–43 s | medo | Ele **olha para um lado e para o outro** (zumbis de todo lado); a câmera fecha e treme. Entende que mandou embora o único socorro. | (na cabeça, v18) "Todos eles... ouviram." | respiração curta, coração, um gemido de cada lado (fora da fala) |
| 19 | 43–43,6 s | longe, por trás | Outros saindo da mata, um de cada vez, em vários pontos do anel de árvores. | — | gemido, ambiente de zumbi baixo |
| 20 | 43,6–45,8 s | **marco** (o balde, de baixo) | **v8/v9:** ele procura com os olhos, vira para a fogueira em passos, ajoelha e **pega o balde d'água** pela alça (balde do jogo, cheio, 30 cm) e levanta com ele pendurado. **v11:** a alça do jogo é articulada (vem deitada e sobe na mão), a palma fecha nela, nenhum dedo atravessa o balde. | (na cabeça, v18) "A fogueira... vão me ver." | passos, a água balançando no balde |
| 21 | 45,8–47,7 s | **marco** (na diagonal entre ele e o fogo; fogo em primeiro plano) | **v10:** chega com o balde ao lado do corpo, **abaixa com ele (joelhos dobrados) e ergue jogando** (o corpo do `s_dig` do jogo; uma mão na alça, a outra no fundo); a água sai em massa em arco e cai na fogueira: espirra, sobe vapor e faíscas, o fogo morre e fica a brasa; ele abaixa o balde **vazio**, larga (bate, quica e tomba) e vira para correr. | — | o fôlego, o esforço, o swoosh do balde, a água no fogo, o chiado do vapor, o fogo cala, o balde bate e quica |
| 22 | 47,7–50,5 s | **marco** (a porta, fixo) | Ele **corre** para a cabana no escuro, entra, vira e **fecha a porta** (bate e tranca). **v11:** no embalo: freia, vira e empurra a porta (0,4 s mais rápido). | — | passos correndo, esforço, piso de madeira, a porta range e bate, a tranca, ele encosta na porta |
| 23 | 50,5–57,95 s | **longe**, pela frente, sobe e recua | **Virada:** a porta fechada, a janela barricada, a fogueira **apagada, fumegando**, e hordas de todos os tamanhos e velocidades chegando por todas as trilhas. Preto. | (na cabeça, v13) "Eles não vêm mais." | ofegante lá dentro; coro de gemidos e passos crescendo |

**Zumbis (v4, Bruno 13/12):** nenhum zumbi (nem som de zumbi) antes do helicóptero ir embora; os primeiros aparecem aos poucos, saindo da neblina.

**Som (v4):** cada efeito num grupo com peso fixo de importância — helicóptero −1 dB, personagem −4, zumbi −5, natureza −9, fogo −13 — e um compressor
por grupo que segura o nível; repetição controlada (cada gemido do final é um arquivo diferente, passos e coração em menor número, tom e volume variando).
**Falas (v7):** uma por momento, sem vazio longo e sem repetir: 5 s (espera), 9,6 (esperança), 14,2 (gela), 27,2 (vai embora), 41,6 (entende), 53,15 (fim, v8).
**Balde (v8, Bruno 00:42):** o balde vazio da parede da cabana saiu; o balde do jogo **cheio d'água** (`Bucket_Ground_Fluid`: malha `BucketFull` + `BucketFullWater_New`) fica no chão ao lado da fogueira. Ele apaga o fogo antes de correr (a luz atrai; o acampamento fica no escuro). Saiu "E não foi só ele que ouviu."
**Corpo (v7):** levanta com um pé de cada vez (o outro plantado), agacha sob o rotor, levanta tremendo, a cabeça vira de verdade (antes só a matriz final girava e o vídeo nunca mostrava).
**Corpo (v6):** sem pose agachada no ar (o olhar para o céu e para os lados mexe só tronco e cabeça), levanta com os pés plantados, vira sempre dando passos.
**Legenda (v6):** cada fala no lugar do take — pensamento em negrito itálico maior e com contorno, quente no fogo, fria no medo, sempre no escuro do quadro e longe do rosto.
**v11 (Bruno, 13/12):** falas até 00:30 mantidas; depois, só pensamentos curtos ligados ao take ("Eles ouviram." 41,35 · "O fogo." 43,85 · "Eles não vêm mais." 53,7 (v13; era "Ninguém vem.")), voz real do ElevenLabs desde a v12. Reações sem fala: prende o ar no mato (30,6), respiração tremida no rosto (31,25), engole em seco ao achar o zumbi (36,6), respiração tremendo ao recuar (38,4), esforço ao arrancar (47,4), encosta na porta e ofega lá dentro. 00:37 sem corte: a câmera sai dos olhos e recua em arco. Legenda de cinema (modo `cinema`). Respiração do corpo mais fraca.

**Filtros por take (v12):** fogueira (acampamento) · esperança (o rosto ouve o motor, 9,2) · céu de lua (olha o céu) · vigilância (câmera da cabana, 20,0) · aéreo (olhos do helicóptero, 21,8) · pelos olhos (1ª pessoa, visão de túnel) · tensão (o mato mexe) · ameaça (zumbis, 38,2) · urgência (balde e fogo, 43,6) · fuga (corrida, 47,7) · lua (fim). Legenda: uma linha por vez, palavras no tempo da voz.

**Som (v5):** cada som no tempo certo (o `adelay` corrigido: antes, falas e grupos inteiros adiantavam e o fim ficava mudo); sem pássaros de dia nem batida sem fonte; passos lentos e respiração contida quando ele trava.
O helicóptero é o sobrevoo do jogo (`chopper2.ogg`) como ele é: o próprio arquivo chega, passa e some (nada de envelope ou grave somados).

Publicar só com o ok do Jose (personagem, voz, música `the_inevitable`, capa e textos).
