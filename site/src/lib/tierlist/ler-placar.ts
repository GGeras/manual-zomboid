// Placar agregado (view tierlist_placar) -> uma linha sem nome por item×tier, com a contagem em `n`. Usado no servidor e no navegador.
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Tier, VotoTier } from './tipos'

const PAGINA = 1000 // a API devolve no máximo 1000 linhas por pedido; lista grande (itens x tiers) passa disso
export async function lerPlacar(sb: SupabaseClient, slug: string): Promise<VotoTier[]> {
  const votos: VotoTier[] = []
  for (let i = 0; ; i += PAGINA) {
    const { data, error } = await sb.from('tierlist_placar').select('item,tier,votos').eq('tierlist', slug).order('item').order('tier').range(i, i + PAGINA - 1)
    if (error) throw error
    for (const l of data) { const n = Number(l.votos); if (n > 0) votos.push({ item: String(l.item), tier: l.tier as Tier, usuario: null, criadoEm: '', n }) }
    if (data.length < PAGINA) return votos
  }
}

/** placar de várias listas numa consulta só (página de tierlists e vitrine da home) */
export async function lerPlacares(sb: SupabaseClient, slugs: string[]): Promise<Map<string, VotoTier[]>> {
  const por = new Map<string, VotoTier[]>(slugs.map((s) => [s, []]))
  if (!slugs.length) return por
  for (let i = 0; ; i += PAGINA) {
    const { data, error } = await sb.from('tierlist_placar').select('tierlist,item,tier,votos').in('tierlist', slugs).order('tierlist').order('item').order('tier').range(i, i + PAGINA - 1)
    if (error) throw error
    for (const l of data) { const n = Number(l.votos); if (n > 0) por.get(String(l.tierlist))?.push({ item: String(l.item), tier: l.tier as Tier, usuario: null, criadoEm: '', n }) }
    if (data.length < PAGINA) return por
  }
}
