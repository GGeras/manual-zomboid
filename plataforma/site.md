# Site — landing, guias e Comunidade

Especificação do site público (`site/`). Leia antes de qualquer etapa S.
Base: skill `manual-zomboid-landing-blog` + decisões do Jose (23/11). Etapas: `plano.md`. Chaves e contas: `configuracao.md`.

## 1. O que é
O site tem três partes, e cada uma tem uma função.

| parte | o que é | quem escreve | regra dos fatos |
|---|---|---|---|
| **Landing** | a vitrine imersiva do canal: abertura com os objetos do jogo em 3D, Shorts, temas, Discord, atualizações do PZ | canal | Regra nº 1 |
| **Guias** (blog oficial) | textos que aprofundam os vídeos (`site/content/guias/*.mdx`, por PR) | canal | Regra nº 1: o build barra fato fora de `info-validada/` |
| **Comunidade** | fórum estilo Reddit, **bem mais simples**: a "rede social do Zomboid" | qualquer pessoa com conta | conteúdo do usuário, com o selo "da comunidade, não verificado pelo canal" |

- **Objetivo:** ser o site de Project Zomboid mais imersivo e mais fácil de usar do nicho em PT-BR. Quem entra pela landing vira inscrito, entra no Discord ou posta na Comunidade.
- **O risco nº 1 da Comunidade é ficar vazia.** Ela fica vazia se for difícil de usar ou se não tiver motivo para voltar. Por isso as seções 4 e 5 contam tanto quanto o código.

## 2. Padrão de qualidade (obrigatório em toda etapa)
### Visual e marca
- Marca do canal: `#111111`, `#EFE5CF`, `#FF3D55`, `#8FE04A`, `#FFB020`.
  - Títulos em Inter 900, maiúsculas, espaçamento apertado.
  - Rótulos em monoespaçada negrito (HUD do jogo).
- Atmosfera de Knox County: grão de filme leve, vinheta, lanterna quente contra noite fria. **Nada com cara de template.**
- A Comunidade usa a mesma marca, mas com foco em leitura: fundo escuro calmo, texto `#EFE5CF`, efeitos só na landing.
- Movimento com propósito: cada animação leva ao próximo passo (assistir, ler, postar, entrar no Discord).
- Assets do jogo:
  - imagens, ícones, telas e modelos: liberados;
  - **sons e músicas: não liberados**;
  - arte de fã: só com permissão e crédito;
  - foto de pessoa real: nunca.

### Números que precisam passar (medidos no celular, 4G)
| métrica | meta |
|---|---|
| LCP (maior conteúdo visível) | < 2,5 s |
| INP (resposta ao toque) | < 200 ms |
| CLS (página pulando) | < 0,1 |
| Lighthouse: desempenho, acessibilidade, boas práticas, SEO | ≥ 90 nos quatro |
| JS inicial de uma página da Comunidade | < 150 KB (gzip) |
| postar um tópico com print, do clique ao tópico no ar | < 60 s para quem nunca usou |

- O 3D carrega sob demanda, com imagem de fallback e versão leve para celular fraco. Com `prefers-reduced-motion`, sem 3D pesado e sem scroll animado.
- Acessibilidade: contraste AA, tudo navegável por teclado, texto alternativo em toda imagem (a Comunidade pede o texto ao subir a imagem, com sugestão automática do nome do arquivo).
- Testes antes do PR:
  - celulares Android e iPhone, e desktop;
  - testes de ponta a ponta (Playwright): cadastro, postar com imagem, comentar, votar, denunciar.

### Pronto para entregar
Prévia no ar, prints de celular e desktop, Lighthouse anexado, PR com o que + por quê e a lista do que depende de chave.

## 3. Landing (estrutura)
Quem chega no site vem do Instagram, Facebook, TikTok ou YouTube: **não repetir "assista os Shorts"** no topo (decisão de 25/11). O topo mostra o que só existe aqui.
1. **Abertura (objetos do jogo em 3D, 18/12):** título, texto e os **5 caminhos** (Tierlists, Comunidade, Guias, Shorts, Discord), cada um com **um objeto 3D do catálogo** (malha e textura originais do jogo): escopeta serrada, Spiffo de pelúcia, livro, fita VHS e rádio militar. O objeto balança perto da frente, acende com a **lanterna = ponteiro** (ilumina todos pelo lado de onde o ponteiro está; no toque, luz fixa), vira de frente e ganha o contorno na cor do caminho ao mirar/focar, e **arrastar gira** com inércia (o arrasto não abre o link). Sem preloader nem cena pesada: o pacote `public/jogo/objetos.json` (~160 KB comprimido; antes, ~1,4 MB entre zumbis e sprites) sai de `scripts/gerar-objetos.mjs`, que recorta do catálogo só esses objetos e sobe as texturas (128–256 px no jogo) para 512 px com lanczos. Onde o catálogo tem versão com mais detalhe, ela ganha (escopeta serrada, textura 256 e ~880 triângulos, no lugar do machado de 32×64; a inteira virava um risco fino no quadro quadrado). Pose por objeto em `POSE` (`palco.ts`); revisão 18/12: a escopeta aparecia de cabeça para baixo (corrigido com giro no eixo do cano) e a capa da VHS vinha espelhada na malha (`espelho: true`). Inventário do catálogo: quase tudo tem textura ≤256 px; as armas de fogo são o que há de mais detalhado. **Identidade na página inteira**: o mesmo objeto marca a seção do caminho (`CabecalhoSecao objeto=`): escopeta serrada nas Tierlists, VHS nos Shorts, revólver em "Tudo que te mata", Spiffo em "Em alta", livro nos Guias, rádio militar no Discord e rádio de mesa nas Atualizações (`componentes/objetos3d/identidade.ts`). Motor: `objetos3d/palco.ts`, **um contexto WebGL só** (fora da tela) que desenha cada objeto visível e copia para o `<canvas>` 2D do seu lugar (rola junto com a página, sem tremer; sem limite de contextos); só desenha o que está à vista e para com a aba escondida. Liga depois que a página aparece (`objetos3d/palco3d.tsx`); sem WebGL, sem GPU de verdade, com movimento reduzido ou economia de dados, ficam os ícones 2D do jogo.
   - Os zumbis seguem o mouse (ou o dedo), dão o bote quando alcançam e levam golpe no clique; a lanterna segue o ponteiro.
   - **Cada caminho é um zumbi** com a placa do tópico na cabeça: Tierlists, Comunidade, Discord, Guias, Shorts. A placa é um link de verdade (teclado e leitor de tela).
   - Carrega depois da página aparecer; sem WebGL, com movimento reduzido ou economia de dados: noite estática + cartões dos caminhos. Celular: palco embaixo do texto, menos zumbis.
   - Logo abaixo do título (`#recado`): **Comece por aqui** (Bruno, 15/12) com os 3 caminhos que quem chega mais usa, em cartões grandes: **Tierlists, Comunidade, Chat ao vivo** (`componentes/atalhos.tsx`). Guias e Discord ficam como links menores embaixo.
