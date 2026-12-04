// Etiquetas das anotações do catálogo: o revisor escolhe o tipo do ajuste e o texto vai como "[Tipo] texto".
// Sem mudança no banco: a etiqueta mora no começo da própria nota. O .txt agrupa por etiqueta e diz onde corrigir,
// para o Claude ir direto ao ponto (menos leitura de código = menos token).

export type Tag = { id: string; nome: string; onde: string }

export const TAGS: Tag[] = [
  { id: 'animacao', nome: 'Animação', onde: 'ação v3 do item (empunhar.js, tomar.js, engine.js → pose) ou clip em pz.js → AJUSTE_CLIP' },
  { id: 'ambiente', nome: 'Ambientação', onde: 'cenarios.js / tiles.js — lugar aprovado é travado (canal/lugares-de-gravacao.md); avisar o Jose' },
  { id: 'pose', nome: 'Pose / mãos', onde: 'pz.js → AJUSTE_CLIP (ossos) ou a ação v3 do item' },
  { id: 'pes', nome: 'Pés / chão', onde: 'pz.js → AJUSTE_CLIP (raiz e altura)' },
  { id: 'velocidade', nome: 'Velocidade', onde: 'pz.js → AJUSTE_CLIP (velocidade)' },
  { id: 'loop', nome: 'Loop / trecho', onde: 'pz.js → AJUSTE_CLIP (início, fim, volta do loop)' },
  { id: 'posicao', nome: 'Posição', onde: 'parâmetros do item (arquivo indicado)' },
  { id: 'rotacao', nome: 'Rotação', onde: 'parâmetros do item (arquivo indicado)' },
  { id: 'escala', nome: 'Escala', onde: 'parâmetros do item (arquivo indicado)' },
  { id: 'roupa', nome: 'Roupa / cor', onde: 'pz.js (SOBREVIVENTE / ZUMBIS) ou textura do modelo' },
  { id: 'atravessa', nome: 'Atravessa', onde: 'pose ou posição: o que encosta no quê' },
  { id: 'som', nome: 'Som', onde: 'arquivo de som do jogo usado pelo item' },
  { id: 'luz', nome: 'Luz / câmera', onde: 'prévia (catalogo.js) — avisar o Jose, não mexer sozinho' },
  { id: 'fiel', nome: 'Fidelidade', onde: 'comparar com o jogo (pasta media); corrigir só o que diverge' },
]

// Erros comuns: um clique preenche a etiqueta e o começo do texto ("[Animação] Animação certa, mas fraca. …").
// O revisor só completa o detalhe. O filtro da lista usa o mesmo texto para achar os itens com cada erro.
export type Erro = { id: string; texto: string; tag: string }

export const ERROS: Erro[] = [
  { id: 'nao-fiel', texto: 'Não está fiel ao jogo', tag: 'fiel' },
  { id: 'anim-fraca', texto: 'Animação certa, mas fraca', tag: 'animacao' },
  { id: 'anim-errada', texto: 'Animação errada', tag: 'animacao' },
  { id: 'ambiente', texto: 'Ambientação não está fiel ao jogo', tag: 'ambiente' },
  { id: 'pe-desliza', texto: 'Pé desliza ou flutua', tag: 'pes' },
  { id: 'atravessa', texto: 'Atravessa objeto ou corpo', tag: 'atravessa' },
  { id: 'rapida', texto: 'Rápida demais', tag: 'velocidade' },
  { id: 'lenta', texto: 'Lenta demais', tag: 'velocidade' },
  { id: 'loop', texto: 'Loop com pulo', tag: 'loop' },
  { id: 'roupa', texto: 'Roupa ou cor errada', tag: 'roupa' },
  { id: 'tamanho', texto: 'Tamanho errado', tag: 'escala' },
  { id: 'som', texto: 'Som errado ou fora de tempo', tag: 'som' },
  { id: 'camera', texto: 'Câmera ou luz atrapalha', tag: 'luz' },
]

export const tagDoErro = (e: Erro) => TAGS.find((t) => t.id === e.tag) ?? null

/** Erro comum que abre a anotação (depois da etiqueta), ou null. */
export function lerErro(nota: string): Erro | null {
  const t = lerTag(nota).texto.trim().toLowerCase()
  return ERROS.find((e) => t.startsWith(e.texto.toLowerCase())) ?? null
}

const PADRAO = /^\[([^\]]{1,24})\]\s*/

/** "[Velocidade] mais lenta" → { tag: TAGS(velocidade), texto: 'mais lenta' }. Sem etiqueta: tag null. */
export function lerTag(nota: string): { tag: Tag | null; texto: string } {
  const m = nota.match(PADRAO)
  if (!m) return { tag: null, texto: nota }
  const tag = TAGS.find((t) => t.nome.toLowerCase() === m[1].toLowerCase() || t.id === m[1].toLowerCase()) ?? null
  return tag ? { tag, texto: nota.slice(m[0].length) } : { tag: null, texto: nota }
}

export function comTag(tag: Tag | null, texto: string) {
  const t = texto.trim()
  return tag ? `[${tag.nome}] ${t}` : t
}
