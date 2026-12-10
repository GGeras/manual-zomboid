/**
 * Onde as cenas ficam. Por enquanto no navegador (localStorage) + exportar/importar JSON;
 * a tabela no Supabase (compartilhada entre Jose e Bruno) é o próximo passo, com a mesma interface.
 */
import { lerCena, paraJSON, type Cena } from './cena'

const PREFIXO = 'mz:sandbox:'
export type Resumo = { id: string; nome: string; atualizado: string }

const chave = (id: string) => `${PREFIXO}${id}`

export function listar(): Resumo[] {
  const out: Resumo[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (!k?.startsWith(PREFIXO)) continue
    try {
      const d = JSON.parse(localStorage.getItem(k)!) as { nome: string; atualizado: string }
      out.push({ id: k.slice(PREFIXO.length), nome: d.nome, atualizado: d.atualizado })
    } catch { /* entrada quebrada: ignora */ }
  }
  return out.sort((a, b) => b.atualizado.localeCompare(a.atualizado))
}

export function salvar(id: string, c: Cena) {
  localStorage.setItem(chave(id), JSON.stringify({ nome: c.nome, atualizado: new Date().toISOString(), cena: JSON.parse(paraJSON(c)) }))
}

export function abrir(id: string): Cena {
  const t = localStorage.getItem(chave(id))
  if (!t) throw new Error('Cenário não encontrado')
  return lerCena(JSON.stringify((JSON.parse(t) as { cena: unknown }).cena))
}

export function apagar(id: string) {
  localStorage.removeItem(chave(id))
}

export function novoId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

export function baixarJSON(c: Cena) {
  const url = URL.createObjectURL(new Blob([paraJSON(c)], { type: 'application/json' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `${c.nome.replace(/[^\w-]+/g, '_') || 'cenario'}.cena.json` })
  a.click()
  URL.revokeObjectURL(url)
}