- **Primeira visita (Bruno, 15/12):** o menu começa por Tierlists, Comunidade e Chat ao vivo (Vídeos e Discord só em tela larga). A Comunidade mostra "Novo por aqui?" a quem não entrou, com os mesmos 3 caminhos (o do meio vira "Faça uma pergunta"); fechou, não volta (`comunidade/boas-vindas.tsx`). Tierlists: "como funciona" em 3 passos e prévia dos ícones dos itens nos cartões sem voto. Chat: no celular a caixa de mensagem cabe acima da barra de baixo; aviso "ler é livre, para falar entre com um @".
2. **Tierlists da comunidade:** as 3 oficiais com o placar ao vivo (S+, S, A) e o convite para sugerir.
3. **Shorts recentes:** a **capa oficial** de cada vídeo (`referencias/capas/oficiais/epNN.jpg` → WebP no build; sem capa oficial, a miniatura do YouTube); o clique abre uma modal com o player e o **resumo do guia** (fatos de `info-validada/` com "✓ Conferido · build · ver fonte").
4. **O que você aprende:** cada tema abre uma modal com dicas diretas (fatos validados) e os vídeos do tema.
- **Tela inicial como app (18/12):** cada bloco é um **módulo** (`Modulo` em `landing/secoes.tsx`): ícone de app com o objeto 3D do caminho, título curto, uma linha de apoio e "Ver tudo"; nada de número de seção, título gigante, fundo de efeito ou animação de entrada ao rolar (o CSS de `[data-revelar]` saiu do site todo). Os cartões ficam em **prateleiras** (`.faixa`): no celular rolam de lado com encaixe e o seguinte aparece pela metade; na tela larga viram grade. Toque com retorno de aperto (`.toque`), sem "levantar" ao passar o mouse. Os olhos no escuro saíram.
5. **Em alta na Comunidade:** 3 a 5 tópicos quentes, ao vivo. É o que mostra que o site tem gente. **Só tópicos de pessoas** (os dos Shorts ficam na aba Shorts).
6. **Guias:** os últimos posts oficiais, com o vídeo no topo.
7. **Discord:** convite, widget, atalhos dos canais (Jogar junto, Dicas e truques, Bases, Regras) e regras.
8. **Atualizações do Zomboid:** só as notícias aprovadas na Central, cada uma com build e fonte.
9. **Sem rodapé** (18/12): redes, links, termos, privacidade e o aviso de canal de fã ficam no **"Mais"** do cabeçalho.

## 4. Comunidade — produto
### Princípios (o que faz as pessoas usarem)
1. **Ler sem conta. Conta em 1 clique.**
   - Entrar com **Discord** (o público do nicho já tem), **Google** ou link por e-mail. Sem senha.
   - O nome de usuário é pedido uma vez, só no primeiro post.
2. **Postar é tão fácil quanto mandar print no Discord.**
   - Colar (Ctrl+V) um print direto no texto.
   - Arrastar imagens ou abrir a câmera no celular.
   - Até 10 imagens por post.
   - O navegador comprime para WebP (máx. 2048 px) antes de enviar, então print do F12 da Steam sobe em segundos.
3. **Pouca coisa, bem-feita.** Sem DM e sem seguidores. Chat público por salas desde 15/12 (pedido do Bruno).
4. **Motivo para voltar:** resposta no seu tópico avisa você (sino no site; e-mail e Discord opcionais).
5. **Tom do canal:** textos de interface curtos e com humor de sobrevivente. Exemplos:
   - estado vazio: "Nenhum sobrevivente postou aqui ainda. Seja o primeiro.";
   - erro: "A conexão caiu como a energia no dia 7. Tente de novo."

### O que existe na v1 (etapa S4)
| recurso | como funciona |
|---|---|
| **Tópico** | título (até 120 caracteres) + texto (Markdown simples, barra de formatação, prévia) + até 10 imagens + **categoria** (obrigatória) |
| **Campos do Zomboid** (opcionais, viram etiquetas) | **build** (lista: B42.x), **modo**, **dia sobrevivido**, **episódio relacionado** (liga ao vídeo do canal). Nomes dos modos só depois de entrarem em `info-validada/nomes-ptbr.md`; até lá, a lista fica vazia |
| **Categorias** (fixas, cor de HUD) | Dúvida · Minha base · Como morri (histórias) · Builds e personagem · Mods · Multiplayer (procuro grupo) · Mapa e rotas · Notícias e patch · Off-topic |
| **Comentários** | 2 níveis no máximo (resposta e resposta da resposta): legível no celular. Texto + até 4 imagens |
| **Voto** | só **positivo** ("Brabo" 👊). Sem voto negativo: comunidade pequena morre com negatividade |
| **Melhor resposta** | em "Dúvida", o autor marca a resposta que resolveu. Ela aparece logo abaixo da pergunta, com selo verde |
| **Ordenar** | Em alta (votos + recência) · Novos · Top da semana · Sem resposta |
| **Busca** | título e texto, em português e sem acento (Postgres full-text `portuguese` + `unaccent`), com filtro por categoria e build |
| **Perfil** | foto (profissão do jogo, sorteada pelo nome se a pessoa não escolher, ou imagem enviada), nome, bio curta, tags, avaliação dos sobreviventes, tópicos e comentários, data de entrada |
| **Editar e apagar** | o autor edita (fica "editado") e apaga o que é dele |
| **Denunciar** | botão em todo post (tópico, resposta, chat, sugestão de tierlist e comentário de tierlist; lista oficial não), com motivo. Sem conta, abre o Entrar. 3 denúncias escondem o post até um moderador ver |
| **Links** | link do YouTube vira player leve; link da Steam ou do Workshop vira cartão |
| **SEO** | cada tópico é uma página real (renderizada no servidor), com imagem de compartilhamento própria. Perguntas do Google trazem gente |

