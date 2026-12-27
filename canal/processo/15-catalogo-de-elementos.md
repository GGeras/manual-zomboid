# Catálogo de elementos e animações — briefing para o Claude Code (03/12/2026)

> Histórico: briefing já cumprido. Vale o `CLAUDE.md` (regras 14 e 16) e `projeto/catalogo/README.md`.

## Objetivo
Tela que lista todos os elementos e animações do canal, para corrigir e validar antes do uso.
Vídeos futuros reutilizam os validados, gastando menos token.

## Antes de começar
- Ler `CLAUDE.md`, `COLABORACAO.md` e o código em `projeto/` e `plataforma/`.
- Este briefing foi escrito **sem ler o código** (acesso ao repo bloqueado no chat). Conferir tudo.
- Trabalhar em branch + PR, commit com "Por quê:". Não juntar PR sem o Jose pedir.

## Decidido
1. **Catálogo no repositório**: fonte da verdade, com um registro por item.
2. **Tela na Central** (já no ar, Supabase + login GitHub), como nova aba.
3. Na tela: ver a prévia, **Aprovar** ou **Pedir correção** (texto). Sem edição de posição/rotação na tela.
4. Correções feitas em lote; o item corrigido volta para revisão.
5. Item aprovado fica travado e é reutilizado nos próximos vídeos.

## Abordagens
| Opção | Prós | Contras |
|---|---|---|
| **Prévias renderizadas (escolhida)** | leve, mostra o resultado real do render | precisa renderizar de novo após corrigir |
| Cena 3D ao vivo na Central | permite ajustar na hora | muito mais trabalho |
| Só um arquivo/galeria local | rápido | sem revisão compartilhada com o Bruno |

## Proposta (ajustar após ler o código)
- **Registro:** id, nome, categoria (personagem, zumbi, cenário, objeto, veículo, animação, tela réplica, som), função/arquivo no código, parâmetros, episódios que usam, versão, status.
- **Status:** `a revisar` → `aprovado` ou `corrigir`. Mudou o código do item aprovado → volta para `a revisar`.
- **Prévia:** vídeo curto em loop (animação) ou imagem (objeto), gerado por script com o motor atual. Render pelo mesmo fluxo de `.bat` do repo.
- **Revisões:** salvas no Supabase; um script traz as pendências para o Claude Code ler.
- **Economia de token:** índice curto só com os aprovados (id, uso, parâmetros), consultado antes de criar qualquer coisa.
- **Trava:** o build avisa quando um episódio novo usa item não aprovado.

## Fases
1. Inventário a partir de `sets.js`, `cenarios.js`, `pz.js`, ações v3 e dados dos episódios.
2. Gerador de prévias (começar por uma categoria).
3. Aba na Central com aprovar/corrigir.
4. Índice de aprovados + aviso no build + regra no `CLAUDE.md`.

## Cuidados
- Vídeos publicados não são reeditados.
- Fidelidade ao jogo (pasta `media`) e personagem sempre o mesmo, com roupa por cenário (P20).
- O repo pode estar público (decisão pendente) e contém assets do jogo: prévias só atrás de login.
- Upload LFS: arquivo pesado entra pelo PC.

## Primeira tarefa
Fazer o inventário (fase 1), mostrar o plano ao Jose e esperar o ok antes de construir.
