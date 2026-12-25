# 17 — Roteiro profissional (ponteiro, 20/12/2026)

§1, §2, §2a, §2b, §4, §5 e §6 foram para **`canal/roteiro.md`** (estrutura, escada didática, receita do v1, ficha da tomada) e **`canal/portoes.md`** (conferência antes da prévia). Texto antigo, com o histórico v7–v14 da abertura: `versoes/canal-2026-12-20/processo/17-roteiro-profissional.md`.

## 3. Abertura "Noite na mata" (`aberturaFogueira`): só EP46 a EP66
**Desligada do EP67 em diante** (Bruno, 25/12): o vídeo começa no gancho (`canal/roteiro.md` §2). O motor (`EP.semAbertura`, automático) tira a abertura, o susto, o som e o logo de entrada; o ícone do canto e o cartão final ficam. No cfg: `OFF: 0.1`.

- **Ideia:** no apocalipse, quem lê o manual passa a noite vivo. 2 s, só ambientação: ninguém age, sem susto.
- **Cenário:** `cenario.sb_acampamentoMata`, noite pelo mapa de luz do jogo (clarão só do fogo e dos lampiões). Plano geral do sul entre as árvores; plano rente ao fogo com ele lendo o manual; zumbis parados na neblina ao fundo.
- **Transição:** a capa do manual queima a partir da fogueira e abre o episódio.
- **Som:** só ambiente do jogo (`python pipeline/abertura_som.py` → `assets/base/abertura-fogueira.wav`); o `build.py` troca sozinho.
- **Uso**, antes de montar o cenário do episódio: `await prepararAbertura(); window.EP.abertura = aberturaFogueira;` e `OFF: 2.0` no cfg.
- Correção na abertura é feita uma vez, no código dela (`projeto/animacoes.js`), nunca no episódio. A inspeção começa depois de `EP.OFF`.
- A antiga (`aberturaZumbi`) fica só nos episódios já feitos.
