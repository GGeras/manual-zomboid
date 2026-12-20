# CLAUDE.md — regras do repo Manual Zomboid

Fonte única do canal **Manual Zomboid** (Shorts de Project Zomboid, Build 42). Jose (dono) e Bruno (sócio), cada um com seu Claude.
Ler este arquivo, `README.md` e `COLABORACAO.md` antes de trabalhar.

## 1. Nunca inventar dados do jogo
- Todo dado do jogo (regra, número, item, habilidade, moodle, menu, texto de ajuda) vem **só** de `info-validada/`. Não achou = não existe.
- Número só se estiver na tabela; sem número: qualitativo ou barra sem escala.
- Nomes PT-BR só de `info-validada/nomes-ptbr.md`. `info-validada/_nao-usar.md` é proibido.
- Não perguntar fatos do jogo ao Jose: confirma (seção 3) ou corta a frase.

## 2. Validado × rascunho
- `info-validada/`: fato com build **B42.20+** ou arquivo do jogo + fonte. Pode ir para vídeo.
- `rascunho/`: dúvida, B41, sem build, ideia. **Nunca** vai para vídeo.
- Linha de fato: `| id | fato | build | fonte | usado em |`. `projeto/pipeline/fatos.json` é gerado por `python ferramentas/validar.py --gerar` (nunca editar à mão). O `build.py` barra fato fora de `info-validada/`.
- Status do roteiro: `rascunho → validado → aprovado → final → publicado`. Publicado não é reeditado.

## 3. Validar um fato
1. Fonte: arquivos do jogo (`media/scripts/generated` números; `lua/shared/Translate/PTBR` nomes; `lua/shared/Sandbox/Apocalypse.lua` padrões) → web com build 42.20+.
2. **O código do jogo é a referência absoluta** (Jose, 04/12): `projectzomboid.jar` e `media/` vencem wiki, guia e relato. Conflito sem resposta no código = não afirma. B41 ou sem build = rascunho.
   - Atalho: `referencias/dados-do-jogo/` já traz itens, receitas, traços, moodles, sandbox, horta, animais etc. extraídos do jogo (`README.md` dela); `python ferramentas/dados_jogo/buscar.py <item>` e `jar.py <classe> <método>` para o jar.
3. Confirmado: mover para `info-validada/<tema>.md` com build e fonte → `validar.py --gerar` → PR. CI `validar` verde → quem abriu faz o merge (sem code review).

## 4. Regras do canal (Jose)
1. Conteúdo **sobre o jogo**, fiel em regras, sons e elementos.
2. Visual original: modelos (`pz: true`), ícones `Item_*`, moodles `pz:Mood_*`/`pz:Status_*`, sons e músicas do jogo.
3. Personagem sempre igual nos vídeos de dicas (`PZ.SOBREVIVENTE`; curta/história 3D tem personagens, roupas e vozes livres, regra 17): jaqueta verde, camiseta clara, jeans e bota marrom, **sem mochila** (Jose, 14/12). Episódio que precisa mostrar mochila veste a do jogo só nele (`EP.visual = { pack: [...] }`, ex.: EP43 com `bighikingbaggreen`).
4. Tela do jogo = réplica de print real (`referencias/telas-do-jogo/`) com textos de `nomes-ptbr.md`; sem print, ícone ou chip.
5. Prévia antes do final; o Jose aprova a prévia.
6. Respostas: poucas palavras, diretas, em blocos, em português.
7. Faça só o que foi pedido.
8. Render sempre pelo `.bat`: **universais** `ferramentas/previa.bat NN` e `ferramentas/final.bat NN` (já fazem `git fetch`, trocam para a branch do episódio, `git pull` e `git lfs pull`; branch em `ferramentas/branches.txt`; o `final.bat` só roda com o roteiro `aprovado`/`final`), ou `ferramentas/rodar.bat` / o do episódio. Eles ajustam ao hardware. Para a prévia em outra resolução (ex.: 480p, melhor para análise): `PZ_PREVIA_ESCALA=0.4444` antes do `.bat` (padrão 0.3334). Não criar `.bat` novo por episódio. Não chamar `build.py` direto para render nem fixar GPU/jobs.
   - Antes do render final de episódio: `python ferramentas/validar.py --ep NN` e conferir os avisos do catálogo. Item não aprovado só entra com o ok do Jose.
