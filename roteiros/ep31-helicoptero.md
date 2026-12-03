---
ep: 31
tema: Helicóptero
responsavel: jose
status: rascunho
build: B42.22
fatos: [heli-invisivel, heli-config, heli-quando, heli-radio, heli-segue, heli-depois, heli-som, heli-reacao, heli-radio-freq]
video: final v7 (02/12) — ferramentas/final-ep31.bat (voz ElevenLabs)
---

# EP 31 — Helicóptero · ROTEIRO v8 (02/12/2026)

**Ideia-guia:** Um dia, um helicóptero invisível chama todos os zumbis da região — entender quando, como e até onde o barulho chega, e o que fazer.

Regras: selo `BUILD 42.22`; número só o que está nos fatos; nomes exatos do jogo; um elemento por vez. O helicóptero NUNCA aparece em 3D (invisível): só som e anéis de barulho.
**Ordem dos fatores:** o que é → com que frequência → quando (noites, horário, duração) → aviso (rádio) → o que faz (invisível, procura jogador) → alcance (distância) → te segue → depois → outros eventos → as 2 reações (rua / dentro) → o que fazer.

## Frases

**0.** [tenso] "Um dia, você vai ouvir um helicóptero. E todo zumbi da região vai ouvir também."
- VISUAL: Rua de dia; zumbis de costas; o anel de barulho chega e todos viram. Chip HELICÓPTERO → TODO ZUMBI OUVE.
- FATOS: heli-invisivel

**1.** [calmo] "Isso é um evento do jogo. Nas opções, o helicóptero pode ser: nunca, uma vez, às vezes ou frequentemente. No modo Apocalipse, ele vem uma vez só."
- VISUAL: Casa (fixa). Chips um por vez: EVENTO DO JOGO → OPÇÃO → NUNCA / UMA VEZ / ÀS VEZES / FREQUENTEMENTE → APOCALIPSE = UMA VEZ.
- FATOS: heli-config

**2.** [calmo] "Esse dia é sorteado quando o mundo começa. Ele cai em algum momento entre a sexta e a nona noite."
- VISUAL: Casa à noite, ele olha a janela barricada. Calendário de 9 noites; 6, 7, 8, 9 acendem uma a uma.
- FATOS: heli-config, heli-quando

**3.** [calmo] "Nesse dia, a janela abre entre nove da manhã e seis da tarde. E o helicóptero fica no ar de uma a quatro horas."
- VISUAL: Rua: ele anda; luz amanhecer → dia → entardecer. Régua de 24 h preenche de 9h a 18h; chip NO AR: 1 A 4 HORAS.
- FATOS: heli-quando

**4.** [confiante] "O jogo avisa. Depois da previsão do tempo, o rádio de emergência anuncia atividade aérea. Mas nem todo rádio pega essa frequência, e ela muda de mapa para mapa."
- VISUAL: Casa de dia, rádio (ícone Item_Radio). Chips PREVISÃO DO TEMPO → ATIVIDADE AÉREA → NEM TODO RÁDIO PEGA → MUDA EM CADA MAPA.
- FATOS: heli-radio, heli-radio-freq

**5.** [sério] "O helicóptero em si, você nunca vê. E nem adianta atirar: o jogo avisa que você não pode atirar no helicóptero."
- VISUAL: Rua: mira a pistola e nada acontece. Chips NUNCA SE VÊ → NÃO DÁ PRA ATIRAR → frase do jogo (UI_quick_tip_joke8).
- FATOS: heli-invisivel

**6.** [sério] "O que você ouve é o barulho. Ele procura um jogador, num raio grande."
- VISUAL: Rua vista de cima: anel grande de barulho saindo do jogador; zumbis espalhados em volta. Chips O BARULHO → PROCURA UM JOGADOR → RAIO GRANDE.
- FATOS: heli-invisivel

