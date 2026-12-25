---
ep: longo-comida
tema: O caminho da comida (vídeo longo 16:9)
responsavel: bruno
status: rascunho
nicho: Horta e plantio
build: B42.22
fatos: [sem-proprio, sem-inteiro, sem-uma, agr-mes-batata, bat-meses, agr-fora-do-mes, bat-agua, agr-chuva, agr-mato-dobro, bat-colheita, agr-mes-ruim-mata, sem-direto, sem-pacote, rep-meses, rep-agua, rep-colheita, sem-paga, sem-apodrece, agr-inverno, comp-podre, comp-tempo, comp-receita, comp-minhoca, comp-planta, pesca-equipamento, pesca-minhoca, pesca-hora-clima, pesca-perto, pesca-chance, pesca-linha, arm-receitas, arm-presas, arm-isca-certa, arm-isca-dura, arm-longe, arm-distancia, arm-isca-some, cog-veneno-chance, cog-nome, cog-herbalista-fontes, cog-tracos-pontos, cog-prato-caveira, anim-cercado-lento, anim-porco-cria, anim-ordenha, aba-tempo, aba-tempo-metade, aba-gancho-fator, aba-chao-menos, aba-faca, cons-receita, cons-abrir, cons-cozido, cons-geladeira, cons-vegetais]
formato: 1920x1080, câmera livre em 3D, painel lateral, mapa de capítulos em 2D
---

# O caminho da comida

Vídeo longo **novo**, não é compilação dos Shorts: reaproveita só fatos, kit, modelos e lugares. Um mundo só, o mesmo personagem e a mesma roupa do começo ao fim.

## Como montar
```
cd projeto
python longo-voz.py      # voz provisória (Qwen/Tygas, local), um capítulo por vez
python longo-som.py      # trilha, música e sons do jogo, legenda .srt
python pipeline/render_par.py longo-comida.html out/longo/video.mp4 --audio out/longo/trilha.wav
```
Tomadas (uma por fala) em `projeto/longo-comida.js`; falas em `projeto/audio/ns900.json`.