9. Capas: v5, `canal/padrao-capas.md`. **Capa só no render FINAL** (alta qualidade); nunca em rascunho/prévia (os `.bat` de prévia não geram capa).
   - **Animações e elementos** (Jose, 04/12): o que for criado ou mudado numa edição mora em `projeto/animacoes.js` (linha em `ANIMACOES`) ou em `AJUSTE_CLIP` (`pz.js`). No render FINAL, junto da capa, o `build.py` (etapa `catalogo`) sobe à Central, para revisão, a prévia nova e a anterior, cada uma sozinha (botões Atual × Anterior) (`plataforma/scripts/catalogo_mudancas.py NN`; `--simular` só lista). **Abertura é sempre o mesmo take** nos vídeos de dicas: "Noite na mata" (Bruno, 14/12: 2 s de ambientação no acampamento à noite, sem susto, fechando na capa do manual; curta/história 3D: sem abertura, logo no fim), nunca com o cenário do episódio. Uso, antes de montar o cenário: `await prepararAbertura(); window.EP.abertura = aberturaFogueira;` e `OFF: 2.0` no cfg (`canal/processo/17-roteiro-profissional.md` seção 3). A antiga (`aberturaZumbi`, zumbi no vermelho) fica só nos episódios já feitos.
10. Depois de cada trabalho: CHANGELOG + docs do que mudou. Entregue nunca é sobrescrito: anterior vai para `versoes/`.
11. Gancho, texto por rede, horário e temas: `canal/regras-conteudo-redes.md` (REGRA obriga; INDICATIVO orienta). Roteiro, capa, post e ideias leem só esse doc.
12. **Lugares de gravação** (`canal/lugares-de-gravacao.md`): lugar fixo, melhorado a cada episódio com detalhes fiéis ao jogo. Aprovado = travado, nunca trocar. Ler antes de mexer em cenário.

    **Cenário por nicho** (Jose, 08/12): cada cenário tem nichos/usos marcados pelo Jose na Central (Mapas) → `canal/cenarios-nichos.json`/`.md` (`python plataforma/scripts/catalogo_central.py --nichos` atualiza). Todo roteiro leva `nicho:` no cabeçalho. Antes do rascunho: `python ferramentas/cenario_para.py "<nicho>"`. Usar só cenário do nicho; **sem cenário adaptado = perguntar ao Jose ANTES de criar rascunhos** (não criar cenário nem usar outro por conta própria). O `validar.py` avisa.

13. **Volume** (Jose, 04/12): vídeo inteiro em -16 LUFS (mín -17, máx -15), pico -1,5 dBTP, música -33 LUFS (nunca acima). Números em `canal/padrao-audio.md`; o `build.py` aplica. Ajustes pendentes com o Claude do Bruno: `canal/passagem-ep33.md`.

14. **Malha original do jogo + textura do jogo = regra absoluta** (Jose, 07/12): a melhor qualidade do projeto até agora, e gasta pouco token porque já existe no jogo. Todo objeto, modelo, animal e veículo novo sai de `media/models_X` (`.x`, `.fbx`) com a textura de `media/textures`, pelo pipeline (`pipeline/pz/add_meshes.py`, `add_worlditems.py`, `add_animais.py`). Nada de caixa, cor chapada ou forma refeita à mão quando o jogo tem a malha. **Vale para qualquer tipo do catálogo** (cenários, clima, efeitos, telas, animais, veículos, objetos): sempre que der para replicar o que o jogo já tem (malha, textura, sprite, som, clipe), isso tem prioridade sobre criar do zero. Sem malha 3D no jogo (móveis, eletrodomésticos: são sprites): caixa 3D com o sprite do jogo, salva no catálogo.