### Tierlists (etapa S4b)
Votação do jogo em formato tierlist (S+ · S · A · B · C · D): visual, fácil de entender e dá vontade de participar.
| recurso | como funciona |
|---|---|
| **Oficiais do canal** | 5 (14/12): arma corpo a corpo (24), arma de fogo (14), mochila (8), profissão/build (as 25 do jogo) e traços. Itens = nomes de `info-validada/nomes-ptbr.md` (Regra nº 1); ícone = o do item comum no jogo (nunca o da versão forjada) |
| **Tela de voto** | listas grandes abrem em **Votar** (17/12): acima de 40 itens a pessoa escolhe o tipo (cartões) antes de ver os itens; abaixo, tudo separado por tipo. A busca acha em qualquer tipo; filtro Todos · Falta votar · Já votei. Ao lado: **Ranking** (quadro S+ a D, sem a parede de itens sem voto) e **Tabela**. Sugestões (até 30 itens) seguem só no quadro |
| **Voto** | por item, de S+ a D; sem data limite; a média decide a linha. Ler não precisa de conta; votar precisa |
| **Anônimo ou com nome** | escolhido a cada voto. No 1º voto a pessoa escolhe o padrão (sempre anônimo, sempre com nome ou perguntar); muda quando quiser no perfil, com opção de aplicar aos votos antigos |
| **Quem votou** | só para quem está logado: nomes por tier + "N votos anônimos". Voto anônimo nunca expõe o usuário (nem no banco: a tabela só mostra os próprios votos) |
| **Comentários** | estilo rede social: comentar, responder (2 níveis), Brabo 👊 |
| **Sugestões** | qualquer pessoa sugere uma tierlist nova (título + 2 a 30 itens). A sugestão também é votada (tiers + Brabo). Selo "da comunidade, não verificada pelo canal". As mais apoiadas viram oficiais (nomes conferidos antes) |
| **Placar sempre atual** (17/12) | home, lista e página da tierlist são lidas na hora (`force-dynamic`). Não voltar para `revalidate`: o cache do OpenNext é só leitura (static-assets, sem R2) e a página ficava presa no último deploy (home e lista mostravam 0 votos) |
| **Banco** | `site/supabase/migrations/20261125000000_tierlists.sql` (tabelas, RLS, views `tierlist_placar` e `tierlist_votantes`, funções de voto) + `20261214160000_tierlists_v2.sql` (listas oficiais atuais; manter igual a `site/src/lib/tierlist/oficiais.ts`) |

### v2 (etapa S5) — feita em 14/12 (código + banco)
- **Editar e apagar** o próprio tópico/resposta (marca "editado"); apagar o próprio comentário de tierlist.
- **Sino** em tempo real (Supabase Realtime): resposta no seu tópico, comentário na tierlist que você sugeriu, resposta ao seu comentário em tierlist, resposta à sua resposta, melhor resposta e menção.
- **Menção `@usuario`**: vira link do perfil e avisa a pessoa no sino (o banco acha as menções; máx. 10 por post).
- **Tópico automático por Short**: o banco lê o RSS do canal a cada 30 min (pg_cron + pg_net) e abre "Discussão: <título>" na categoria **Shorts do canal** (`videos`, só o canal posta), autor `manualzomboid`, com o vídeo no topo e o EP do repo ligado pelo id do vídeo. **Eles aparecem só na aba Shorts** (pedido de 17/12): o feed principal ("Tudo", em qualquer ordem e na busca) e o "Em alta" da home não mostram (filtro `semShorts`).
- **Aviso no Discord** dos tópicos em alta (1×/dia, 22h UTC): liga quando a URL do webhook entrar em `ajustes.discord_webhook` (no painel do Supabase; nunca no repo).
- **Painel de moderação no site** (`/comunidade/moderacao`, só moderador/admin; antes previsto na Central): fila (revisão, ocultos, denúncias), publicar/ocultar/apagar/denúncia sem razão, suspender, papéis (só admin), palavras bloqueadas, log. Fixar/travar/ocultar também no menu "···" do tópico.
- **Perfil**: editar nome e bio, sair, **apagar minha conta** (LGPD) e números (tópicos, respostas, melhores).
- **Selos**: "Sobrevivente" (1º post), "Veterano" (30 dias), "Resolveu" (10 melhores respostas).
- **Selo Dia 1** (17/12, migração `20261217180000_pioneiros.sql`): as primeiras **100** contas com @ ganham "Dia 1 · nº N", fixo para sempre (`perfis.pioneiro_n`, de uma sequência: conta apagada não renumera as outras; as contas que já existiam entraram pela ordem de cadastro). O número sai no cadastro (`novo_perfil`) ou quando a conta define o @ depois (`definir_usuario`), por um trigger em `perfis`. Limite em `ajustes.pioneiros_max` (só admin, `definir_ajuste`). Aparece no perfil (junto dos outros selos, pelo `selos()`), ao lado do @ em tópicos, respostas, comentários de tierlist e no chat (`componentes/comunidade/selo-dia1.tsx`, com texto para leitor de tela). Convite "restam X vagas" no Entrar/Criar conta e no "Novo por aqui?" (`convite-dia1.tsx`, RPC pública `pioneiros_vagas()` só com números); some quando as vagas acabam. **Ordem de publicação: migração antes do site** (ela só acrescenta; o site novo lê `pioneiro_n`). Migração **aplicada em 17/12** no banco da Comunidade: 7 contas numeradas (1 a 7), restam 93 vagas.
- **Reações e recados** (17/12, migração `20261217200000_reacoes_recados.sql`): **reações** nas respostas de tópico (`c:<id>`) e nos comentários de tierlist (`tc:<id>`): 👍 Curti, ❤️ Valeu, 😂 Kkkk, 💡 Aprendi, 😱 Sinistro; uma por pessoa em cada comentário (outra troca, a mesma tira), não reage ao próprio, 120 por hora; contagens num pedido só por página (`reacoes_de`, pública), escrita por `reagir`; o dono recebe 1 aviso por comentário (`componentes/comunidade/reacoes.tsx`). **Recados no perfil** (`#recados`): outra conta deixa até 500 caracteres, texto puro; 1 a cada 20 s, 20 por dia, 3 por dia no mesmo perfil; conta nova sem link; palavra bloqueada vai para a revisão; apagam o dono do perfil, quem escreveu e a equipe (log); denúncia `r:<id>` (3 escondem), fila e painel da moderação; aviso no sino do dono (`recados.tsx`, RPCs `recados_de` pública, `deixar_recado`, `apagar_recado`). Tabelas `reacoes` e `recados` fechadas (só pelas funções). **Ordem de publicação: migração antes do site.**  Migração **aplicada em 17/12** no banco da Comunidade.
- **Mural fechado** (17/12, migração `20261217210000_mural_fechado.sql`): o dono fecha ou abre o mural de recados no próprio perfil (`fechar_mural`, coluna `perfis.recados_fechados`, fora do grant de leitura; o site lê por `recados_de.fechado`). Fechado: `deixar_recado` recusa (`mural_fechado`); os recados que já existem continuam e o dono pode apagar. **Migração antes do site.** Migração **aplicada em 17/12**.
- **Reações no chat, tags nas mensagens e quem viu o perfil** (17/12, migração `20261217220000_chat_reacoes_tags_visitas.sql`): **reações nas mensagens do chat** (`m:<id>`, as mesmas 5; contagens embaixo da mensagem, botão Reagir na barra de ações); o autor recebe aviso no sino ("reagiu à sua mensagem no chat", com o trecho e o link da sala; 1 por mensagem; some se a mensagem sai do ar; coluna `notificacoes.chat_mensagem`, `minhas_notificacoes` devolve `sala`). **Tags nas mensagens**: em Sua conta, até 3 das tags já ganhas (Dia 1, Mais ativo, Bem avaliado, Respeitoso, Inteligente, Prestativo) ao lado do nome no chat, tópicos, respostas, comentários de tierlist e recados; padrão = só Dia 1; Equipe sempre; Negativo não escolhível (`perfis.tags_msg`, fora do grant; `escolher_tags_msg`, `minhas_tags_msg`; leitura pública `tags_msg`, só escolhida E ganha; `componentes/comunidade/tags-autor.tsx`, `escolher-tags.tsx`). **Quem viu seu perfil**: só visita de conta logada (anônimo não conta); só o dono vê a lista (última visita de cada conta, 90 dias; `registrar_visita`, `quem_viu_perfil`, tabela `visitas_perfil` fechada); o visitante logado vê o aviso no perfil; Privacidade atualizada (`visitas.tsx`). **Lembrete do app**: modal 1 vez por sessão após 25 s, fora do app instalado; instala direto (Chrome/Edge/Android) ou mostra o caminho (iPhone); "Agora não" = 7 dias, "Não mostrar mais" = nunca (`componentes/lembrete-app.tsx`, `localStorage mz-lembrete-app`). **Migração antes do site.** Migração **aplicada em 17/12**.
- **Jogar junto** (17/12, migração `20261217230000_jogar_junto.sql`, sala `jogar-junto` do chat): **Jogar agora**: botão "Chamar pra jogar" (versão, modo, mods, vagas 1–15, aberto por 30 min a 4 h, recado opcional de 200) vira mensagem na sala pelas regras do chat (`enviar_chat`) e cartão no topo até a hora; "Tô dentro" até encher (aviso no sino do autor, tipo `jogar`); 1 chamado aberto por pessoa, 6 por dia; some se a mensagem for moderada (`chamar_para_jogar`, `entrar_chamado`, `fechar_chamado`, `chamados_abertos`; `jogar-chamados.tsx`). **Procurando parceiro** (`#parceiros`): cadastro por etapas (1 Quando: toda semana/dias ou uma data; 2 Horário de Brasília com atalhos; 3 Jogo; 4 Estilo até 6; 5 Contato e Sobre; 6 Conferir), só 1 e 2 obrigatórias; 1 por conta; vale 30 dias (semanal) ou até o dia marcado; contato só para quem tem conta; lista com filtro por dia e versão e "Chamar pra jogar" (aviso no sino; 1 por dia por cadastro, 15 por dia) (`salvar_anuncio`, `meu_anuncio`, `apagar_anuncio`, `anuncios_jogar`, `chamar_anuncio`; `jogar-cadastro.tsx`, `jogar-parceiros.tsx`, `lib/comunidade/jogar.ts`). Palavra bloqueada = revisão; conta nova sem link; denúncia `j:<id>` (3 escondem), fila e painel da moderação, limpar usuário. Tabelas fechadas. **Migração antes do site.** Migração **aplicada em 17/12**.
- **Otimização** (17/12, migração `20261217240000_otimizacao_comunidade.sql`): políticas de RLS com `(select auth.uid())` e `(select public.eh_moderador())` (1 cálculo por consulta, não por linha); índices em todas as chaves estrangeiras da Comunidade (parciais `where … is not null` nas opcionais). Só desempenho, nenhuma regra de acesso muda. Chat: a carga das mensagens depende só da sala; o canal do tempo real depende da conta (Presence). Migração **aplicada em 17/12**.
- **Turnstile** no Entrar, no Criar conta e no link por e-mail (quando a Site Key existir; `site/src/componentes/turnstile.tsx`). Ligar a chave no site **antes** do CAPTCHA no Supabase: lá ele vale para toda entrada por senha.
- Pendente: e-mail de resumo semanal (opcional).

