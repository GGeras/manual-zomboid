# Vídeo longo: a régua é o saque (LQ)

Referência: "A saída para saquear", final v16 (31/12; 10:49, 1080p60, voz ElevenLabs). Klistro, 01/01/27: **retrocesso é inaceitável**.
Todo longo novo entrega pelo menos o que está aqui, além de `retencao-e-modal.md`, `cena-camera-ambiente.md` e `roteiro-e-historia.md`. Onde divergirem, vale este doc.
Conferir os exemplos no código: `projeto/longo-saque.{js,cenas.js,fichas.js,selos.js}`.

## Processo (o que deu certo e o que custou caro)
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LQ1 | Antes de montar tudo: piloto de ~30 s (abertura e 1 cena de ação) com cenário cheio, ação contínua, vários ângulos e a modal. Vai no chat e espera o ok. | ok no chat antes da 2ª cena em diante | manual | v1 a v6 reprovadas inteiras; o piloto de 29/12 destravou |
| LQ2 | Notas do dono vêm com mm:ss. Corrigir num lote, procurar o mesmo erro no vídeo inteiro e virar portão ou regra no mesmo dia. | linha em `canal/revisoes-registro.md` | manual | "revise que esse erro não aconteça com NENHUMA textura" (30/12) |
| LQ3 | Quem renderiza é o PC com placa; a nuvem edita e confere quadros. Prévia em 20 fps, final em 60. | pedido ao PC | manual | Klistro 31/12 |
| LQ4 | Uma conversa e uma branch por longo. Conversa longa demais passa o estado por doc, não em paralelo. | 1 PR aberto por vídeo | manual | houve duas v8 e 4 PRs; 63% do custo era reler o histórico |
| LQ5 | Voz real só depois do texto e dos tempos de passos estarem fechados. | 1 geração | manual | v15: 1 geração, sem refazer |

## Abertura e retenção
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LQ6 | Abre a frio com ação e consequência (briga, fim errado, rebobina), depois o título e os passos do vídeo todos juntos na tela, 0,95 a 1,05 s cada (`espaco` no manifesto). | assistir os 30 s | revisor: revisor-retencao | v8, v10 e v16; "parte muito importante para a retenção" |
| LQ7 | Fala como se fala em voz alta, sem redundância nem corrida. Encurtar o vídeo é melhor que deixar vazio. | ler em voz alta | revisor: revisor-roteiro | "20 de peso pesam 20" reprovado; v11 cortou 9 falas |
| LQ8 | Plano médio até 3,5 s e nenhum acima de 6 s (saque: 2,5 e 5,7). | `retencao_longo.py` | portão: retencao_longo.py | saque v16 |

## Informação na tela
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LQ9 | Explicação tem ficha de dados animada (`estilo: 'texto'` + `fichas`), não painel lateral fixo: linha entra na palavra, número conta, último dado fica 2,2 s. | 3 fichas e 12 linhas por minuto, no mínimo | portão: conferir.mjs | Klistro 30/12 |
| LQ10 | Item, traço, profissão e aviso citados aparecem com o ícone do jogo grande e padronizado (`selos`). | 4 por minuto no mínimo | portão: conferir.mjs | Klistro 30/12 |
| LQ11 | Regra dita = demonstração na cena, na hora da palavra, com tempo de entender (`longo/simula.js`). Bom exemplo: o capítulo das armas e o do barulho. | folha de quadros com o áudio | revisor: revisor-cena | "simulações fracas, rápidas, sem sentido"; "MUITO BOM" no cap. 4 |

## Ação
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LQ12 | Em toda tomada ele chega, age, reage e sai (`antes: jornada`); nunca 1 animação e parado. | `antes` no vídeo; 40 animações diferentes no mínimo | portão: conferir.mjs | v9 |
| LQ13 | Luta em cadeia: golpe encosta, o outro reage, vem a próxima; todo zumbi perto ataca; o zumbi morre no fim. | golpe a menos de 0,35 m | portão: conferir.mjs | v11 e v13 |
| LQ14 | Andar sai do lugar e o pé não desliza. Correr, cair e pular usam o clipe do catálogo. | `__pes` | portão: conferir.mjs | v7, v13 |
| LQ15 | Nada atravessa nem flutua: corpo, arma, item, câmera. Contato que é a própria ação é declarado em `__colide`. | zero achado | portão: colisoes.mjs | todas as versões |
| LQ16 | Item na mão na orientação e no tamanho reais (sacola, saco, galão, mochila deitados certo). | plano perto de cada item | revisor: revisor-cena | v13; katana com 2,3 m |

## Mundo, câmera e som
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LQ17 | Cenário cheio do catálogo e variado: nunca 1 parede, planta ou bicho repetido; 8 lugares e 3 figurinos no mínimo. | contagem e folha de quadros | portão: conferir.mjs | "ISSO NÃO É ACEITÁVEL" (30/12) |
| LQ18 | Casa vista de fora com telhado; móvel virado certo; piso sem repetição errada; mancha e pintura só com textura do jogo. | folha de quadros por fora e por dentro | revisor: revisor-cena | v13 |
| LQ19 | Rua com pintura, placas, meio-fio, mato preso à terra e bichos que percebem e fogem. | folha de quadros | revisor: revisor-cena | v7, v13, v14 |
| LQ20 | Sol, luz e sombra seguem a explicação (ex.: visão do zumbi muda a luz); tudo projeta e recebe sombra. | folha de quadros | revisor: revisor-cena | v7, v13 05:52 |
| LQ21 | Câmera fluida, sem tontura; planos afastados e cinematográficos; varia ângulo, primeira pessoa e troca de capítulo. Tremor só em luta. | assistir | revisor: revisor-cena | v8, v13 |
| LQ22 | Aviso de item variado e baixo (um a cada 4 s), golpes sem estourar, volume estável; som certo para a coisa (alarme de carro é o do jogo). | `medir_video.py` e ouvir | portão: medir_video.py | v6, v15 |

## Piso automático
`projeto/longo/padrao.mjs`, chamado pelo `conferir.mjs`: no rascunho avisa, **no final para**. Piso ≈ 3/4 do saque; `comida` e `modelo` ficam de fora.
Exceção só declarada, com motivo, em `longo-<id>.json`: `"excecoes": {"roupas": "história de um dia só"}`.
Longo aprovado melhor que o saque: subir o piso e os limites. Nunca baixar.
O piso mede quantidade, não qualidade: o resto é dos revisores (LQ11, LQ16, LQ18 a LQ21) e do piloto (LQ1).