15. **Qualidade de take** (Jose, 10/12; estruturada pelo Bruno em 15/12): `canal/qualidade-de-take.md` manda em luz, objetos, personagem, transição e modais, para todo vídeo (2D, 3D, dicas, curta). Ler antes de montar um episódio; passar pelos **portões da seção 6** antes de cada prévia. Resumo do que reprova o take:
    - **Luz:** cena nova sem luz dinâmica (`luzMapa`/`luzSandbox`), fonte de luz do cenário apagada sem motivo, assunto mais escuro que o fundo.
    - **Objeto:** afundado no chão ou no móvel, flutuando ou piscando (apoiar pela base na superfície medida).
    - **Personagem:** procurar sempre uma ação do catálogo com **sentido lógico** com a fala e o cenário; usar só se existir (senão `sem ação: <motivo>`); nunca gesto para preencher. Reações do jogo de frente para a câmera (concordar, negar, "não sei", joinha, acenar) quando a fala pedir (tabela na seção 3).
    - **Transição:** toda troca de ação com ponte (mistura, passagem, deslocamento, giro ou corte com motivo); nunca teleporte, pisca ou salto de pose.
    - **Modal:** toda fala com item, número, quantidade ou estado tem modal do kit `H.modal`, com ícone e nome do jogo, entrando na palavra; 1 ou 2 de nível A por vídeo.
    - **Identidade:** cabeçalho do roteiro com `luz:`, `acao:`, `destaque:` e `variacoes:` (2 a 4 elementos aprovados do mesmo nicho).
    - **Decupagem antes da cena** (Bruno, 17/12): cada fala vira uma tomada `T<n>` com ID do catálogo (`canal/modelo-roteiro.md`), o óbvio escrito com o motivo; **o Bruno aprova a tabela antes de montar**; antes da prévia, quadros contra a tabela + o que ficou fraco; ajuste altera só a tomada citada e erro repetível vira regra. Regras R1–R33 no topo de `canal/qualidade-de-take.md` (uma luz só, tempo move sol e sombra, roupa e item de mão do jogo, lógica do jogo, chão natural, cercas fechadas, móvel 3D, bicho legível, câmera do alto; falta no catálogo = procurar no jogo, falta no jogo = perguntar; R13–R20 de 19/12: sombra visível, luz igual em sprite e modelo, bicho medido no corpo, cerca do jogo para o uso, móveis com a mesma frente, som com causa, personagem entre título e modais, fala reescrita = cena remapeada; R21–R22: armadilha/objeto montado com o desenho do jogo do estado, luz pontual suave; R23–R29 de 19/12: vida do lugar sem repetição, luz automática conferida na criação, parede do lado da câmera cortada baixa, móvel pelo lado de uso, lançado sai do ponto medido no clipe, corpo só anda com o clipe de andar, porteira aberta inteira; R30–R31: troca de animação por mistura conferida com `pipeline/saltos.mjs`, leitura calma; R32 de 20/12: tomada pronta para a voz real, gesto e ação presos à palavra e ao fim da tomada; R33: voz real cortada só em silêncio real, `ferramentas/voz_pausas.py`).
    - **Portões e revisores** (Bruno, 20/12): erro que volta vira checagem, não frase. `python ../ferramentas/revisar.py NN` (voz por transcrição, quadro, saltos, roteiro) reprova o build com ERRO, antes da prévia e do final; 3 revisores independentes por área (`.claude/agents/revisor-*.md`) olham os quadros; todo ajuste passa por `ferramentas/regressao.py` (só a tomada pedida muda). Mapa: `canal/portoes.md`.
    - **Registro de revisões** (Bruno, 19/12): todo ajuste, pedido ou achado na autorrevisão, entra em `canal/revisoes-registro.md` com a decisão (vira regra Rn, reforço ou pontual). Ler as linhas novas no início de cada episódio.
