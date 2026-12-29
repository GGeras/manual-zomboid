# Vídeo longo 16:9: publicação (LT, LD, LG, LB)

Tirado de "O caminho da comida" (25/12; textos finais em `canal/longo/exemplos/comida/`).
Roteiro: `canal/longo/roteiro-e-historia.md`. Cena: `canal/longo/cena-camera-ambiente.md`. Retenção: `canal/longo/retencao-e-modal.md`.
Já vale e não se repete aqui: horários, temas e hashtags (`canal/regras-conteudo-redes.md` §3, §4 e §7), fatos (`CLAUDE.md` §1), volume do vídeo (`canal/padrao-audio.md`).
Postar, subir para release ou mudar o que está no ar: só a pedido do dono.

## Título e miniatura (LT)
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LT1 | Título até 70 caracteres, tema primeiro, com "Project Zomboid" e "(B42)". | contar (vídeo 1: 66) | manual | regras-conteudo-redes §1 |
| LT2 | O título carrega o gancho do vídeo, em número ou perda. Guardar 3 alternativas de busca no texto. | título × falas 1 e 2 | manual | vídeo 1: "do repolho de 4 dias ao de 4 anos" |
| LT3 | Miniatura é arte própria: mundo do vídeo ao fundo, personagem do canal e objetos do jogo recortados. Nunca um quadro cru. | comparar com os quadros | manual | `padrao-capas.md` v5; vídeo 1 |
| LT4 | Remete a Zomboid: modelo do jogo (personagem, zumbi, item), moodle com nome de `nomes-ptbr.md` e "Project Zomboid" ou "B42" escrito. | olhar a miniatura sozinha | manual | Bruno 25/12: "TOTALMENTE PROFISSIONAL, REMETE A ZOMBOID E GANCHO" |
| LT5 | Um assunto principal, até 6 palavras grandes, nada cobrindo rosto ou item. Lê em 320×180. | reduzir para 320×180 | manual | vídeo 1 (o gerador salva a mini) |
| LT6 | Sem "5 regras", "5 coisas" ou "aperta X". Nada que o vídeo não cumpre; número igual ao falado. | conferir no `legendas.pt_BR.srt` | manual | regras-conteudo-redes §2 |
| LT7 | Exportar em 1920×1080, JPG (mínimo 1280×720; o YouTube recomenda 3840×2160). | tamanho do arquivo | manual | support.google.com/youtube/answer/72431 |
| LT8 | Miniatura aprovada pelo dono não muda; ideia nova entra como opção do teste. A anterior vai para `versoes/`. | comparar o arquivo | manual | Bruno 25/12: "capa.jpg inicial fica" |

## Descrição (LD)
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LD1 | 1º parágrafo: o gancho, com "Project Zomboid". 2º: o que a pessoa aprende, com os termos de busca, na ordem do vídeo. | ler as 2 primeiras linhas | manual | vídeo 1 |
| LD2 | Capítulos começam em 0:00, são 3 ou mais, com 10 s ou mais cada, em ordem. Saem dos tempos da voz, nunca de cabeça. | `gerar.py` do pacote recusa capítulo curto | manual | support.google.com/youtube/answer/9884579 |
| LD3 | Nome do capítulo: "lugar: o que ensina". | ler a lista | manual | vídeo 1: "O lago: como pescar" |
| LD4 | Fecho: pergunta de escolha, pedido de inscrição, site, projectzomboid.com e "canal de fã". | ler | manual | `modelo-descricoes.md` |
| LD5 | Tags no campo próprio: assunto, itens, dúvidas e as do canal, até 500. Nunca na descrição. | contar (vídeo 1: 411) | manual | `modelo-descricoes.md` |
| LD6 | Comentário fixado: escolha entre coisas do vídeo, mais o site. | ler | manual | vídeo 1 |
| LD7 | Pacote: `youtube.txt`, `redes.txt`, `instrucoes.txt`, `legendas.pt_BR.srt`. Cópia final em `canal/longo/exemplos/<tema>/`. | listar a pasta | manual | vídeo 1 |
| LD8 | Outras redes: só com o vídeo no ar e `[LINK]` trocado. TikTok e Reels sem link na legenda (fica na bio); no Story, figurinha. | ler `redes.txt` | manual | regras-conteudo-redes §1 |

## Story e Reels de divulgação (LD)
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LD9 | 1080×1920, 15 a 25 s, com som; o mesmo arquivo serve ao Reels e ao Story. | `ffprobe` (vídeo 1: 19,8 s) | manual | Bruno 25/12: "vou postar como reels e story" |
| LD10 | 1º quadro: zumbi de perto, "PROJECT ZOMBOID" e a perda em letra grande. | abrir o quadro 0 | manual | Bruno 25/12: "Melhore o zumbi do inicio" |
| LD11 | Ordem: susto, prova (o item apodrece dia a dia), promessa, verbos do vídeo, "VÍDEO NOVO NO YOUTUBE" e "procure: Manual Zomboid". Voz do próprio vídeo, sem gastar crédito. | assistir | manual | `story.mjs` do vídeo 1 |
| LD12 | Som estável: narração comprimida, uma música só, poucos efeitos, -16 LUFS e pico -1,5 dBTP. | `ffmpeg -i story.mp4 -af ebur128=peak=true -f null -` (vídeo 1: -16,0; -1,5; LRA 1,7) | manual | Bruno 25/12: "estabilize o som" |
| LD13 | Texto que importa entre 250 e 1580 px de altura, a 40 px das laterais. O Instagram não publica a área coberta do Reels orgânico: conferir na prévia do app. | quadros do arquivo e prévia no app | manual | medida do story do vídeo 1 |
| LD14 | A imagem parada deixa o pé livre para a figurinha de link. No Reels, a capa é o quadro do zumbi. | olhar | manual | vídeo 1 |

