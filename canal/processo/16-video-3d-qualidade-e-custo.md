# 16 — Vídeo 3D: regras de qualidade e de custo (10/12/2026)

Lições do teaser "Diário de sobrevivente" (v7 → final, 6 rodadas de ajuste). Ler antes de montar ou ajustar qualquer vídeo em 3D (câmera livre, 1ª pessoa, cinemático).
**REGRA** = pedido do Jose. **POSSÍVEL REGRA** = aprendido nos ajustes; seguir, salvo pedido contrário.
**Valem aqui também** (Bruno, 15/12): as regras de cena de `canal/regras-de-cena.md` (luz L, objetos O, personagem e transição P, continuidade N, corte G) e os portões de `canal/portoes.md`. No curta sem modal, a área T vale para a legenda e os textos de tela.

## 1. Imagem — REGRA (Jose)
1. **Causa antes do efeito.** Sangue, detrito ou dano só depois do que o causou. Nada surge do nada.
2. **Cenário contínuo.** Parede da porta com o mesmo material e acabamento das vizinhas. Plano que mostra o alto tem teto.
3. **Personagem integrado** (não "recortado"): brilho próprio baixo (sobrevivente ~0,035, zumbi ~0,07), luz quente de borda vinda da fonte de luz, sombra de contato no chão e o mesmo acabamento (grão + vinheta) para tudo.
4. **Som e imagem no mesmo quadro.** Som de página = folha virando; porta, passo e pancada idem.
5. **Objeto físico no sentido real.** Página vira para o lado certo do livro; porta quebrada cai e **fica no chão**. Nunca piscar nem sumir.
6. **Continuam valendo:** itens só do catálogo; só peças do jogo em 3D (sem camada 2D); câmera estável, tremor só em plano de medo; em 1ª pessoa, parte do corpo sempre visível; prévia no chat; final em alta qualidade **no limite do Reels**.
7. **Resolução máxima = a do Reels: 1080×1920** (Jose, 10/12; vídeo longo do YouTube: 1920×1080 a 60 fps, `canal/longo/`). Vídeo e capa nunca acima disso (sem `--scale 2`, sem 4K, sem `deviceScaleFactor: 2`): o Instagram reduz para 1080 e o resto é só tempo de render e arquivo pesado. Qualidade vem de luz, nitidez e bitrate (`--crf 16 --preset slow`), não de pixels a mais.

## 2. Imagem — POSSÍVEL REGRA
- **Malha nova: medir antes de animar.** Antes de mexer numa parte (folha, porta, tampa), medir eixo (onde fica a lombada/dobradiça) e a ilha de UV. A folha levou 3 rodadas porque a direção foi deduzida.
- **Objeto no chão** deitado e apoiado (girar até a maior face ficar para baixo). Luz/chama sempre sai de um objeto visível (isqueiro no chão), nunca solta no ar.
- **Sangue no escuro:** material que reage à luz (Lambert). Material "Basic" parece aceso.
- **Peça pequena presa à mão** (folha, isqueiro) não projeta sombra: a sombra dela mancha a peça de laranja.
- **1ª pessoa no quadro em pé (9:16):** o campo lateral é estreito; mão só aparece com o braço esticado. Olhar que sobe ou varre: câmera **por cima do ombro** (cabeça, chapéu e ombro na borda), `ombro` nas câmeras `olhos`/`andando` (Helicóptero v16).
- **Fumaça e vapor perto da lente** viram véu branco no cenário: somem a menos de ~2 m da câmera.
- **Personagem colado numa luz forte** (fogueira) estoura e parece aceso: escurecer a cor dele conforme a distância da luz.
- **Porta que fecha para dentro no escuro** leva ~0,3 s (9 quadros a 30 fps); mais rápido, a folha não aparece no vão e a porta parece piscar.
- **Item fora do pacote do jogo** (ex.: `w_lighter`): converter a malha original (`fbxbin`) e anotar em `pipeline/pz/lista.json` (`_obs`).

