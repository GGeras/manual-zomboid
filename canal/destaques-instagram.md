# Destaques do Instagram (07/12/2026, v4 15/12)

Estrutura dos destaques do perfil. Objetivo: levar quem chega ao **site** — ênfase em **Chat ao vivo**, **Comunidade** e **Tierlists** (Jose, 15/12). Discord = só um story de link.
Curso: fica de fora por agora (espaço reservado no fim).

## 1. Regras
- **Ordem = prioridade.** Os 4 primeiros aparecem sem rolar: só caminhos para fora do Instagram.
- **Nome curto** (até 10 letras), MAIÚSCULAS. O Instagram corta nomes longos.
- **Todo destaque termina num story com figurinha de LINK** (site ou Discord).
- Dado do jogo nos stories: só de `info-validada/` (regra 1 do `CLAUDE.md`).
- Aviso de fã no SOBRE: canal de fã, sem ligação oficial com a The Indie Stone.

## 2. Capas
- Fundo preto `#111111`, círculo com aro vermelho `#C8102E`, ícone ao centro.
- Ícone = ícone **original do jogo** (`projeto/assets/items/` ou `projeto/assets/moodles/`), nunca desenho novo. CENTRAL usa o logo.
- 1080 × 1920, ícone dentro do círculo central de 600 px (área que o Instagram mostra).

## 3. Destaques
| # | nome | capa (arquivo) | para que serve | link final |
|---|---|---|---|---|
| 1 | CENTRAL | `referencias/marca/logo-icone-1x1.png` | comece aqui: o que tem no site (chat, comunidade, tierlists, guias) | site |
| 2 | CHAT | `Item_HamRadioMilitary.png` | chat ao vivo do site: achar parceiro e marcar a run (sala Jogar junto) | site /comunidade/chat |
| 3 | COMUNIDADE | `Item_Clipboard.png` | rede social do site: post com print, 👊 Brabo, perfil, fazer amigos | site /comunidade |
| 4 | TIERLISTS | `Item_Pencil.png` | votar do S+ ao D e sugerir tierlist | site /comunidade/tierlists |
| 5 | DISCORD | `Item_WalkieTalkieMilitary.png` | 1 story: só o link do servidor | Discord |
| 6 | GUIAS | `Item_Map.png` | os vídeos por inteiro, por tema | site /guias |
| 7 | NOVIDADES | `Item_Radio.png` | atualizações do Project Zomboid (com build) | site |
| 8 | SOBRE | `Item_Flier.png` | quem faz, aviso de fã, link do jogo | projectzomboid.com |
| — | CURSO | (futuro) | reservado: entra quando o curso existir, depois de CENTRAL | — |

## 4. Stories de cada destaque
Texto curto, 1 ideia por story. Print real do site (celular) onde ajuda a entender. Fundo: quadro 3D de um episódio do canal (cena do jogo, sem textos). **Um lugar por destaque, nenhum quadro repetido.** Cor própria por destaque (aro do rótulo, título, painéis).

| destaque | cor | lugar (quadros) | stories |
|---|---|---|---|
| CENTRAL | vermelho | bairro EP31 (49, 53, 3) | Novo no Manual Zomboid? (print início) · O que tem no site (Chat ao vivo, Comunidade, Tierlists, Guias) · Um link, tudo dentro → site |
| CHAT | fogo | cozinha e fogueira EP14 (9, 25, 3, 63) | Cansou de jogar sozinho? (print chat) · Três salas (Geral, Ajuda, Jogar junto) · Como marcar a run · Bora jogar junto (ler é livre, falar com conta) → /comunidade/chat |
| COMUNIDADE | amarelo | horta EP28 (21, 49, 11, 49) | Mostra sua base (print) · O que dá pra fazer (post com print, 👊 Brabo, perfil com foto, sino) · Faça amigos (avaliação) · Cria sua conta (@ e senha) → /comunidade |
| TIERLISTS | ciano | quintal dos cadáveres EP33 (3, 61, 47, 35) | Qual a melhor arma? · Tierlists do canal · Vote do S+ ao D (print) · Sugira a sua → /comunidade/tierlists |
| DISCORD | anil | casa barricada EP17 (33) | Também no Discord → Discord |
| GUIAS | verde | floresta EP36 (25, 5, 37) | O vídeo, por inteiro (print) · Últimos episódios (capas v5) · Guias no site → /guias |
| NOVIDADES | azul | fazenda EP29 (49) | O jogo mudou? (1 story por atualização aprovada, com build; manter os últimos 5) |
| SOBRE | vermelho | abertura (30:1), casa EP26 (29), lago EP30 (57) | O que é o Manual Zomboid · Vídeo novo 12h e 18h30 · Canal de fã → projectzomboid.com |