16. **Elementos do catálogo mudam com frequência** (Jose, 10/12): consultar o catálogo no início de **cada** episódio e de novo antes do render final; nunca confiar em nome, ID ou aprovação lembrados de episódios anteriores. Sempre 3D do catálogo antes de ícone (`canal/qualidade-de-take.md`).
    - **O catálogo existe para a Sandbox** (Bruno, 14/12): item que não coloca ou não funciona lá perde o sentido. Peças de um objeto = 1 item; mesmo nome ≠ mesmo objeto (variantes seguem separadas); objeto plano de 2+ ladrilhos = 1 textura, sem linha na emenda. Antes de juntar, tirar ou trocar id de item, conferir o que a Sandbox perde (`projeto/catalogo/README.md`).
17. **Vídeo 3D: qualidade e custo** (Jose, 10/12): regras e lições do teaser (causa antes do efeito, cenário contínuo, personagem integrado, som no mesmo quadro, objeto no sentido real, atraso de 0,2 s do áudio, medir a malha antes de animar, conferir quadros antes de renderizar, final uma vez no fim; resolução máxima = Reels, 1080×1920, nunca 4K) em `canal/processo/16-video-3d-qualidade-e-custo.md`.
   - **Vídeo 3D é cinema** (Bruno, 13/12): filtro, cor de cinema e efeitos liberados; fps livre (24, 30 ou 60); regra é só a resolução (rascunho 480p, final 1080×1920) e os limites de brilho e volume (`canal/video3d-pontos.json`, conferir com `python ferramentas/medir_video.py`). Pontos da aba Câmeras valem para todo vídeo 3D. Montar com a skill **`cinema-3d`** (`.claude/skills/cinema-3d/SKILL.md`: plano de tomadas em JSON, câmeras e looks com nome, legenda medida no áudio, `python projeto/cinema/pos.py`). Ler junto com `canal/qualidade-de-take.md` antes de montar ou ajustar vídeo 3D.

### Economia de tokens e voz
- Render não gasta token: não checar. Conferir só quadros-chave no navegador (`__seek`) antes da prévia; ajustes do Jose em um lote por rodada, com tempo (ex.: "00:06"); final (1080×1920, máximo do Reels) uma vez, no fim. Um chat por 1–2 vídeos. Pedir arquivos do PC pelo nome.
- Roteiro está em `roteiros/epNN-*.md` e `projeto/epNN.ep.json` (campo `roteiro` = prompt do ElevenLabs): não pedir ao Jose.
- Episódio novo parte só das fontes atuais (roteiro, `info-validada/`, `canal/`, catálogo aprovado, APIs de `engine.js`/`cenarios.js`/`ep-core.js`/`animacoes.js`); **não copiar** cfg/js de episódios antigos como modelo (carregam ruído e soluções descartadas).
- Catálogo antes de criar: `python ferramentas/catalogo_aviso.py --ficha NN` (itens do episódio: id, etapa, código, uso) e `--aprovados [categoria]`. Reusar o aprovado; não ler o `catalogo.json` nem o código inteiro.
- Voz: Jhony Tygas – Natural Mature, Eleven v4, velocidade 1.00, estabilidade 45, similaridade 75. Não clonar. Provisória (Bruno 19/12): Qwen3-TTS local com o timbre do Tygas por referência (exceção autorizada pelo Bruno, só rascunho/prévia) — `tts_rascunho.py`, venv `.venv-qwen` do `instalar.bat` (PC com NVIDIA); sem ele, Piper. Pronúncia da voz provisória: `projeto/pipeline/pronuncia.json` (termo que a voz erra entra lá). Voz v2 (Bruno 19/12): só o timbre, texto inteiro de uma vez (semente 42) e acabamento; pontuação de fala opcional em `audio/nsNN.voz.json` (só a voz lê).

