# Passagem do EP33 (04/12/2026)

**Histórico.** Não é regra nem pendência; o volume em vigor está em `canal/padrao-audio.md`.

Sessão encerrada pelo Jose. **Os ajustes de volume ficam com o Claude do Bruno.**

## Feito (já na `main`)
- **EP33 (Cadáveres e Mau Cheiro):** vídeo final (73,2 s) aprovado pelo Jose; roteiro v8, status `final`.
- **Capa v5:** "ZUMBI MORTO / AINDA MATA". O gerador agora roda no Windows (`projeto/capas/README.md`).
- **Padrão de volume:** `canal/padrao-audio.md`, aplicado no `projeto/pipeline/build.py` (constantes `VOL`).
- **Catálogo:** animações e elementos do EP33 na Central, para revisão; no render final, o que mudou sobe sozinho com antes | depois.
- **Regras novas no `CLAUDE.md`:** código do jogo é a referência absoluta; abertura é sempre o mesmo take; volume (item 13).
- Entraram junto os ajustes do EP32 que estavam na cópia local. O PR #123 entrou na `main` no mesmo momento.

## A fazer: volume (Claude do Bruno)
Pedido do Jose: o volume do vídeo tem que baixar e estabilizar como um todo; a música de fundo do EP33 ficou um pouco alta em relação à dublagem.

| medida no EP33 | entregue (padrão antigo) | teste só do áudio (padrão novo) |
|---|---|---|
| Vídeo inteiro | -14,9 LUFS | -16,1 LUFS |
| Trecho mais alto (3 s) | -11,6 LUFS | -12,8 LUFS |
| Pico verdadeiro | -1,4 dBTP | -1,9 dBTP |

- O padrão novo **ainda não foi ouvido** em nenhum vídeo renderizado: conferir no próximo e ajustar os números se preciso (tabela, `VOL` e `CLAUDE.md` item 13 juntos).
- A queda da música sob a voz (`talk`, em `st_audio`) quase não engata: no EP33, passou da metade em só 8% do tempo (medido). Não foi alterada.
- O EP33 não foi renderizado de novo.
- `padrao-video-gravado.md` só teve o número atualizado; não conferi se o vídeo gravado passa por algum nivelamento.

## A fazer: outros
- ~~**Hash do catálogo**~~ feito (04/12): sons e prints pelo oid/tamanho do LFS, igual com ou sem `git lfs pull`.
- ~~**`central-sync`**~~ feito (04/12): item fora da `main` só sai da Central após 7 dias.
- **Central:** Jose revisar os itens do EP33. Prévias de `cenario.casaFora`, `tiles`, `cercado`, `raio`, `house`, `stream`, `river` feitas em `catalogo-prev.js` (04/12): falta rodar `ferramentas\catalogo.bat` no PC do Jose. O #125 foi revertido (#128): 169 itens voltam sem prévia até esse render.
- **Avisos do EP33:** aos 36,3 s o corpo arremessado encobre parte do personagem; tela final parada 1,83 s (limite da checagem: 1,40 s).
- **Música** `they_were_once_here` segue sem aprovação em `assets/music/aprovadas.json`.
- **Capa** não é gerada sozinha pelo `.bat` do final.
- **Do PR #123:** sprites ainda não extraídos (descrição do PR). `s_pills` **já reextraído**: o clipe da `main` é idêntico ao reextraído no PC do Jose (conferido 04/12) e a Central tem a prévia dessa versão.
- Branch `claude/ep33-ajustes` pode ser apagada (já toda na `main`; daqui não tenho permissão).

## No PC do Jose
Vídeo e capa do EP33: `ep33-trabalho\projeto\out\Video 33 - Cadáveres e Mau Cheiro\` (fora do git). Há um stash "local-antes-revisao-0412b" guardado.
