# Vídeo longo 16:9: retenção e modal dinâmica (LR, LM)

Prioridade nº 1 do vídeo longo. Tirado de "O caminho da comida" (25/12, 10:24), o padrão aprovado pelo dono.
A modal já está pronta: `projeto/longo/modal.js` (desenho), `motor.js` (quando entra), `longo.css`. Vídeo novo usa, não refaz.
Não se repete aqui: cena e direção (`cena-camera-ambiente.md`), gancho e pontes entre capítulos (`roteiro-e-historia.md` LH3 a LH12), dado do jogo (`CLAUDE.md` 1).
Portão: `python ferramentas/retencao_longo.py <final.mp4> --srt <legendas.srt> [--eventos eventos.json]`. ERRO = pior que o entregue. AVISO = meta a superar.
Prioridade: P0 não publica sem; P1 é a meta de cada vídeo; P2 é acabamento e processo. O entregue passa: 0 ERRO, 66 AVISO (74 com os eventos da página).

## Ficha de dados (`longo-<id>.fichas.js`, `longo/ficha.js`; 30/12)
Klistro: "implemente a modal nas explicações, com dados/números de forma dinâmica". Em todo longo novo a ficha substitui o painel (`padrao-saque.md` LQ9); no `saque` só o capítulo 0 usa letreiro.
- Uma ficha por assunto, 600 px em 56,56 (desce 46 px com a barra de cinema); fica até a próxima do capítulo.
- Selos (`longo-<id>.selos.js`, `longo/selos.js`): 1 a 3 em cima à direita, 4 ou mais na fileira de baixo; aviso que já está na tela como moodle não repete (LM19).
- Cada linha entra na palavra dita (`diz`); `diz2` revela o segundo valor; as anteriores apagam, a atual fica acesa; número conta até o valor.
- Tipos: `barra`, `duplo`, `marca`, `par`, `chips`, `grade`, `zumbis`, `nota`; efeitos `metade` e `foco`. Todo dado com id de `info-validada/` no comentário.
- Meta: linha nova ou destaque a cada 9 s no máximo (LM10); número grande e ficha não competem (LM13); a câmera tira o personagem de trás da ficha (LM08).
- O portão lê a ficha pelo `eventos.json` (`estilo: 'texto'`; sem `--eventos` não mede). LM01 a LM03, LM06 e LM09 são do painel antigo e não se aplicam.

## P0: a modal dinâmica
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LM01 | Painel fixo em x 44, y 44, 512 px de largura (640 com zoom .8; termina em y≈640; 27/12, Klistro: tomava 1/3 da tela), igual em todo capítulo. Número grande a 56 px da base, centrado na área livre (x≈1238 com painel, 960 sem). | painel reconhecido no lugar | portão: retencao_longo.py | Bruno 25/12: "harmonia no posicionamento dos elementos, padronização" |
| LM02 | De cima para baixo: selo 78 px, "CAPÍTULO N" 22 px, título 44 px, chip N/M; filete; cartão de 318 px; 3 linhas de histórico de 68 px; barra do capítulo. Nada muda de tamanho. | mesma caixa em todo quadro com painel | revisor: revisor-retencao | idem |
| LM03 | Cartão: faixa de 42 px (símbolo, palavra, equalizador); ícone de 84 px em palco de 140 (raios, brilho, anel de tempo); rótulo 22 px mono; valor 43 px (37 acima de 22 letras, 31 acima de 34); faixa de detalhe de 72 px. | folha de quadros | revisor: revisor-retencao | vídeo 1 |
| LM04 | Cor é categoria, sempre com palavra e símbolo: verde BOM ✓, vermelho CUIDADO ✕, âmbar ATENÇÃO !, bege ou azul ANOTE i. Pinta também borda, filete e chip. | portão lê a cor da faixa; sentido no olho | revisor: revisor-retencao | padrão `H.modal` dos Shorts |
| LM05 | Ícone do jogo. O detalhe só desenha o próprio valor: meses, %, fração, "Água N" (barra), até 8 contáveis (ícones), mais de 8 dias, anos, horas ou quadrados (marcas, até 40); sem número, a onda da voz. | console sem "sem ícone"; nenhum dado a mais | revisor: revisor-retencao | `CLAUDE.md` 1 e 14 |
| LM06 | O painel entra na 1ª dica do capítulo (mola de 0,55 s), sai 0,4 s antes do fim e some nas páginas 2D. Cartão novo: mola de 0,42 s e varredura de luz; o anterior desce para o histórico em 0,4 s. Número grande: mola de 0,5 s e sai no fim da fala. | ver as entradas | manual | vídeo 1 |
| LM07 | A dica entra na palavra dita: 0,18 s antes da palavra-chave do valor (ou do rótulo); número grande 0,2 s antes. Sem palavra, no momento marcado na tomada. Mínimo de 0,5 s entre dicas. Número grande só com número que a voz diz. | ver com o áudio e o SRT | revisor: revisor-retencao | Bruno 25/12: "sincronizada com o contexto" |
| LM08 | Nunca tampar: o painel não cobre personagem nem assunto (a câmera desloca 248 px, LC9). O número grande só cobre das pernas para baixo. | modal sobre o corpo: até 2% (AVISO), mais de 8% ERRO (`eventos.json`, `longo/eventos.mjs`) | portão: retencao_longo.py | Bruno 25/12: "harmonia" |
| LM09 | Viva do começo ao fim: equalizador e brilho seguem a voz; anel e pedaço do capítulo enchem; ícone flutua; cada palavra do valor acende quando é dita; número salta. Tudo função do tempo, sem animação CSS. | 2 quadros a 0,5 s: o cartão mudou | revisor: revisor-retencao | Bruno 25/12: "dinâmica/reativa durante todo seu momento de exibição" |
| LM10 | Mesmo destaque no painel por até 9 s; passou, vira 2 dicas. | meta 9 s, ERRO 15 s | portão: retencao_longo.py | entregue 14,5 s (03:09) |

