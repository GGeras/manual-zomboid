/** Como o catálogo aparece na Sandbox: nome curto, subgrupo dentro da categoria e itens recentes. */
type Item = { id: string; nome: string; categoria: string; arquivo?: string }

const PREFIXO = /^(Objeto do jogo|Veículo do jogo|Modelo do jogo|Animal|Zumbi|Móvel \(sprite do jogo\)):\s*/

const MOVEIS: [string, string][] = [
  ['appliances_cooking', 'Cozinha'], ['appliances_refrigeration', 'Geladeira'], ['appliances_television', 'Televisão'],
  ['crafted', 'Artesanal'], ['fixtures_counters', 'Balcão'], ['fixtures_sinks', 'Pia'], ['furniture_seating', 'Assento'],
  ['furniture_shelving', 'Prateleira'], ['furniture_storage', 'Armário'], ['furniture_tables_high', 'Mesa alta'],
  ['furniture_tables_low', 'Mesa baixa'], ['iso_lavanderia', 'Lavanderia'],
]
/** Nome do arquivo de itens do jogo → grupo. O que não estiver aqui cai em "Outros". */
const OBJETOS: Record<string, string> = {
  Food: 'Comida', Material: 'Materiais', Memento: 'Lembranças', Junk: 'Tralha', AnimalPart: 'Partes de animal',
  Tool: 'Ferramentas', ToolWeapon: 'Ferramentas', Container: 'Recipientes', WaterContainer: 'Recipientes', Bag: 'Bolsas',
  Cooking: 'Cozinha', CookingWeapon: 'Cozinha', Electronics: 'Eletrônicos', Communications: 'Eletrônicos',
  FirstAid: 'Primeiros socorros', Household: 'Casa', Camping: 'Acampamento', FireSource: 'Acampamento',
  LightSource: 'Luz', VehicleMaintenance: 'Mecânica', Paint: 'Pintura', Ammo: 'Armas e munição',
  Weapon: 'Armas e munição', WeaponPart: 'Armas e munição', MaterialWeapon: 'Armas e munição', Explosives: 'Armas e munição',
  Fishing: 'Pesca', Gardening: 'Horta', GardeningWeapon: 'Horta',
}

const nomeMovel = (sprite: string) => {
  const tipo = MOVEIS.find(([p]) => sprite.startsWith(p))
  return tipo ? [tipo[1], sprite.match(/_(\d+)$/)?.[1]].filter(Boolean).join(' · ') : sprite
}

export function nomeCurto(i: Item): string {
  const nome = i.nome.replace(PREFIXO, '')
  if (i.categoria === 'movel' && PREFIXO.test(i.nome)) return nomeMovel(nome)
  return nome.charAt(0).toUpperCase() + nome.slice(1)
}

export function grupoDoItem(i: Item): string | null {
  if (i.categoria === 'movel') return MOVEIS.find(([p]) => i.arquivo?.split('#')[1]?.startsWith(p))?.[1] ?? 'Outros'
  if (i.categoria === 'objeto') return OBJETOS[/itens\/(\w+)\.js/.exec(i.arquivo ?? '')?.[1] ?? ''] ?? 'Outros'
  if (i.categoria === 'veiculo') {
    if (/skin /.test(i.nome)) return 'Pinturas'
    if (/queimado\)/.test(i.nome)) return 'Queimados'
    return /batido\)/.test(i.nome) ? 'Batidos' : 'Inteiros'
  }
  return null
}

/** Texto sem acento e em minúsculas, para a busca achar "municao" e "geladeira 3". */
export const semAcento = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
export const combina = (i: Item, busca: string) => {
  const alvo = semAcento(`${i.nome} ${nomeCurto(i)} ${i.id}`)
  return semAcento(busca).split(/\s+/).filter(Boolean).every((t) => alvo.includes(t))
}

const CHAVE = 'mz:sandbox-recentes'
const MAXIMO = 18
export function lerRecentes(): string[] {
  try {
    const l: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? '[]')
    return Array.isArray(l) ? l.filter((x): x is string => typeof x === 'string') : []
  } catch { return [] }
}
export function comRecente(lista: string[], id: string): string[] {
  const nova = [id, ...lista.filter((x) => x !== id)].slice(0, MAXIMO)
  try { localStorage.setItem(CHAVE, JSON.stringify(nova)) } catch { /* sem armazenamento: só nesta sessão */ }
  return nova
}
