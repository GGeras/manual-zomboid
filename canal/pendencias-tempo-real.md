# Tempo real: o que falta

Pronto: `fluido.js`, `elenco.js`, `mundo.js`, `passante.js`, `fica()`, portão `MUNDO PARADO` (`canal/portoes.md` §9, regras P32 e P33). Vale no EP ≥ 63.
Feito em 23/12: revisão completa do EP61 com o portão `vivo` (APROVADA), passante, marcas que ficam, pé dos zumbis, fogueira 3D com a brasa `camping_01_5`.

## Falta conferir (só num episódio novo, EP63)
1. A tremida da luz da fogueira e a luz da TV com a luz da hora do kit.
2. Passante e item largado numa tomada de verdade (testados em `teste_mundo.html` e no EP60 com `EP.fluido`).

## Próximas melhorias
1. **Quarto fechado:** só a cortina se mexe (0 a 3% do quadro). Usar chuva na janela, TV ligada ou zumbi lá fora, quando a história permitir.
2. **Pé dos zumbis:** ainda há trocas de até 4,8 cm num quadro, onde o passo não ajuda.
3. **Sombra das nuvens** de dia: existe em `EP.mundo = { nuvens: 0..1 }`, desligada por padrão.
4. **Galinheiro e porteira de ferro em 3D** (anotação do Jose): falta o molde.

Testar um mapa sem episódio: `projeto/teste_mundo.html?mapa=lago&x=17&z=19&w=10&bicho=raccoon` (`&tv=1` liga a TV, `&luz=night`).