### Lançamento (etapa S7, parte de código — 14/12)
- **Cartão de compartilhamento** gerado na hora para cada tópico e tierlist (título, categoria, autor, Brabos e respostas; tierlist com as faixas S+ a A): aparece ao colar o link no WhatsApp, Discord, X.
- **Rascunho automático** no editor de tópico (título, texto, categoria, build, dia, episódio) e nas respostas: salvo no navegador por 7 dias, sem as imagens; aviso "Rascunho salvo" e "Descartar".
- **Guia → Comunidade**: cada guia mostra os tópicos do mesmo episódio (o do Short e as dúvidas das pessoas), lidos na hora.
- **Métricas do §7 no banco** (`metricas(dias)`): no painel de moderação e para a Central (service_role).
- **App instalável** (PWA): manifest, ícones (normal, maskable e iPhone), atalhos (Comunidade, Criar tópico, Guias) e service worker leve (páginas: rede primeiro, sem rede a cópia ou `/offline`; nunca Supabase nem API).
- **Desempenho**: os objetos 3D só ligam com placa de vídeo de verdade; sem GPU (renderização por software) ficam os ícones 2D.

### Versão final no ar (14/12): sem modo prévia
- A Comunidade e as tierlists leem e gravam **só** no banco real (`manual-zomboid-comunidade`). O modo prévia (conta de teste no navegador, tópicos, perfis e votos de exemplo) saiu do site; os dados fictícios ficaram só para os testes unitários (`site/src/lib/comunidade/fixtura.ts`).
- Banco limpo: 0 contas, 0 votos; só os tópicos automáticos dos Shorts.
- Postar, responder, Brabo, votar (mesmo anônimo) e sugerir tierlist **exigem conta** (a tela abre o Entrar; o banco recusa sem perfil).
- Formas de entrar: só aparecem prontas as listadas em `comunidade.provedores` do `site/config.publico.json` (`discord`, `google`, `email`). As outras ficam no fim do modal, apagadas, sob a fita "EM DESENVOLVIMENTO · INTERDITADO".

