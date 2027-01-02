# CLAUDE.md — regras do repo Manual Zomboid

Fonte única do canal **Manual Zomboid** (Shorts de Project Zomboid, Build 42). Jose (dono) e Bruno (sócio), cada um com seu Claude.
Ler este arquivo, `README.md` e `COLABORACAO.md` antes de trabalhar.

## 0. Primeira regra: nunca recomeçar tudo (Bruno, 22/12)
- Só refazer o que mudou: voz, revisão, render (prévia **e final**). Trecho igual é reaproveitado, sem perda de qualidade; renderizar de novo sem precisar só atrasa. Como funciona: `canal/portoes.md` §8.
- Achou erro no meio: não parar o que já serve. Juntar todos os achados, corrigir num lote só e refazer só esses trechos.
- Revisão e render do final rodam ao mesmo tempo, não em fila.

- **Acertar de primeira** (Klistro, 26/12: erro repetido gasta render, token e tempo), EP ≥ 69:
  1. **Barrar no roteiro** o que já voltou: inventário "## Cenário" (`canal/roteiro.md` §8.2) e `ferramentas/armadilhas.json`; o `decupagem.py` acusa antes de montar.
  2. **Voz real antes de montar:** roteiro aprovado = fazer já a pergunta do ElevenLabs (seção "Economia de tokens e voz"). Com SIM, montar nos tempos dela; sem SIM, provisória.
  3. **Medir cedo:** montadas T0 e T1, rodar `node pipeline/saltos.mjs NN <início> <fim>` (segundos, em `projeto/`) e corrigir no kit antes de montar as outras.
  4. **Fechar o ciclo:** ajuste pedido vira portão, linha em `armadilhas.json`, kit ou item de revisor, no mesmo trabalho (`canal/portoes.md` §3b).

- **Nuvem × placa** (Klistro, 29/12): episódio novo sai do cenário base (`python pipeline/novo_ep.py NN "Nome"`), acerta na nuvem com `python ferramentas/rapido.py NN`, e o PC só roda `previa.bat`/`final.bat` (`canal/portoes.md` §2b).
- **O que barra** (Klistro, 31/12): só **dado do jogo, voz, corte (algo cortado do quadro), atravessar e som**, mais o que impede montar (`ferramentas/severidade.py`). Todo o resto é **aviso**: olhar nos quadros, sem ficar zerando.
- **Limite de 2 revisões** (Klistro, 29 e 31/12): depois de 2 revisões completas, sai a prévia com a lista do que sobrou (`sobrou.txt`), mesmo com erro de cena. Dado e voz sempre barram; o final não sai com erro que barra.
- **Amostra antes de montar** (Klistro, 31/12): montar primeiro o gancho e 1 cena de ação (~10 s), renderizar só o trecho (`render.mjs --from/--to`), mandar no chat e **esperar o ok**. Só então montar o resto.

- **Régua de qualidade = EP61** (Bruno, 22/12): todo vídeo novo entrega pelo menos o que está em `canal/padrao-de-qualidade.md` (60 fps, sombra só 3D, ação contínua, fala × ação × tela juntas). Ler antes de montar.
- **Edição dinâmica** (Klistro, 29/12): episódio novo segue `canal/edicao-dinamica.md` (referência EP73): um cartão por vez, closes suaves, golpe e sentar sem corte, troca com item, "segue o manual". Render final no PC do Bruno com GPU (Klistro, 30/12).

## 1. Nunca inventar dados do jogo
- Todo dado do jogo (regra, número, item, habilidade, moodle, menu, texto de ajuda) vem **só** de `info-validada/`. Não achou = não existe.
- Número só se estiver na tabela; sem número: qualitativo ou barra sem escala.
- Nomes PT-BR só de `info-validada/nomes-ptbr.md`. `info-validada/_nao-usar.md` é proibido.
- Não perguntar fatos do jogo ao Jose: confirma (seção 3) ou corta a frase.

## 2. Validado × rascunho
- `info-validada/`: fato com build **B42.20+** ou arquivo do jogo + fonte. Pode ir para vídeo.
- `rascunho/`: dúvida, B41, sem build, ideia. **Nunca** vai para vídeo.
- Linha de fato: `| id | fato | build | fonte | usado em |`. `projeto/pipeline/fatos.json` é gerado por `python ferramentas/validar.py --gerar` (nunca editar à mão). O `build.py` barra fato fora de `info-validada/`.
- Status do roteiro: `rascunho → validado → aprovado → final → publicado`; `aprovado` = portões sem ERRO e revisor sem achado aberto (o Claude marca sozinho). Publicado não é reeditado.