**7.** [tenso] "O som foi feito para chegar longe. Zumbis de uma área enorme ouvem, e vão atrás do barulho."
- VISUAL: DISTÂNCIA: jogador na ponta da rua; a câmera se afasta; o anel cresce e cada zumbi vira quando o anel chega (perto primeiro, longe por último). Medidor PERTO → LONGE.
- FATOS: heli-invisivel, heli-som

**8.** [tenso] "Se ele te vê, passa a te seguir. E o barulho vai junto com ele. A horda também."
- VISUAL: Ele corre; o anel vai junto; a horda atrás. Chips ELE TE VÊ → TE SEGUE → O BARULHO VAI JUNTO → A HORDA TAMBÉM.
- FATOS: heli-segue

**9.** [calmo] "Quando ele vai embora, o barulho some, mas os zumbis não. A região da sua base pode estar cheia deles."
- VISUAL: Fim do dia: ele espia pela calçada; rua cheia de zumbis. Chips FOI EMBORA → OS ZUMBIS FICAM → BASE CERCADA.
- FATOS: heli-depois

**10.** [calmo] "O helicóptero não é o único. Os metaeventos, como tiros ao longe, também atraem zumbis. No Apocalipse, eles acontecem às vezes."
- VISUAL: Noite: tiros ao longe (anel pequeno e curto); zumbis viram. Chips NÃO É O ÚNICO → METAEVENTO → TIROS AO LONGE → APOCALIPSE: ÀS VEZES.
- FATOS: heli-config

**11.** [sério] "Quando ele chegar, você pode reagir de duas formas. Se estava na rua e ele te viu, corra para longe da base. Assim os zumbis não infestam o seu abrigo."
- VISUAL: Rua: ele corre PARA LONGE da base, anel junto, zumbis atrás. Chips DUAS FORMAS DE REAGIR → NA RUA E ELE TE VIU → CORRA LONGE DA BASE → BASE SEM ZUMBIS.
- FATOS: heli-reacao, heli-segue

**12.** [calmo] "Se estava dentro de casa, ou de outra construção, fique escondido e espere ele ir embora. Ele precisa te achar primeiro."
- VISUAL: Casa, agachado e quieto, luz baixa; o helicóptero abafado lá fora. Chips DENTRO DE CASA → FIQUE ESCONDIDO → ESPERE ELE IR EMBORA → ELE PRECISA TE ACHAR.
- FATOS: heli-reacao, heli-invisivel

**13.** [confiante] "Então, ouviu o aviso no rádio? Fique dentro de casa, em silêncio e com tudo trancado. E espere passar."
- VISUAL: Casa, quieto na poltrona; helicóptero abafado lá fora. Chips DENTRO DE CASA → EM SILÊNCIO → TUDO TRANCADO → ESPERE PASSAR.
- FATOS: —

## Sons (helicóptero só nos takes em que ele está: 0, 5–9 e 11–13)
- `chopper1`/`chopper2`/`chopper3` (já no repo, banco do jogo `media/sound`); `chopper4` (54,3 s) e `chopper5` (33,8 s) existem no jogo e ainda não estão no repo. `chopper6` tem a mesma duração do `chopper1`.
- O jogo toca o helicóptero pelo evento FMOD `Meta/Helicopter` (`sounds_meta.txt`, distanceMax 1000): o arquivo exato dessa gravação fica no banco FMOD — Claude não ouve áudio; Jose confirma de ouvido se `chopper1/2/3` é o som certo.
- Distância no som: volume sobe do take 0 (longe) até 7–8 (perto), cai ao fim da frase 9 (foi embora) e volta abafado no take 11.
- NÃO CONFIRMADO: "efeito de vento no chão" feito pelo helicóptero. Nos arquivos do jogo lidos (Sandbox, UI, GameSound, sounds_meta/ambience) só existe a opção geral "Efeitos Visuais do Vento". Fica fora do vídeo até o Jose confirmar no jogo.

## Fatos
Todos em `info-validada/helicoptero.md` (ids citados nas frases).