### Interditado ou faltando (anotar e resolver; 14/12)
| o quê | estado no site | o que falta (onde) | quem |
|---|---|---|---|
| **Criar conta** | **no ar (14/12): nome de usuário + e-mail + senha**; entrar = usuário + senha. Discord, Google e link por e-mail seguem interditados | Discord: Client Secret do app `1575043022515609712` no Supabase + redirect `https://uzwfsaclfisywijoqppq.supabase.co/auth/v1/callback`, depois `"discord"` em `comunidade.provedores` | Jose/Bruno |
| **Esqueci a senha** | não existe ainda (o e-mail real já fica guardado em `public.contatos`) | SMTP próprio (Resend) + página de troca de senha que acha a conta pelo `contatos.email` | Claude + Bruno |
| Redirect do login | sem conferir | Supabase comunidade > Authentication > URL Configuration: Site URL `https://manualzomboid.site` e `https://manualzomboid.site/comunidade/entrar/callback` | Jose/Bruno |
| Migração `20261215160000_seguranca_denuncia_tierlist.sql` | **aplicada em 17/12** (conferida antes trecho a trecho no banco; termos e privacidade já dizem que apagar a conta apaga as imagens) | conferir no site: denunciar sugestão/comentário de tierlist, aviso no sino de resposta em tierlist, enviar e apagar imagem | Jose/Bruno |
| Anti-spam (Turnstile) | código pronto no Entrar e no Criar conta; caixa escondida sem a chave | `comunidade.turnstileSiteKey` + Secret no Supabase (configuracao.md §8) | Jose/Bruno |
| E-mail de contato e idade mínima | linhas tiradas dos termos e da privacidade; contato = botão Denunciar e Discord | `legal.emailContato` e `legal.idadeMinima` (decisão do Jose) | Jose |
| Imagens no R2 | funcionam pelo Storage do Supabase (a privacidade diz isso) | opcional: bucket R2 + `site.dominioImagens` | Claude + Jose |
| Aviso no Discord dos tópicos em alta | job roda, mas não manda nada | colar a URL do webhook no painel de moderação › Ajustes (só admin) | Jose/Bruno |
| Medição de visitas | **própria desde 15/12** (painel › Acessos; sem cookie, sem IP) | opcional: Cloudflare Web Analytics para comparar (Core Web Vitals) | Jose/Bruno |
| Equipe no painel | ninguém é moderador ainda | Bruno e Jose criam conta no site; o Claude roda `update perfis set papel='admin' where usuario in (...)` | Bruno/Jose + Claude |
| Lighthouse no site publicado | medido de novo no build local depois da revisão celular/app (ver "Revisão celular estilo app"); medido 15/12 (celular): acessibilidade, boas práticas e SEO 100 em `/`, `/comunidade` e tierlist (a tierlist tinha 91: corrigido). Performance: `/comunidade` 64, tierlist 40, `/` 11. Na home o CLS era 0,51 (o menu de placas mudava de lugar ao ligar o 3D): corrigido, CLS 0. O TBT da home vem da cena 3D rodando (já pausa fora da tela e com a aba escondida): custo da abertura aprovada | medir de novo depois de cada mudança grande; se a nota da home pesar, opção: ligar o 3D só depois do 1º toque/rolagem no celular (decisão do Jose) | Claude |
| Teste e2e do fluxo logado | `e2e/conta.spec.ts`: criar conta, votar, sair, senha errada, nome repetido, entrar e apagar (cria e apaga uma conta real; no CI só com `E2E_LOGIN=1`). **Postar/comentar não**: apagar a conta deixa os posts no ar sem autor, então o teste deixaria conteúdo de teste na Comunidade publicada | banco de teste separado (branch do Supabase) ou ok do Jose para postar e apagar no real | Claude + Jose |

### Revisão celular estilo app, acessibilidade e desempenho (15/12)
Pedido do Bruno: site e Comunidade com cara de app no celular (PWA), mais claros, acessíveis e leves em processamento e internet.
- **Navegação de app:** a mesma barra (`componentes/nav-inferior.tsx`: Início, Comunidade, Tierlists, Guias, Chat) fica **embaixo no celular** e vira a **barra lateral esquerda** a partir de 768 px (`--lateral`, 18/12; o `main` ganha a margem). O cabeçalho só tem marca, Criar tópico, conta e "Mais" (em todos os tamanhos), sem links de site. Botões fixos que ficam acima dela usam `bottom: calc(var(--nav-inferior) + env(safe-area-inset-bottom) + …)`. "Criar" flutuante no feed e "Responder" fixo no tópico. `viewportFit: cover` + margens de área segura (notch do iPhone instalado).
- **Toque:** alvos de 44 px no celular (Brabo, Responder, Denunciar, "···", chips, abas, barra de formatação, votos da tierlist, chat, painel); campos com 16 px (sem zoom no iOS); menus do cabeçalho fecham ao navegar, tocar fora ou Esc; galeria com anterior/próximo e arrastar.
- **Retorno ao usuário:** carregando/erro próprios da Comunidade (`loading.tsx`, `error.tsx`); responder, editar e moderar sem recarregar a página (resposta nova aparece, rola até ela e é anunciada); progresso "Enviando imagem k/n" sem reenviar as já enviadas; o login continua a ação que pediu (Brabo, responder, publicar); voto da tierlist com "Salvando…" e confirmação; escolha anônimo/com nome antes dos tiers (mudar depois regrava o voto); comentário de tierlist entra/sai na hora; chat sem mensagens fora de ordem nem repetidas ao carregar anteriores; feed com "Carregar mais" e filtro por build.
- **Acessibilidade:** regiões vivas sempre montadas (erros, avisos, sino), `aria-invalid` + foco no campo errado, texto alternativo também nas imagens de resposta, contraste de placeholder e foco dos campos, `aria-current` na barra inferior, tela de carga não deixa o foco ir para trás dela, textos da tierlist ≥ 12 px.
- **Leveza:** visitante sem conta não baixa o supabase-js; abas do painel de moderação só baixam quando abertas (+ `noindex`); placar das tierlists vem agregado (uma linha por item×tier) e as listas numa consulta só; "quem votou" busca só o item aberto (antes cortava em 1000 votos); chat e quadro da tierlist não redesenham a lista a cada tecla; um relógio só para todos os "há X min"; no celular a tela de carga sai na hora e o 3D carrega quando o aparelho fica livre; efeitos contínuos (grão, neblina) desligados no celular; fontes por `next/font` (pré-carregadas, sem pulo); service worker v2 (arquivos do jogo atualizam sozinhos, no máximo 30 páginas guardadas, `/` disponível offline).
- **Lighthouse local (build de produção, celular, 15/12):** `/` 52 (TBT = 3D aprovado) · `/comunidade` 83 · tierlist 84 · `/guias/sono` 86 · `/comunidade/chat` 92; acessibilidade 100 nas cinco; boas práticas 100; SEO 100 (tierlist 92: a descrição sai no corpo da página por streaming do Next 16 para quem não é robô de busca). Medida local não se compara direto com a do site publicado.
- **Pendentes feitos (15/12, 2ª rodada):**
  - Miniatura do feed: ao publicar, o navegador gera uma 2ª WebP de até 960 px só da 1ª imagem do tópico (a única que o feed mostra) e guarda em `imagens[0].mini`; o feed e o fundo desfocado da galeria usam a miniatura, se for do mesmo servidor da original (`srcFeed`). O plano grátis do Supabase não redimensiona; tópico antigo segue com a original. Conta 1 envio a mais no limite de 60 imagens/dia, por tópico com imagem.
  - Ficha da tierlist sob demanda: descrição, ficha, traços e receitas saem do HTML (−64 KB na lista de armas) e vêm de `/comunidade/tierlists/<slug>/ficha` (JSON estático do build) quando o painel abre.
  - Comentários da tierlist: a página traz os últimos 300 e desenha 20 por vez ("Ver mais comentários"); o comentário recém-feito fica no topo.
  - Dicas da landing: os modais de Shorts e temas pedem o texto em `/dicas?eps=..&n=..` ao abrir (começa ao passar o mouse/tocar); o HTML leva só a contagem (HTML da home −20 KB).
  - Perfil: salvar nome/bio usa `router.refresh()` em vez de recarregar a página.
  - Conversa do tópico: não virou componente do servidor. O texto renderizado iria junto com o texto cru (a edição precisa dele): mais download para poupar um Markdown de 71 linhas. Em vez disso, a conversa deixou de receber de novo o texto e as imagens do tópico.