## Para publicar no YouTube
- Pôr na descrição o link do jogo (https://projectzomboid.com), pedido pelos termos de vídeo da The Indie Stone.
- Voz do rascunho é a provisória; a voz real (ElevenLabs) só com SIM no chat.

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
10. No mês errado, quase toda planta ao ar livre fica condenada.
11. Depois é água. Até crescer pela primeira vez, a batata pede nível setenta. Daí em diante, sessenta.
12. A chuva rega o que está lá fora.
13. E arranque o mato: erva daninha no quadrado dobra a perda de saúde da planta.
14. Na colheita, um pé com saúde cinquenta dá três ou quatro batatas. Muito bem cuidado, chega a nove.
15. Já o repolho só nasce da própria semente.
16. Um pacote aberto rende cinco.
17. Os melhores meses dele são março e maio. Julho é aposta ruim.
18. E ele pede mais água: nível oitenta.
19. Cada pé dá de dois a quatro repolhos. Muito saudável, chega a oito.
20. Quer parar de depender de pacote? Colha alguns pés quando estiverem florescendo.
21. Cada um devolve pelo menos uma semente. Só não espere demais: depois disso, a planta apodrece.
22. E o repolho ainda aguenta o inverno lá fora.

## 2. A composteira

23. Horta sempre deixa resto. E resto não é lixo.
24. A composteira pega a comida podre e devolve composto. Esterco também vale.
25. No padrão do jogo, leva duas semanas.
26. Para montar a básica: Carpintaria três, martelo, quatro tábuas e quatro pregos.
27. Agora o truque: deixe duas minhocas frescas lá dentro.
28. Com elas, cada item compostado cria uma minhoca nova. E as duas continuam lá.
29. Só lembre: composteira ao ar livre, no inverno, não cria.
30. E para que tanta minhoca? Para o lago.

## 3. O lago

31. Pescar com vara pede quatro coisas: vara, linha, anzol e isca.
32. Sem anzol, nada morde. Sem isca, só vem lixo.
33. No começo, a minhoca é a isca que atrai mais espécies.
34. A hora faz diferença. Das quatro às sete da manhã, e das seis às nove da noite, o peixe morde mais.
35. Chuva também ajuda. Neblina e vento forte atrapalham.
36. Não lance aos seus pés: com a boia a menos de três quadrados, cada espera triplica.
37. Anzol de verdade rende mais que prego. E prego rende mais que clipe.
38. A linha decide o que arrebenta: barbante arrebenta mais que linha de pesca.
39. Só que pescar prende você na beira da água. A armadilha, não.

## 4. As armadilhas

40. A armadilha trabalha enquanto você faz outra coisa.
41. A mais simples é a de gravetos: quatro hastes de madeira e um barbante.
42. Ela pega só pássaro. A ratoeira, só camundongo e rato.
43. Para coelho, esquilo e guaxinim: caixa, gaiola ou laço.
44. Cada bicho só vem com a isca dele. E é aqui que a horta volta.
45. Coelho aceita cenoura, repolho e batata.
46. A cenoura atrai mais. A batata atrai menos, mas dura vinte e oito dias.
47. Para pássaro: minhoca, pão ou inseto. A composteira, de novo.
48. Agora o detalhe que engana muita gente: com você perto, ela não pega nada.
49. Caixa, gaiola e laço só capturam com você a oitenta quadrados. Gravetos, a trinta. Ratoeira, a quinze.
50. E a isca pode sumir a qualquer hora, mesmo sem captura.
51. Então arme longe, e passe depois para conferir.

## 5. A mata

52. A mata também dá comida. Mas nem tudo que se acha nela é seguro.
53. Com Coleta zero, o achado de cogumelos vem com veneno quatro em cada dez vezes.
54. Subindo a habilidade, o risco cai. No nível dez, é uma em cada dez. Nunca zera.
55. Sem conhecimento, ele aparece só como Cogumelo Desconhecido.
56. Quem conhece ervas vê quando é venenoso.
57. Esse conhecimento vem do traço Herbalista, que custa quatro pontos, ou do Sobrevivencialista, que custa oito.
58. Vem também da profissão Guarda Florestal, ou de uma revista: Sobrevivência na Natureza.
59. E cuidado na cozinha: o cogumelo venenoso passa o veneno inteiro para o prato.

## 6. O curral

60. Quando a horta começa a sobrar, dá para criar.
61. Só que cercado apertado custa caro: abaixo do mínimo, o bicho cresce oito vezes mais devagar.
62. A vaca precisa de oitenta quadrados. Galinha, ovelha e porca, de quarenta.
63. Leite, só de vaca e de ovelha.
64. Já a porca rende de cinco a dez filhotes por cria.

## 7. O abate

65. Na hora da carne, o relógio corre.
66. Passou de doze horas de morto, o corpo rende cada vez menos.
67. Com vinte e seis horas, saem metade dos pedaços, e cada um com metade da carne.
68. O lugar também pesa: no Gancho de Açougueiro saem quase cinco vezes mais partes que no chão.
69. No chão, além de menos carne, você fica sem o couro.
70. E não esqueça a faca.

## 8. A despensa

71. Agora você tem comida demais. E ela tem pressa.
72. O repolho cru apodrece em quatro dias. O tomate, em doze. A batata aguenta duzentos e oitenta.
73. A geladeira ligada multiplica o prazo por cinco. Mas precisa de energia.
74. O pote de conserva não precisa.
75. Vai o pote, a tampa, os vegetais, vinagre, sal e meio litro de água.
76. Precisa de faca ou cutelo, que não são consumidos.
77. Cozido, o pote fica fresco por dois anos, e só apodrece depois de quatro.
78. Fechado não dá para comer. Abriu, são dois dias fresco e quatro até apodrecer.
79. Então abra um por vez. O pote volta para a próxima leva.

## 9. O ciclo

80. Agora olhe o caminho inteiro de uma vez.
81. A horta alimenta você, e também a armadilha.
82. O que apodrece vai para a composteira.
83. A composteira devolve composto para a horta, e minhoca para o anzol e para o pássaro.
84. O composto adianta o crescimento, uma vez por planta.
85. O que sobra vai para o pote, e espera o inverno.
86. Nada disso resolve no dia em que a fome chega. Comece antes dela.
