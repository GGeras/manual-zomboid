# Regras — mapa do projeto e memória do Claude

Aba **Regras** da Central (`/regras`): todas as regras, processos e ferramentas do projeto num mapa, com o custo em tokens
de cada uma e notas do Jose, como no catálogo. Gerado da **main** a cada deploy (`plataforma/scripts/regras.py` →
`public/regras.json`): o que está na aba é sempre o que está na main.

## Como funciona
- **Mapa**: centro = projeto; ramos = grupos (Regras do repo, Processo de vídeo, Canal, Pipeline, Central, Ferramentas); folhas = docs e scripts. Tamanho = tokens; cor = quando o Claude lê (sempre, por vídeo, sob demanda, ninguém cita).
- **Custo**: tokens lidos em toda sessão (CLAUDE.md, README.md, COLABORACAO.md) e em todo vídeo (o que o CLAUDE.md manda ler). Estimativa: 3,6 letras por token.
- **Sinais** (automáticos): **caro** (lido sempre/por vídeo e grande), **repetida** (mesma regra em 2+ docs), **manual** (passos "conferir", "à mão", "perguntar ao Jose": candidato a automatizar), **ruído** (ninguém cita, doc ou `.bat` de um episódio só).
- **Notas**: em cada doc ou seção, com etiqueta (Ruído, Caro, Automatizar, Desatualizada, Conflito, Ajuste). Banco: `supabase/migrations/20261211150000_regras_notas.sql`. Estado: aberta → **mudou** (a seção mudou depois da nota: conferir e resolver) → resolvida.

## Distribuição das regras (jogo × formato)
`plataforma/escopo-regras.json` diz onde cada doc (ou seção, `doc#slug`) vale; a aba filtra por **vale para**.

| escopo | vale em | exemplo |
|---|---|---|
| `geral` | todos | colaboração, git, áudio, métricas, Central |
| `zomboid` (padrão) | PZ Dicas e PZ Cinema | fatos, catálogo, qualidade de take, cenários |
| `dicas` | PZ Dicas (câmera de cima) | roteiro, capas, prévia/final |
| `cinema` | PZ Cinema (3D) | vídeo 3D, primeira pessoa |
| `minecraft` | Minecraft | (nenhuma ainda) |

- Doc novo: entra em `zomboid`; se for de um formato só ou geral, adicionar a linha no JSON.
- Os docs não foram movidos nem reescritos. Pendente: separar o `CLAUDE.md` (seção 4 mistura geral, dicas e cinema) em núcleo + um doc por formato.

## Início de sessão (Claude)
1. `git fetch origin` + `git pull` na main (CLAUDE.md seção 8).
2. `python plataforma/scripts/regras_central.py --pendencias`: notas abertas do Jose nas regras. Aplicar no doc certo, no mesmo PR do trabalho ou num PR próprio; depois `--resolver ID`.
3. Seguir sempre a versão da main; regra lembrada de sessão anterior não vale.

## Como o Claude usa cada ferramenta
| ferramenta | quando | cuidado |
|---|---|---|
| `ferramentas/validar.py` | antes de todo commit; `--ep NN` antes do final | 0 erro(s); `--gerar` só para `fatos.json` |
| `ferramentas/catalogo_aviso.py` | início de episódio (`--ficha NN`, `--aprovados`) | não ler `catalogo.json` inteiro |
| `ferramentas/cenario_para.py "<nicho>"` | antes do rascunho | sem cenário do nicho: lugar mais próximo ou novo com malha do jogo, registrado (não para) |
| `ferramentas/previa.bat` / `final.bat` | render (no PC) | nunca `build.py` direto; final uma vez |
| `plataforma/scripts/catalogo_central.py` | `--pendencias` do catálogo, `--ajustes3d`, `--nichos` | precisa de `SUPABASE_SECRET_KEY` |
| `plataforma/scripts/regras_central.py` | início de sessão (`--pendencias`), `--resolver` | idem |
| `projeto/pipeline/pz/moveis3d.py` | móvel novo ou anotação de forma 3D | depois `sandbox_modelos.py` |
| `plataforma/scripts/sandbox_modelos.py` | modelos novos para a Sandbox | envia só o que mudou |

## Onde gasta token
- **Por vídeo**: `canal/processo/11-regras-roteiro-e-pipeline.md` (~6 mil) — seções datadas por episódio (4.2 a 4.11) repetem regras que já estão em `qualidade-de-take.md` e `16-video-3d…`. Desde 15/12 o `qualidade-de-take.md` é o dono de luz, objetos, personagem, transição e modais (formato Fazer / Conferir / Reprova); falta enxugar as seções datadas do doc 11.
- `canal/lugares-de-gravacao.md` (~4 mil) e `projeto/README.md` (~3 mil): lidos inteiros quando só um lugar ou uma API interessa. Partir por lugar / por módulo.
- **Ruído**: `canal/passagem-epNN.md` e `.bat` de um episódio só (`ferramentas/previa-epNN.bat`, `final-epNN.bat`…): a regra 4.8 já manda usar os universais.
- **Conferência visual**: cada rodada de prévia sem lote de ajustes custa uma leitura inteira de cfg + quadros. Lote único com tempos (regra de economia).

## Oportunidades: vídeo 3D com câmera livre (3ª e 1ª pessoa)
1. **Sandbox → vídeo**: a cena salva na Sandbox (pisos, paredes, móveis 3D, luz, clima, câmera) vira o cenário do episódio sem reescrever em `cenarios.js`. Falta: exportar a cena para o formato do `projeto/cena.js` (take) e o render ler esse JSON.
2. **Plano de tomadas em dados**: cada plano = `{tempo, câmera (pos, alvo, fov, 1ª/3ª pessoa), ação do personagem, som}` num JSON validado (como `fatos.json`). O Claude escreve o plano, o pipeline monta; ajuste do Jose vira edição de um campo, não de código.
3. **Trajetória de câmera no módulo Câmeras**: pontos-chave (posição/alvo) gravados na Central e interpolados no render; o Jose ajusta a câmera sem chat.
4. **Checagem automática dos quadros-chave**: o `__seek` já existe; um script tira os quadros dos tempos do plano e confere regras mecânicas (1ª pessoa com corpo visível, objeto do catálogo aprovado, resolução 1080×1920) antes da prévia.
5. **Regras por tipo de vídeo**: um doc curto por formato (manual em painéis, 3ª pessoa, 1ª pessoa) com só o que vale para ele; o CLAUDE.md aponta para o do formato em vez de mandar ler todos.
