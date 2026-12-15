// Placar da tierlist: a média dos votos de cada item decide a linha (S+ ... D). Puro e testado (tierlist.test.ts).
import { TIERS, VALOR, type ItemTier, type Tier, type VotoTier } from './tipos'

export interface LinhaPlacar { item: ItemTier; media: number | null; tier: Tier | null; votos: number; porTier: Record<Tier, number>; visiveis: Partial<Record<Tier, string[]>>; anonimos: number }

/** média -> tier: arredonda para o tier mais próximo (5,5 ou mais = S+; abaixo de 1,5 = D) */
export function tierDaMedia(m: number): Tier {
  const alvo = Math.min(6, Math.max(1, Math.round(m)))
  return TIERS.find((t) => t.valor === alvo)!.id
}

export function placar(itens: ItemTier[], votos: VotoTier[]): LinhaPlacar[] {
  const porItem = new Map<string, VotoTier[]>()
  for (const v of votos) { const l = porItem.get(v.item); if (l) l.push(v); else porItem.set(v.item, [v]) }
  return itens.map((item) => {
    const meus = porItem.get(item.id) ?? []
    const porTier = Object.fromEntries(TIERS.map((t) => [t.id, 0])) as Record<Tier, number>
    const visiveis: Partial<Record<Tier, string[]>> = {}
    let anonimos = 0, total = 0, soma = 0
    for (const v of meus) {
      const n = v.n ?? 1
      porTier[v.tier] += n; total += n; soma += VALOR[v.tier] * n
      if (v.usuario) (visiveis[v.tier] ??= []).push(v.usuario); else anonimos += n
    }
    const media = total ? soma / total : null
    return { item, media, tier: media == null ? null : tierDaMedia(media), votos: total, porTier, visiveis, anonimos }
  })
}

/** linhas do quadro: S+ ... D (dentro da linha, maior média primeiro; empate: mais votos) + "sem votos" */
export function quadro(linhas: LinhaPlacar[]) {
  const ord = (a: LinhaPlacar, b: LinhaPlacar) => (b.media ?? 0) - (a.media ?? 0) || b.votos - a.votos || a.item.nome.localeCompare(b.item.nome)
  return {
    tiers: TIERS.map((t) => ({ ...t, itens: linhas.filter((l) => l.tier === t.id).sort(ord) })),
    semVotos: linhas.filter((l) => l.tier == null),
  }
}

/** junta os votos do servidor com o voto local da pessoa (o voto dela substitui o que veio do servidor com o mesmo usuário) */
export function comVotoLocal(votos: VotoTier[], meus: Record<string, { tier: Tier; anonimo: boolean } | undefined>, usuario: string | null, slug: string): VotoTier[] {
  const resto = usuario ? votos.filter((v) => v.usuario !== usuario) : votos
  const locais = Object.entries(meus).flatMap(([k, v]) => {
    const [s, item] = k.split('::'); if (s !== slug || !v) return []
    return [{ item, tier: v.tier, usuario: v.anonimo ? null : usuario, criadoEm: new Date().toISOString() }]
  })
  return [...resto, ...locais]
}

/** placar do banco (sem nomes) com a mudança que a pessoa fez depois: tira o voto que o banco contou e põe o de agora. item -> tier */
export function comMudanca(votos: VotoTier[], contado: Record<string, Tier | undefined>, agora: Record<string, Tier | undefined>): VotoTier[] {
  const lista = [...votos]
  for (const item of new Set([...Object.keys(contado), ...Object.keys(agora)])) {
    const antes = contado[item], depois = agora[item]
    if (antes === depois) continue
    if (antes) {
      const i = lista.findIndex((v) => v.item === item && v.tier === antes)
      if (i >= 0) { const n = lista[i].n ?? 1; if (n > 1) lista[i] = { ...lista[i], n: n - 1 }; else lista.splice(i, 1) }
    }
    if (depois) lista.push({ item, tier: depois, usuario: null, criadoEm: '' })
  }
  return lista
}
