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