## 5. Pastas
| pasta | conteúdo |
|---|---|
| `info-validada/` | fatos validados, `nomes-ptbr.md`, `_nao-usar.md` |
| `rascunho/` | não validado |
| `roteiros/` | 1 por episódio (cabeçalho `ep`, `tema`, `responsavel`, `status`, `fatos`) |
| `canal/` | padrões do canal; `canal/processo/` = método de produção |
| `referencias/` | prints de telas, marca, fichas de modelos, capas |
| `projeto/` | pipeline (Three.js + render) e assets do jogo. Guia: `projeto/README.md` |
| `ferramentas/` | `instalar.bat`, `rodar.bat`, `env.sh`, `validar.py`, skill `motionmaxxing` |
| `videos/` | só a tabela de status; vídeo nunca entra no repo |

## 6. Produzir um vídeo
- Método: `canal/processo/11-regras-roteiro-e-pipeline.md`, `05-…`, `06-…`, `07-…`; vídeo 3D: `16-video-3d-qualidade-e-custo.md`.
- Modelos: `projeto/ep14.*` (painéis + 3D), `ep13.cfg.js` (tela de criação), `ep15.cfg.js` (aba Saúde).
- Git Bash na raiz: `source ferramentas/env.sh`, depois `py3 pipeline/tts_rascunho.py NN` (voz provisória) e `py3 pipeline/check_vo.py audio/nNN.mp3 audio/nsNN.json` (voz real). Prévia e final: pelo `.bat`. Saída em `projeto/out/` (fora do git).

## 7. Antes de cada commit
1. `git pull`. 2. `python ferramentas/validar.py` com **0 erro(s)**. 3. Linha no `CHANGELOG.md`. 4. Commit no padrão de `COLABORACAO.md`.
- Nunca commitar vídeo, zip, `projeto/out/` ou segredos. Arquivo pesado novo: conferir `git lfs ls-files`.

## 8. Sempre atualizado (Jose, 09/12) — vale para Jose e Bruno, e para o Claude de cada um
Evita versão velha, resultado errado e conflito.
1. **Antes de começar** qualquer trabalho (e ao retomar depois de uma pausa): `git fetch origin` e `git pull` na main; branch nova sai de `origin/main`; branch em andamento recebe `git merge origin/main`.
   - **Início de sessão** (Jose, 11/12): depois do pull, `python plataforma/scripts/regras_central.py --pendencias` — notas do Jose nas regras (Central › Regras). Aplicar no doc certo e `--resolver ID`. Vale sempre a regra da main; regra lembrada de sessão anterior não vale. Mapa das regras, custo em tokens e memória de como o Claude usa cada ferramenta: `plataforma/regras.md`.
2. **Antes de render, prévia, catálogo ou PR**: de novo `git fetch` + merge da main. Resultado gerado em cima de código velho não vale.
3. **Antes de abrir PR e antes de mesclar**: branch em dia com a main, `validar.py` com 0 erro(s). Conflito: resolver na branch (vale `COLABORACAO.md` seção 5; `fatos.json` nunca à mão: `validar.py --gerar`).
4. **Depois do merge**: voltar à main e `git pull`; apagar a branch e a linha dela em `ferramentas/branches.txt`.
5. Checkout/worktree com a main parado e atrás do `origin/main` é erro: atualizar antes de usar. Se tiver mudança local não commitada, commitar numa branch ou avisar o dono; nunca descartar.
6. Trabalho só no PC não existe: commit + push da branch no fim de cada sessão.
7. **Divisão de serviços** (Bruno, 15/12): sem GPU = Jose (LFS, lotes do catálogo, dados, Central, PRs de dados e docs); com GPU (render) = Bruno, que sobe as próprias prévias. Lista e passagem de lote: `COLABORACAO.md` seção 2.
