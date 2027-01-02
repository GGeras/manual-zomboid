# Vídeo longo 16:9 (YouTube)

Padrão tirado de "O caminho da comida" (25/12/2026, 10 min). Bruno: "o melhor conteúdo criado no projeto INTEIRO".
Ler só o doc da etapa em que se está. Comando único: `ferramentas\longo.bat <id> [rascunho|final]` (técnico: `projeto/longo/README.md`).

**A régua é o saque** (`padrao-saque.md`, LQ): ler antes de qualquer etapa. Retrocesso é inaceitável.

## Ordem
| # | etapa | doc | portão | revisor |
|---|---|---|---|---|
| 1 | tema, história e roteiro | `roteiro-e-historia.md` | `roteiro_longo.py`, `validar.py` | revisor-roteiro |
| 2 | mundo, câmera, figurino e som | `cena-camera-ambiente.md` | `colisoes.mjs`, `medir_video.py` | revisores de cena |
| 3 | modal e retenção (prioridade) | `retencao-e-modal.md` | `retencao_longo.py` | revisor-retencao |
| 4 | título, miniaturas, A/B, descrição, hashtags, story | `publicacao.md` | `post.py` (Shorts) | — |

Exemplos prontos: textos em `exemplos/comida/`, miniaturas e story em `referencias/capas/longo/`, roteiro em `roteiros/longo-comida.md`.
Vale o melhor vídeo entregue (hoje o saque): o próximo não pode ser pior e tem de superar os trechos fracos listados em `retencao-e-modal.md`.

## Como nasce uma regra
1. Pedido do dono ou defeito visto vira uma linha em `canal/revisoes-registro.md` no mesmo dia.
2. Pode voltar em outro vídeo: vira regra, numa linha só, em um doc só (os outros apontam).
3. Formato: `| ID | Regra | Como se mede | Quem confere | Origem |`. Prefixos: LR, LM, LH, LC, LA, LP, LS, LT, LD, LG, LB.
4. Dá para medir: vira portão no mesmo dia. Não dá: entra no checklist de um revisor.
5. O portão é calibrado no vídeo aprovado: ERRO = pior que ele; AVISO = meta a superar.
6. Conferir: `python ferramentas/conferir_regras.py` (ID repetido, coluna vazia, portão ou revisor que não existe).
7. Regra que mudou é reescrita na própria linha. A antiga não fica ao lado.
