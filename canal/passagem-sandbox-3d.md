# Passagem — catálogo 3D na Sandbox (15/12)

Resumo do lote de 15/12 (Bruno + Claude) e do que fica para lotes futuros.

## Feito (na main)
| PR | o quê | números |
|---|---|---|
| #290 | Árvores em caixas (bordo e azevinho em molde de caixas; demais em planos cruzados) | pacotes por espécie em `projeto/assets/tiles/arvores3d/` |
| #292 | Portas da Sandbox no tamanho da malha do catálogo, centradas no vão da parede (`plataforma/app/src/sandbox/portas.ts`) | casa 0,78×1,93; madeira 0,80×1,96; banheiro 0,72×1,43; baixa 0,80×1,43 |
| #294 | Moldes de móveis (2 rodadas, `projeto/pipeline/pz/moveis3d.py`) | itens 3D 1208→1767; modelos 434→652; 355 em molde, 31 formato livre |
| #296 | Ações `acao.*` em loop num personagem (menu Animação "ação: …") | 15 de 18 |
| #298 | Vegetação: espécies de árvore, horta (seletor Estado) e folhagem (seletor Desenho) | 14 + 55 + 9 |
| #305 | Animais podres, esqueletos, sem cabeça, `cow_onhook` como pose; M/F_body fora do painel | 38 + 75 + 9 + 1 |

## Falta renderizar / subir
1. **Figuras das 11 árvores** (`vegetacao.arvore_*`): numa main com LFS completo, `node pipeline/figuras.mjs` (se faltar Chromium do Playwright, `PZ_CHROME` = Chrome do sistema). Sem isso não aparecem na Sandbox.
2. **Upload de novo a partir da main**: `python plataforma/scripts/sandbox_modelos.py --paralelo 4`. O upload do #296 saiu de worktree (1165 arquivos) e pode ter subido versão velha; o do #298 deixou 198 de fora sem conferir.
3. **Conferir na Sandbox** (com login): ações em movimento, vegetação, animais e portas. Nenhum agente conseguiu entrar (login GitHub).

## Lotes futuros (trabalho novo)
- **145 peças fora dos moldes** (lista em `gerar.log` da integração; regerar com `moveis3d.py --familia ... --atualizar` para ver as linhas FORA): maioria das luminárias, cubículos, trilhos de hospital, toldos curvos, camadas de cima das pilhas de caixote.
- **31 modelos em formato livre** (13 máquinas, 5 mesas, outros): candidatos a molde próprio.
- **3 ações com objeto na mão**: `acao.machadoNaMao`, `acao.inHand`, `acao.inHandL` — precisam de seletor de item na Sandbox.
- **5 `animacao.ep.*`** (aberturaZumbi, aberturaFogueira, luzSandbox, setaObjeto, pesAcimaModais): cenas/ajustes de vídeo, não colocáveis. Fora por decisão.
- **Gancho do `cow_onhook`**: sprite no jogo; seria caixa 3D com o sprite (regra 14).
- **Folhagem**: 9 grupos entraram; o resto da vegetação é chão/parede/varal (não colocável).
- **Portas de cerca** ficaram fora do ajuste de portas.

## Limpeza local (PC do Bruno)
- Worktrees `.claude/worktrees/wf_b6a4920e-bf0-1`, `-2`, `-3` e branches locais `claude/animais-corpo`, `claude/vegetacao-sandbox`, `claude/sandbox-acoes`.
- Servidores Vite deixados nas portas 5191 e 5391.
- Ambiente: `git lfs pull` falhando no índice (`index.lock` velho); Playwright sem Chromium.