## Hashtags (LG)
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LG1 | Longo: 4. `#projectzomboid #projectzomboidbrasil #projectzomboidbuild42` + a 1ª do tema (tabela em `regras-conteudo-redes.md` §7). | contar na descrição | manual | Bruno 25/12: "use as melhores do publico pequeno" |
| LG2 | Redes que anunciam o longo: 5. `#projectzomboid #projectzomboidbrasil #zomboidbr` + 2 do tema. | contar no `redes.txt` | manual | §7; limite de 5 |
| LG3 | Hashtag nova só entra medida (vídeos, canais e 1ª página), dentro da faixa de nicho da §7, com data. | `youtube.com/hashtag/<tag>` | manual | medição de 25/12 |
| LG4 | Nunca palavra do mundo real. O tema vai no título, na 1ª linha e nas tags. | tabela da §7 | manual | 25/12: nenhum jogo em #horta, #comida, #pesca |
| LG5 | Nos Shorts (EP67+), as fixas entram sozinhas e a hashtag fora do nicho gera aviso. | rodar o build ou `post.py NN --conferir` | portão: post.py | §7 |

## Teste A/B (LB)
"Teste A/B" do YouTube Studio (antes "Testar e comparar"), conferido em 25/12 em support.google.com/youtube/answer/16391400.

| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LB1 | Só no computador, com recursos avançados ativos. Shorts, vídeo privado, para crianças ou 18+ não entram. | o Studio mostra "Teste A/B" | manual | ajuda do YouTube |
| LB2 | Tipo "Título e miniatura", 3 pacotes com promessas diferentes (quadro abaixo). Trocar só cor ou palavra não conta. | quadro preenchido | manual | ajuda: variação parecida não dá diferença |
| LB3 | Nas três: fato e número verdadeiros, modelos do jogo, B42 visível. | ler | manual | LT4 e LT6 |
| LB4 | A = a aprovada pelo dono, enviada primeiro: é ela que fica se der inconclusivo. | ordem no Studio | manual | ajuda; Bruno 25/12 |
| LB5 | As três em 1280×720 ou mais (usar as de 1920×1080). Uma menor rebaixa todas para 480p. | tamanho | manual | ajuda |
| LB6 | Durante o teste, não mexer em título nem miniatura: o teste para. | histórico de edição | manual | ajuda |
| LB7 | Esperar o YouTube encerrar (até 2 semanas). Parcial não decide. | datas no registro | manual | ajuda |
| LB8 | Vence a maior participação no tempo de exibição, não o clique. "Vencedora": fica ela. "Desempenho igual" ou "Inconclusivo": fica A, e o próximo teste usa opções mais distantes. | Analytics > Alcance > Gerenciar teste | manual | ajuda do YouTube |
| LB9 | Anotar no registro abaixo e em `canal/revisoes-registro.md`. Lição que se repetir vira regra LT. | linha nova | manual | `CLAUDE.md` 15 |

O que varia em cada opção:
| opção | promessa | imagem | título no vídeo 1 |
|---|---|---|---|
| A: contraste (`capa.jpg`) | antes × depois, com número | rosto assustado entre o repolho podre e o pote | Comida no Project Zomboid: do repolho de 4 dias ao de 4 anos (B42) |
| B: perda (`teste-B`) | ordem contra o pior caso: "NÃO MORRA DE FOME" | horda, cesta cheia, tom de fogo | Project Zomboid: como não morrer de fome (B42) |
| C: pergunta (`teste-C`) | curiosidade: "E QUANDO A COMIDA ACABAR?" | zumbi de perto, noite fria | E quando a comida acabar? Project Zomboid (B42) |

Registro:
| vídeo | início | fim | resultado | ficou | lição |
|---|---|---|---|---|---|
| O caminho da comida | — | — | ainda não publicado | — | — |

## Ao postar, na ordem (LD)
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LD15 | Enviar o final 1080p60 com título, descrição, tags, categoria Jogos, PT-BR, "não é para crianças", `legendas.pt_BR.srt` e playlist. | conferir no Studio | manual | `youtube.txt`, "AO POSTAR" |
| LD16 | Miniatura A (`capa-1920x1080.jpg`), às 12h ou 18h30. | — | manual | regras-conteudo-redes §3 |
| LD17 | Montar o teste A/B no envio ou logo depois e anotar a data. | registro | manual | LB1 a LB7 |
| LD18 | Fixar o comentário; apontar o "vídeo relacionado" dos Shorts do tema para o longo. | abrir um Short | manual | regras-conteudo-redes §5 |
| LD19 | Postar Story, Reels e demais redes com o link; responder os comentários do 1º dia. | `redes.txt` | manual | regras-conteudo-redes §1 |
| LD20 | Aos 7 e aos 28 dias: tempo médio, % que ficou, taxa de clique, inscritos por mil e o capítulo onde mais sai gente. | Analytics | manual | regras-conteudo-redes §6 |
