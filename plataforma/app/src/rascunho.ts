import { useSyncExternalStore } from 'react'

// Rascunho da anotação de cada item, guardado no navegador (localStorage): F5, trocar de item ou fechar a aba
// não apagam o que foi escrito. Só some ao salvar ou ao limpar. Enquanto houver rascunho, o item não pode ser aprovado.

export type ModoNota = 'ajuste' | 'duplicado' | 'ruido'
export type Rascunho = { modo: ModoNota; texto: string; tag: string | null; tempo: number | null; alvo: string; porque: string }

export const VAZIO: Rascunho = { modo: 'ajuste', texto: '', tag: null, tempo: null, alvo: '', porque: '' }
const PREFIXO = 'catalogo:rascunho:'
const ouvintes = new Set<() => void>()
const avisar = () => ouvintes.forEach((f) => f())
let versao = 0

/** Tem algo escrito? (o modo sozinho ou o momento sozinho não contam) */
export const temConteudo = (r: Rascunho | null | undefined) => !!r && !!(r.texto.trim() || r.alvo.trim() || r.porque.trim())

export function lerRascunho(id: string): Rascunho {
  try {
    const s = localStorage.getItem(PREFIXO + id)
    return s ? { ...VAZIO, ...JSON.parse(s) } : VAZIO
  } catch { return VAZIO }
}

export function gravarRascunho(id: string, r: Rascunho) {
  try {
    if (temConteudo(r) || r.tag || r.tempo != null || r.modo !== 'ajuste') localStorage.setItem(PREFIXO + id, JSON.stringify(r))
    else localStorage.removeItem(PREFIXO + id)
  } catch { /* navegador sem espaço ou privado: segue só em memória */ }
  versao++; avisar()
}

export const limparRascunho = (id: string) => gravarRascunho(id, VAZIO)

/** Ids dos itens com rascunho escrito (para o selo na lista e para o lote não aprovar item com rascunho). */
export function idsComRascunho(): Set<string> {
  const s = new Set<string>()
  try {
    for (let k = 0; k < localStorage.length; k++) {
      const chave = localStorage.key(k)
      if (chave?.startsWith(PREFIXO) && temConteudo(lerRascunho(chave.slice(PREFIXO.length)))) s.add(chave.slice(PREFIXO.length))
    }
  } catch { /* sem localStorage */ }
  return s
}

const assinar = (f: () => void) => {
  ouvintes.add(f)
  const outraAba = (e: StorageEvent) => { if (e.key?.startsWith(PREFIXO)) { versao++; f() } }
  window.addEventListener('storage', outraAba)
  return () => { ouvintes.delete(f); window.removeEventListener('storage', outraAba) }
}

/** Rascunho de um item, sempre atualizado (inclusive entre abas). */
export function useRascunho(id: string): [Rascunho, (m: Partial<Rascunho>) => void, () => void] {
  const json = useSyncExternalStore(assinar, () => localStorage.getItem(PREFIXO + id) ?? '')
  let r = VAZIO
  try { if (json) r = { ...VAZIO, ...JSON.parse(json) } } catch { /* corrompido: começa do zero */ }
  return [r, (m) => gravarRascunho(id, { ...lerRascunho(id), ...m }), () => limparRascunho(id)]
}

/** Contador que muda a cada gravação: para recalcular `idsComRascunho()` na lista. */
export const useVersaoRascunhos = () => useSyncExternalStore(assinar, () => versao)
