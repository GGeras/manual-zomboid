# Plataforma — Central

Sistema interno do Jose e do sócio. Arquitetura: `arquitetura.md`. Etapas: `plano.md`.

**Endereço:** https://manual-zomboid-central.mundomix.workers.dev (entrar com o GitHub; acesso liberado para Jose e Bruno).

| pasta | o que tem |
|---|---|
| `app/` | a Central (Vite + React + TypeScript), publicada no Cloudflare |
| `supabase/migrations/` | banco (SQL versionado, com RLS). Já aplicado no projeto `manual-zomboid` |
| `scripts/sync_repo.py` | lê `roteiros/` e `fatos.json` e grava no banco |

- Aba **Sandbox**: montar cenário estático com o catálogo (piso, paredes, objetos). Código e regras: `sandbox.md`.
- Banco: Supabase `manual-zomboid` (`tephnuzsuoamhfukeqsi`, São Paulo).
- Endereço e chave **pública** do Supabase estão em `app/src/config.ts`. A segurança é o RLS: só quem está em `membros` lê.
- Os dados de episódios e fatos são do **repo**. A Central só mostra. Mudou um roteiro? Push na `main` → a Action `central-sync` atualiza o banco.

## Programa (PWA)

A Central é um programa instalável (PWA): `central.manualzomboid.site/instalar` mostra o botão **Instalar** e o passo de cada aparelho. Mesmo login pelo GitHub (só membro); depois do login a tela volta para onde estava.
- **Espaços e HUB** (22/12, `src/espacos.ts`, `paginas/hub.tsx`): a barra de título troca entre **PZ · Dicas** (câmera de cima), **PZ · Cinema** (3D) e **Minecraft** (reservado). `/` é o HUB; o trilho, os Episódios (`curta-*`/`teaser-*` = cinema) e as Regras seguem o espaço. Câmeras e Roteiros 3D só em Cinema; catálogo, mapas e Sandbox são comuns ao Zomboid.
- Casca de programa (`componentes/moldura.tsx`): trilho de módulos (Alt+1…9; abre com os nomes ao passar o mouse; Catálogo, Mapas, Sandbox, Câmeras, Regras, Episódios — o antigo Painel virou o "Resumo" fechado no topo de Episódios e `/` abre o HUB), barra de título (no programa instalado divide com os botões da janela), barra de status (conexão, versão nova → **atualizar**). Só a área do módulo rola; `--area` (`estilo.css`) é a altura útil.
- **Regras** (`/regras`, Alt+5): mapa mental das regras, processos e ferramentas da main, custo em tokens, sinais (caro, repetida, automatizar, ruído) e notas do Jose. Doc: `regras.md`.
- **Busca rápida** (Ctrl+K ou o campo da barra de título, `componentes/busca.tsx`): módulo, episódio, mapa ou item do catálogo, de qualquer tela.
- **Catálogo**: as próximas 8 prévias (e a anterior), as anotações e a versão anterior dos 3 itens mais perto são baixadas enquanto o item atual é revisado (`usePrecarregar` em `dados.ts`); passar o mouse num item da lista já adianta o dele. J/K mostra na hora. Aprovar ou anotar relê só aquele item do banco (`atualizarItens`), não o catálogo inteiro; o tempo real faz o mesmo.
- **Roteiros 3D** (13/12, `/sandbox/roteiros`): uma história = sequência de mapas (takes) copiados dos cenários; entrega ao Claude por `scripts/sandbox_roteiro.py` (`sandbox.md`).
- **Perfil de cada tipo** (17/12, `src/catalogo-perfis.ts`): nome, símbolo, família, o que é, "o que olhar", proporção da prévia e vista (lista ou grade de miniaturas). A barra de tipos agrupa por família; o item mostra "O que olhar" (abre/fecha, o navegador lembra); a prévia segue o formato real do arquivo (deitada ou som: em cima, largura toda; em pé ou quadrada: ao lado do anotar); som tem o controle do vídeo (←/→ meio segundo, M marca o momento). Vista na URL (`vista=lista|grade`). Tipo novo = uma linha em `PERFIS`.
- **Catálogo por tipo** (13/12, `paginas/catalogo-tipos.tsx`): personagem com ficha (peças, cores, regra 3 × 17) e voz (ouvir, configuração, trocar); voz com a configuração do ElevenLabs e os personagens dela; céu 360° (arrastar para olhar em volta) e filtro de cinema (antes × depois) sem arquivo de prévia, ao vivo (`componentes/visores-vivos.tsx`, carregado só quando abre).
- **Memória local** (`src/memoria.ts`): prévias, modelos da Sandbox e links assinados ficam no navegador (Cache Storage + `localStorage`). Prévia não muda no mesmo caminho (nome tem o hash), então vem do disco e não da rede: até 600 guardadas, as mais velhas saem. Modelos conferem o hash de `modelos/_hash.json` (gerado pelo `sandbox_modelos.py`) e só baixam de novo o que mudou. Catálogo, nichos, episódios e anotações abertas aparecem na hora ao abrir a Central (cópia da última visita) e se atualizam em seguida. Sair da conta apaga a cópia dos dados.
- **Sem espera ao trocar de aba**: Sandbox e Câmeras são baixadas quando o computador está parado depois do login e ao passar o mouse no trilho (`src/modulos.ts`). O login reaproveita o membro da última visita e confere no fundo.
- **Câmeras › Configurações**: filtros, busca e ponto aberto ficam no endereço (voltar à aba devolve a mesma vista); passar o mouse num ponto já traz as anotações. J/K (↓/↑) andam pelos pontos, Shift+J/K só pelos pendentes, Esc fecha; **Marcar como definido** (Shift+A) já abre o próximo pendente. Só a parte Vídeos espera os episódios.
- `public/manifest.webmanifest` + ícones (`icone-*.png`), `public/sw.js` (casca e `/assets/*` em cache; dados do Supabase sempre da rede), `src/pwa.ts` (registro, instalar, versão nova, online).
- Anotar por tipo: no Catálogo e na Sandbox (objeto selecionado → **✎ Anotar no catálogo**) as etiquetas, erros comuns e **partes** mudam com o tipo do item (`catalogo-tags.ts`: `partesDa`; móvel 3D tem Forma 3D, Face, Altura/apoio, Ocupação; veículo tem Pintura e Rodas).