### Celular com cara de app, 2ª rodada (17/12)
Pedido do Bruno: layout e acessibilidade no celular, chat refeito ("horrível no celular"), cara de app e não de site.
- **Casca de app:** cabeçalho de 56 px no celular (`--cabecalho`); o hambúrguer virou a folha **"Mais"** (`componentes/menu-mais.tsx`: criar tópico, vídeos, Discord, regras, links, redes, termos). O **rodapé some no celular** fora da página inicial (os links dele moram no "Mais") e some no chat em qualquer tela. Barra de baixo com pílula atrás do ícone ativo e retorno ao toque; some com o **teclado aberto** (`componentes/teclado.tsx` marca `<html data-teclado>` e passa `--vv-h`/`--vv-top` da área visível). `interactiveWidget: resizes-content` (Android encolhe a página com o teclado).
- **Folhas que sobem de baixo** (`componentes/folha.tsx`): portal no `<body>`, foco preso, Esc/toque fora/arrastar a alça fecham, uma folha pode abrir outra. No celular viram folha: todo `MenuAcoes` (Denunciar, Reagir, "···"), o menu da conta e os modais (`Modal` e Entrar, classe `folha-dialogo`). No computador seguem como menu/painel.
- **Chat refeito** (`comunidade/chat.tsx`): tela cheia (cobre o cabeçalho no celular; a barra da sala tem voltar, nome, quem está aqui e as salas em abas), bolhas (as minhas à direita), separador Hoje/Ontem, hora na bolha, esqueleto ao carregar, campo que cresce até 6 linhas com botão redondo de enviar (contagem da espera nele); no celular Enter quebra linha e o botão envia. **Tocar na bolha** abre a folha: 5 reações grandes, mencionar, copiar, ver perfil, denunciar e, para a equipe, ocultar/apagar. Fica no fim mesmo quando reações e selos chegam depois. Computador: salas na coluna da esquerda. Sala Jogar junto: "Jogar agora" e "Procurando parceiro" num painel pelo botão 🎮 da barra.
- **Feed:** trilho de categorias preso abaixo do cabeçalho (abas de app), busca "Buscar tópicos".
- Conferido: tsc, 65 testes, `e2e/telas.spec.ts` (sem rolagem lateral em 320 px, Pixel 7, iPhone 14 e desktop).
- **Tierlists e guias (3ª rodada, 17/12):** lista de tierlists com "Sugerir" redondo no título e o "como funciona" em cartões que deslizam. Na tierlist, **Votar/Ranking/Tabela fica preso no topo** com "você votou em X de Y" e barra de progresso; o painel de voto (folha) abre **com as notas S+…D primeiro**, depois anônimo/com nome, como a comunidade votou, ficha do jogo e quem votou. Guia: voltar "‹ Guias", **barra de progresso de leitura** abaixo do cabeçalho e as **seções em abas presas** (a do trecho na tela acende; tocar leva à seção) — `componentes/guia-leitura.tsx`.
- **Perfil e tópico (4ª rodada, 18/12):** perfil vira cartão de app (faixa de capa, foto grande no centro, números em 3 blocos, voltar "‹ Comunidade") com as **seções em abas presas** (Visitas, Avaliação, Recados, Tópicos, Sua conta, Votos; só aparece aba de seção que está na página) — trilho comum em `componentes/trilho-secoes.tsx`, usado também no guia. Tópico: voltar "‹ categoria" no celular, autor com foto e "há X · categoria" embaixo, o cartão da lateral vai para o fim no celular e o **"Responder" flutuante** fica menor, à direita, e só aparece quando nem o rodapé do tópico nem a caixa de resposta estão na tela (`comunidade/responder-flutuante.tsx`).
- **Início da Comunidade (5ª rodada, 18/12):** os **Shorts do canal num carrossel** no topo do "Tudo" (o feed deixa os Shorts de fora e ficava vazio; `comunidade/faixa-shorts.tsx`, Short sem capa vira cartão de texto), números da Comunidade numa linha no celular, boas-vindas com os 3 caminhos deslizando para o lado e o **"Criar" que encolhe para "+"** ao rolar para baixo (`comunidade/fab-criar.tsx`).
- **Categoria e criar tópico (6ª rodada, 18/12):** categoria com capa em degradê da cor dela; o trilho de categorias rola sozinho até o chip ativo (`comunidade/rolar-ativo.tsx`); lista vazia diz "Nada em <categoria>" e oferece "Criar em <categoria>" (busca vazia: "Limpar busca"); Shorts sem botão de criar (só o canal posta lá). Criar tópico: "‹ categoria de origem" no lugar da trilha, categorias em grade 2 colunas com nome curto no celular (pílulas no computador) e a descrição da escolhida embaixo, barra "Publicar" presa acima da barra de navegação (`editor-topico.tsx`).

