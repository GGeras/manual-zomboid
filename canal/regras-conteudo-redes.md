# Regras de conteúdo e redes (25/12/2026)

Base: relatórios das 3 redes de 25/12 e decisões do Bruno no mesmo dia; antes, análise de 26/11 e decisões do Jose (texto antigo em `versoes/canal-2026-12-25/`).
Ler ANTES de roteiro, capa, `instrucoes.txt`, ideias e publicação. Não reabrir os relatórios: os números estão aqui.

- **REGRA** = obrigatório.
- **INDICATIVO** = sinal dos dados, não é certeza. Serve para escolher e priorizar, não para vetar sozinho.

## 1. Redes — REGRA (Bruno, 25/12; EP67 em diante)
- **YouTube e TikTok são as principais** (monetização, §5). O Instagram continua, com o mesmo vídeo e a mesma capa.
- O vídeo é um só. **Título, legenda, hashtags e pedido são de cada rede.** Campos em `post.redes` e `post.youtube` do ep.json (`canal/modelo-descricoes.md`); o `post.py` barra o final sem eles.
- Na voz há **um pedido só**, o convite (`canal/roteiro.md` §3b). O resto vai no texto da rede.

| | YouTube Shorts | TikTok | Instagram Reels |
|---|---|---|---|
| Objetivo | inscrito e horas no vídeo longo | seguidor e tempo assistido | envio por direct |
| 1ª linha | título de até 70 caracteres, tema primeiro, com "Project Zomboid" e "(B42)" | "Project Zomboid: [problema que o vídeo resolve]" | "Project Zomboid" + o tema, até 125 caracteres |
| Corpo | resumo, pontos, pergunta, "no próximo, …" | só a pergunta; até 150 caracteres no total | pontos ▪, envio específico, pergunta, "no próximo, …" |
| Pedido | inscrição, com o próximo vídeo | comentar | "Manda pra quem [situação deste vídeo]" |
| Hashtags (§7) | #projectzomboid #projectzomboidbrasil + 1 a 3 do tema | 5: #projectzomboid #projectzomboidbrasil #zomboidbr + 2 do tema | 5: igual ao TikTok |
| Nunca | título com mais de 70, lista de tags na descrição, #shorts | #shorts, #gamerbr, site na legenda (fica na bio) | mais de 5 hashtags, #gamerbr, #survivalgame, "manda pra quem joga com você" |
| Depois de postar | fixar a pergunta; vídeo relacionado = o longo do tema, ou o anterior da série; pôr na playlist | fixar a pergunta; pôr na playlist; responder o melhor comentário **com vídeo** | fixar a pergunta; responder no mesmo dia; repostar no story |

- **Site no TikTok só na bio:** teste em 10 vídeos (EP67 a EP76). Com o site na legenda a mediana foi 670; sem, 852. Os com site eram mais novos, então não prova causa.
- **Playlists por série** no YouTube e no TikTok: Fazenda, Comida, Horta, Base, Equipamento.
- **Fixados do Instagram:** repolho, couro e horta (hoje um deles não traz seguidor).
- `instrucoes.txt` traz um bloco por rede com esses textos, mais o "Depois de postar", e mais nada.
- EP ≤ 66 seguem o modelo antigo (Instagram principal, 5 a 8 hashtags): não refazer.

## 2. Gancho, formato e duração — REGRA
- Gancho = **surpresa/contradição** ("a culpa não é dos zumbis", "arranhão quase nunca vira zumbi") ou **perda concreta** ("sua horta vai morrer", "se descuidar, eles morrem"). Fato de `info-validada/`.
- **Próprio do vídeo**, no quadro 0, sem abertura, testado contra outros candidatos (EP ≥ 67).
- Proibido no gancho, título ou capa: "5 regras", "5 coisas", "aperta X e…" (lista ou instrução).
- Gancho no roteiro, convite, estrutura, duração e pausas do vídeo: **`canal/roteiro.md`** §2–§4 (um número só).

## 3. Horários — REGRA
- **Mesmo horário nas 3 redes**: **12h** e **18h30** (Brasília). Nunca entre 0h e 8h.
- O horário pesa pouco: no Instagram a mediana vai de 2.334 (antes das 12h) a 3.164 (depois das 21h, só 5 vídeos). Pico do TikTok: 12h e 18h–19h. Não gastar teste com isso.

