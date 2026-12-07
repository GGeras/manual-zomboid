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
Texto curto, 1 ideia por story. Fundo: print do site/Discord ou cena do canal.

**1. CENTRAL**
1. "Novo por aqui? Começa por aqui."
2. O que tem no site: guias, tierlists, comunidade, Discord (print da abertura com os zumbis-placa).
3. "Tudo num link só" + figurinha de link → site.

**2. DISCORD**
1. "Tem um servidor do Manual Zomboid."
2. Canais: Jogar junto · Dicas e truques · Bases · Regras (print do servidor).
3. "Entra, é grátis" + link → https://discord.gg/gxsn9SYPFu

**3. JOGAR JUNTO**
1. "Cansou de morrer sozinho?"
2. "No canal Jogar junto você acha grupo para jogar."
3. Como postar: modo, horário, servidor/mods (modelo de post fixado no canal). No site: categoria "Multiplayer (procuro grupo)" da Comunidade.
4. Link → Discord.

**4. COMUNIDADE**
1. "Mostra sua base pra galera."
2. Fórum do site: post com print em segundos, voto 👊 Brabo, tópico de cada vídeo novo.
3. "Entra com o Discord ou Google" + link → site /comunidade.

**5. TIERLISTS**
1. "Qual a melhor arma? Você decide."
2. Print do placar ao vivo.
3. Link → site /comunidade/tierlists.

**6. GUIAS**
1. "Todos os vídeos, por tema."
2. Temas com capa v5 (1 story por grupo de capas).
3. Link → site /guias.

**7. NOVIDADES**
- 1 story por atualização aprovada na Central (sempre com build).
- Apagar do destaque o que ficar velho (manter os últimos 5).
- Link → site.

**8. SOBRE**
1. "Manual Zomboid: Project Zomboid em 1 minuto, em português."
2. Quem faz o canal e horário dos posts (12h e 18h30).
3. "Canal de fã, sem ligação oficial com a The Indie Stone." + link → https://projectzomboid.com

## 5. Links
| o quê | link |
|---|---|
| site | https://manual-zomboid-site.mundomix.workers.dev (trocar quando o domínio sair, `plataforma/configuracao.md` §7) |
| Discord | https://discord.gg/gxsn9SYPFu |
| jogo | https://projectzomboid.com |

- Bio do perfil: link do **site** (ele já leva a Discord, Comunidade e tudo). Destaques reforçam.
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
- v2 (07/12): área segura do Instagram (topo a partir de 210 px, logo da base em 1610 px), título encolhe até caber numa linha, stories de link com o ícone do destaque, quadradinhos só nas bordas, URL sempre numa linha, confere se as imagens existem (ponteiro do LFS = erro).
- Entrega para postar: pasta `Destaques-Instagram-vN/` (um destaque por pasta, `00-capa.jpg` + `01.jpg…`, JPG 95) com `LEIA-ME.txt` (ordem e qual story leva figurinha de link).