## 3. Áudio — POSSÍVEL REGRA
- **Atraso dos planos:** cada plano começa em **T + 0,2 s** do `cfg` (`ep-core`: `(T+0,3)*30-3` quadros). O áudio usa o mesmo atraso (`SHIFT = .2`); duração do vídeo = `(END+0,3)*30+24` quadros.
- **Medir o ataque** de cada som (onde ele "bate") e alinhar o ataque ao quadro, não o início do arquivo.
- **Corte de cena corta o ambiente anterior**; exceção: som de passagem (trovão).
- **Som de golpe no quadro:** balanço 0,2 s antes do impacto, pancada no quadro do impacto, reação do zumbi 0,03 s depois.
- **Voz em falas separadas,** cada uma no seu plano; efeitos abaixam sob a voz (sidechain); música -33 LUFS **no vídeo pronto** (medir depois do ganho final: no Helicóptero v16 ela entrava em -33 e saía em -27,6); total -16 LUFS em 2 passadas. Modelo pronto: `projeto/epdiario.sfx.py`.

## 4. Processo — menos retrabalho e menos tokens
- **Conferir antes de renderizar:** quadros-chave no navegador (`window.__seek(t)`, `document.body.style.zoom=.3`). Render só da prévia; o final (1080×1920) uma única vez, no fim.
- **Ação presa à palavra, medida na voz real.** A voz real (ElevenLabs) sai bem mais rápida que a provisória (Piper; ~20% mais curta), então tudo marcado em quadros fixos sai do lugar. Golpes, sons e gestos são marcados na palavra (`tools/palavras_tempo.py`, fala por fala); ao chegar a voz real, medir de novo e refazer as marcas antes do final. Modal em fração da fala (`at(k, f)`) se ajusta sozinho, mas conferir onde o ritmo muda.
- **Quadro exato da cena no navegador:** início da cena k = `window.__CUTS[k] / 30` (a conta `OFF + T[k]` erra alguns quadros, o bastante para julgar errado um golpe). O navegador guarda o JS antigo: recarregar com `?v=N` e confirmar o código novo.
- **Roteiro de dicas:** estrutura e duração em `canal/roteiro.md` (um fato forte por fala; fato secundário sai).
- **Um lote de ajustes por rodada.** Jose manda todos os pontos juntos, com tempo (ex.: "00:06").
- **Erro repetido = referência exata:** print ou tempo com o lado certo ("vira da direita para a esquerda").
- **Branch nova sempre da `main`**, nunca de branch de episódio (sair da `bruno/ep38` gerou 13 conflitos fora do tema).
- **Não assistir o vídeo inteiro para checar:** loudness por `ffmpeg ebur128`, imagem por quadros.

## 5. Código — erros que custaram rodadas
- Comentário `//` no meio de uma linha longa apagou código 2 vezes: **comentário na própria linha**.
- Variável de teste nunca usa nome do motor (`window.__F` é do engine) e sai antes do commit.
- Parênteses com `??`: `a + b ?? c` vira `(a + b) ?? c`.
- Worktree nova: `git lfs pull` antes do Piper (sem a voz em LFS, `INVALID_PROTOBUF`).
- Fim do vídeo: o quadro final parado fica em até 1,4 s (gate G3 do render final).
- Entrega para baixar pelo GitHub: vídeo nunca entra no repo; vai como release em **rascunho** (só quem tem acesso vê) e é apagada depois de baixar.

## 6. Capa (gerador v5)
- Capa avulsa (fora dos grupos de 3): grupo próprio em `capas/gerar_capas.py` com `num`/`rotulo` no lugar de EP/número e `marca` no selo (ex.: teaser = `NOVO 3D`, `TEASER DIÁRIO`).
- Cabeças (`capas/meta/NN.txt`) saem no tamanho real da foto (corrigido 10/12: antes vinham em 2× no Windows e era preciso dividir à mão).
- Passo a passo por episódio: título = 1ª fala; cena em `capa3d.js` (`SC['NN']`), título e elementos no grupo de `capas/gerar_capas.py`; `python capas/prep_icones.py Item_X` para ícone novo; `python capas/r3d.py NN` e `EP=NN python capas/gerar_capas.py`; copiar `capas/saida_v5/capa-epNN.jpg` para `referencias/capas/finais/epNN.jpg` antes do `final.bat`.
- Windows numa worktree sem `node_modules`: `NODE_PATH=<checkout principal>/node_modules` antes do `capas/r3d.py`.