## 3. Validar um fato
1. Fonte: arquivos do jogo (`media/scripts/generated` números; `lua/shared/Translate/PTBR` nomes; `lua/shared/Sandbox/Apocalypse.lua` padrões) → web com build 42.20+.
2. **O código do jogo é a referência absoluta** (Jose, 04/12): `projectzomboid.jar` e `media/` vencem wiki, guia e relato. Conflito sem resposta no código = não afirma. B41 ou sem build = rascunho.
   - Atalho: `referencias/dados-do-jogo/` já traz itens, receitas, traços, moodles, sandbox, horta, animais etc. extraídos do jogo (`README.md` dela); `python ferramentas/dados_jogo/buscar.py <item>` e `jar.py <classe> <método>` para o jar.
3. Confirmado: mover para `info-validada/<tema>.md` com build e fonte → `validar.py --gerar` → PR. CI `validar` verde → quem abriu faz o merge (sem code review).

## 4. Regras do canal (Jose)
1. Conteúdo **sobre o jogo**, fiel em regras, sons e elementos.
2. Visual original: modelos (`pz: true`), ícones `Item_*`, moodles `pz:Mood_*`/`pz:Status_*`, sons e músicas do jogo.
3. Personagem sempre o mesmo nos vídeos de dicas (`PZ.SOBREVIVENTE`; curta/história 3D tem personagens, roupas e vozes livres, regra 17): mesmo rosto e cabelo, **sem mochila** (Jose, 14/12). **Roupa por cenário** (Bruno, 22/12): casaco, camisa, calça, bota e chapéu do jogo de acordo com o cenário e a hora; mesmo momento = mesma roupa, muda quando muda o cenário (`guardaRoupa`/`roupa()` de `tomada.js`; `regras-de-cena.md` P20). Vídeo de um cenário só: `EP.visual.itens` + `gasto` (sangue, rasgo, sujeira), em alta. Episódio que precisa mostrar mochila veste a do jogo só nele (`EP.visual = { pack: [...] }`, ex.: EP43 com `bighikingbaggreen`).
4. Tela do jogo = réplica de print real (`referencias/telas-do-jogo/`) com textos de `nomes-ptbr.md`; sem print, ícone ou chip.
5. **Parar só em duas coisas** (Klistro, 31/12): a **amostra de ~10 s** (seção 0) e **gastar crédito do ElevenLabs** (seção "Economia de tokens e voz"). No resto, pedido feito = executado até o fim do que foi pedido (rascunho → prévia → final → capa → release em rascunho, se o pedido inclui o final). Escopo continua o do pedido: episódio não pedido não ganha final. Ajuste = rodada nova, o entregue vai para `versoes/`. **Decisão de qualidade é do Claude** (Bruno, 21/12): entre opções, escolher a que dá o melhor vídeo para o canal e implementar a regra na hora (cenário, luz, sombra, animação, ação, personagem, bicho, objeto, câmera, roteiro). Erro no resultado: o dono escreve, o Claude corrige e vira regra/portão.
6. **Respostas** (Bruno, 21/12): curtas e direto ao ponto, em português. Até 3 linhas por bloco, sem explicar o processo nem repetir o pedido; só o resultado e o que falta. Dúvida = uma pergunta de SIM ou NÃO (com a opção recomendada). Nada de relatório longo: o detalhe vai para o doc/registro, não para o chat.
7. Faça só o que foi pedido.
8. Render sempre pelo `.bat`: **universais** `ferramentas/previa.bat NN` e `ferramentas/final.bat NN` (já fazem `git fetch`, trocam para a branch do episódio, `git pull` e `git lfs pull`; branch em `ferramentas/branches.txt`; o `final.bat` só roda com o roteiro `aprovado`/`final`; sem a voz real: `final.bat NN provisoria`), ou `ferramentas/rodar.bat` / o do episódio. Eles ajustam ao hardware. Para a prévia em outra resolução (ex.: 480p, melhor para análise): `PZ_PREVIA_ESCALA=0.4444` antes do `.bat` (padrão 0.3334). Não criar `.bat` novo por episódio. Não chamar `build.py` direto para render nem fixar GPU/jobs.
   - Antes do render final de episódio: `python ferramentas/validar.py --ep NN` e conferir os avisos do catálogo. Item do catálogo não precisa de aprovação (Klistro, 31/12).
