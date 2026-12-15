'use client'
import { useCallback, useEffect, useRef, useState } from 'react'

export const painel = () => import('@/lib/comunidade/painel')
export const real = () => import('@/lib/comunidade/cliente-real')

/** carrega dados do painel; `recarregar` refaz. `chave` muda = carrega de novo (ex.: período). */
export function useDados<T>(f: () => Promise<T>, chave: unknown[]) {
  const [dados, setDados] = useState<T | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(true)
  const pedido = useRef(0)
  // só a resposta do último pedido entra (trocar o filtro rápido não deixa a resposta antiga sobrescrever a nova)
  const carregar = useCallback(() => {
    const n = ++pedido.current
    setCarregando(true)
    return f().then((d) => { if (n === pedido.current) { setDados(d); setErro(null) } })
      .catch((x: Error) => { if (n === pedido.current) setErro(x.message) })
      .finally(() => { if (n === pedido.current) setCarregando(false) })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, chave)
  useEffect(() => { carregar(); return () => { pedido.current++ } }, [carregar])
  return { dados, erro, carregando, recarregar: carregar }
}

export function Estado({ erro, carregando }: { erro: string | null; carregando: boolean }) {
  if (erro) return <p role="alert" className="mt-6 rounded-lg border border-sangue/30 bg-sangue/[.06] p-3 text-sm text-sangue">{erro}</p>
  if (carregando) return <p className="mt-6 text-sm text-apagado">Carregando…</p>
  return null
}

export const DIA_SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
export const dataHora = (iso: string | null) => (iso ? new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }) : '—')
