---
ep: longo-comida
tema: O caminho da comida (vídeo longo 16:9)
responsavel: bruno
status: final
nicho: Horta e plantio
build: B42.22
fatos: [sem-proprio, sem-inteiro, sem-uma, agr-mes-batata, bat-meses, agr-fora-do-mes, bat-agua, agr-chuva, agr-mato-dobro, bat-colheita, agr-mes-ruim-mata, sem-direto, sem-pacote, rep-meses, rep-agua, rep-colheita, sem-paga, sem-apodrece, agr-inverno, comp-podre, comp-tempo, comp-receita, comp-minhoca, comp-planta, pesca-equipamento, pesca-minhoca, pesca-hora-clima, pesca-perto, pesca-chance, pesca-linha, arm-receitas, arm-presas, arm-isca-certa, arm-isca-dura, arm-longe, arm-distancia, arm-isca-some, cog-veneno-chance, cog-nome, cog-herbalista-fontes, cog-tracos-pontos, cog-prato-caveira, anim-cercado-lento, anim-porco-cria, anim-ordenha, aba-tempo, aba-tempo-metade, aba-gancho-fator, aba-chao-menos, aba-faca, cons-receita, cons-abrir, cons-cozido, cons-geladeira, cons-vegetais, cons-sem-fogo, cons-quantidade, cons-aprender, est-congela, cozinha-carne-crua, cozinha-fogo-sem-luz, fogo-fogueira, prato-cozido-fome, cozinha-queimada, prato-queimado-humor, cozinha-panela, prato-variedade, prato-repetido, prato-tempero, cozinha-agua, agua-ferver-recipiente, fome-podre-chance, aba-gancho-receita, aba-nivel-corte, ani-produto, ani-ovo-dia, ani-ovo, ani-fecunda-14, ani-choca-sozinho, ani-ovo-frio, ani-cocho, ani-agua-botao-direito, cocho-podre, ani-fome, cog-cozinhar, cog-fruto-veneno, cog-tipos-iguais, arm-quebra, arm-vivo, arm-barulho, arm-lugar, arm-horario, arm-aprender, pesca-nivel-peso, pesca-margem, pesca-temperatura, pesca-lancar, pesca-tensao-linha, comp-retirar, adubo-dose, agr-mes-tomate, agr-agua-tomate-cenoura, agr-mes-repolho-cenoura, agr-inicio-julho, agr-mes-rabanete]
formato: 1920x1080, câmera livre em 3D, painel lateral, mapa de capítulos em 2D
---

# O caminho da comida

Vídeo longo **novo**, não é compilação dos Shorts: reaproveita só fatos, kit, modelos e lugares. Um mundo só e o mesmo personagem; a roupa muda com o cenário, o tempo e a tarefa.

## Como montar
```
cd projeto
python longo-voz.py      # voz PROVISÓRIA (Qwen/Tygas, local); só para rascunho: não rodar depois do final (sobrescreve a voz real)
python longo-voz-real.py # voz FINAL: corta audio/longo/capNN.mp3 nas falas, grava n900.mp3, tempos e palavras (sem crédito)
python longo-som.py      # trilha, música e sons do jogo, legenda .srt
node pipeline/colisoes.mjs longo-comida.html   # portão: personagem, item na mão e câmera sem atravessar nada
PZ_NVENC=1 python pipeline/render_par.py longo-comida.html out/longo/video.mp4 --audio out/longo/trilha.wav --fps 60 --crf 24   # final a 60 fps; --tudo se mudou luz ou shader
```
Tomadas (uma por fala) em `projeto/longo-comida.js`; falas em `projeto/audio/ns900.json`. Modais (geometria fixa, palavra acesa quando a voz diz) em `projeto/longo-modal.js`.
Mundo 3D em `longo-mundo.js` (mapas da Sandbox), luz, água, céu e acabamento em `longo-look.js`, texturas em `longo-tex.js`, roupa, rotina e câmera em `longo-dir.js`.

