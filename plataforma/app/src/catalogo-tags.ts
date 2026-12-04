// Etiquetas das anotações do catálogo: o revisor escolhe o tipo do ajuste e o texto vai como "[Tipo] texto".
// Sem mudança no banco: a etiqueta mora no começo da própria nota. O .txt agrupa por etiqueta e diz onde corrigir,
// para o Claude ir direto ao ponto (menos leitura de código = menos token).

export type Tag = { id: string; nome: string; onde: string }

export const TAGS: Tag[] = [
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
