# Edição dinâmica — padrão dos Shorts (Klistro, 29/12; referência: EP73)

Vale para episódio novo. Liga com `EP.edicao` no `epNN.cfg.js` (modelo: `ep73.cfg.js`); motor: `projeto/edicao.js`.

## Peças
| peça | onde | uso |
|---|---|---|
| cartão (`cartao`) | cfg | lugar único: título, destaque na palavra da fala e rodapé com o dado extra; modos `troca`, `lado` e `lista` |
| close (`plano`) | cfg | rosto ou corpo, entre as ações; entra e sai em 0,45 s |
| subida (`sobe`) | cfg | tomada de perto com cartão: o quadro sobe e o personagem fica inteiro |
| ação (`acao`) | cena | golpe e sentar: sem close nem troca |
| marcação no chão (`marcar`) | cena | mostra para onde o personagem vai |
| troca com item (`troca`) | cfg | só quando o assunto muda |
| segue o manual (`seguir`) | cfg | no convite falado |

## Modal (Klistro, 29/12)
- Melhorar sem tirar conteúdo ("não é para remover tudo"): o que seria modal e nota lateral vai no mesmo cartão.
- Um cartão por vez, mesma largura e base (90–990, base em y 1570); destaque 78 px, rodapé 30–34 px.
- Entra junto com a fala, com o primeiro dado já escrito.
- Tempo (Klistro, 30/12): destaque de 1,8 s ou mais (adianta a palavra se faltar) e cartão de 3 s ou mais; o motor ajusta e avisa. Rodapé entra um dado por vez e fica 2,4 s ou mais.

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
