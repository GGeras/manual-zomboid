# Fichas por família — dúvidas (não validadas)

Achados no código do jogo (B42.22, Steam 26486631) que ficaram FORA das `info-validada/ficha-*.md` porque o código não deixa claro o significado ou a unidade. **Nunca vai para vídeo** até alguém confirmar no código (CLAUDE.md, seção 3).

| id | fato (dúvida) | build | fonte | o que falta |
|---|---|---|---|---|
| duv-leite-quantidade | Vaca minMilk 10 / maxMilk 50; ovelha 5 / 20; porca 30 / 50; coelha 20 / 40 | B42.22 | media/lua/shared/Definitions/animal/*Definitions.lua | unidade (litro? unidade interna?) e como o gene maxMilk escala |
| duv-la-quantidade | Ovelha e carneiro maxWool 20 | B42.22 | media/lua/shared/Definitions/animal/SheepDefinitions.lua | unidade e quanto de Lã Crua sai por tosquia |
| duv-velhice | maxAgeGeriatric: vaca, galinha, peru 4320 dias; ovelha 3600; porco 1800; coelho, cervo, rato, camundongo, guaxinim 570 | B42.22 | media/lua/shared/Definitions/animal/*Definitions.lua | se é a idade em que vira Idoso ou a de morrer de velho |
| duv-ovo-fecundado | Galinha e perua: fertilizedTimeMax = 14 × 24 h | B42.22 | ChickenDefinitions.lua, TurkeyDefinitions.lua | o que exatamente expira em 14 dias (fecundação depois do galo?) |
| duv-peso-estagio | SheepDefinitions e RabbitDefinitions têm minWeight/maxWeight dentro de stages[...] (ovelha 250–700, coelho 0,25–0,5) diferentes de animals[...] | B42.22 | media/lua/shared/Definitions/animal/SheepDefinitions.lua, RabbitDefinitions.lua | o jar (AnimalGrowStage) só lê ageToGrow/nextStage: valores de stage parecem ignorados; a ficha usa animals[...] |

## Roupa × velocidade de corrida (11/12, fora do EP44)
Não usar em vídeo. Leitura do jar B42.22 (`updateSpeedModifiers`, `calculateBaseSpeed`, `calcRunSpeedModByClothing`) não fechou como a corrida da roupa entra no passo; o Bruno confirma que a armadura de metal muda a velocidade. Linha retirada de `info-validada/roupa.md`:
| rou-corrida | Na B42.22 a "velocidade de corrida" que a roupa mostra não muda o passo: o jogo zera esse valor a cada atualização e só deixa andar e correr 15% mais devagar quando está descalço ou com o calçado em condição 0. Quem deixa lento são as bolsas (`moc-lentidao`), a carga e os ferimentos | B42.22 | projectzomboid.jar B42.22: IsoGameCharacter.updateSpeedModifiers (runSpeedModifier = 1; × 0,85 se SHOES vazio ou condição 0) + calculateBaseSpeed (usa runSpeedModifier e calcRunSpeedModByBag); calcRunSpeedModByClothing existe mas nenhuma classe o chama | |
