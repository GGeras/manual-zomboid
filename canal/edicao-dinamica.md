# Edição dinâmica — padrão dos Shorts (Klistro, 29/12; referência: EP73)

Vale para episódio novo. Liga com `EP.edicao` no `epNN.cfg.js` (modelo: `ep73.cfg.js`); motor: `projeto/edicao.js`.

## Peças
| peça | onde | uso |
|---|---|---|
| cartão (`cartao`) | cfg | um por vez, sempre na mesma caixa: ícone do moodle, título curto e o dado; ou lista que acumula no resumo |
| marcação no chão (`marcar`) | cena | mostra para onde o personagem vai; some antes de sentar |
| troca com item (`troca`) | cfg | só quando o assunto muda; item do próximo assunto |
| segue o manual (`seguir`) | cfg | no convite falado |

## Modal (Klistro, 29/12: "texto, posição, harmonia, tamanho" estavam ruins)
- Com `EP.edicao`, o cfg não monta modal nem nota lateral do kit.
- Caixa fixa (x 120–960, y 1330–1550); título 38 px, dado 74 px; entra já preenchida.
- Só o que a voz diz, na palavra em que diz. Ícone certo do moodle. Nada de dado extra.
- No mínimo 1,2 s na tela (o motor avisa sobreposição e cartão curto).

## Câmera (Klistro, 29/12: transições davam tontura)
- Um enquadramento parado por tomada: sem zoom, sem acompanhar, sem close intercalado, tremor ou borrão.
- Poucas alturas (no EP73: três), para o personagem não mudar de tamanho a cada corte.
- O trajeto inteiro cabe no quadro.

## Movimento
- Andar em passo natural, com trajeto longo o bastante; nunca esticar um passo curto.
- Trecho parado ganha ação ligada à fala (recuar e respirar, beber sentado).
- Golpe com preparo (`s_idleaimbat`), contato no quadro e reação.
- Sentar em cima do móvel: medir a altura do assento (nádega .36 no kit).

## Conferir antes de entregar
Folha de quadros a 8 fps de cada caminhada, golpe e sentar.
