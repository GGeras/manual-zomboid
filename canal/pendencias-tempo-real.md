# Tempo real: o que falta

Pronto: `fluido.js`, `elenco.js`, `mundo.js`, `passante.js` (passante, meia-volta, rastro de sangue), `fica()`, portão `MUNDO PARADO` (`canal/portoes.md` §9, regras P32 e P33). Vale no EP ≥ 63.
Conferido em 23/12 no laboratório `projeto/ep901.html`: fogueira e TV com a luz da hora do kit, item largado que continua, bicho que atravessa ou foge, rastro que fica.

## Decidido
- **Pegada no chão:** não existe no jogo (procurado no `projectzomboid.jar` B42.22). Não criar.
- **Sombra das nuvens:** testada de dia com força 0,4: não se percebe. Continua desligada (`EP.mundo = { nuvens: 0..1 }`).

## Resolvido em 23/12 (rodada 5)
- **Quarto fechado:** a luz entra pela janela com a sombra da folhagem balançando (na chuva, água escorrendo no vidro); movimento de 2,5–6,3% para 7,9–11,3% do quadro.
- **Pé dos zumbis:** o pé agora também abaixa e alcança 36 cm; trocas acima de 2 cm caíram de 142 para 62 (3 sementes). Pior caso: 5,7 cm num quadro (era 7,2).
- **Bueiro, caixas de correio, cone, hidrante, barril, poste, arbustos e mesa de piquenique:** malha lisa (`pipeline/pz/malhas3d.py`). Porteira de ferro também (rodada 6).
- **Chuva dentro de casa:** a chuva e a tempestade não caem mais no cômodo fechado por paredes (cerca não fecha; porta e janela fecham).

## Próximas melhorias
1. **Cômodo sem janela:** continua com pouco movimento; usar TV, vela ou barulho lá fora quando a história permitir.

Testar um mapa sem episódio: `projeto/teste_mundo.html?mapa=lago&x=17&z=19&w=10&bicho=raccoon` (`&tv=1` liga a TV, `&luz=night`, `&clima=chuva`, `&janela=0`). Noite de verdade: `projeto/ep901.html?casa&h=22`.