## 4. Temas — INDICATIVO (não é certeza)
**As 3 redes, 25/12** (69 Reels, 69 TikToks, 59 Shorts)
- **Vencem nas três:** animais de fazenda, comida e conserva, abate e couro. Horta vai muito bem no Instagram e converte no YouTube; no TikTok o mesmo vídeo fez 417.
- **YouTube:** mochila 19,2 mil; animais 16,9 mil; sono 9,2 mil; cozinhar 8,1 mil; arma corpo a corpo 8,0 mil. Inscritos por mil views: couro 6,5; livros 5,1; agricultura 4,5; abate 4,3 (a média do canal é 3).
- **TikTok:** pote 5,9 mil; um tiro num zumbi 5,2 mil; galinheiro 4,7 mil; esquartejar no chão 4,5 mil. Mediana por tema: animais 1.675; base 1.236; comida 973; saúde 859; listas 750; habilidades 625; curta 3D 537.
- **Instagram:** repolho 18,9 mil; couro 15,3 mil; horta 14,9 mil; animais 8,9 mil.
- **Padrão:** erro comum + consequência concreta num objeto do dia a dia.
- **Queda desde 8/12:** Instagram de 15,1 para 7,4 envios e de 7,3 para 2,6 seguidores por mil views; TikTok sem vídeo acima de 900 views entre 18 e 24/12 (os mais novos ainda podem subir).
- **Curto ganha do longo no mesmo tema:** esquartejar em 56 s fez 4.477 no TikTok; em 2 min 14, 1.203.
- **Pedido do público:** galinha que não dá pintinho (TikTok); coelhos (YouTube).

**YouTube × TikTok, últimos 29 dias (medido em 29/12)** — Windsor: YouTube analytics (mediana de 45 vídeos de dezembro) e TikTok orgânico (48 vídeos). As medições das duas redes não são idênticas; vídeo recente tem menos tempo de views.

| | YouTube | TikTok |
|---|---|---|
| views (mediana) | 3.235 | 1.024 |
| % assistido (mediana) | 74% | 21% |
| novos inscritos ou seguidores por mil views | 2,3 | 8,4 |

- **Comparativo "qual a melhor" (YouTube):** arma corpo a corpo 8,2 mil; roupa contra mordida 7,7 mil.
- **Conserva e abate** fortes nas duas; conserva no TikTok: 6,5 mil views e 157 seguidores. Mesmo assunto nas duas redes: correlação 0,56 (38 pares).
- **Curta 3D:** poucas views e menos tempo assistido nas duas.
- **Origem:** YouTube início/inscrições 55%, Shorts 30%, canal 7%, busca 5% (86% das views de não inscritos). TikTok For You 88%, perfil 7%, busca 2%.
- **Vídeo longo** (fome): 7,8 inscritos por mil, cerca de 3 vezes os Shorts (um vídeo só).
- **TikTok abaixo de 55 s:** 11 seguidores por mil, contra 5 a 7 acima de 70 s. É indício (os curtos se concentram em outro período); testar 30 a 55 s sem mudar o YouTube, que pede mais de 1 minuto (§5).
- **TikTok em queda:** mediana de 1.468 (1 a 8/12) para 831 (24 a 29/12, ainda subindo).

**Regras de escolha**
- Pelo menos 2 de cada 3 posts no pilar **sistemas de produção da B42** (horta, conservas, animais, abate, pesca, armadilhas, couro, sementes).
- **Curta 3D de história: no máximo 1 por mês** (2 envios por mil views contra 12 da média). Listas e narrativa de run: cortadas.
- Tema campeão volta com **outro problema**, uns 7 dias depois; a informação já dita não se repete. No dia seguinte não funciona (gancho de açougueiro 12.961 → couro no chão 2.483).
- Fracos: gerador, água, carro, furtividade, distensão, comida que estraga sem um item concreto.
- Público: 94% a 96% Brasil; 25–34 anos é a maior faixa nas três.

## 5. Monetização — REGRA de rumo (Bruno, 25/12)
| rede | exigência | hoje (25/12) |
|---|---|---|
| YouTube até 31/01/2027 | 1.000 inscritos e 4.000 horas em 12 meses, **ou** 10 milhões de views de Shorts em 90 dias | 837 inscritos; 224 mil views em 28 dias |
| YouTube a partir de 01/02/2027 (canal novo no programa) | 8.000 horas em 12 meses, ou 20 milhões de views de Shorts em 90 dias | — |
| TikTok (recompensas) | 10 mil seguidores, 100 mil views em 30 dias, vídeo com mais de 1 minuto | 847 seguidores; 108,5 mil views em 60 dias |

Fontes: blog.youtube (10/08/2026), support.google.com/youtube/answer/72851, newsroom.tiktok.com (03/2024, conferir no app).
- **Hora assistida no feed de Shorts não conta** para as horas do YouTube. Pelos Shorts seriam precisas cerca de 14 vezes as views de hoje. **O caminho do YouTube é o vídeo longo 16:9**; o Short leva até ele pelo vídeo relacionado.
- **Todo vídeo pronto passa de 1 minuto** (62 a 75 s de voz), sem marca-d'água de outra rede.
- Original sempre: cena, voz e texto do canal.

## 6. Meta e medição — REGRA
- Medir cada vídeo **aos 7 dias**, nas 3 redes, por **mil views**: seguidores e envios; e, no YouTube e no TikTok, % que ficou e tempo médio.
- Metas até o EP76:

| | hoje | meta |
|---|---|---|
| Instagram | 2,6 seguidores e 7,4 envios por mil | 7 e 14 |
| YouTube | 3 inscritos por mil; 73% ficaram | 5 por mil; 78% |
| TikTok | mediana 848; maioria sai aos 2 s | mediana 1.500; média acima de 14 s |