## 5. Links
| o quê | link |
|---|---|
| site | https://manualzomboid.site |
| Discord | https://discord.gg/gxsn9SYPFu |
| jogo | https://projectzomboid.com |

- Bio do perfil: texto e link em `canal/modelo-descricoes.md` ("Bio dos perfis"). Destaques reforçam.
- A Central interna (revisão de vídeos) **não** vai para o público.

## 6. Manutenção
- Vídeo novo: story "saiu vídeo" + link do tópico na Comunidade (não precisa ir para destaque).
- Site mudou (tela, sala, categoria, login): `node ferramentas/destaques/site.mjs <tela>` refaz o print e conferir o texto dos stories (`plataforma/site.md`).
- Domínio novo: trocar `SITE` no `gerar.js` (todos os stories com figurinha).
- Curso: criar destaque CURSO na posição 2.

## 7. Mídias (gerador)
- `node ferramentas/destaques/gerar.js` (ou `… gerar.js discord` para um só) → `projeto/out/destaques/<nn-nome>/` (`0-capa.png` + stories `1.png…`) e `folha-revisao.png` (perfil simulado + todos os stories). ~10 s.
- Texto e ícones de cada story ficam em `DESTAQUES` no topo do `gerar.js`. Mudou texto aqui → mudar lá.
- Story com link: espaço vazio abaixo de "↓ TOQUE NO LINK" é para a **figurinha de link** (colocar no app ao postar).
- Prints do site: `node ferramentas/destaques/site.mjs [tela…]` grava a tela do celular (390×844 @2x) em `projeto/out/destaques/_site/` (telas em `TELAS`); campo `print: [tela, corteY, altura]` no story. O `gerar.js` chama sozinho o que faltar. Chat e números da comunidade dependem do banco (fora da rede da nuvem: print sem mensagens).
- Fundos: `node ferramentas/destaques/fundos.mjs 31:49 …` (ep:segundo) grava o quadro 3D em `projeto/out/destaques/_fundos/` (fora do git); o `gerar.js` chama sozinho o que faltar. Precisa de `git lfs pull` (assets do jogo).
- v3 (07/12): um lugar do jogo por destaque, cor por destaque, textos revistos; personagem sempre acima do painel (quadro sobe e some em degradê).
- Story de live (avulso, fora dos destaques): `node ferramentas/destaques/gerar.js live` → `projeto/out/destaques/live-agora/1.png` e `live-hoje/1.png`; figurinha de link para https://www.twitch.tv/klistrowtgeras no espaço vazio acima da URL.
- O mesmo `gerar.js live` também gera `live-yt-capa` (capa da live, 1280×720), `live-yt-post` (Comunidade do YouTube, 1080×1080) e `live-tiktok` (9:16, sem figurinha de link: mostra o @manualzomboid, fora da área dos botões).
- Pacote: `node ferramentas/destaques/gerar.js --pacote N` → `projeto/out/Destaques-Instagram-vN/` + `.zip`.
- v2 (07/12): área segura do Instagram (topo a partir de 210 px, logo da base em 1610 px), título encolhe até caber numa linha, stories de link com o ícone do destaque, quadradinhos só nas bordas, URL sempre numa linha, confere se as imagens existem (ponteiro do LFS = erro).
- Entrega para postar: pasta `Destaques-Instagram-vN/` (um destaque por pasta, `00-capa.jpg` + `01.jpg…`, JPG 95) com `LEIA-ME.txt` (ordem e qual story leva figurinha de link).
- v4 (15/12): site novo (manualzomboid.site); CHAT AO VIVO no lugar de JOGAR JUNTO; Comunidade e Tierlists com o que existe hoje (login @ e senha, perfil, avaliação, sugestão de tierlist); DISCORD vira 1 story de link; prints reais do site.
