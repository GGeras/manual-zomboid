# Edição dinâmica — padrão dos Shorts (Klistro, 29/12; referência: EP73)

Cartão: liga sozinho do EP74 em diante (`projeto/cartao.js`). Closes, trocas e "segue o manual": só com `EP.edicao` no `epNN.cfg.js` (modelo: `ep73.cfg.js`; motor: `projeto/edicao.js`).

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
- Barra sem número na tabela não mostra número.
- Tempo: o 1º dado entra com o cartão, o último fica 1,8 s ou mais, cartão de 3 s ou mais; o motor ajusta e avisa. Rodapé um por vez, 2,4 s ou mais.
- Dado dinâmico (Klistro, 30/12): o número conta de 0 até o valor em 0,6 s, com estalo na chegada (ordinal e fração não contam).
- Sem buraco: linha de texto, colunas e rodapé abrem na hora do dado e o cartão cresce junto.
- Close pequeno em tomada de chão perto (até 1,08): mais que isso reprova SPRITE PIXELADO.
- Do EP74 em diante o roteiro segue igual (`Q.bloco`, `Q.notas`): o motor converte. T0 sem cartão.
- Limite: o `tela.mjs` mede as modais do kit, não o cartão; conferir o cartão em quadros.

## Câmera (Klistro, 29/12: transições davam tontura, mas quadro parado ficou pior)
- Close até 1,55, com entrada e saída suaves e alvo fixo (seguir o osso treme).
- Sem tremor, borrão de lado nem desfoque do entorno.
- Alturas das tomadas numa faixa estreita, mantendo o acompanhamento suave.

## Movimento
- Andar em passo natural; trecho parado ganha ação ligada à fala.
- Golpe com preparo (`s_idleaimbat`), contato no quadro e reação.
- Sentar em cima do móvel: medir a altura do assento (nádega .36 no kit).

## Conferir antes de entregar
Folha de quadros a 8 fps de cada caminhada, golpe e sentar.
