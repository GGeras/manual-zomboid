'use client'
import { useCallback, useEffect, useState } from 'react'

export const painel = () => import('@/lib/comunidade/painel')
export const real = () => import('@/lib/comunidade/cliente-real')

/** carrega dados do painel; `recarregar` refaz. `chave` muda = carrega de novo (ex.: período). */
export function useDados<T>(f: () => Promise<T>, chave: unknown[]) {
  const [dados, setDados] = useState<T | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const carregar = useCallback(() => f().then((d) => { setDados(d); setErro(null) }).catch((x: Error) => setErro(x.message)), chave)
  useEffect(() => { carregar() }, [carregar])
  return { dados, erro, recarregar: carregar }
}

export function Estado({ erro, carregando }: { erro: string | null; carregando: boolean }) {
  if (erro) return <p role="alert" className="mt-6 rounded-lg border border-sangue/30 bg-sangue/[.06] p-3 text-sm text-sangue">{erro}</p>
  if (carregando) return <p className="mt-6 text-sm text-apagado">Carregando…</p>
  return null
}

export const DIA_SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
export const dataHora = (iso: string | null) => (iso ? new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }) : '—')
