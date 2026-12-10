# 16 — Vídeo 3D: regras de qualidade e de custo (10/12/2026)

Lições do teaser "Diário de sobrevivente" (v7 → final, 6 rodadas de ajuste). Ler antes de montar ou ajustar qualquer vídeo em 3D (câmera livre, 1ª pessoa, cinemático).
**REGRA** = pedido do Jose. **POSSÍVEL REGRA** = aprendido nos ajustes; seguir, salvo pedido contrário.

## 1. Imagem — REGRA (Jose)
1. **Causa antes do efeito.** Sangue, detrito ou dano só depois do que o causou. Nada surge do nada.
2. **Cenário contínuo.** Parede da porta com o mesmo material e acabamento das vizinhas. Plano que mostra o alto tem teto.
3. **Personagem integrado** (não "recortado"): brilho próprio baixo (sobrevivente ~0,035, zumbi ~0,07), luz quente de borda vinda da fonte de luz, sombra de contato no chão e o mesmo acabamento (grão + vinheta) para tudo.
4. **Som e imagem no mesmo quadro.** Som de página = folha virando; porta, passo e pancada idem.
5. **Objeto físico no sentido real.** Página vira para o lado certo do livro; porta quebrada cai e **fica no chão**. Nunca piscar nem sumir.
6. **Continuam valendo:** itens só do catálogo; só peças do jogo em 3D (sem camada 2D); câmera estável, tremor só em plano de medo; em 1ª pessoa, parte do corpo sempre visível; prévia no chat; final em alta qualidade **no limite do Reels**.
7. **Resolução máxima = a do Reels: 1080×1920** (Jose, 10/12). Vídeo e capa nunca acima disso (sem `--scale 2`, sem 4K, sem `deviceScaleFactor: 2`): o Instagram reduz para 1080 e o resto é só tempo de render e arquivo pesado. Qualidade vem de luz, nitidez e bitrate (`--crf 16 --preset slow`), não de pixels a mais.

## 2. Imagem — POSSÍVEL REGRA
- **Malha nova: medir antes de animar.** Antes de mexer numa parte (folha, porta, tampa), medir eixo (onde fica a lombada/dobradiça) e a ilha de UV. A folha levou 3 rodadas porque a direção foi deduzida.
- **Objeto no chão** deitado e apoiado (girar até a maior face ficar para baixo). Luz/chama sempre sai de um objeto visível (isqueiro no chão), nunca solta no ar.
- **Sangue no escuro:** material que reage à luz (Lambert). Material "Basic" parece aceso.
- **Peça pequena presa à mão** (folha, isqueiro) não projeta sombra: a sombra dela mancha a peça de laranja.
- **Item fora do pacote do jogo** (ex.: `w_lighter`): converter a malha original (`fbxbin`) e anotar em `pipeline/pz/lista.json` (`_obs`).

## 3. Áudio — POSSÍVEL REGRA
- **Atraso dos planos:** cada plano começa em **T + 0,2 s** do `cfg` (`ep-core`: `(T+0,3)*30-3` quadros). O áudio usa o mesmo atraso (`SHIFT = .2`); duração do vídeo = `(END+0,3)*30+24` quadros.
- **Medir o ataque** de cada som (onde ele "bate") e alinhar o ataque ao quadro, não o início do arquivo.
- **Corte de cena corta o ambiente anterior**; exceção: som de passagem (trovão).
- **Voz em falas separadas,** cada uma no seu plano; efeitos abaixam sob a voz (sidechain); música -33 LUFS; total -16 LUFS em 2 passadas. Modelo pronto: `projeto/epdiario.sfx.py`.

## 4. Processo — menos retrabalho e menos tokens
- **Conferir antes de renderizar:** quadros-chave no navegador (`window.__seek(t)`, `document.body.style.zoom=.3`). Render só da prévia; o final (1080×1920) uma única vez, no fim.
- **Um lote de ajustes por rodada.** Jose manda todos os pontos juntos, com tempo (ex.: "00:06").
- **Erro repetido = referência exata:** print ou tempo com o lado certo ("vira da direita para a esquerda").
- **Branch nova sempre da `main`**, nunca de branch de episódio (sair da `bruno/ep38` gerou 13 conflitos fora do tema).
- **Não assistir o vídeo inteiro para checar:** loudness por `ffmpeg ebur128`, imagem por quadros.

## 5. Código — erros que custaram rodadas
- Comentário `//` no meio de uma linha longa apagou código 2 vezes: **comentário na própria linha**.
- Variável de teste nunca usa nome do motor (`window.__F` é do engine) e sai antes do commit.
- Parênteses com `??`: `a + b ?? c` vira `(a + b) ?? c`.

## 6. Capa (gerador v5)
- Capa avulsa (fora dos grupos de 3): grupo próprio em `capas/gerar_capas.py` com `num`/`rotulo` no lugar de EP/número e `marca` no selo (ex.: teaser = `NOVO 3D`, `TEASER DIÁRIO`).
- Cabeças (`capas/meta/NN.txt`) saem no tamanho real da foto (corrigido 10/12: antes vinham em 2× no Windows e era preciso dividir à mão).
- Windows numa worktree sem `node_modules`: `NODE_PATH=<checkout principal>/node_modules` antes do `capas/r3d.py`.