9. Capas: v5, `canal/padrao-capas.md`. **Capa só no render FINAL** (alta qualidade); nunca em rascunho/prévia (os `.bat` de prévia não geram capa).
   - **Animações e elementos** (Jose, 04/12): o que for criado ou mudado numa edição mora em `projeto/animacoes.js` (linha em `ANIMACOES`) ou em `AJUSTE_CLIP` (`pz.js`). No render FINAL, junto da capa, o `build.py` (etapa `catalogo`) sobe à Central a prévia nova e a anterior, cada uma sozinha (botões Atual × Anterior) (`plataforma/scripts/catalogo_mudancas.py NN`; `--simular` só lista). **Sem abertura do EP67 em diante** (Bruno, 25/12): o vídeo começa no gancho, no quadro 0, com o problema de perto; `OFF: 0.1` no cfg, sem `prepararAbertura`. As aberturas antigas ("Noite na mata", `aberturaZumbi`) ficam só nos episódios já feitos.
10. Depois de cada trabalho: CHANGELOG + docs do que mudou. Entregue nunca é sobrescrito: anterior vai para `versoes/`.
11. Gancho, texto por rede, horário e temas: `canal/regras-conteudo-redes.md` (REGRA obriga; INDICATIVO orienta). Roteiro, capa, post e ideias leem só esse doc.
    - **Gancho próprio e convite** (Bruno, 25/12; EP ≥ 67): gancho feito para aquele vídeo e testado contra outros; um convite "Segue o Manual:" + o próximo da série, logo depois da virada (`canal/roteiro.md` §2 e §3b; portão `ferramentas/gancho.py`). Roteiro novo sai pelo agente `roteirista` e passa pelo `revisor-roteiro`.
    - **YouTube e TikTok são as redes principais** (Bruno, 25/12: monetizar); texto próprio por rede em `post.redes`.
12. **Lugares de gravação** (`canal/lugares-de-gravacao.md`): lugar fixo, melhorado a cada episódio com detalhes fiéis ao jogo. Sem aprovação na Central (Klistro, 31/12). Ler antes de mexer em cenário.

    **Cenário por nicho** (Jose, 08/12): cada cenário tem nichos/usos marcados pelo Jose na Central (Mapas) → `canal/cenarios-nichos.json`/`.md` (`python plataforma/scripts/catalogo_central.py --nichos` atualiza). Todo roteiro leva `nicho:` no cabeçalho. Antes do rascunho: `python ferramentas/cenario_para.py "<nicho>"`. Usar o cenário do nicho; **sem cenário adaptado** (Bruno, 21/12: não para o vídeo): usar o cenário pronto mais próximo do tema, ou montar o lugar com malha e sprite do jogo, e registrar em `canal/lugares-de-gravacao.md`. O `validar.py` avisa.

13. **Volume** (Jose, 04/12): vídeo inteiro em -16 LUFS (mín -17, máx -15), pico -1,5 dBTP, música -33 LUFS (nunca acima). Números em `canal/padrao-audio.md`; o `build.py` aplica.

14. **Malha original do jogo + textura do jogo = regra absoluta** (Jose, 07/12): a melhor qualidade do projeto até agora, e gasta pouco token porque já existe no jogo. Todo objeto, modelo, animal e veículo novo sai de `media/models_X` (`.x`, `.fbx`) com a textura de `media/textures`, pelo pipeline (`pipeline/pz/add_meshes.py`, `add_worlditems.py`, `add_animais.py`). Nada de caixa, cor chapada ou forma refeita à mão quando o jogo tem a malha. **Vale para qualquer tipo do catálogo** (cenários, clima, efeitos, telas, animais, veículos, objetos): sempre que der para replicar o que o jogo já tem (malha, textura, sprite, som, clipe), isso tem prioridade sobre criar do zero. Sem malha 3D no jogo (móveis, eletrodomésticos: são sprites): caixa 3D com o sprite do jogo, salva no catálogo.

    - **Expressão além do jogo** (Bruno, 21/12): o vídeo DEVE ganhar o que segura a atenção mesmo sem existir no jogo (expressão facial, gesto, reação, ênfase de câmera, animação de acabamento, efeito de cinema), CONTANTO QUE não mude a informação dita nem dê a entender mecânica que o jogo não tem. O que ensina (regra, número, item, ação e o resultado dela, menu, som da ação) segue 100% do jogo. Malha e textura do jogo continuam obrigatórias quando o jogo tem o objeto.
