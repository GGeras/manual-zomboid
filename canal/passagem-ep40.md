# Passagem EP40 (Ferraria) — Jose → Bruno (08/12/2026)

Branch: `bruno/ep40-revisao2` (a `claude/ep40-ferraria` já entrou na main). Estado: **rascunho**, prévia aprovada pelo Jose como "bem melhor"; falta voz real (ElevenLabs), música, capa e render final.

## O que está pronto
- Fatos: `info-validada/ferraria.md` (fer-*). Livros Ferraria I–V cobrem **1 a 10** (2 níveis cada).
- Roteiro: `roteiros/ep40-ferraria.md` (13 cenas, `nicho: metal, forja, ferraria`). Falas em `projeto/audio/ns40.json` e `projeto/ep40.cfg.js`.
- Cenas: `projeto/ep40.js` + `ep40.cfg.js`; inspeção `node pipeline/inspect.mjs 40` = 0 avisos.
- Lugar novo: `oficinaMetal()` em `projeto/cenarios.js` (registrado em `canal/lugares-de-gravacao.md`). Metal/forja/solda/cerâmica/vidro/armaduras; animais e couro continuam na fazenda.
- `ep40.ep.json`: música `work_fast`, sem sfx, capa e post preenchidos (capa só no final).

## Pendências / avisar o Jose
- Marcar o nicho do lugar novo na Central (Mapas).
- Barra de Ferro sem malha no jogo (só ícone no HUD).
- Itens/malhas/sprites novos "a revisar" no catálogo; música e clipe `s_smith` não aprovados.
- ~~Tempos do cfg da voz provisória~~ feito: voz real ElevenLabs aplicada (revisão 3).
- **Subir o catálogo do EP40 à Central (só no PC do Jose, que tem a `SUPABASE_SECRET_KEY`)**: na raiz do repo, `git pull` e depois
  `python plataforma/scripts/catalogo_mudancas.py 40 --simular` (confere a lista) e `python plataforma/scripts/catalogo_mudancas.py 40` (renderiza as prévias e sobe, atual × anterior).
  Devem subir: `cenario.oficinaMetal`, `animacao.s_smith` (novos) e `cenario.lago`, `animacao.s_tying` (estavam desatualizados). No PC do Bruno não sobe (sem a chave).
- Aprovar ou trocar: música `work_fast` (aviso do `validar --ep 40`) e o grupo de capa FORJA (`canal/padrao-capas.md`, proposta).
- EP41 reaproveita a oficina (forno de cúpula, cerâmica/vidro); EP42 armaduras. Plano: `rascunho/plano-ep40-42.md`.

## Como rodar
`ferramentas\previa.bat 40` (da pasta do worktree ou depois de liberar a branch).

## Revisão 08/12 (Bruno) — cenário, caminhada, mesas e ícones
- Cenário: muro de pedra do jogo (StoneWall B42) no lugar do tijolo com janela; sem cerca de casa e sem serra de fita; chão de terra + lajes de pedra; mato, árvores e arbustos do jogo nas bordas; menos queimado no carvão (3 manchas leves junto do poço).
- Mesas: bancadas rústicas do jogo (Mesa de Troncos / Mesa Rústica) no lugar da mesa de metal e da dobrável; itens maiores e assentados; livros fechados (`bookfancyclosed`) em pilha; chapa na bigorna no tamanho dela; fole da forja avançada sem o quadrado preto.
- Personagem: anda entre as estações (andar do jogo a 1,45×, sem patinar) — chega ao poço, acompanha as forjas (cena 2), vai da primitiva à simples (cena 3), da forja à bigorna (4), da bigorna aos livros (10) e volta (11); ao lado da bigorna, nunca dentro da forja.
- Ícones: trocam junto com a fala (primitiva → simples), carvão na receita do pedaço, armadura com o ícone da Armadura Corporal de Metal (cenas 9 e 12), livros com os níveis (I 1-2, III 5-6, V 9-10) e o chip corrigido para "nível 1 ao 10" (dizia 1 ao 9).
- Inspeção: 1 aviso — 1º quadro da cena 2, durante o escurecer da transição (pés 20 px abaixo do limite).
- Sprites novos (Tiles2x.pack): `walls_pedra_96/97`, `crafted_02_90/91`, `crafted_04_108/109` — "a revisar" no catálogo.
- Autorrevisão (08/12): muro de pedra sem riscos escuros nas emendas (sem `solida`; bordas do desenho limpas, sem os "postes" acima do muro); toras do poço no tamanho certo e no chão; caixa cortada removida do terreiro.

## Revisão 2 (08/12, Bruno) — cascalho, fornalha sem bigorna, bigorna e mesas
- Chão: Cascalho do jogo (`blends_street_01_55` + variações) no lugar da terra e da grama do meio; lajes de pedra são o piso principal das forjas e bancadas. Grama, árvores e arbustos só nas bordas.
- Cena 3: nova fala sobre a **Fornalha Simples**: 40 Blocos de Pedra e **sem bigorna**; o traço **Alvenaria** (ou Conhecimento em Ferraria) já traz a receita. Fatos novos `fer-fornalha-simples` e `fer-fornalha-traco`, conferidos nos arquivos do jogo (`entity_furnace_ii.txt`, `character_traits.txt`). Ele anda até a Fornalha Simples (canto esquerdo); ícones 40 BLOCOS + Alvenaria (`trait_mason`, do jogo).
- Bigorna: caixa na largura do desenho (a ponta do chifre aparecia cortada); itens agora em cima da bigorna (antes afundavam); o ferreiro fica junto dela (antes ficava longe).
- Mesas: caixa do ladrilho inteiro (cortava as pontas e fazia um entalhe na emenda).
- Câmera das cenas da bigorna mais baixa: os chips não cobrem mais a bigorna. Toras do poço (cena 1) em tamanho real.
- Prompt do ElevenLabs atualizado (`ep40.ep.json`, campo `roteiro`).

## Revisão 3 / final (08/12, Bruno)
- Cascalho só numa faixa em volta das lajes de pedra; voltaram a trilha de terra pelo capim, o terreiro de terra do carvão e a grama em volta.
- Ícone da Pinça de Ferreiro corrigido: `Item_BlacksmithTongs` (o ícone do item `Base.Tongs` no jogo); antes saía `Item_Tongs` (pinça de cozinha).
- Voz real (ElevenLabs, Jhony Tygas v4, s45/sim75): `audio/n40_elevenlabs.mp3`, 70,9 s, `check_vo` OK; tempos em `audio/n40.tempos.txt`.
- Roteiro `aprovado` (ok do Bruno para o final); inspeção 0 aviso. Render final pelo `final.bat 40` (com capa e catálogo).

