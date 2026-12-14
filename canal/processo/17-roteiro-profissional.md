# Roteiro profissional — folha de takes (14/12/2026, Bruno)

Padrão para os vídeos de dicas a partir do EP46. Junta o que os dados do Instagram de 13/12 mostraram (`canal/regras-conteudo-redes.md`)
com as regras de take (`canal/qualidade-de-take.md`). Não repete regra: aponta para o doc dono dela.

## 1. O que os dados pedem
- **Compartilhamento move as views** (correlação 0,7; tempo assistido, 0,08). O vídeo é escrito para ser mandado a quem joga junto.
- **92% do alcance é de quem não segue.** Quem vê não conhece o canal: a dica começa no primeiro segundo e fecha sozinha.
- **Pilar: sistemas de produção da B42.** Narrativo está cortado.

## 2. Estrutura (toda fala é fato de `info-validada/`)
| bloco | função | regra |
|---|---|---|
| Abertura | marca, 1,3 s | `aberturaFogueira` (seção 3). Sem susto |
| Gancho | surpresa ou perda concreta | 1 frase, com o número na tela na mesma hora. Nada de lista |
| Base | como o sistema funciona | 1 ideia por frase; termo do jogo explicado na 1ª vez |
| Virada | o detalhe que quase ninguém sabe | é a frase que a pessoa repete para o amigo: vira o texto da capa |
| Exemplo | o personagem faz | ação do jogo, objeto 3D do catálogo |
| Regra prática | o que fazer | 1 frase, no imperativo |
| Fecho | pergunta + pedido de envio | pergunta que tem resposta curta; "manda pra quem…" ligado ao tema |

## 3. Abertura nova: `aberturaFogueira` (proposta, espera a prévia aprovada pelo Jose)
- **Ideia:** no apocalipse, quem lê o manual passa a noite vivo.
- **Cenário:** `cenario.sb_acampamentoMata` (aprovado), noite. **Câmera:** de cinema, baixa, do outro lado do fogo, deslizando de lado.
- **Ação:** o personagem fixo sentado no chão (`s_sitground`) lê o livro do jogo (`s_read`) à luz da fogueira; um zumbi passa ao fundo, em silhueta, sem vê-lo.
- **Som:** só do jogo, sem susto: fogueira, grilos, abrir o livro e virar a página (`python pipeline/abertura_som.py` → `assets/base/abertura-fogueira.wav`).
- **Uso** (antes de montar o cenário do episódio): `await prepararAbertura(); window.EP.abertura = aberturaFogueira;`. O `build.py` troca o som sozinho.
- A abertura antiga (`aberturaZumbi`) continua nos episódios já feitos. A regra 9 do `CLAUDE.md` só muda quando o Jose aprovar a prévia.

## 4. Folha de takes (tabela do roteiro)
Uma linha por frase. Colunas, nesta ordem:

| coluna | o que traz |
|---|---|
| # | número da frase |
| fala | texto da narração |
| take | lugar, enquadramento e o que o personagem faz (clipe do jogo pelo nome do catálogo) |
| objetos 3D | id do catálogo de cada objeto em cena, e onde ele está apoiado |
| modal | o que aparece na tela (número, chip de item, moodle, tela-réplica) e quando entra |
| som | som do jogo e o momento |
| fato | id em `info-validada/` |

Regras de preenchimento:
- **Take:** uma ação por frase. Sem ação certa no catálogo, ação neutra (`qualidade-de-take.md` 3). Cada take começa onde o anterior parou.
- **Objetos:** 3D do catálogo antes de ícone. O que muda de estado entra pelo corte (`qualidade-de-take.md` 2).
- **Modal:** entra completo junto com a palavra que o explica e não cobre o personagem. No máximo 1 número novo por frase.
- **Som:** no mesmo quadro da ação.
- **Catálogo:** conferir id e etapa no dia (`catalogo_aviso.py --aprovados <categoria>`). Item não aprovado é marcado com `*` e listado em "Precisa do ok do Jose".

## 5. Custo-benefício
- Um lugar por vídeo, aprovado para o nicho (`cenario_para.py`). Trocar de lugar só se a fala pedir.
- Reusar objeto, clipe e modal aprovados. Criar algo novo só quando a virada do vídeo depende dele.
- Um lote de ajustes por prévia, com o tempo de cada um. Final uma vez.

## 6. Conferência antes da prévia
1. O gancho é fato e cabe em uma frase?
2. A virada vira texto de capa?
3. Toda frase tem take, e todo número falado está na tela?
4. Algum objeto pisca, flutua ou troca de lugar no meio do take?
5. O fecho pede resposta curta e envio?
