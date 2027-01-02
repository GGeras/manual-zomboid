# Edição dinâmica — padrão dos Shorts (Klistro, 29/12; referência: EP73)

## O que um episódio novo já traz (30/12)
| item | como liga |
|---|---|
| cartão | sozinho (EP74 em diante), das modais e notas do kit: todos os blocos da tomada |
| "segue o manual" | sozinho na fala que começa com "Segue o Manual" (essa tomada fica sem cartão) |
| closes, troca com item | escrever em `EP.edicao` do cfg (o `novo_ep.py` já deixa o bloco pronto) |
| golpe, sentar, andar | `acao()` / `marcar()` na cena (o `novo_ep.py` já importa) |

Motor: `projeto/edicao.js` e `projeto/cartao.js`; modelo completo: `ep73.cfg.js`.

## Fechar um episódio
- Depois da voz: closes e trocas nas palavras certas (`T(k, i)`), `python ferramentas/rapido.py NN`.
- Cena aprovada não muda de pose nem de câmera para pôr efeito: só `acao`/`marcar` e cfg (EP73: mexer reprovou ~60 portões).
- Voz trocada: `build.py NN post` de novo, senão `legendas.srt` fica com os tempos antigos.
- Render final no PC do Bruno, com GPU (Klistro, 30/12); nuvem só de reserva.

## Peças
| peça | onde | uso |
|---|---|---|
| cartão (`cartao`) | cfg ou automático | lugar único: assunto no topo, linhas com forma na palavra da fala e rodapé "+" |
| close (`plano`) | cfg | rosto ou corpo, entre as ações; entra e sai em 0,45 s |
| subida (`sobe`) | cfg | tomada de perto com cartão: o quadro sobe e o personagem fica inteiro |
| ação (`acao`) | cena | golpe e sentar: sem close nem troca |
| marcação no chão (`marcar`) | cena | mostra para onde o personagem vai |
| troca com item (`troca`) | cfg | só quando o assunto muda |
| segue o manual (`seguir`) | cfg | no convite falado |

## Modal (Klistro, 29 e 30/12)
- Melhorar sem tirar conteúdo: a modal de baixo e a nota lateral vão no mesmo cartão.
- Um cartão por vez, mesma largura e base (90–990, base em y 1570).
- **Entender de relance:** o dado ganha forma antes de virar frase.

| dado | forma no cartão |
|---|---|
| proporção ou comparação (%, metade, ×N) | barra, com o valor em cima dela |
| nível ou pontos | quadradinhos acesos |
| causa → efeito, lado a lado | colunas com ícone e seta |
| fazer ou não fazer | ✓ verde, ✕ vermelho |
| o resto | frase curta com ícone |

- Cor: vermelho é ruim, verde é o que fazer, amarelo é atenção.
- Nada some antes do cartão: as linhas se somam. O rodapé "+" é o dado extra, em palavra comum ("DANO CAI A 20%", não "GOLPE ×0,2").
- Ícone de item, profissão e traço grande e padrão (`cartao.js` `IC`); rodapé é uma frase só, na ordem de leitura (Klistro, 30/12; EP74).
- No fecho, o cartão só mostra o que a voz diz: número solto ("SEM ARMA 11%") confunde com o que está na tela (EP74).
- Barra sem número na tabela não mostra número.
- Tempo: o 1º dado entra com o cartão, o último fica 1,8 s ou mais, cartão de 3 s ou mais; o motor ajusta e avisa. Rodapé um por vez, 2,4 s ou mais.
- Dado dinâmico (Klistro, 30/12): o número conta de 0 até o valor em 0,6 s, com estalo na chegada (ordinal e fração não contam).
- Sem buraco: linha de texto, colunas e rodapé abrem na hora do dado e o cartão cresce junto.
- Em tomada de chão perto o close que não pixela é pequeno (referência: até 1,08).
- Do EP74 em diante o roteiro segue igual (`Q.bloco`, `Q.notas`): o motor converte. T0 sem cartão. Nota: 1 dado (T25).
- Limite: o `tela.mjs` mede as modais do kit, não o cartão; conferir o cartão em quadros.

## Câmera (Klistro, 29/12: transições davam tontura, mas quadro parado ficou pior)
- Close: um limite só, **sem pixelar** (Klistro, 31/12; `SPRITE PIXELADO`), com entrada e saída suaves e alvo fixo (seguir o osso treme).
- Sem tremor, borrão de lado nem desfoque do entorno.
- Alturas das tomadas numa faixa estreita, mantendo o acompanhamento suave.

## Movimento
- Andar em passo natural; trecho parado ganha ação ligada à fala.
- Golpe com preparo (`s_idleaimbat`), contato no quadro e reação.
- Sentar em cima do móvel: medir a altura do assento (nádega .36 no kit).

## Conferir antes de entregar
Folha de quadros a 8 fps de cada caminhada, golpe e sentar.