## P0: retenção que reprova
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LR01 | 1ª modal até 3 s. Quadro 0 sem preto. Voz começa até 0,4 s. | meta 3 s, ERRO 5 s | portão: retencao_longo.py | entregue 3,1 s; `CLAUDE.md` 11 |
| LR02 | Nos primeiros 30 s, no máximo 8 s sem cartão nem número grande. | meta 8 s, ERRO 19 s | portão: retencao_longo.py | pior trecho do entregue: 18,1 s (00:09) |
| LR05 | Informação nova na tela (cartão, número ou página) a cada 6 s. | meta 6 s, ERRO 10 s, fora das páginas | portão: retencao_longo.py | entregue: média 3,3 s, pior 9,0 s; Bruno 25/12: "absorver a informação do vídeo mais detalhada/animada" |
| LR06 | Modal ou página em 90% do tempo ou mais; nunca 8 s sem nenhuma. | 90% (ERRO 85%); 8 s (ERRO 12 s) | portão: retencao_longo.py | entregue 91% e 8,2 s |
| LR07 | O plano troca em até 4 s; média até 3,5 s (direção: LC2). | meta 4 e 3 s; ERRO 6 e 3,5 s (LQ8) | portão: retencao_longo.py | entregue: máximo 4,3 s, média 2,8 s; Bruno 25/12: "maior variação de ângulos". O kit divide sozinho plano acima de 5,3 s (`longo/dir.js`) |

## P1: meta de cada vídeo
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LR03 | Nos 30 s, nenhum plano passa de 4 s. | ERRO 6 s | portão: retencao_longo.py | LC2 |
| LR04 | Nos 30 s, 8 novidades de informação ou mais. | meta 8, ERRO menos de 5 | portão: retencao_longo.py | entregue 7 |
| LR08 | Imagem nunca quase parada por mais de 1 s, páginas inclusive. | ERRO 2,5 s | portão: retencao_longo.py | Bruno 25/12: "vídeo vivo como se cada segundo fosse um segundo da vida real"; entregue 1,7 s |
| LR09 | Página 2D até 8 s seguidos; fecho longo volta ao mundo no meio. | ERRO 24 s | portão: retencao_longo.py | entregue 20,8 s (09:55) |
| LR10 | Depois da página de capítulo, 1ª modal (painel ou número) em até 5 s. | ERRO 12 s | portão: retencao_longo.py | entregue 4,8 s |
| LM18 | Depois da página de capítulo, o painel em até 5 s. | ERRO 20 s | portão: retencao_longo.py | entregue 15,2 s na mata (05:29) |
| LM19 | Item, traço, profissão e aviso citados aparecem com o ícone do jogo grande, na palavra dita. | folha de quadros | revisor: revisor-retencao | saque v13 (Klistro) |
| LR11 | Voz sem buraco maior que 2,2 s (respiros: LH15). | com `--srt`; ERRO 3 s | portão: retencao_longo.py | entregue até 1,8 s |
| LR12 | A cabeça do personagem nunca sai do quadro (LC8). | `--eventos` ou folha | revisor: revisor-retencao | entregue: 01:12 sem cabeça |
| LR13 | Personagem não fica na mesma ação e no mesmo lugar por mais de 4 s (LP3). | `--eventos` ou folha | revisor: revisor-retencao | Bruno 25/12: "evitando ao máximo de deixar o personagem parado" |
| LR14 | Não acabar no vazio: convite do próximo vídeo com modal até o fim, com os últimos 5 a 20 s livres para a tela final (LH12). | meta de cauda 6 s, ERRO 20 s | portão: retencao_longo.py | entregue: 7,8 s sem convite; YouTube Help |
| LR16 | Os dois números do gancho entram como número grande antes de 10 s (LH3). | tempos das duas entradas | revisor: revisor-retencao | vídeo 1: "4 dias" 00:03, "4 anos" 00:08 |
| LR17 | O que título e miniatura prometem aparece na tela nos 30 s. | comparar com o LT | revisor: revisor-retencao | indicativo do YouTube Help |
| LM11 | Cartão fica 1,2 s ou mais; dicas em rajada viram uma lista. | AVISO | portão: retencao_longo.py | entregue: 15 trocas rápidas |
| LM12 | Número grande fica 1,6 s ou mais. | ERRO 0,8 s | portão: retencao_longo.py | entregue 1,2 s |
| LM13 | Um foco por vez: com número grande no ar, o painel não destaca outro assunto. | cartão com mais de 2 s e sem troca | portão: retencao_longo.py | entregue: 9 vezes |