### Painel de moderação e controle (15/12)
`/comunidade/moderacao`, só moderador/admin (o banco confere o papel em cada função; migrações `20261215100000_painel_moderacao.sql` e `20261215100100_painel_tabelas_privadas.sql`). Abas (endereço com `#aba`, ex.: `#acessos`, `#usuarios/fulano`); período 24 h / 7 / 30 / 90 dias / 1 ano:
- **Visão geral:** online agora, visitantes hoje e no período, contas, ativos 1/7/30 d, denúncias abertas, em revisão, totais (tópicos, respostas, Brabos, votos em tierlist); gráfico por dia (visitas, visitantes, contas, posts, votos; tabela embaixo); funil visitante → Comunidade → abriu Entrar → criou conta → participou; metas do §7.
- **Acessos** (medição própria, abaixo): páginas mais vistas (visitas, visitantes, tempo, rolagem), seções, páginas de entrada e saída, de onde vieram (YouTube, TikTok, Instagram, Discord, Google, direto…) e quais sites, eventos, hora do dia e dia da semana, aparelho, sistema, navegador, largura da tela, idioma, fuso, buscas na Comunidade, links externos clicados, o que compartilharam, quem está no site agora e últimas visitas. Números: páginas por sessão, rejeição, tempo por sessão e por página, rolagem média, % logados, % pelo app instalado, novos × voltaram.
- **Comunidade:** categorias (tópicos, novos, respostas, visitas), tópicos em alta, sem resposta há 2 h+, tempo até a 1ª resposta (mediana), quem mais escreve e vota, tierlists (visitas, votantes, votos, anônimos, quem lidera), hora das postagens, posts com imagem, resolvidos, fixados, travados.
- **Moderação:** fila (publicar, denúncia sem razão, ocultar, apagar, fixar, travar), denúncias por motivo e estado, tempo médio para resolver, aberta mais antiga, contas mais denunciadas, quem mais denuncia (e quantas sem razão), ações de cada moderador, contas novas para olhar (< 3 dias com muita ação, link ou denúncia), suspensos, suspender/liberar, papéis (só admin), palavras bloqueadas (com quantos posts pegariam), log.
- **Usuários:** lista com busca e ordem (novas, ativas, última atividade, denunciadas, Brabos) e ficha: números, login, último login, **advertir** (chega no sino como "Aviso da moderação"), suspender, **limpar a conta** (oculta ou apaga tudo o que escreveu), **notas da equipe**, histórico, denúncias recebidas, tudo o que escreveu (qualquer estado).
- **Conteúdo:** todo tópico, resposta e comentário de tierlist em qualquer estado, com busca sem acento, filtro e ação em lote.
- **Sistema:** tamanho do banco e das imagens (× limite grátis), tarefas automáticas (última execução, falhas em 7 dias), logins em 24 h/7 d, último Short que virou tópico, erros de JavaScript no site, tabelas.
- **Ajustes (só admin):** pausar a Comunidade (todos leem, só a equipe posta), fechar o cadastro, aviso no topo da Comunidade, webhook do Discord (fica só no banco; a tela mostra só "configurado"). Tudo vai para o log.
- **Medição própria de visitas** (`src/lib/medidor.ts`, `componentes/medidor.tsx`): sem cookie e sem IP; o navegador guarda só um id aleatório (`mz-v`) e a sessão (`mz-s`, 30 min). Só em `manualzomboid.site`; não mede robôs, o dev, "não rastrear"/GPC nem as páginas do painel. Tabelas `acessos` e `eventos` sem acesso direto (só funções); apagadas em 400 dias (job `limpar-acessos`). Limite: 240 páginas e 120 eventos por hora por navegador.
- **Chat:** aba própria no painel (mensagens, quem fala, salas, hora do dia, todas as mensagens em qualquer estado com publicar/ocultar/apagar) e, em Ajustes, fechar o chat e o intervalo entre mensagens (0 a 120 s).
- Ofensas: denúncia + palavras bloqueadas + advertência/suspensão. Não há lista pronta de palavrões: o filtro é por trecho e pegaria palavras inocentes; a equipe adiciona o que aparecer.

### Chat (15/12)
`/comunidade/chat`, pedido do Bruno. Migração `20261215120000_chat.sql`.
- Público, em tempo real (Supabase Realtime), salas **Geral**, **Ajuda** e **Jogar junto** (`?sala=`). Ler: qualquer pessoa. Escrever: com conta, pela função `enviar_chat`. "Quem está aqui" pelo Presence (não grava nada).
- Regras no banco: até 500 caracteres; intervalo entre mensagens (padrão 3 s, Ajustes › chat); 20 por minuto; a mesma mensagem no máximo 2 vezes em 10 min; link só com conta de 1 dia; palavra bloqueada = vai para revisão; suspenso e Comunidade pausada ou chat fechado = só a equipe fala.
- Denúncia em cada mensagem (alvo `m:<id>`); 3 denúncias = some do chat até a equipe ver. A equipe vê Ocultar/Apagar na própria sala. Mensagem tirada do ar some na hora para todos (`chat_remocoes`, limpa em 2 dias).
- **Sem mensagem privada**: o público tem menores; tudo fica à vista da equipe.
- Entra nas contas do painel (ativos, posts, ficha, limpar conta, conteúdo).

### Foto, avaliação e tags do perfil (15/12)
Pedido do Bruno. Migração `20261215130000_perfil_avaliacao_tags.sql`.
- **Foto:** 24 ícones de profissão do jogo (`public/jogo/itens/profession_*.png`, lista em `src/lib/comunidade/avatares.ts`). Sem escolha, a conta ganha uma sorteada pelo nome (sempre a mesma, só na tela). Ou a pessoa envia uma imagem: recortada em quadrado de 256 px, WebP, sem EXIF, mesmo armazenamento das imagens dos posts. O banco (`definir_avatar`) aceita só esses dois tipos.
- **Avaliar outro sobrevivente:** no perfil, nota de 1 a 5 estrelas + até 3 marcas (respeitoso, inteligente, prestativo, negativo; negativo não combina com respeitoso nem prestativo). Uma por pessoa (pode mudar ou tirar). Só conta com 1 dia ou mais; 30 avaliações novas por dia; ninguém se avalia.
- **Tags** (calculadas na hora pelo banco, `tags_de`): Equipe · Pioneiro (100 primeiras contas) · Mais ativo (top 10 em 30 dias: tópico 3 pts, resposta 2, comentário de tierlist 1, voto 0,5, chat 0,2; mínimo 10) · Bem avaliado (média 4,5+ com 5+ notas) · Respeitoso / Inteligente / Prestativo (5+ marcas e metade ou mais de quem avaliou) · Negativo (5+ marcas e 40% ou mais).
- **Destaques** na lateral da Comunidade: mais ativos e mais bem avaliados (3+ notas).
- **Equipe:** a ficha do painel mostra avaliações recebidas e feitas (quem, nota, marcas, idade da conta) e apaga avaliação abusiva (vingança, combinada, conta falsa); fica no log.

### Login por nome de usuário e senha (14/12)
- Pedido do Bruno: quem pegar o nome primeiro, fica. "Confirm email" **desligado** no Supabase (Authentication > Sign In / Providers > Email).
- O Supabase só entra por e-mail: cada conta usa um **e-mail interno** `<usuario>@usuarios.manualzomboid.site` (nunca recebe nada). O e-mail de verdade vai para `public.contatos` (só o dono lê; some com a conta).
- Banco (`20261214170000_login_usuario_senha.sql`): `usuario_livre(p)` (formato, reservados, em uso) para o aviso "Livre" no cadastro; `novo_perfil()` já cria o perfil com o nome e recusa nome tomado.
- O nome **não muda** depois (o login depende dele). Senha mínima: 8.
- **Entrar por e-mail** (23/12, `20261223120000_login_por_email.sql`): o campo aceita usuário ou o e-mail do cadastro. `email_de_login(email, senha)` devolve o e-mail interno só com a senha certa; 8 erros por e-mail e 30 por IP a cada 15 min (tabela `tentativas_email`, códigos md5). Não usa SMTP. **Migração antes do site.** Ela confere a senha sem passar pelo CAPTCHA do Supabase (vale o limite próprio).
- **Contas antigas** (mesma migração): card no próprio perfil (`#email`, `aviso-email.tsx`) e aviso no sino (tipo `email`) pedem para conferir o e-mail com a senha (`salvar_email`; `contatos.revisado_em`). Contas novas já nascem revisadas. O e-mail **não é verificado** (não há envio): código por e-mail e recuperar senha dependem de SMTP (Resend).
- **Não religar "Confirm email"** sem antes trocar o login: o e-mail interno não recebe a confirmação e ninguém mais entraria.