## Rodar no seu PC
```bash
cd plataforma/app
npm install
npm run dev        # http://localhost:5173
npm test
```

## Configurar (Jose, uma vez)
1. **Login com GitHub**
   1. GitHub > Settings > Developer settings > OAuth Apps > New OAuth App.
      - Homepage URL: o endereço da Central (passo 3), ou `http://localhost:5173` por enquanto.
      - Authorization callback URL: `https://tephnuzsuoamhfukeqsi.supabase.co/auth/v1/callback`
   2. Gere o Client Secret.
   3. Supabase > Authentication > Sign In / Providers > **GitHub**: ligue e cole Client ID + Client Secret.
   4. Recomendado: no mesmo lugar, desligue **Email** (ninguém entra por e-mail).
2. **Sync do repo**
   1. Supabase > Project Settings > API Keys > Secret keys > crie uma (`sb_secret_...`).
   2. GitHub > repo > Settings > Secrets and variables > Actions > New secret: `SUPABASE_SECRET_KEY`.
   3. Actions > `central-sync` > Run workflow (primeira carga dos fatos).
3. **Publicação no Cloudflare**
   1. Cloudflare > My Profile > API Tokens > Create Token > modelo **Edit Cloudflare Workers**.
   2. Copie também o **Account ID** (página inicial da conta, barra lateral).
   3. GitHub Secrets: `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`.
   4. Actions > `central` > Run workflow. O log mostra o endereço: `https://manual-zomboid-central.<sua-conta>.workers.dev`.
4. **Endereço no Supabase**: Authentication > URL Configuration.
   - Site URL: o endereço do passo 3.
   - Redirect URLs: o mesmo endereço e `http://localhost:5173`.
5. **Sócio**: mande o usuário GitHub dele. O acesso é pelo id numérico do GitHub (não muda se ele trocar o nome).

## Liberar ou tirar acesso
No SQL Editor do Supabase (ou peça ao Claude):
```sql
-- id numérico: https://api.github.com/users/<usuario>  (campo "id")
insert into public.membros (nome, github, github_id, papel) values ('Nome', 'usuario', 123456, 'socio');
delete from public.membros where github = 'usuario';
```
