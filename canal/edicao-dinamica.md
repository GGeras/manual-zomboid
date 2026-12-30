# Edição dinâmica — padrão dos Shorts (Klistro, 29/12; referência: EP73)

Vale para episódio novo. Liga com `EP.edicao` no `epNN.cfg.js` (modelo: `ep73.cfg.js`); motor: `projeto/edicao.js`.

## Peças
| peça | onde | uso |
|---|---|---|
| close parado (`plano`) | cfg | rosto, mãos ou corpo, entre as ações; muda na palavra da fala |
| ação (`acao`) | cena | golpe, empurrão, sentar: quadro aberto, contato no quadro exato |
| marcação no chão (`marcar`) | cena | mostra para onde ele vai; some antes de sentar ou agir |
| troca com item (`troca`) | cfg | só quando o assunto muda; item do próximo assunto |
| etiqueta (`etiqueta`) | cfg | só verbo ou ordem da fala que não está no título nem na modal |
| segue o manual (`seguir`) | cfg | no convite falado |

## Regras
1. **A ação manda.** Durante golpe ou sentar não há corte, close, troca nem desfoque. Quem age e o alvo ficam inteiros.
2. Toda ação tem preparo (guarda armada `s_idleaimbat` antes do golpe), contato e reação; corta só depois.
3. Impacto (faísca, soco de câmera, som) no quadro em que o taco encosta, conferido quadro a quadro. Sem risco de desenho nem clarão.
4. Sentar em cima do móvel: medir a altura do assento e conferir a pelve sobre ele (nádega .36 no kit).
5. Close só com o personagem parado ou em gesto pequeno; zoom até 2,3; plano de 0,7 s ou mais.
6. Um destaque por vez: etiqueta, modal ou marcação. Máximo 2 etiquetas e 4 trocas por vídeo (o motor avisa).
7. Nada de enfeite de marca (cantoneira, faixa): efeito liga à ação ou ao assunto.

## Conferir antes de entregar
Folha de quadros a 8 fps ou mais de cada golpe e de cada sentar.
