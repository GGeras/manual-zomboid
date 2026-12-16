# Destaques do Instagram (07/12/2026)

Estrutura dos destaques do perfil. Objetivo: levar quem chega ao **site**, ao **Discord** (jogar junto) e à **Comunidade**.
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
| 1 | CENTRAL | `referencias/marca/logo-icone-1x1.png` | comece aqui: o que é o canal e tudo que existe fora do IG | site |
| 2 | DISCORD | `Item_WalkieTalkieMilitary.png` | convite e canais do servidor | Discord |
| 3 | JOGAR JUNTO | `Item_HamRadioMilitary.png` | achar grupo para jogar (canal Jogar junto) | Discord |
| 4 | COMUNIDADE | `Item_Clipboard.png` | fórum do site: postar print, base, dúvida | site /comunidade |
| 5 | TIERLISTS | `Item_Pencil.png` | votar nas tierlists da comunidade | site /comunidade/tierlists |
| 6 | GUIAS | `Item_Map.png` | os vídeos por tema (Horta, Animais, Cozinha, Medicina…) | site /guias |
| 7 | NOVIDADES | `Item_Radio.png` | atualizações do Project Zomboid (com build) | site |
| 8 | SOBRE | `Item_Flier.png` | quem faz, aviso de fã, link do jogo | projectzomboid.com |
| — | CURSO | (futuro) | reservado: entra quando o curso existir, depois de CENTRAL | — |

## 4. Stories de cada destaque
Texto curto, 1 ideia por story. Fundo: quadro 3D de um episódio do canal (cena do jogo, sem textos). **Um lugar por destaque, nenhum quadro repetido.** Cor própria por destaque (aro do rótulo, título, painéis).

| destaque | cor | lugar (quadros) | stories |
|---|---|---|---|
| CENTRAL | vermelho | bairro EP31 (49, 53, 3) | Novo no Manual Zomboid? · O que tem no site (Guias, Tierlists, Comunidade, Discord) · Um link, tudo dentro → site |
| DISCORD | anil | casa barricada EP17 (33, 21, 39) | O ponto de encontro · O que tem lá dentro (Jogar junto, Dicas e truques, Bases, Regras) · Entra, é de graça → Discord |
| JOGAR JUNTO | laranja | cozinha e fogueira EP14 (9, 25, 3, 63) | Cansou de morrer sozinho? · Ache seu grupo · Como postar (modo, horário, servidor e mods) · Bora jogar junto → Discord |
| COMUNIDADE | amarelo | horta EP28 (21, 49, 11) | Mostra sua base · O que dá pra fazer (print, voto 👊 Brabo, tópico por vídeo) · Entra com Discord (ou Google) → site /comunidade |
| TIERLISTS | ciano | quintal dos cadáveres EP33 (3, 61, 47) | Qual a melhor arma? · Vote nas tierlists · Dá seu voto → site /comunidade/tierlists |
| GUIAS | verde | floresta EP36 (25, 5, 37) | Todos os vídeos por tema · Últimos episódios (capas v5) · Guias no site → site /guias |
| NOVIDADES | azul | fazenda EP29 (49) | O jogo mudou? (1 story por atualização aprovada, com build; manter os últimos 5) |
| SOBRE | vermelho | abertura (30:1), casa EP26 (29), lago EP30 (57) | O que é o Manual Zomboid · Vídeo novo 12h e 18h30 · Canal de fã → projectzomboid.com |

## 5. Links
| o quê | link |
|---|---|
| site | https://manual-zomboid-site.mundomix.workers.dev (trocar quando o domínio sair, `plataforma/configuracao.md` §7) |
| Discord | https://discord.gg/gxsn9SYPFu |
| jogo | https://projectzomboid.com |

- Bio do perfil: texto e link em `canal/modelo-descricoes.md` ("Bio dos perfis"). Destaques reforçam.
- A Central interna (revisão de vídeos) **não** vai para o público.

## 6. Manutenção
- Vídeo novo: story "saiu vídeo" + link do tópico na Comunidade (não precisa ir para destaque).
- Domínio novo: trocar o link em todos os stories com figurinha (CENTRAL, COMUNIDADE, TIERLISTS, GUIAS, NOVIDADES).
- Curso: criar destaque CURSO na posição 2.

## 7. Mídias (gerador)
- `node ferramentas/destaques/gerar.js` (ou `… gerar.js discord` para um só) → `projeto/out/destaques/<nn-nome>/` (`0-capa.png` + stories `1.png…`) e `folha-revisao.png` (perfil simulado + todos os stories). ~10 s.
- Texto e ícones de cada story ficam em `DESTAQUES` no topo do `gerar.js`. Mudou texto aqui → mudar lá.
- Story com link: espaço vazio abaixo de "↓ TOQUE NO LINK" é para a **figurinha de link** (colocar no app ao postar).
- Sem print do site/Discord por enquanto (site fora do alcance do gerador); entra quando houver print.
- Fundos: `node ferramentas/destaques/fundos.mjs 31:49 …` (ep:segundo) grava o quadro 3D em `projeto/out/destaques/_fundos/` (fora do git); o `gerar.js` chama sozinho o que faltar. Precisa de `git lfs pull` (assets do jogo).
- v3 (07/12): um lugar do jogo por destaque, cor por destaque, textos revistos; personagem sempre acima do painel (quadro sobe e some em degradê).
- Pacote: `node ferramentas/destaques/gerar.js --pacote N` → `projeto/out/Destaques-Instagram-vN/` + `.zip`.
- v2 (07/12): área segura do Instagram (topo a partir de 210 px, logo da base em 1610 px), título encolhe até caber numa linha, stories de link com o ícone do destaque, quadradinhos só nas bordas, URL sempre numa linha, confere se as imagens existem (ponteiro do LFS = erro).
- Entrega para postar: pasta `Destaques-Instagram-vN/` (um destaque por pasta, `00-capa.jpg` + `01.jpg…`, JPG 95) com `LEIA-ME.txt` (ordem e qual story leva figurinha de link).