## 7. Curta "Ferro-velho" (13/12, 16 rascunhos) — POSSÍVEL REGRA
Lições dos ajustes do curta (`roteiros/curta-ferro-velho.md`, `projeto/epferro.*`).

**Animação e naturalidade**
- Pé preso no chão ao andar; velocidade tirada da passada medida do clipe.
- Virar com passos ou com os clipes de giro do jogo (`s_turn45/90/180`, `s_aimturn*`); nunca girar parado nem em 1 quadro. Caminho em curva suave.
- Troca de clipe sem salto: alinhar a raiz do clipe que sai; nunca cortar a mistura no meio.
- Pose de guarda em camada: só o tronco de cima segue a pose; conferir a cabeça sobre a pelve.
- Objeto pesado: sobe devagar, ele só anda já de pé; sai do chão só quando a mão toca e nunca gira no ar.
- Chegada do personagem casada com o quadro da ação.
- Tipo de arma pelo script do item (1 ou 2 mãos). Item preso ao osso de apoio medido; mão → cinto no quadro em que a mão passa.
- Zumbi: clipe de reação certo (em pé × caído), recuo a cada golpe, cai fora do caminho seguinte.
- Golpe: de frente para o alvo (até ~5°), clipe de ataque que não torce o tronco, ~1 m entre corpos e arma alcançando a cabeça (medido).
- Zumbis em cena desde o início, reagindo ao som.
- Horda: espaço ≥ 1,2 m, andar individual, para em obstáculo, nunca em fila.
- A ação continua durante o pensamento narrado. A cabeça olha o que importa, nunca a câmera.

**Câmera**
- Cabeça nunca cortada (exceção: 1ª pessoa por cima do ombro, onde cabeça, chapéu e ombro ficam de propósito na borda); nada do cenário corta o quadro.
- 1ª pessoa: sem pescoço, braço e ferramenta visíveis, alvo inteiro.
- Corte só depois da ação terminar com o personagem em quadro, ou corte no movimento.
- Duelo: os dois inteiros no quadro; plano por cima do ombro mostra o rosto.
- Movimento grande de câmera só depois de a ação ser lida.
- Último plano segura antes do preto.
- Take lento: comprimir a ação, não a pausa.

**Legenda** (`cinema/legendas.py`, estilo `linha`)
- Uma linha por vez, no tempo da voz medida; ~84 px em 1080; longe dos botões do Shorts.
- Quebra na vírgula ou reticência; linha nunca termina em palavra de ligação ("e", "de", "que").
- Entra 0,06 s antes da fala; a última linha fica ~0,45 s depois da voz.

**Som**
- Sem buraco de ambiente: janela de 3 s ≥ ~−24 LUFS, salvo silêncio proposital.
- Som repetido varia (tom ±5%, arquivos alternados); arquivo baixo demais é levantado.
- Som alto e repetitivo (alarme) fica sob a voz e cai com a distância.
- Tudo que se move faz som (passos em 1ª pessoa, baque do corpo caindo).
- Nada por cima da fala: reação entra depois da frase; ganho de cada fala pela emoção.
- Horda distante abafada e só depois de mostrada.
- Limitador real, pico ≤ −1,5 dBTP. Só sons do jogo, sem chiado nem loop ruim.

**Iluminação e cor**
- Objeto sem brilho próprio; só fontes reais (farol).
- Sol baixo com sombra no cenário inteiro; sem disco falso de sombra sob o personagem.
- Uma vinheta só (html e look não se somam).
- Cor por ato com transição gradual; tremor só no impacto.

**Elementos e cenário**
- Só 3D, sem sprite 2D; tamanho real medido.
- Nada flutua; pilhas apoiadas umas nas outras.
- Desgaste pela textura do jogo; peça que falta no carro fica no chão ao lado.
- Detalhe fora do caminho da ação; chão variado; sem objeto repetido.
- Cenário continua até o horizonte quando a câmera sobe.

**Processo**
- A cada rodada, ver quadros-chave do vídeo pronto e corrigir o **tipo** de erro no vídeo inteiro.
- Medir em vez de olhar: ângulo, distância, brilho e LUFS por janela.
- Tempos de ação num lugar só (`plano.acao`), lidos pelo vídeo e pelo som.
- Rascunho 480p/15 fps; final uma vez, no fim.
