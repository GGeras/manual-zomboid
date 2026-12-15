// Placar agregado (view tierlist_placar) -> um "voto" sem nome por unidade. Usado no servidor e no navegador.
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Tier, VotoTier } from './tipos'

const PAGINA = 1000 // a API devolve no máximo 1000 linhas por pedido; lista grande (itens x tiers) passa disso
export async function lerPlacar(sb: SupabaseClient, slug: string): Promise<VotoTier[]> {
  const votos: VotoTier[] = []
  for (let i = 0; ; i += PAGINA) {
    const { data, error } = await sb.from('tierlist_placar').select('item,tier,votos').eq('tierlist', slug).order('item').order('tier').range(i, i + PAGINA - 1)
    if (error) throw error
    for (const l of data) for (let n = 0; n < Number(l.votos); n++) votos.push({ item: String(l.item), tier: l.tier as Tier, usuario: null, criadoEm: '' })
    if (data.length < PAGINA) return votos
  }
}
