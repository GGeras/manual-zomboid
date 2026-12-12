---
tema: zumbis
status: validado
atualizado: 2026-12-12
---
# Zumbis — fatos validados (B42)

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| zum-velocidade | No padrão (Apocalipse), Velocidade = Aleatória com 0% de Corredores: cada zumbi sorteia meio a meio entre Cambaleante Rápido e Cambaleante. Zumbi parado (inativo) é sempre Cambaleante | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoZombie.determineZombieSpeed (speed 4: Rand.Next(100) < sprinterPercentage → corredor; senão Rand.Next(2)+2) + lua/shared/Sandbox Apocalypse (Speed 4, SprinterPercentage 0) + PTBR Sandbox | |
| zum-padrao | Padrão (Apocalipse): Força Normal; Resistência Aleatória; Cognição Navegação Básica; Memória Normal; Visão e Audição Aleatória entre Normal e Ruim; Rastejar Sob Veículos Frequentemente; Transmissão Sangue e Saliva | B42.22 | lua/shared/Sandbox Apocalypse (ZombieLore.*) + PTBR Sandbox | |
| zum-ver-chance | Chance de o zumbi te notar (multiplicadores): zumbi Olhos de Águia ×2,5, visão Ruim ×0,45; zumbi parado (inativo) ×0,25; traço Discreto ×0,8, Chamativo ×1,2. No padrão, a visão de cada zumbi é Normal ou Ruim | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoZombie.spottedNew (sight 1 ×2.5, sight 3 ×0.45, inactive ×0.25, INCONSPICUOUS 0.8, CONSPICUOUS 1.2) + PTBR Sandbox_ZSight_option1-5 | |
| zum-ver-direcao | Visão do zumbi pela direção: bem atrás dele = não te vê; atrás de lado ÷8 e ÷4; de lado ÷2; à frente ×2, ×8, ×16 e bem de frente ×32 | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoZombie.spottedNew (dot do olhar: <−0,4 → 0; −0,2 ÷8; 0 ÷4; 0,2 ÷2; 0,4 ×2; 0,6 ×8; 0,8 ×16; acima ×32) | |
| zum-ver-luz | Chance de o zumbi te ver é proporcional à luz do quadrado onde você está (escuro total = não vê); em outro andar cai muito (÷6 com 1 andar de diferença) | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoZombie.spottedNew (100 × média RGB da luz do quadrado; ÷(5×andares+1)) | |
| zum-ver-perto | A menos de 5 quadrados do zumbi: em pé andando ou correndo, ×3 na chance de ser visto; agachado ou mirando (sem correr) não leva esse ×3 | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoZombie.spottedNew (dist < 5; isRunning / !isSneaking && !isAiming → ×3) | |
| zum-ver-agachado | Agachado, a chance de ser visto cai com Furtividade: nível 0 ×0,95; 1 ×0,9; 2 ×0,8; 3 ×0,75; 4 ×0,7; 5 ×0,65; 6 ×0,6; 7 ×0,55; 8 ×0,5; 9 ×0,45; 10 ×0,4 | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoGameCharacter.getSneakSpotMod + IsoZombie.spottedNew (só se isSneaking) | |
| zum-ver-carro | Carro entre você e o zumbi bloqueia a visão dele (colado, a menos de 1,5: ×0,5). Zumbi comendo corpo ×0,5 | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoZombie.spottedNew (isVehicleBetween → 0 ou 0,5; getEatBodyTarget ×0,5) | |
| zum-ouvir-passos | Raio do barulho dos passos (sem traço, Discrição 0, de sapato, na rua): correndo rápido 14; correndo 11; andando 7; agachado 4. Dentro de casa cai pela metade | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoPlayer.DoFootstepSound(String) (sprint 1, run 0,75, walk 0,5, sneak 0,25) + IsoGameCharacter.DoFootstepSound(F) (×1,4; ×10 arredondado p/ cima; getRoom → ×0,5) + getLightfootMod (nv.0 0,99) + getSneakSpotMod | |
| zum-ouvir-mods | Barulho dos passos: descalço ×0,5; Gracioso ×0,6; Desastrado ×1,2; Discrição nível 1 ×0,9 até nível 10 ×0,2; Agilidade nível 10 ×0,5; agachado também × Furtividade (0,95 a 0,4) | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoGameCharacter.DoFootstepSound(F) (GRACEFUL 0,6, CLUMSY 1,2, sem SHOES 0,5, getLightfootMod, 2−getNimbleMod, getSneakSpotMod) | |
| zum-ouvir-frequencia | Nem todo passo faz barulho: em pé, 1 em 2; agachado, 1 em (4 + nível de Discrição), até 1 em 12 | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoGameCharacter.DoFootstepSound(F) (Rand.Next(2); agachado Rand.Next(min(12, 4+Lightfoot))) | |
