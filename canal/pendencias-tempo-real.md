# Tempo real: o que falta

Pronto: `fluido.js`, `elenco.js`, `mundo.js`, `passante.js` (passante, meia-volta, rastro de sangue), `fica()`, portão `MUNDO PARADO` (`canal/portoes.md` §9, regras P32 e P33). Vale no EP ≥ 63.
Conferido em 23/12 no laboratório `projeto/ep901.html`: fogueira e TV com a luz da hora do kit, item largado que continua, bicho que atravessa ou foge, rastro que fica.

## Decidido
- **Pegada no chão:** não existe no jogo (procurado no `projectzomboid.jar` B42.22). Não criar.
- **Sombra das nuvens:** testada de dia com força 0,4: não se percebe. Continua desligada (`EP.mundo = { nuvens: 0..1 }`).

## Próximas melhorias
1. **Quarto fechado:** só a cortina se mexe (0 a 3% do quadro). Usar chuva na janela, TV ligada ou zumbi lá fora, quando a história permitir.
2. **Pé dos zumbis:** ainda há trocas de até 4,8 cm num quadro, onde o passo não ajuda.
3. **Mesa de piquenique** (`movel.camping_01_9`): linha fina na emenda dos 4 ladrilhos.
4. **Bueiro, caixas de correio e cone:** já são 3D; esperar o Jose dizer o que falta na versão atual.
5. **Arbustos grandes** (`f_bushes_2`): conferir com o Jose se a versão 3D atual resolve.

Testar um mapa sem episódio: `projeto/teste_mundo.html?mapa=lago&x=17&z=19&w=10&bicho=raccoon` (`&tv=1` liga a TV, `&luz=night`).