15. **Qualidade de cena** (Jose, 10/12; Bruno, 15–20/12): **o único erro aceitável num vídeo é dado do jogo ainda não buscado no código**; todo o resto o motor impede ou o portão barra. Quatro camadas (`canal/portoes.md`):
    - **Motor:** kit único `projeto/tomada.js` em todo EP ≥ 60 (`enquadra`, `faz`, `encosta`, `maos`, `seq`, `poe`, `som`, `palavra`, `hora`). **Correção de erro repetível vai para o kit, nunca só no arquivo do episódio.**
    - **Decupagem por máquina:** roteiro e fichas (`canal/roteiro.md`), aprovados pelo `revisor-roteiro` + `conferir_roteiro.py` (sem ok humano) → `projeto/epNN.tomadas.json` (`ferramentas/decupagem.py NN`).
    - **Portões:** `python ../ferramentas/revisar.py NN` reprova o build com ERRO (só o que barra, seção 0) (roda no `previa.bat` e no `final.bat`); exceção só declarada, com motivo. **Revisor:** um agente independente (`.claude/agents/revisor-cena.md`) para o que não se mede, com no máximo 10 achados; achado medível vira portão (aviso, salvo se for das cinco coisas que barram).
    - Regras de cena, uma por linha com critério e dono: `canal/regras-de-cena.md`. Ajuste: tudo de uma vez no kit/episódio → `previa.bat NN` (refaz só o que mudou; `canal/portoes.md` §3 e §8). Todo ajuste entra em `canal/revisoes-registro.md` com a decisão; ler as linhas novas no início de cada episódio.
16. **Elementos do catálogo mudam com frequência** (Jose, 10/12): consultar o catálogo no início de **cada** episódio e de novo antes do render final; nunca confiar em nome ou ID lembrados de episódios anteriores. Sempre 3D do catálogo antes de ícone (`canal/qualidade-de-take.md`).
    - **O catálogo existe para a Sandbox** (Bruno, 14/12): item que não coloca ou não funciona lá perde o sentido. Peças de um objeto = 1 item; mesmo nome ≠ mesmo objeto (variantes seguem separadas); objeto plano de 2+ ladrilhos = 1 textura, sem linha na emenda. Antes de juntar, tirar ou trocar id de item, conferir o que a Sandbox perde (`projeto/catalogo/README.md`).
17. **Vídeo 3D: qualidade e custo** (Jose, 10/12): regras e lições do teaser (causa antes do efeito, cenário contínuo, personagem integrado, som no mesmo quadro, objeto no sentido real, atraso de 0,2 s do áudio, medir a malha antes de animar, conferir quadros antes de renderizar, final uma vez no fim; resolução máxima = Reels, 1080×1920, nunca 4K) em `canal/processo/16-video-3d-qualidade-e-custo.md`.
   - **Vídeo 3D é cinema** (Bruno, 13/12): filtro, cor de cinema e efeitos liberados; fps livre (24, 30 ou 60); regra é só a resolução (rascunho 480p, final 1080×1920) e os limites de brilho e volume (`canal/video3d-pontos.json`, conferir com `python ferramentas/medir_video.py`). Pontos da aba Câmeras valem para todo vídeo 3D. Montar com a skill **`cinema-3d`** (`.claude/skills/cinema-3d/SKILL.md`: plano de tomadas em JSON, câmeras e looks com nome, legenda medida no áudio, `python projeto/cinema/pos.py`). Ler junto com `canal/qualidade-de-take.md` antes de montar ou ajustar vídeo 3D.

18. **Vídeo longo 16:9** (Bruno, 25/12: monetizar no YouTube; "o melhor conteúdo do projeto"): padrão em `canal/longo/` (índice no `README.md` de lá) e skill **`video-longo`**. É cena nova, nunca Shorts emendados. **Prioridade: retenção com modal dinâmica** (`retencao-e-modal.md`, portão `ferramentas/retencao_longo.py`).
    - Render só pelo `ferramentas/longo.bat <id> [rascunho|final]`; final em 1920×1080 a 60 fps (a regra 17 de resolução é do 9:16). Vídeo novo: `python longo/novo.py`, em `projeto/`; o motor é o kit `projeto/longo/`, o episódio é só dados.
    - **A régua é o saque** (Klistro, 01/01/27: retrocesso é inaceitável): `canal/longo/padrao-saque.md`; piloto de ~30 s com ok antes de montar; o final para abaixo do piso.
    - Sem sprite isométrico em cena. **Móvel usa o modelo 3D com a arte do jogo** (`movel3d`, como nos Shorts; Klistro, 27/12). Acabamento de cinema liberado.
    - As regras de cena 9:16 e o `revisar.py` não leem o longo: os portões dele estão em `canal/longo/README.md`.

