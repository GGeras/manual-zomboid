---
ep: 33
tema: Cadáveres e Mau Cheiro
responsavel: jose
status: final
build: B42.22
fatos: [cad-evolucao, cad-doenca, cad-combinacao, cad-moscas, cad-niveis, sono-bloqueio, cad-arrastar, cad-cova, cad-queimar, fogo-apagar, fogo-fogueira, cad-fogueira, cad-marca, cad-mascara]
video: voz ElevenLabs aplicada (04/12), final renderizado e aprovado pelo Jose (04/12); capa v5 na pasta do vídeo; cenas em projeto/ep33.js; prévia por ferramentas/previa-ep33.bat
---

# EP 33 — Cadáveres e Mau Cheiro · ROTEIRO v8 (revisado 04/12/2026: limiar do código do jogo, limpar cinzas)

**Ideia-guia:** Na B42, pilha de corpo deixa doente — enterre, queime ou fique longe.

Regras: selo `BUILD 42.22`; número só o que está nos fatos; nomes exatos do jogo; um elemento por vez.

## Frases (narração)

**0.** [sério] "Os zumbis que você mata continuam te matando."
- VISUAL: abertura padrão do canal (fluida) → pilha na porta, grama no chão.
- FATOS: cad-doenca

**1.** [calmo] "É o cheiro: ficar muito tempo perto de cadáveres deixa o seu personagem doente."
- VISUAL: parado perto da pilha, o cheiro sobe, moscas.
- FATOS: cad-doenca, cad-evolucao

**2.** [tenso] "Começa com um mal-estar, vira náusea, depois doença e febre. Na febre a vida cai, e você pode morrer."
- VISUAL: tosse, vomita, dor de cabeça e fica parado; moodle Doente: Mal-estar → Náusea → Doença → Febre.
- FATOS: cad-evolucao

**3.** [calmo] "Ela só começa com mais de cinco cadáveres por perto. Daí, quanto mais corpos e mais tempo ali, pior."
- VISUAL: corpos se acumulando; chips mais de 5 cadáveres → mais corpos → mais tempo.
- FATOS: cad-combinacao

**4.** [sério] "O sinal de perigo são as moscas zumbindo."
- VISUAL: moscas de perto.
- FATOS: cad-moscas

**5.** [tenso] "Aparece o moodle Mau Cheiro. Ele vai até Vapores Mortais: você não consegue respirar, saia daí."
- VISUAL: tosse e sai; Mau Cheiro → Vapores Mortais.
- FATOS: cad-niveis

**6.** [calmo] "E com Mau Cheiro você nem consegue dormir."
- VISUAL: quarto à noite, sentado na cama.
- FATOS: sono-bloqueio

**7.** [confiante] "Arrasta o corpo para longe. Dá até pra jogar por cima da cerca ou pela janela."
- VISUAL: arrasta; joga por cima da cerca e pela janela (animações do jogo).
- FATOS: cad-arrastar

**8.** [confiante] "Com a pá, cava uma cova: cabem cinco corpos em cada uma."
- VISUAL: cava com a pá; cova do jogo.
- FATOS: cad-cova

**9.** [confiante] "Ou queima: gasolina e uma fonte de fogo, longe da casa e com saco de areia por perto. O jogo diz que é melhor pras suas costas."
- VISUAL: galão + fogo na pilha longe da casa.
- FATOS: cad-queimar, fogo-apagar

**10.** [calmo] "Também dá com fogueira de três pedras: com ela apagada, coloque os mortos no mesmo quadrado e acenda."
- VISUAL: monta a fogueira de pedras, junta os corpos, acende.
- FATOS: fogo-fogueira, cad-fogueira

**11.** [sério] "No chão sobra uma marca preta, que fica ali mesmo sem a fogueira. Pra tirar, é limpar as cinzas com vassoura ou pá."
- VISUAL: corpos somem, fogueira retirada, fica a marca de cinzas do jogo; chips limpar cinzas, vassoura ou pá.
- FATOS: cad-marca

**12.** [calmo] "E máscara protege: de gás, respirador, cirúrgica ou de pó. A de gás precisa de filtro."
- VISUAL: ícones das máscaras.
- FATOS: cad-mascara

**13.** [confiante] "Matou, limpou."
- VISUAL: cova fechada, joinha.
- FATOS: —

## Arquivos para o vídeo (conferidos no repo em 23/11/2026)

**Ícones e moodles** (`projeto/assets/items` · `assets/moodles`):
- `Mood_NoxiousSmell` ✓ moodle
- `Mood_Ill` ✓ moodle
- `Item_Shovel` ✓
- `Item_Petrol` ✓
- `Item_Lighter` ✓
- `Item_Sandbag` ✓
- `Item_GasMask` ✓
- `Item_SurgicalMaskBlue` ✓
- `Item_DustMask` ✓

**Sons do jogo** (`projeto/assets/sfx`): tosse (frases 2 e 5), pá (8), isqueiro e fogo (9 e 10).

**Música:** `they_were_once_here` ✓

**Telas do jogo** (`referencias/telas-do-jogo`):
- menu "Pegar Cadáver", "Cavar Covas", "Enterrar Cadáver (x/5)": **sem print** → usar chip/ícone; print opcional (tirar no jogo em PT-BR)

**Modelos 3D:** `PZ.SOBREVIVENTE` (roupa padrão) · zumbis `PZ.zumbiPZ(i)` variados · S arrastando corpo, com pá, galão PZ.itemModel('gascan'); pilha de Z caídos

**Manifesto:** `projeto/ep33.ep.json` pronto (roteiro, fatos, sons, música, capa, post). Cenas feitas em 04/12 (`ep33.cfg.js` + `ep33.js`).

## Fatos
Todos em `info-validada/` (ver tabela do tema `cadaveres` e os ids citados).
