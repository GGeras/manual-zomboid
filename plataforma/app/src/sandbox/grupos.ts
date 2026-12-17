/** Árvore do painel da Sandbox: grupo → subgrupo. O mapa vem de projeto/pipeline/sandbox_grupos.py (roda com o catalogo.py --gerar). */
import mapa from './grupos.json'
import { combina, nomeCurto } from './catalogo'

export const ORDEM = ['Móveis', 'Construção', 'Rua', 'Natureza', 'Comida e bebida', 'Ferramentas e materiais', 'Armas', 'Casa e pessoal', 'Veículos', 'Animais', 'Pessoas', 'Outros']
const MAPA = mapa as unknown as Record<string, [string, string]>

type Item = { id: string; nome: string; categoria: string; arquivo?: string }
export const lugarDoItem = (i: Item): [string, string] => MAPA[i.id] ?? ['Outros', i.categoria]

export type Ramo<T> = { grupo: string; sub: string; itens: T[] }
export type Grupo<T> = { grupo: string; n: number; subs: Ramo<T>[] }

const porNome = (a: Item, b: Item) => nomeCurto(a).localeCompare(nomeCurto(b), 'pt-BR', { numeric: true })

/** Itens organizados em grupos (na ordem de ORDEM) e subgrupos (alfabéticos; os "Outros…" por último). */
export function arvore<T extends Item>(itens: T[]): Grupo<T>[] {
  const m = new Map<string, Map<string, T[]>>()
  for (const i of itens) {
    const [g, s] = lugarDoItem(i)
    if (!m.has(g)) m.set(g, new Map())
    const subs = m.get(g)!
    if (!subs.has(s)) subs.set(s, [])
    subs.get(s)!.push(i)
  }
  const resto = (s: string) => (s.startsWith('Outr') ? 1 : 0)
  return [...m]
    .sort((a, b) => ORDEM.indexOf(a[0]) - ORDEM.indexOf(b[0]))
    .map(([grupo, subs]) => {
      const lista = [...subs].sort((a, b) => resto(a[0]) - resto(b[0]) || a[0].localeCompare(b[0], 'pt-BR'))
        .map(([sub, l]) => ({ grupo, sub, itens: [...l].sort(porNome) }))
      return { grupo, n: lista.reduce((t, r) => t + r.itens.length, 0), subs: lista }
    })
}

/** Busca pelo nome, id, grupo ou subgrupo ("fruta", "arma municao"). */
export const procura = (i: Item, busca: string) => combina({ ...i, nome: `${i.nome} ${lugarDoItem(i).join(' ')}` }, busca) || combina(i, busca)
