# Pesquisa de dados do jogo — plano e banco de pautas (12/12)

Rascunho: nada aqui vai a vídeo sem virar linha em `info-validada/` (CLAUDE.md seção 3).
Fonte de tudo: `referencias/dados-do-jogo/` (B42.22, extraído de `media/` e do jar).

## Plano de busca (ordem)
1. **Jar primeiro** (regras escondidas = o que outros canais não mostram): `jar.py` nas classes de `mecanicas.md` (BodyDamage, Thermoregulator, Nutrition, Fitness, IsoZombie, IsoGenerator, IsoBarricade). Cada regra nova → `mecanicas.md` com classe/método.
2. **Tabelas geradas** (números): moodles-limiares, xp-por-nivel, livros-multiplicadores, bolsas, comida, armas, roupas, veículos, horta.
3. **Sandbox Apocalipse** = padrão que o iniciante joga; comparar com B41 para pegar mito antigo.
4. Toda pauta recebe etiqueta: **INICIANTE** (item/situação dos primeiros dias) ou **VETERANO** (detalhe que quem joga há anos não sabe). Item raro/de fim de jogo só entra se a dica for VETERANO.

## 10 candidatas (para o Bruno pontuar)
| # | público | dado | fonte |
|---|---|---|---|
| 1 | INICIANTE | Arranhão de zumbi infecta 7%; corte 25%; mordida sempre. | jar `BodyPart.setScratched/setCut/SetBitten` |
| 2 | INICIANTE | Saco de Lixo carrega 20, Sacola Plástica 8 (as duas reduzem 50% do peso). | `bolsas.md` |
| 3 | VETERANO | Livros de Pontaria, Recarga e Lâminas Longas dão metade do bônus (vol. I ×1,5 contra ×3 das outras). | `livros-multiplicadores.md` |
| 4 | VETERANO | Força e Aptidão Física pedem 487.500 XP até o nível 10; as outras 32.775 (~15×). | jar `PerkFactory` |
| 5 | INICIANTE | Faixa "normal" do corpo é só 36,5–37,5 °C; fora disso já aparece moodle de frio/calor. | jar `Moodle.Update` |
| 6 | VETERANO | Mordida começa sangrando e com ferida infectada (comum) já de cara. | jar `BodyPart.SetBitten` |
| 7 | VETERANO | Cicatrização Rápida: arranhão 4–10 contra 7–15 normal; Lenta: mordida até 150. | jar `setScratched/SetBitten` |
| 8 | INICIANTE | Pânico: "Nervosismo" aparece com só 6 de 100; "Terror" acima de 80. | `moodles-limiares.md` |
| 9 | VETERANO | Sede: "Com Sede" vai de 0,25 a 0,7 — o nível mais longo; "Sede Intensa" já é perto do fim. | `moodles-limiares.md` |
| 10 | VETERANO | Luz da cidade cai entre 14 e 30 dias na B42 (na B41 podia ser no dia 0). | `sandbox.md` (Apocalipse) |

## Revisão "avançado demais"
Critério para roteiros não publicados: se o exemplo usa item/receita que o iniciante não acha nos 7 primeiros dias, trocar por item comum OU marcar o vídeo como VETERANO e explicar o porquê. Revisão episódio a episódio depois da pontuação.

## Pontuação do Bruno (12/12)
Prioridade: **1, 3, 4, 8**. Todas validadas no código e salvas em `info-validada/`:
1 med-chance (fonte trocada para o jar) · 2 moc-sacola · 3 livro-mult (já existia) · 4 hab-xp-nivel · 5 temp-limiar (frio nível 1/2 fora: conta não confirmada) · 6 med-mordida-inicio · 7 med-cicatriz-tempo · 8 pan-limiar · 9 agua-sede-limiar · 10 ene-corte-luz (energia.md).

## Rodada 2 (12/12) — jar, salvos em info-validada
barr-resistencia · ene-gerador-falha · ene-gerador-consumo · carga-moodle · carga-traco · fome-gasto-calorias · perso-mato.
Achado e ainda sem uso claro (conferir antes): zumbi VISION_RADIUS_MAX 20; Fitness HOURS_FOR_STIFFNESS 12; IsoZombie EAT_BODY_TIME 3600.
Próximas classes: Thermoregulator, Fitness (métodos), IsoZombie (audição/visão), SandboxOptions, Stats.

## Rodada 3 (12/12)
Salvos: temp-esforco · perso-cabelo.
Pendente (sentido do número não claro no código):
- Escalada por corda (ClimbState; cerca já validada em fad-cerca-queda): IsoGameCharacter.getClimbingFailChanceFloat soma Aptidão Física, Força e Agilidade ×2; Sem Fôlego −5/nível, Embriagado −8/nível, Carga Pesada −8/nível, Dor −5/nível; Obeso −25, Acima do Peso −15; Desajeitado ÷2; luva +4 (luva desajeitada ÷2); Mãos de Manteiga −4, Destro +4, Ladrão +4, Ginasta +4; zumbi atacando +25, perto +7; resultado = raiz quadrada. Ver ClimbState/ClimbOverFenceState antes de afirmar.
- Thermoregulator TWO_HOUR_LETHAL_COLD_DURATION 7200; BodyDamage smokerSneezeTimer 43200–129600; IsoGameCharacter CorpseBodyWeight 20.

## Rodada 4 (12/12)
Salvos: fad-cerca-queda · zum-velocidade · zum-padrao (zumbis.md).
Rodada 5: barr-forcar-porta · barr-porta-barulho · zum-ver-chance. Pendente: resto da fórmula de visão (IsoZombie.spottedNew: distância, agachado, mirando, correndo, luz).
Rodada 6: zum-ver-direcao · zum-ver-luz · zum-ver-perto · zum-ver-agachado · zum-ver-carro. Pendente: ×1,2 no fim de getSneakSpotMod; movimento (parado ×0,8 → ×2); getObstacleMod; roupa do zumbi.
Rodada 7: zum-ouvir-passos · zum-ouvir-mods · zum-ouvir-frequencia. Próximo: tiros (armas-de-fogo.md já tem raio do som), audição do zumbi (HEARING_*), barulho de ações.
Rodada 8: zum-ouvir-audicao · zum-ouvir-paredes · zum-janela-barulho · zum-janela-vida. Obs.: os 70 do IsoWindow/IsoDoor são alcance do áudio para o jogador, não atração de zumbi. Pendente: WINDOW_FORCE_CHANCE 30.
