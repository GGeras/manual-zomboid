# Passagem do EP35 — Conservas (04/12/2026, Jose → Bruno)

## Pronto
- Fatos: `info-validada/conservas.md` (arquivos e código do jogo, instalação 42.22.2). Nomes em `nomes-ptbr.md`.
- Roteiro proposto: `roteiros/ep35-conservas.md` (status `rascunho`; o Jose ainda não aprovou).
- Ícones já no repo (`projeto/assets/items/`): `Item_JarBrown`, `Item_JarGreen`, `Item_JarWhite`, `Item_JamPurple`, `Item_Jar_Roe`, `Item_GlassJar`, `Item_JarLid`, `Item_Vinegar`, `Item_Salt`, `Item_MagazineFarming5`, `Item_WaterBottle_Full`, `Item_Tomato`, `Item_Cabbage`, `Item_Potato`, `Item_Carrots`, `Item_Broccoli`, `Item_Eggplant`, `Item_Leek`, `Item_BellPepper`, `Item_Radish`.

## Falta para o rascunho
- Criar `projeto/ep35.ep.json` e `ep35.html` (`python pipeline/novo_ep.py 35 "Conservas"`), `ep35.cfg.js`, `ep35.js`, `audio/ns35.json` (lista com as frases) e o `.bat` da prévia (copiar `ferramentas/previa-ep33.bat`).
- Animação do preparo: `Bob_IdleMixingBowl` (`AnimSets/player/actions/MixingBowl.xml`) ainda não está em `pipeline/pz/lista.json`. No jogo a ação usa colher e tigela (`Base.Spoon`, `Base.CraftingBowl`), som `CraftPrepareCooking`. Sem extrair: ícone ou chip.
- Modelos 3D dos potes (`JarFoodTomatoes_Ground`, `JarFoodCabbage_Ground`, `LidJar`, `JarGlass_Ground`…) não estão em `assets/pz/models.js`. Sem extrair: ícone do pote.
- Ícone de faca: escolher entre os `Item_Knife*` do repo.

## Não confirmado (não afirmar)
- Se o pote herda a idade do vegetal na hora de fechar.
- Se dá para misturar vegetais no mesmo pote.
- O que acontece com a tampa quando a condição zera.
- Efeito da geladeira no pote.
- Tempo real no fogão (60/120 são valores do item; não prometer relógio).

## Prompt para o Claude do Bruno
```text
Trabalhe no EP35: Conservas. git pull na main, branch bruno/ep35.
Leia: CLAUDE.md, canal/passagem-ep35.md, roteiros/ep35-conservas.md, info-validada/conservas.md, canal/regras-conteudo-redes.md, canal/lugares-de-gravacao.md, canal/processo/11-regras-roteiro-e-pipeline.md.
Monte o primeiro rascunho: horta() e a cozinha de casaDentro(), melhorando sem trocar. Reuse o aprovado (python ferramentas/catalogo_aviso.py --aprovados).
Abertura padrão do canal (window.EP.abertura = aberturaZumbi). Voz provisória (Piper), prévia pelo .bat, inspeção com 0 avisos.
Fato novo confirmado no jogo (media e projectzomboid.jar) entra em info-validada/, mesmo que o vídeo não use.
Sem render final nem capa até o Jose aprovar a prévia.
```
