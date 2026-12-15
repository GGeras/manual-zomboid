// Rascunho automático (só no navegador): o texto não se perde se a aba fechar, a bateria acabar ou o login redirecionar.
// Expira em 7 dias. Imagens não entram (são grandes); o aviso diz isso.
import { useEffect, useRef, useState } from 'react'

const PREFIXO = 'mz-rascunho:'
const VALIDADE = 7 * 864e5

export function lerRascunho<T>(chave: string): T | null {
  try {
    const r = JSON.parse(localStorage.getItem(PREFIXO + chave) ?? 'null') as { em: number; v: T } | null
    if (!r || Date.now() - r.em > VALIDADE) { localStorage.removeItem(PREFIXO + chave); return null }
    return r.v
  } catch { return null }
}
export function apagarRascunho(chave: string) { try { localStorage.removeItem(PREFIXO + chave) } catch { /* nada */ } }
/** todos de uma vez (a pessoa saiu da conta) */
export function apagarRascunhos() {
  try { for (const k of Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i))) if (k?.startsWith(PREFIXO)) localStorage.removeItem(k) } catch { /* nada */ }
}

/** Salva `valor` 600 ms depois da última mudança (vazio = apaga). Devolve quando salvou por último (para o aviso). */
export function useRascunho<T>(chave: string, valor: T, vazio: (v: T) => boolean) {
  const [salvoEm, setSalvoEm] = useState<number | null>(null)
  const primeira = useRef(true)
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return } // não grava o estado inicial por cima do rascunho antes de carregá-lo
    const t = setTimeout(() => {
      try {
        if (vazio(valor)) { localStorage.removeItem(PREFIXO + chave); setSalvoEm(null) }
        else { localStorage.setItem(PREFIXO + chave, JSON.stringify({ em: Date.now(), v: valor })); setSalvoEm(Date.now()) }
      } catch { /* navegador cheio: segue sem rascunho */ }
    }, 600)
    return () => clearTimeout(t)
  }, [chave, JSON.stringify(valor)]) // eslint-disable-line react-hooks/exhaustive-deps
  return salvoEm
}