## P2: acabamento e processo
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LM14 | Texto curto: valor até 34 letras (teto 40), rótulo até 28. | contar antes de montar | revisor: revisor-retencao | entregue: 2 de 146 valores acima de 34 |
| LM15 | Histórico e progresso sempre à vista: 3 vagas (pontilhadas quando vazias), chip N/M que pula na troca, um pedaço por dica na cor dela. | folha de quadros | revisor: revisor-retencao | vídeo 1 |
| LM16 | Número grande: um por vez, valor 90 px, legenda 26 px, ícone 92 px em palco de 156, barra de 2,6 s. | folha de quadros | revisor: revisor-retencao | vídeo 1: 22 números |
| LM17 | O número que salta não encosta na palavra vizinha nem na borda. | quadro 0,45 s depois da entrada | revisor: revisor-retencao | visto: 06:30 "40quadrados", 02:16 "2 SEMANAS"; corrigido no kit (`modal.js`) |
| LR15 | Todo capítulo abre com o mapa (3,2 s; 2,2 s com `R.mapaDur`): onde estamos e o que falta. | 1 página por capítulo | manual | vídeo 1: 9 páginas |
| LR18 | 48 h depois de publicar, ver no Studio a retenção aos 30 s, os picos e as quedas. Cada queda com mm:ss vira achado em `canal/revisoes-registro.md`. | linha no registro | manual | indicativo do YouTube Help |

## Medidas do entregue (base dos limites)
- 624,3 s em 1080p60. 197 planos pelos dados (média 2,8 s, máximo 4,3 s). O portão vê 231 (2,45 e 4,5): acha 92% dos cortes e conta 31 a mais.
- 146 dicas no painel (o portão vê 143) e 22 números grandes (vê 22). Modal ou página em 91% do tempo; 1ª aos 3,1 s; novidade a cada 3,3 s.
- Trechos mais fracos, que o próximo vídeo precisa superar:

| mm:ss | Problema |
|---|---|
| 00:09 a 00:28 | 18 s sem cartão, lago aberto e personagem pequeno |
| 01:12 | cabeça fora do quadro; número grande e painel disputam |
| 01:05, 03:09, 07:24 | mesmo cartão por 10 a 15 s |
| 03:56, 05:07, 09:46 | 8 a 9 s sem informação nova |
| 05:29 a 05:44 | capítulo sem painel |
| 09:13 a 09:42 | várias dicas de 0,6 a 1,2 s, sem tempo de ler |
| 09:55 a 10:16 | página do ciclo por 21 s, quase parada |
| 10:16 a 10:24 | fim sem convite nem tela final |

## De fora (INDICATIVO: orienta, não reprova)
- [Retenção no Studio](https://support.google.com/youtube/answer/9314415): a intro é quem segue assistindo aos 30 s; picos são revistos, quedas são saídas. Cumprir miniatura e título, testar a abertura e adiantar o que prende.
- [Tela final](https://support.google.com/youtube/answer/6388789): dura de 5 a 20 s; pensar nela já na edição.
- [Princípios multimídia de Mayer](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf) (aprendizagem, não retenção): sinalizar o importante, mostrar junto com a fala, cortar enfeite, dividir em blocos.
- [Guo e outros, 2014](https://doi.org/10.1145/2556325.2566239) (cursos, não YouTube): blocos curtos seguram mais. Aqui o bloco é o capítulo.
- Metas de retenção em % vistas em sites de terceiros não foram verificadas: não usar.

## Eventos da página (LM08, LR12, LR13)
`node longo/eventos.mjs longo-<id>.html out/.../eventos.json` (em `projeto/`) grava a cada 0,5 s a caixa das modais e do personagem. O `longo.bat` já gera e passa `--eventos` ao portão.

## Melhorias da modal ainda não feitas (maior impacto primeiro)
1. Cartão já na abertura e nenhum vão de 8 s nos 30 s (LR02).
2. Fecho com convite, modal de próximo vídeo e área livre para a tela final (LR14).
3. Painel desde a 1ª fala do capítulo, com as vagas, sem esperar a 1ª dica (LM18).
4. Painel recua (opacidade menor) enquanto o número grande está no ar (LM13).
5. Cartão velho ganha 2º passo: sub-dica validada ou troca do detalhe (LM10, LR05).
6. Câmera ciente das caixas: personagem fora delas e cabeça sempre dentro (LM08, LR12).
7. Cartão-lista para rajadas: itens que acendem um a um no mesmo cartão (LM11).
8. Ciclo com movimento em cada passo e volta ao mundo no meio (LR08, LR09).

Mudou a modal (cor, posição, tamanho): mudar aqui, no portão (`CORES` e recortes) e no `revisor-retencao`. Limites saíram de um vídeo só: rever com os dados do LR18.
