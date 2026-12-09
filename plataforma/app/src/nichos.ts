// Nichos/usos dos cenários (Mapas). O Jose marca em cada lugar para que tipo de vídeo ele serve; a lista abaixo é só
// o ponto de partida: qualquer nicho novo digitado na Central também vale. Fonte para o Claude: canal/cenarios-nichos.json
// (gerado por `catalogo_central.py --nichos`). Regra: CLAUDE.md 12 — sem cenário adaptado ao nicho, perguntar ao Jose antes dos rascunhos.

export const NICHOS_BASE = [
  'Forja e metal', 'Solda', 'Cerâmica e vidro', 'Armaduras',
  'Animais e criação', 'Abate e esquartejar', 'Couro',
  'Horta e plantio', 'Cozinha e comida', 'Pesca', 'Mata e sobrevivência',
  'Construção e carpintaria', 'Interior da casa', 'Medicina e saúde',
  'Veículos e mecânica', 'Cidade e saque', 'Combate e zumbis',
]

/** Normaliza para comparar (sem acento, minúsculas). */
export const chaveNicho = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase()

/** Texto limpo (sem espaços sobrando); vazio vira null. */
export const limparNicho = (s: string) => s.replace(/\s+/g, ' ').trim().slice(0, 40) || null

/** Lista final de opções: base + tudo que já foi usado em algum cenário (sem repetir), em ordem alfabética dentro dos usados. */
export function opcoesNichos(usados: string[][]): string[] {
  const visto = new Map<string, string>()
  for (const n of [...NICHOS_BASE, ...usados.flat().sort((a, b) => a.localeCompare(b, 'pt-BR'))]) if (!visto.has(chaveNicho(n))) visto.set(chaveNicho(n), n)
  return [...visto.values()]
}

/** Liga/desliga um nicho numa lista (sem duplicar, comparando sem acento). */
export function alternarNicho(lista: string[], nicho: string): string[] {
  const k = chaveNicho(nicho)
  return lista.some((n) => chaveNicho(n) === k) ? lista.filter((n) => chaveNicho(n) !== k) : [...lista, nicho]
}