### Economia de tokens e voz
- **Só refazer o que mudou** (Bruno, 22/12; `canal/portoes.md` §8): voz, revisão e render reaproveitam o que não mudou (impressão digital por quadro). Ajuste = corrigir tudo de uma vez → `previa.bat NN` uma vez. Não rodar revisão completa, folha inteira nem o revisor a cada ajuste: o final também reaproveita (regra 0); revisor só na 1ª prévia e antes do final, nas tomadas que mudaram.
- Arquivo grande de código (`cenarios.js`, `tomada.js`, `pz.js`, `engine.js`): índice com `python ferramentas/mapa.py <arquivo>` e só o bloco com `mapa.py <arquivo> <nome>`; não ler inteiro.
- **ElevenLabs = perguntar SEMPRE antes (Bruno, 21/12).** A conta é paga: nenhum uso que gaste crédito (voz, efeito, música, transcrição, design de voz; por conector, API, site, script ou `motionmaxxing/scripts/voice.py`) sem um **SIM** do Bruno ou do Jose no chat, dado para aquele uso.
  - A pergunta diz o que será gerado, o episódio e os caracteres (somando as versões), e pede SIM ou NÃO. Regerar = perguntar de novo.
  - Não autorizam: pedir o final ou alta resolução, a regra 5 (sem parada), roteiro `aprovado`, o ok da amostra, um SIM anterior, nem a ferramenta dizer que não precisa de confirmação.
  - **Final não exige voz do ElevenLabs:** sem o SIM (ou sem ninguém para responder), o final em 1080×1920 sai com a voz provisória (`ferramentas/final.bat NN provisoria`), e o relatório avisa que a dublagem não é a final.
  - Só consultar (saldo, lista de vozes) não gasta: pode.
- `revisar.py` demorado (Klistro, 27/12): segundo plano + uma chamada de espera, sem consultar no meio; ler o `revisao.txt` curto (`canal/portoes.md` §8).
- Render não gasta token: não checar. Conferir só quadros-chave no navegador (`__seek`) antes da prévia; ajustes do Jose em um lote por rodada, com tempo (ex.: "00:06"); final (1080×1920, máximo do Reels) uma vez, no fim. Um chat por 1–2 vídeos. Pedir arquivos do PC pelo nome.
- Roteiro está em `roteiros/epNN-*.md` e `projeto/epNN.ep.json` (campo `roteiro` = prompt do ElevenLabs): não pedir ao Jose.
- Episódio novo parte só das fontes atuais (roteiro, `info-validada/`, `canal/`, catálogo, APIs de `tomada.js`/`engine.js`/`cenarios.js`/`ep-core.js`/`animacoes.js`); **não copiar episódio antigo: usar o kit** (`projeto/tomada.js`); o que faltar entra no kit.
- Catálogo antes de criar: `python ferramentas/catalogo_aviso.py --ficha NN` (itens do episódio: id, etapa, código, uso) e `--aprovados [categoria]` (lista a categoria inteira). Reusar o que já existe; não ler o `catalogo.json` nem o código inteiro.
- Voz: Jhony Tygas – Natural Mature, Eleven v4, velocidade 1.00, estabilidade 45, similaridade 75. Não clonar. Provisória (Bruno 19/12): Qwen3-TTS local com o timbre do Tygas por referência (exceção autorizada pelo Bruno: rascunho, prévia e final pedido sem ElevenLabs) — `tts_rascunho.py`, venv `.venv-qwen` do `instalar.bat` (PC com NVIDIA); sem ele, Piper. Pronúncia da voz provisória: `projeto/pipeline/pronuncia.json` (termo que a voz erra entra lá). Voz v2 (Bruno 19/12): só o timbre, texto inteiro de uma vez (semente 42) e acabamento; pontuação de fala opcional em `audio/nsNN.voz.json` (só a voz lê).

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
| `canal/longo/`, `projeto/longo/` | vídeo longo 16:9: regras e kit (regra 18) |
| `live/` | live no OBS: cenas, painel, comandos (`live/README.md`; teste: `node live/teste.mjs`) |
| `videos/` | só a tabela de status; vídeo nunca entra no repo |

## 6. Produzir um vídeo
- Método: `canal/roteiro.md`, `canal/regras-de-cena.md`, `canal/portoes.md`, `canal/processo/07-…`; vídeo 3D: `16-video-3d-qualidade-e-custo.md`.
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
7. **Divisão de serviços** (Klistro, 27/12): renderiza quem tem GPU, e sobe as próprias prévias. Lista e passagem de lote: `COLABORACAO.md` seção 2.
