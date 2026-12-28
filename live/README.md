# Live — cenas, painel e bot (OBS + Streamer.bot)

Um estilo só, o HUD: jogo em tela cheia com janelas escuras e enxutas. São seis cenas, versão vertical 9:16 e comandos de chat. Tudo em HTML local: nada passa por site de terceiros.

## Instalar (uma vez, no PC da live)

1. `git pull` e `git lfs pull`.
2. Copie `live/config.local.exemplo.js` para `live/config.local.js` (fica fora do git) e abra para preencher as senhas dos passos 3 e 4.
3. **OBS** › Ferramentas › Configurações do servidor WebSocket: ligue e copie a senha para `obs.senha`.
- **Chat de todas as redes**: no Social Stream Ninja, em Global settings and tools › Mechanics, ligue *Enable remote API control of extension* e *Send chat messages to API server*; no Painel da live, cole o link da doca e clique em Salvar. Com ele ligado, o chat vem só do Ninja; o Streamer.bot segue nos alertas e nas respostas (Twitch e YouTube).
4. **Streamer.bot**: entre com a conta do canal (e a do bot) em Platforms › Twitch. Em Servers/Clients › WebSocket Server, ligue *Auto Start* e *Authentication*, defina a senha e copie para `streamerbot.senha`. Sem senha o bot lê o chat, mas não responde.
5. **OBS** › Docas › Docas de navegador personalizadas: nome `Live`, URL `file:///C:/caminho/do/repo/live/painel.html`. As duas luzes ficam verdes.
6. No painel: **Montar 1920×1080**. Cria a coleção de cenas "Manual Zomboid" (as suas outras coleções não são tocadas).
7. Na fonte **Câmera**, escolha a webcam. Na fonte **Jogo**, se a imagem não aparecer com o jogo aberto, escolha a janela do Project Zomboid.
8. OBS › Configurações: conta da Twitch em Transmissão; microfone em Áudio (depois monte de novo, para entrar o filtro); em Saída, ligue o Buffer de replay (60 s) e use 2500 kbps (o **Montar** já deixa o vídeo em 720p30).
9. Confira com os botões **Testar alertas** e digitando `!dica` no chat.

Montar de novo é seguro: mantém webcam e jogo escolhidos e refaz só posição, moldura e filtros que faltam. Atualizou os arquivos? Monte de novo.

## Na live

- **Iniciar transmissão** no OBS já abre "Em breve", zera o cronômetro (10 min) e liga o replay.
- **Morri** (ou `!morreu`): tela de morte, soma a morte, volta ao dia 1 e salva o replay.
- `!clipe`, ou o botão do painel: salva o replay e anota o horário, para virar Short.
- Vertical (TikTok, Shorts): **Montar vertical** cria outra coleção, em 1080×1920. O OBS transmite uma coleção por vez.

## Comandos

| quem | comandos |
|---|---|
| todos | `!comandos` `!dica` `!dia` `!mortes` `!tempo` `!discord` `!site` `!redes` `!humor medo` `!clipe`; em enquete aberta, só o número |
| moderador e dono | `!morreu` `!setdia 7` `!objetivo texto` `!cena jogo` `!cronometro 10` `!enquete Pergunta \| opção 1 \| opção 2` `!fimenquete` |

Textos, tempos de espera, avisos automáticos e dicas: `config.js`. Dica nova leva o id do fato de `info-validada/`.

## Arquivos

| arquivo | função |
|---|---|
| `config.js` | textos, comandos, dicas, posições das cenas (`GEO`) |
| `cena.html/.css/.js` | uma cena; `?cena=jogo&demo=1` abre no navegador sem OBS |
| `painel.html/.js` | doca do OBS; dono dos contadores e único ligado ao Streamer.bot |
| `montagem.js` | monta as cenas no OBS |
| `rede.js`, `comandos.js` | conexões; motor dos comandos |
| `teste.mjs` | `node live/teste.mjs`: comandos, senha, eventos e dicas |
| `fundos/` | seus vídeos de fundo por cena (`embreve.mp4`, `volto.mp4`…; ver `fundos/LEIA-ME.txt`) |
| `arte/` | cena da fogueira e zumbis (do 3D do canal) |

**A confirmar na primeira ligação real:** os campos do chat (o painel mostra os 3 primeiros eventos no Registro).

**Som das cenas:** cada cenário toca o próprio ambiente (tabela `SONS` em `cena.js`); não há música. Depois de atualizar, clique em Montar de novo para tirar a antiga “Música de espera”.
