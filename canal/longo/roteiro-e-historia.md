# Vídeo longo 16:9: roteiro e história (LH)

Vale para todo vídeo longo novo. Tirado de "O caminho da comida" (25/12): 10:24, 9 capítulos, 129 falas.
Já vale e não se repete aqui: fatos (`CLAUDE.md` §1 a 3), texto para novato (`canal/roteiro.md` §6 e §6b), nomes PT-BR, ElevenLabs (`CLAUDE.md`, "Economia"), redes (`canal/regras-conteudo-redes.md`).
Não vale no longo (é dos Shorts): duração de 62 a 75 s, um tema só, convite logo depois da virada.
Retenção e modal: `canal/longo/retencao-e-modal.md`. Cena: `canal/longo/cena-camera-ambiente.md`.
Os revisores leem episódios `NN`: no longo, passar o roteiro e este doc como lista de conferência.

## Molde (vídeo 1)
| Bloco | Início | Duração | Falas | Abre com |
|---|---|---|---|---|
| 0 abertura | 0:00 | 24 s | 5 | "um repolho colhido apodrece em quatro dias" |
| 1 horta | 0:24 | 101 s | 22 | "Começa pela terra." |
| 2 composteira | 2:05 | 40 s | 9 | "Horta sempre deixa resto. E resto não é lixo." |
| 3 lago | 2:45 | 79 s | 14 | "Pescar com vara pede quatro coisas" |
| 4 armadilhas | 4:04 | 82 s | 17 | "A armadilha trabalha enquanto você faz outra coisa." |
| 5 mata | 5:26 | 53 s | 11 | "Mas nem tudo que se acha nela é seguro." |
| 6 curral | 6:19 | 58 s | 12 | "Quando a horta começa a sobrar, dá para criar." |
| 7 abate | 7:16 | 37 s | 8 | "Na hora da carne, o relógio corre." |
| 8 cozinha | 7:53 | 57 s | 11 | "Carne na mão não é comida pronta." |
| 9 despensa | 8:50 | 65 s | 13 | "Agora você tem comida demais. E ela tem pressa." |
| 10 ciclo | 9:55 | 28 s | 7 | "Agora olhe o caminho inteiro de uma vez." |

## História
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LH1 | O tema é uma jornada com começo e fim, com falas e cenas novas. Fato, kit, modelo e lugar se reaproveitam; compilação de Shorts, não. | nenhuma fala nem tomada copiada de episódio | manual | Bruno 25/12: "evite de fazer igual, se não vai cair em conteúdo repetitivo" |
| LH2 | Duração de 10 a 11 min. | `END` do `*.tempos.json` ≥ 600 s | portão: longo/voz_real.py (alonga o respiro até 0,8 s; conferir o tempo que ele imprime) | Bruno 25/12: "O video deve ter 10min"; vídeo 1: 10:24 |
| LH3 | Gancho de contraste: 2 falas, o mesmo objeto, dois números opostos, com "Project Zomboid" na 1ª. | fala 1 começa em até 0,4 s; fala 2 termina em até 10 s | revisor: revisor-roteiro | vídeo 1: "quatro dias" × "quatro anos" (0,1 a 9,3 s) |
| LH4 | Promessa logo depois: uma fala liga os dois números ao assunto, uma lista o caminho em verbos, uma promete o fechamento. | abertura com até 5 falas e até 25 s | manual | vídeo 1: falas 3 a 5, 24 s |
| LH5 | Cada verbo prometido vira capítulo, na mesma ordem. Nada prometido fica sem pagar. | comparar a fala da promessa com os nomes dos capítulos | revisor: revisor-roteiro | vídeo 1: "plantar, pescar, armar, colher, criar e guardar" |
| LH6 | Abertura, 7 a 9 capítulos e fechamento. Cada capítulo tem um lugar e um assunto. | capítulo com 8 a 22 falas e 35 a 105 s | portão: roteiro_longo.py | vídeo 1: 9 capítulos de 37 a 101 s |
| LH7 | Cada capítulo nasce do anterior por causa, não por lista (resto, composto, minhoca, lago). | se trocar a ordem não muda o sentido, reescrever | revisor: revisor-roteiro | vídeo 1 |
| LH8 | Ponte em toda troca: a última fala lança o próximo, ou a primeira reabre a aposta com uma virada. | ler as 2 falas de cada fronteira | revisor: revisor-roteiro | vídeo 1: "E para que tanta minhoca? Para o lago." |
| LH9 | No miolo, ligar de volta ao que já foi visto. | ao menos 2 retornos do capítulo 4 em diante | manual | vídeo 1: "é aqui que a horta volta" e "A composteira, de novo" |
| LH10 | Fechamento em ciclo: o caminho volta num desenho que ganha uma ligação por fala, sem assunto novo. | 20 a 35 s; 5 a 8 falas; folha `ciclo` | manual | vídeo 1: falas 123 a 129, 28 s |
| LH11 | A última fala é uma regra prática no imperativo que fecha o tempo aberto no gancho. | ler a última fala ao lado das falas 1 e 2 | revisor: revisor-roteiro | vídeo 1: "Comece antes dela." |
| LH12 | Um convite só, depois do fecho, com o próximo vídeo da pauta. Nunca no meio de capítulo. | 1 fala de convite, a última do roteiro | manual | melhoria: o vídeo 1 saiu sem convite; `CLAUDE.md` 11 |