- EP67 a EP69 são o **teste do formato novo** (sem abertura, gancho próprio, convite). Mudam várias partes de uma vez: o resultado julga o conjunto, não cada parte. Comparar com EP58 a EP66.
- Atualizar só as seções 4 a 7 a cada relatório. Roteiro, capa e publicação leem só este doc.

## 7. Hashtags — REGRA (Bruno, 25/12: "público nichado, as melhores do público pequeno"; EP67 em diante e vídeo longo)
- **Âncora:** `#projectzomboid`. **Nicho (pode entrar):** 300 a 20 mil vídeos, 50 canais ou mais e 70% ou mais da 1ª página com vídeo de jogo.
- **Nunca** palavra do mundo real (`#horta`, `#comida`, `#pesca`, `#animais`, `#sobrevivencia`…): a 1ª página quase não tem jogo. O tema vai no título, na 1ª linha e nas tags.
- TikTok e Instagram: volume **não medido** (sem login não aparece). Os números do YouTube servem só de indício. Limite de 5 nas duas redes (imprensa, 2025; o TikTok não anunciou).
- YouTube mostra até 3 acima do título; com mais de 60, ignora todas (support.google.com/youtube/answer/6390658). `#shorts` sai: vertical de até 3 min já é Short (answer/15424877).
- Remedir a cada relatório. O `post.py` soma as fixas, põe nicho antes e avisa quando vem palavra do mundo real.

| rede | conjunto | total |
|---|---|---|
| YouTube longo | #projectzomboid #projectzomboidbrasil #projectzomboidbuild42 + a 1ª do tema | 4 |
| YouTube Shorts | #projectzomboid #projectzomboidbrasil + 1 a 3 do tema | 3 a 5 |
| TikTok e Instagram Reels | #projectzomboid #projectzomboidbrasil #zomboidbr + 2 do tema | 5 |

| tema (no ep.json, sem #) | 1ª | 2ª |
|---|---|---|
| horta | jogosdefazenda | projectzomboidbuild42 |
| comida | jogosdesobrevivencia | projectzomboidbuild42 |
| pesca | jogodepesca | projectzomboidbuild42 |
| armadilha | jogosdesobrevivencia | projectzomboidbuild42 |
| animais | jogosdefazenda | jogosdesobrevivencia |
| base | projectzomboidbase | projectzomboidbuild42 |
| equipamento | jogosdesobrevivencia | projectzomboidbuild42 |
| saúde | jogosdesobrevivencia | projectzomboidbuild42 |
| combate | jogodezumbi | projectzomboidbuild42 |

**Medido em 25/12/2026**, em `youtube.com/hashtag/<tag>`. "Jogo" = títulos de jogo na 1ª página carregada (amostra pequena).

| hashtag | vídeos | canais | jogo | uso |
|---|---|---|---|---|
| projectzomboid | 332 mil | 34 mil | 35/35 | âncora |
| projectzomboidbuild42 | 6,2 mil | 704 | 36/36 | longo e tema |
| projectzomboidbrasil | 4,5 mil | 486 | 9/9 | fixa |
| zomboidbr | 2,9 mil | 235 | 6/7 | fixa (TikTok, Reels) |
| jogosdesobrevivencia | 15 mil | 2,5 mil | 7/7 | tema |
| jogodezumbi | 5,8 mil | 1,4 mil | 7/7 | combate |
| jogosdefazenda | 2,8 mil | 588 | 18/19 | horta, animais |
| jogodepesca | 1,3 mil | 630 | 11/13 | pesca |
| projectzomboidbase | 365 | 56 | 33/33 | base |
| projectzomboidptbr / projectzomboidb42 | 3 mil / 1,7 mil | 209 / 230 | 23/24 / 29/29 | reserva |
| jogodesobrevivencia / zomboidbrasil | 11 mil / 606 | 2,1 mil / 102 | 7/8 / 36/36 | reserva |
| projectzomboidbr | 1,1 mil | 99 | 6/6 | saiu: 4 vezes menor que "brasil" |
| zomboid / build42 | 62 mil / 24 mil | 8,9 mil / 1,9 mil | 22/22 / 19/19 | não: acima de 20 mil |
| pzbrasil / projectzomboiddicas | 673 / 214 | 29 / 34 | 34/36 / 15/16 | não: poucos canais |
| pzbr / pzdicas | 105 / menos de 100 | 10 / — | — | não: ninguém procura |
| dicasdejogos / gamerbr / survivalgame | 50 mil / 130 mil / 1 mi | 9,7 mil / 18 mil / 180 mil | — | não: genéricas |
| sobrevivencia / horta / fazenda | 138 mil / 125 mil / 726 mil | 36 mil / 22 mil / 84 mil | 0/18 / 0/13 / 0/14 | não: mundo real |
| comida / pesca / animais | 2,3 mi / 1,5 mi / 1,1 mi | 483 mil / 150 mil / 199 mil | 0/32 / 0/17 / 1/11 | não: mundo real |
| conserva / armadilha / coelho / galinha | 5,2 mil / 13 mil / 67 mil / 168 mil | 2,9 mil / 5,9 mil / 24 mil / 36 mil | 0/36 / 1/26 / 0/9 / 0/13 | não: mundo real |
