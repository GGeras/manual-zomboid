'use client'
// Quem viu seu perfil (migração 20261217220000_chat_reacoes_tags_visitas.sql). Só conta visita de quem está logado
// (anônimo não entra); só o dono vê a lista, com a última visita de cada conta nos últimos 90 dias.
// Visitante logado registra a visita ao abrir o perfil e vê o aviso de que o dono fica sabendo.
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { comunidadeAtiva } from '@/config/publico'
import { useConta } from '@/lib/comunidade/local'
import type { Visitas } from '@/lib/comunidade/cliente-real'
import { Avatar } from '../avatar'
import { Tempo } from './pecas'
import { TagsAutor } from './tags-autor'

const real = () => import('@/lib/comunidade/cliente-real')

export function VisitasPerfil({ usuario }: { usuario: string }) {
  const conta = useConta()
  const dono = Boolean(conta && conta.usuario.toLowerCase() === usuario.toLowerCase())
  const [v, setV] = useState<Visitas | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(false)

  useEffect(() => {
    if (!comunidadeAtiva || !conta) return
    if (dono) real().then((c) => c.quemViuPerfil()).then(setV).catch((x) => setErro((x as Error).message))
    else real().then((c) => c.registrarVisita(usuario)).catch(() => {})
  }, [conta?.usuario, dono, usuario]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!comunidadeAtiva || !conta) return null
  if (!dono) return <p className="mt-3 px-1 text-xs text-apagado">Você está logado: {usuario} vê que você visitou este perfil.</p>

  async function mais() {
    if (!v?.lista.length) return
    setCarregando(true)
    try { const d = await (await real()).quemViuPerfil(v.lista[v.lista.length - 1].visto_em); setV({ ...d, lista: [...v.lista, ...d.lista] }) }
    catch (x) { setErro((x as Error).message) } finally { setCarregando(false) }
  }

  return (
    <section id="visitas" aria-labelledby="visitas-titulo" className="mt-4 rounded-2xl border border-borda bg-chao p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="visitas-titulo" className="text-lg font-extrabold">Quem viu seu perfil</h2>
        {v && <p className="text-xs text-apagado">{v.semana} na última semana · {v.total} em 90 dias</p>}
      </div>
      <p className="mt-1 text-xs text-apagado">Só você vê. Conta só quem estava logado; visita sem conta não aparece.</p>
      {erro && <p role="alert" className="mt-3 text-sm text-sangue">{erro}</p>}
      {!v && !erro && <p className="mt-3 text-sm text-apagado">Carregando…</p>}
      {v?.lista.length === 0 && <p className="mt-3 rounded-xl border border-dashed border-white/10 p-6 text-center text-sm text-osso-2">Ninguém logado passou por aqui ainda.</p>}
      {v && v.lista.length > 0 && (
        <ul className="mt-3 grid gap-1">
          {v.lista.map((p) => (
            <li key={p.usuario}>
              <Link href={`/comunidade/u/${p.usuario}`} className="flex min-h-11 items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-white/[.04]">
                <Avatar perfil={p} tamanho={32} />
                <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                  <strong className="truncate text-osso">{p.usuario}</strong>
                  <TagsAutor usuario={p.usuario} n={p.pioneiro} />
                  {p.papel !== 'usuario' && <span className="rounded bg-vivo/15 px-1 font-mono text-[.7rem] font-extrabold uppercase text-vivo">{p.papel === 'admin' ? 'canal' : 'mod'}</span>}
                </span>
                <Tempo iso={p.visto_em} className="shrink-0 text-xs text-apagado" />
              </Link>
            </li>
          ))}
        </ul>
      )}
      {v?.mais && (
        <button type="button" onClick={mais} disabled={carregando} className="mt-3 min-h-11 w-full rounded-xl border border-white/10 text-sm font-semibold text-osso-2 hover:border-white/25 hover:text-osso disabled:opacity-60">
          {carregando ? 'Carregando…' : 'Ver mais'}
        </button>
      )}
    </section>
  )
}
