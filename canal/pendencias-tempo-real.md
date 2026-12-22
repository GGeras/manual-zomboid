# Tempo real: o que ficou para depois (pausado pelo Bruno em 22/12)

Pronto e na main: `fluido.js`, `elenco.js`, `mundo.js`, portão `MUNDO PARADO` (`canal/portoes.md` §9, regras P32 e P33). Vale no EP ≥ 63.

## Falta conferir
1. `revisar.py` completo com o portão `vivo` num episódio inteiro: começou no EP61 e foi parado antes do fim. Rodar `python ../ferramentas/revisar.py 61` em `projeto/`.
2. A tremida da luz da fogueira e a luz da TV num episódio novo, com a luz da hora do kit (testadas no EP60 e em `teste_mundo.html`).

## Próximas melhorias, em ordem de ganho
1. **Acampamento e quarto ainda calmos:** EP60 T6 fica em 2,0% (mínimo 3%); quarto da `casaDentro` só com cortina, 0 a 3%. Falta bicho, gente ou zumbi ao fundo (`vida()`, `andaBicho`) ou chuva na janela.
2. **Marcas que ficam:** pegada, porta aberta e item largado iguais de uma tomada para a outra.
3. **Pé dos zumbis do `elenco.js`:** 3 a 6,5% dos quadros de mistura escorregam mais de 2 cm.
4. **Sombra das nuvens** de dia: já existe em `EP.mundo = { nuvens: 0..1 }`, desligada por padrão.

## Achado para decidir
- Os mapas usam a fogueira `camping_01_4`; o jogo acende com `camping_01_5` (`SCampfireGlobalObject.lua`). O `mundo.js` troca sozinho no EP ≥ 63; o catálogo e os mapas ainda têm o `_4`.

Testar um mapa sem episódio: `projeto/teste_mundo.html?mapa=casaDentro&x=8&z=8&w=16` (`&tv=1` liga a TV, `&luz=night`).