### Não fazer (nem na v2)
Mensagem privada, voto negativo em post, seguidores, sub-fóruns criados por usuário, vídeo hospedado no site (só link do YouTube), áudio do jogo.

## 5. Comunidade — começo e moderação
### Para não nascer vazia
- Antes de abrir, Jose e Bruno postam 15 a 20 tópicos reais (dúvidas dos comentários do canal, "Como morri", bases).
- Cada Short novo leva para a Comunidade: tópico do episódio + link na descrição + aviso no Discord.
- Tópico fixo semanal, por exemplo "Como você morreu essa semana?" e "Mostre sua base".
- Teste com 5 pessoas do Discord antes do lançamento: tarefa "crie um tópico com print". Mede o tempo; corrige o que travar.

### Moderação e segurança
- **Papéis:** usuário · moderador · admin (Jose e Bruno). Moderador esconde, trava, fixa e suspende; só admin suspende moderador.
- **Cabeçalhos e saída de dados** (`site/src/lib/seguranca.ts`): CSP, HSTS, nosniff e afins em todas as páginas; serviço externo novo (script, iframe, API) precisa entrar na CSP de lá. JSON dentro de `<script>` sempre por `jsonParaScript`; endereço de volta sempre por `destinoInterno`.
- **Anti-spam:**
  - Cloudflare Turnstile no cadastro e no 1º post;
  - limites no banco: conta nova (< 24 h) faz 3 tópicos/dia, depois 10; 30 comentários/hora;
  - links só depois do 1º dia de conta.
- **Filtro de palavras** (lista no banco): o post vai para revisão em vez de publicar.
- **Imagens:** só imagem (jpeg, png, webp, gif), máx. 8 MB antes de comprimir, até 60 por pessoa em 24 h. Os metadados (EXIF, localização) são apagados na compressão.
- **Log de moderação:** quem fez o quê e quando.
- **Regras da Comunidade:** página própria + resumo no editor no 1º post.
- **Lei (Brasil):**
  - termos de uso;
  - política de privacidade (LGPD);
  - botão "apagar minha conta" (apaga perfil; posts viram "[conta apagada]");
  - idade mínima.
  - O público tem menores: conferir as obrigações do ECA Digital (Lei 15.211/2025) e do Marco Civil (guarda de registros) com um advogado antes de abrir. O Claude escreve os rascunhos; o Jose aprova.

## 6. Comunidade — técnico
### Stack
- **Next.js + TypeScript** no **Cloudflare Workers** (adaptador OpenNext). Landing e guias estáticos; páginas da Comunidade renderizadas no servidor com cache curto.
- **Supabase: projeto novo `manual-zomboid-comunidade`**, separado da Central.
  - Por quê: o público nunca fica no mesmo banco das prévias e dos dados internos. Um erro de regra não vaza nada da Central.
  - O site lê as views públicas da Central (`pub_videos`, `pub_noticias`) com a chave pública dela.
- **Login:** Supabase Auth com Discord, Google e link por e-mail (SMTP do Resend). CAPTCHA Turnstile ligado no Auth.
- **Imagens:** enquanto o R2 não existe, **Supabase Storage** (bucket público `imagens`: só WebP, máx. 4 MB, cada pessoa só grava na própria pasta; o banco só aceita imagem desse endereço). Com o R2 (`site.dominioImagens`), o Worker do site confere o login e grava no R2 (`img.<dominio>`), grátis até 10 GB sem custo de banda.
- **Tempo real:** Supabase Realtime só para o sino e os contadores. A lista de tópicos não precisa.

### Banco (projeto `manual-zomboid-comunidade`)
| tabela | campos principais |
|---|---|
| `perfis` | id (= auth.uid), usuario (único sem olhar maiúscula/minúscula, 3–20, letras, números e `_`), nome, avatar_url, bio, papel (`usuario`/`moderador`/`admin`), criado_em; `suspenso_ate` e `voto_visibilidade` não são públicos |
| `categorias` | slug, nome, cor, ordem, descricao |
| `topicos` | id, autor, categoria, titulo, corpo, imagens jsonb (url, alt, w, h), build, modo, dia, episodio, votos, comentarios, quente (nota), fixado, travado, estado (`publicado`/`revisao`/`oculto`/`apagado`), busca tsvector, criado_em, editado_em |
| `comentarios` | id, topico, pai (1 nível), autor, corpo, imagens, votos, melhor, estado, criado_em, editado_em |
| `votos` | usuario, topico ou comentario (único por pessoa) |
| `denuncias` | alvo, motivo, autor, estado, resolvido_por |
| `notificacoes` | para, tipo (`resposta`/`melhor`/`mencao`), alvo, lida |
| `moderacao_log` | quem, acao, alvo, motivo, quando |
| `palavras_bloqueadas` | termo |

- **RLS em tudo:**
  - anônimo lê só o que está publicado;
  - **toda escrita é por função** (`criar_topico`, `comentar`, `editar_topico`, `apagar`, `denunciar`, `moderar`, `suspender`, `editar_perfil`, `apagar_conta`…): o cliente não tem insert/update/delete direto nas tabelas; a função confere dono, papel, limites e registra no log;
  - `ajustes` (URL do site, canal, webhook do Discord) só o banco lê.
- Migrações: `site/supabase/migrations/` (aplicadas no projeto pelo conector; nunca editar uma aplicada, criar outra).
- Contadores (`votos`, `comentarios`) e a nota "quente" são atualizados por trigger. Fórmula da nota (a do Reddit antigo): `log10(max(votos,1)) + segundos_desde_2026-01-01(criado_em) / 45000`.
- Limites de postagem por função no banco: o cliente não consegue burlar.

## 7. Como medir se deu certo (medição própria + consultas no banco)
| métrica | meta inicial (3 meses) |
|---|---|
| visitantes que criam conta | ≥ 3 % |
| contas que postam algo em 7 dias | ≥ 30 % |
| tópicos novos por semana | ≥ 20 |
| tópicos com resposta em 24 h | ≥ 70 % |
| quem volta em 7 dias | ≥ 25 % |

Os números entram no relatório quinzenal da Central (C5): função `metricas(30)` do banco da Comunidade (service_role), também no painel `/comunidade/moderacao`. "Visitantes que criam conta" vem da medição própria (painel › Visão geral, funil); "quem volta" conta ação (post, resposta, Brabo, voto), não visita.
