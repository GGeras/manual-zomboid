// Junta a tierlist do banco (id, nome, ícone, votos) com a ficha do item tirada dos arquivos do jogo (jogo.json).
// jogo.json é gerado por ferramentas/dados_jogo/tierlists_site.py; não editar à mão.
import jogo from './jogo.json'
import type { ColunaTier, GrupoTier, ItemTier, Tierlist } from './tipos'

interface ListaJogo { grupos: GrupoTier[]; colunas: ColunaTier[]; itens: ItemTier[] }
const LISTAS = (jogo as unknown as { listas: Record<string, ListaJogo> }).listas
export const FONTE_JOGO = `${(jogo as { fonte: string }).fonte}, ${(jogo as { build: string }).build}`

export const listaDoJogo = (slug: string): ListaJogo | null => LISTAS[slug] ?? null

/** completa os itens com grupo, ficha e números; item que o banco tem e o jogo não fica como veio */
export function comDadosDoJogo(t: Tierlist): Tierlist {
  const l = LISTAS[t.slug]
  if (!l) return t
  const por = new Map(l.itens.map((i) => [i.id, i]))
  return { ...t, grupos: l.grupos, colunas: l.colunas, fonte: FONTE_JOGO, itens: t.itens.map((i) => ({ ...por.get(i.id), ...i, icone: i.icone ?? por.get(i.id)?.icone ?? null })) }
}
