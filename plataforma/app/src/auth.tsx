import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './supabase'
import { esquecer } from './memoria'
import type { Membro } from './tipos'

type Auth = {
  carregando: boolean
  sessao: Session | null
  membro: Membro | null
  entrar: () => Promise<void>
  sair: () => Promise<void>
}

/** Caminho para voltar depois do login pelo GitHub (o OAuth volta para a raiz). */
export const VOLTAR = 'mz:voltar'
const MEMBRO = 'mz:membro'

const Ctx = createContext<Auth | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [sessao, setSessao] = useState<Session | null>(null)
  const [membro, setMembro] = useState<Membro | null>(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessao(data.session)
      if (!data.session) setCarregando(false)
    })
    const { data } = supabase.auth.onAuthStateChange((_ev, s) => setSessao(s))
    return () => data.subscription.unsubscribe()
  }, [])

  // liga a conta GitHub ao membro (função `entrar` no banco); null = conta não liberada.
  // O último membro desta conta fica no aparelho: abre na hora e confere por trás (sem rede, continua o guardado).
  const uid = sessao?.user.id
  useEffect(() => {
    if (!uid) { setMembro(null); return }
    let guardado: Membro | null = null
    try { const g = JSON.parse(localStorage.getItem(MEMBRO) ?? 'null') as { uid: string; m: Membro } | null; if (g?.uid === uid) guardado = g.m } catch { /* nada guardado */ }
    if (guardado) { setMembro(guardado); setCarregando(false) } else setCarregando(true)
    supabase.rpc('entrar').then(({ data, error }) => {
      if (error && guardado) return   // sem rede: fica o guardado
      const m = !error && data?.id ? (data as Membro) : null
      setMembro(m)
      setCarregando(false)
      try { if (m) localStorage.setItem(MEMBRO, JSON.stringify({ uid, m })); else localStorage.removeItem(MEMBRO) } catch { /* só nesta sessão */ }
    })
  }, [uid])

  const valor: Auth = {
    carregando,
    sessao,
    membro,
    entrar: async () => {
      try { if (location.pathname !== '/') sessionStorage.setItem(VOLTAR, location.pathname + location.search) } catch { /* sem armazenamento: volta ao painel */ }
      await supabase.auth.signInWithOAuth({ provider: 'github', options: { redirectTo: window.location.origin } })
    },
    sair: async () => { await esquecer(); await supabase.auth.signOut() },
  }
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>
}

export function useAuth() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useAuth fora do AuthProvider')
  return c
}
