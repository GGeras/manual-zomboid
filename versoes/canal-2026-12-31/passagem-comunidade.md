# Passagem: Comunidade do site (Jose → Bruno, 15/12)

Os PRs #297 e #301 estão na main e o site está no ar com eles. Falta o que está abaixo; a revisão geral também passa para o Bruno (pedido do Jose).

## 1. Aplicar a migração (primeiro) — **aplicada em 17/12** (Claude do Jose, depois de conferir no banco cada trecho que ela troca)
`site/supabase/migrations/20261215160000_seguranca_denuncia_tierlist.sql`, no projeto **manual-zomboid-comunidade** (`uzwfsaclfisywijoqppq`, conta do Bruno). **Nunca no projeto da Central.**

- O site já está publicado na versão que ela espera: pode aplicar agora.
- Aplicar o arquivo inteiro, de uma vez, sem editar. Se der erro, não aplicar em pedaços: copiar a mensagem para o Claude.
- As duas anteriores (`20261215140000` e `20261215150000`) já estão no banco. Não rodar de novo.
- Sem ela: Denunciar em tierlist e em comentário de tierlist mostra erro, resposta em tierlist não avisa no sino e as regras novas do banco não valem.
- Testada com todas as migrações, em ordem, num Postgres local (46 casos). No banco real, ainda não.

Conferir depois de aplicar:
- [ ] Denunciar uma sugestão de tierlist e um comentário de tierlist: aparece "Denunciado" e os dois entram na fila de `/comunidade/moderacao`.
- [ ] Responder um comentário de tierlist com outra conta: o aviso chega no sino e abre a tierlist.
- [ ] Enviar foto de perfil e imagem em tópico continua funcionando.
- [ ] Apagar uma conta de teste que enviou imagem: os arquivos dela somem do Storage.
- [x] Pôr nos termos que apagar a conta apaga também as imagens (17/12).
- [x] Tirar a linha da migração de `plataforma/site.md` ("Interditado ou faltando") (17/12: marcada como aplicada).

## 2. Anti-robô (Turnstile)
O código está pronto no Entrar e no Criar conta. Faltam as chaves. **A ordem importa:**
1. Cloudflare › Turnstile: criar o widget para `manualzomboid.site`.
2. Pôr a Site Key em `comunidade.turnstileSiteKey` (`site/config.publico.json`) e publicar.
3. Só depois, ligar o CAPTCHA no Supabase com a Secret Key (só no painel, nunca no repo).

Ligar no Supabase antes do site impede todo mundo de entrar.

## 3. Teste da conta no banco real
Rodar `npx playwright test conta` no `site/`. **Fora do CI ele cria e apaga uma conta de verdade.**

Em 15/12 ele falhou no passo de sair e entrar de novo. A causa provável (a conta voltava se a pessoa saísse enquanto a página ainda conferia a sessão) foi corrigida e testada com um banco falso. O teste real não foi repetido.

## 4. Revisão geral (começada e parada a pedido do Jose)
Só leitura no site publicado. Entregar um resumo por bloco, dizendo o que foi testado e o que não foi.

**Confirmar primeiro** (vistos no código, ainda não testados no site):
- [x] (17/12: página lida na hora) Comentário em tierlist pode levar até 2 minutos para aparecer: a página fica 120 s em cache e a tela só recarrega (`tierlists/[slug]/page.tsx`, `tierlist/conversa.tsx`). Apagar tem o mesmo efeito.
- [x] (17/12: agora avisa; o tópico retido não leva mais a um 404) Tópico, resposta ou comentário retido pelo filtro de palavras não avisa a pessoa; só o chat avisa.
- [x] (17/12: corrigido; marcar melhor já avisava) Preferência de voto mostra "Salvo" mesmo se falhar (`tierlist/preferencia.tsx`). Marcar a melhor resposta também falha calado (`comunidade/conversa.tsx`).

**Varrer:**
- [ ] **Segurança:** o que o visitante lê pela API pública, cabeçalhos, nada bloqueado pela CSP (home com 3D, vídeo do YouTube, chat, imagens).
- [ ] **Funções:** criar conta, postar com imagem, comentar, votar, denunciar, avisos, painel de moderação. Com conta de teste, e apagar o que for criado.
- [ ] **Acessibilidade e layout:** axe e rolagem lateral em 320 px e 1280 px, teclado, celular de verdade.
- [ ] **O que falta:** telas ou textos que prometem algo que ainda não existe. A tabela "Interditado ou faltando" de `plataforma/site.md` é a base.

## Prompt para o Claude do Bruno
```
Leia CLAUDE.md, canal/passagem-comunidade.md e plataforma/site.md. Faça o item 1 (me mostre o projeto do Supabase antes de aplicar), confira a lista dele e depois faça a revisão do item 4, com um resumo por bloco. Itens 2 e 3: me pergunte antes.
```