## Para publicar no YouTube
- Pôr na descrição o link do jogo (https://projectzomboid.com), pedido pelos termos de vídeo da The Indie Stone.
- Final (25/12, pedido do Bruno): voz do ElevenLabs (Tygas, Eleven v4) em `projeto/audio/longo/`; regerar só com SIM no chat. Os revisores e o `revisar.py`, feitos para os Shorts, não rodaram.
- Capa e textos do post: `projeto/capas/longo-comida/`.

## 0. Abertura

1. No Project Zomboid, um repolho colhido apodrece em quatro dias.
2. O mesmo repolho, dentro do pote certo, só apodrece depois de quatro anos.
3. Entre uma coisa e outra está tudo o que mantém você alimentado.
4. Este é o caminho inteiro da comida: plantar, pescar, armar, colher, criar e guardar.
5. E no fim, tudo se liga num ciclo só.

## 1. A horta

6. Começa pela terra. A batata não precisa de semente: a própria batata vai pro chão.
7. Só tem que estar inteira. Podre, cozida ou queimada não serve.
8. Cada quadrado plantado gasta uma.
9. O mês manda. Batata se planta de fevereiro a abril.
10. O jogo padrão começa em nove de julho. Ou seja: a janela da batata já passou.
11. Para começar agora, olhe o rabanete: colhe em cerca de trinta dias, e julho é um dos melhores meses.
12. No mês errado, quase toda planta ao ar livre fica condenada.
13. Depois é água. Até crescer pela primeira vez, a batata pede nível setenta. Daí em diante, sessenta.
14. A chuva rega o que está lá fora.
15. E arranque o mato: erva daninha no quadrado dobra a perda de saúde da planta.
16. Na colheita, um pé com saúde cinquenta dá três ou quatro batatas. Muito bem cuidado, chega a nove.
17. Já o repolho só nasce da própria semente.
18. Um pacote aberto rende cinco.
19. Os melhores meses dele são março e maio. Julho é aposta ruim.
20. E ele pede mais água: nível oitenta.
21. O tomate se planta de abril a junho, e também quer água alta: setenta.
22. A cenoura vai de fevereiro a julho. Depois do primeiro estágio, pede bem menos água: trinta.
23. Cada pé dá de dois a quatro repolhos. Muito saudável, chega a oito.
24. Quer parar de depender de pacote? Colha alguns pés quando estiverem florescendo.
25. Cada um devolve pelo menos uma semente. Só não espere demais: depois disso, a planta apodrece.
26. E o repolho ainda aguenta o inverno lá fora.
27. E cuidado com o fertilizante: a segunda dose na mesma planta tira saúde, e da terceira em diante ela pode morrer.

## 2. A composteira

28. Horta sempre deixa resto. E resto não é lixo.
29. A composteira pega a comida podre e devolve composto. Esterco também vale.
30. No padrão do jogo, leva duas semanas.
31. Para tirar o composto, leve um saco vazio. Cada saco puxa dez por cento da composteira.
32. Para montar a básica: Carpintaria três, martelo, quatro tábuas e quatro pregos.
33. Agora o truque: deixe duas minhocas frescas lá dentro.
34. Com elas, cada item compostado cria uma minhoca nova. E as duas continuam lá.
35. Só lembre: composteira ao ar livre, no inverno, não cria.
36. E para que tanta minhoca? Para o lago.

## 3. O lago

37. Pescar com vara pede quatro coisas: vara, linha, anzol e isca.
38. Sem anzol, nada morde. Sem isca, só vem lixo.
39. Para lançar, mire nas ondulações da água, clique, e segure o botão para recolher.
40. Quando o peixe puxar, solte linha com o botão direito. Esticou demais, arrebenta. Frouxa demais, ele escapa.
41. No começo, a minhoca é a isca que atrai mais espécies.
42. A hora faz diferença. Das quatro às sete da manhã, e das seis às nove da noite, o peixe morde mais.
43. A temperatura também pesa. O melhor é entre quinze e vinte e nove graus; com frio ou calor forte, a pesca cai.
44. Chuva também ajuda. Neblina e vento forte atrapalham.
45. Não lance aos seus pés: com a boia a menos de três quadrados, cada espera triplica.
46. E fuja da margem: boia perto da beira dobra a espera e corta pela metade a chance de peixe grande.
47. Anzol de verdade rende mais que prego. E prego rende mais que clipe.
48. A linha decide o que arrebenta: barbante arrebenta mais que linha de pesca.
49. E a sua Pesca manda no tamanho: no nível zero, só morde peixe de até um quilo e quatrocentos. No dez, quarenta e cinco quilos.
50. Só que pescar prende você na beira da água. A armadilha, não.

## 4. As armadilhas

51. A armadilha trabalha enquanto você faz outra coisa.
52. A mais simples é a de gravetos: quatro hastes de madeira e um barbante.
53. Ela pega só pássaro. A ratoeira, só camundongo e rato.
54. Para coelho, esquilo e guaxinim: caixa, gaiola ou laço.
55. Sem revista, cada uma abre num nível de Armadilhas: gravetos no dois, gaiola no cinco, laço no seis.
56. Cada bicho só vem com a isca dele. E é aqui que a horta volta.
57. Coelho aceita cenoura, repolho e batata.
58. A cenoura atrai mais. A batata atrai menos, mas dura vinte e oito dias.
59. Para pássaro: minhoca, pão ou inseto. A composteira, de novo.
60. O lugar também manda. Coelho gosta de mata fechada; pássaro, de fazenda.
61. E tem hora: coelho, esquilo e guaxinim só caem das sete da noite às cinco da manhã.
62. Agora o detalhe que engana muita gente: com você perto, ela não pega nada.
63. Caixa, gaiola e laço só capturam com você a oitenta quadrados. Gravetos, a trinta. Ratoeira, a quinze.
64. E a isca pode sumir a qualquer hora, mesmo sem captura.
65. Então arme longe, e passe depois para conferir.
66. Longe e sem captura, ela ainda pode ser destruída, e o material fica no chão.
67. Coelho pode sair vivo. E bicho preso faz barulho, que atrai zumbi se você estiver perto.

## 5. A mata

68. A mata também dá comida. Mas nem tudo que se acha nela é seguro.
69. Com Coleta zero, o achado de cogumelos vem com veneno quatro em cada dez vezes.
70. Subindo a habilidade, o risco cai. No nível dez, é uma em cada dez. Nunca zera.
71. Os sete cogumelos da mata têm o mesmo risco. A aparência não indica nada.
72. Sem conhecimento, ele aparece só como Cogumelo Desconhecido.
73. Quem conhece ervas vê quando é venenoso.
74. Esse conhecimento vem do traço Herbalista, que custa quatro pontos, ou do Sobrevivencialista, que custa oito.
75. Vem também da profissão Guarda Florestal, ou de uma revista: Sobrevivência na Natureza.
76. E cuidado na cozinha: o cogumelo venenoso passa o veneno inteiro para o prato.
77. E cozinhar não tira o veneno.
78. Frutas silvestres seguem a mesma regra. Já o azevinho sai sempre com veneno.

## 6. O curral

79. Quando a horta começa a sobrar, dá para criar.
80. Só que cercado apertado custa caro: abaixo do mínimo, o bicho cresce oito vezes mais devagar.
81. A vaca precisa de oitenta quadrados. Galinha, ovelha e porca, de quarenta.
82. Comida e água vão no cocho, mas nunca as duas no mesmo. Use dois por cercado.
83. Comida podre eles não comem. E sem comida ou água, o animal perde vida até morrer.
84. Leite, só de vaca e de ovelha.
85. Já a porca rende de cinco a dez filhotes por cria.
86. Leite não vem na hora: a vaca precisa emprenhar antes. E sem ordenhar, ela seca.
87. A galinha bota um ovo por dia, mesmo sem galo.
88. Para ter pintinho, precisa de galo. Um cruzamento fecunda os ovos por quatorze dias.
89. O ovo fecundado nem precisa de galinha chocando: em vinte e um dias, nasce o pintinho.
90. Só não guarde na geladeira ligada: em poucos minutos de jogo, o ovo perde a fertilização.

## 7. O abate

91. Na hora da carne, o relógio corre.
92. Passou de doze horas de morto, o corpo rende cada vez menos.
93. Com vinte e seis horas, saem metade dos pedaços, e cada um com metade da carne.
94. O lugar também pesa: no Gancho de Açougueiro saem quase cinco vezes mais partes que no chão.
95. Para montar o gancho: Carpintaria três, martelo, duas tábuas, dois pregos e um Gancho Grande.
96. O nível de Abate decide o corte. No zero, toda a carne sai como Corte Ruim.
97. No chão, além de menos carne, você fica sem o couro.
98. E não esqueça a faca.

## 8. A cozinha

99. Carne na mão não é comida pronta. Crua, ela é perigosa e pode dar Mal-estar.
100. Sem luz, fogueira, lareira e churrasqueira ainda cozinham.
101. A fogueira se faz com três pedras, pelo Menu de Construção.
102. E vale a pena: comida cozida mata trinta por cento mais fome que a mesma comida crua.
103. Mas tire na hora. Queimada, ela mata só um terço da fome, e ainda dá tristeza e tédio.
104. O melhor aproveitamento é o Ensopado: panela com água, e até seis ingredientes.
105. Varie: cada ingrediente diferente tira cinco de tristeza.
106. Repetir o mesmo faz o contrário: do terceiro igual em diante, a tristeza volta.
107. E o tempero não ocupa vaga. O Sal entra além dos seis, e ainda tira tristeza e tédio.
108. Água contaminada também vai ao fogo: ferva numa panela antes de beber.
109. E comida podre é risco: quanto mais dias passados, maior a chance de intoxicar.

## 9. A despensa

110. Agora você tem comida demais. E ela tem pressa.
111. O repolho cru apodrece em quatro dias. O tomate, em doze. A batata aguenta duzentos e oitenta.
112. A geladeira ligada multiplica o prazo por cinco. Mas precisa de energia.
113. No freezer ligado, o que pode congelar congela em quatro horas, e para de envelhecer.
114. O pote de conserva não precisa.
115. Vai o pote, a tampa, os vegetais, vinagre, sal e meio litro de água.
116. Precisa de faca ou cutelo, que não são consumidos.
117. Cada pote pede uma quantidade: dois repolhos, três batatas, quatro tomates ou cinco cenouras.
118. E a receita precisa ser aprendida: por revista, profissão, traço, ou com Culinária oito.
119. Cozido, o pote fica fresco por dois anos, e só apodrece depois de quatro.
120. Sem cozinhar, o pote fechado dura bem menos: trinta dias fresco, e apodrece em sessenta.
121. Fechado não dá para comer. Abriu, são dois dias fresco e quatro até apodrecer.
122. Então abra um por vez. O pote volta para a próxima leva.

## 10. O ciclo

123. Agora olhe o caminho inteiro de uma vez.
124. A horta alimenta você, e também a armadilha.
125. O que apodrece vai para a composteira.
126. A composteira devolve composto para a horta, e minhoca para o anzol e para o pássaro.
127. O composto adianta o crescimento, uma vez por planta.
128. O que sobra vai para o pote, e espera o inverno.
129. Nada disso resolve no dia em que a fome chega. Comece antes dela.