## Falas e didática
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LH13 | Uma fala é uma tomada e uma ideia: 5 a 25 palavras (média 13), 2 a 8,5 s. | `audio/ns900.json` (vídeo 1) × `*.tempos.json` | portão: roteiro_longo.py | vídeo 1: média 4,8 s; 2,2 a 8,3 s |
| LH14 | Frase de até 16 palavras (`canal/roteiro.md` §6b). Frase com número que passar disso é quebrada em duas. | contar por frase | portão: roteiro_longo.py | melhoria: no vídeo 1, 10 de 184 frases tinham 17 a 21 |
| LH15 | Ritmo de 2,6 a 3,1 palavras/s. Respiro de 0,45 a 0,8 s entre falas e de 1,8 a 2 s na troca de capítulo. | palavras ÷ tempo de fala; silêncios do `*.voz.json` | portão: longo/voz_real.py | vídeo 1: 3,06 palavras/s na fala; 2,63 no vídeo todo |
| LH16 | Planejar o texto pelo tamanho: cerca de 1.600 palavras em 130 falas (8.900 caracteres). | contar antes da voz | portão: roteiro_longo.py | vídeo 1: 1.637 palavras, 8.877 caracteres |
| LH17 | Escada em cada capítulo: o que fazer, depois a regra com número, depois o cuidado, depois a ponte. Termo do jogo explicado na 1ª vez. | ler o capítulo sem saber o jogo | revisor: revisor-roteiro | Bruno 19/12: fácil, médio, extra; vídeo 1: capítulo 1 |
| LH18 | Falar com "você". Todo cuidado vem com o que fazer. | cada aviso tem a ação na mesma fala ou na seguinte | revisor: revisor-roteiro | vídeo 1: "Então abra um por vez." |

## Fatos
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LH19 | Todo dado vem de `info-validada/`, com o id em `fatos:`; nomes de `nomes-ptbr.md`. | `python ferramentas/validar.py` sem erro e todos os ids existentes | portão: validar.py (só dá erro em `validado` e `aprovado`; rodar antes de passar a `final`) | `CLAUDE.md` 1; vídeo 1: 105 fatos, todos validados |
| LH20 | Todo número dito na fala tem um fato que o sustenta. | conferir fala a fala (`conferir_roteiro.py` não lê o longo) | manual | melhoria: falta portão para o longo |
| LH21 | Arquivo `roteiros/longo-<tema>.md`: cabeçalho `ep, tema, responsavel, status, nicho, build, fatos, formato`; capítulos `## N. Nome`; falas numeradas em sequência. | ler o arquivo | portão: roteiro_longo.py | `roteiros/longo-comida.md`; `CLAUDE.md` 12 |

## Voz e sincronia
| ID | Regra | Como se mede | Quem confere | Origem |
|---|---|---|---|---|
| LH22 | Voz final com um arquivo por capítulo (`audio/longo/capNN.mp3`) e o tempo de cada palavra em `palavras.json`. Mudou o texto, regerar só aquele capítulo. | as palavras batem com o texto, na ordem | portão: longo/voz_real.py | vídeo 1: 11 arquivos |
| LH23 | ElevenLabs só com SIM, pedido com capítulos e caracteres. Antes disso, voz provisória (`longo/voz.py`), que nunca roda depois do final. | SIM no chat antes de gerar | manual | Bruno 21/12; 25/12: "custo elevenlabs?" |
| LH24 | Sincronia palavra a palavra: tomada, modal, número grande e som presos à palavra ou ao começo do texto da fala, nunca a um segundo fixo. | trocar a voz e nada sair do lugar | portão: longo/som.py (cada som acha uma fala só) | Bruno 25/12: "sincronize perfeitamente no vídeo" |

## Do tema ao roteiro aprovado
1. `git pull`; ler `canal/regras-conteudo-redes.md` e a pauta. Escolher a jornada (LH1).
2. Separar os fatos em `info-validada/`. Faltou: validar (`CLAUDE.md` 3) ou cortar.
3. Desenhar o caminho: 7 a 9 capítulos e a frase "porque" entre cada dois (LH6, LH7).
4. Escrever 3 ganchos de contraste e ficar com o mais forte (LH3). Depois promessa e fecho (LH4, LH10, LH11).
5. Escrever as falas por capítulo, com escada e pontes, até dar cerca de 1.600 palavras.
6. Salvar `roteiros/longo-<tema>.md` em `rascunho`, com `fatos:` e `nicho:`.
7. Conferir: `python ferramentas/roteiro_longo.py longo-<tema>` e `validar.py` sem erro, números à mão, `revisor-roteiro` com este doc. Sem achado: `aprovado` (sem ok humano).
8. Voz provisória, cena e portões (`cena-camera-ambiente.md`). Só então pedir o SIM do ElevenLabs e rodar `longo/voz_real.py`.
