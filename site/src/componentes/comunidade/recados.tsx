'use client'
// Recados no perfil (migração 20261217200000_reacoes_recados.sql): outra conta deixa uma mensagem curta no perfil de alguém.
// Apagam: o dono do perfil, quem escreveu e a equipe. O dono pode fechar o mural para recados novos (os antigos ficam). Texto puro (sem markdown nem link clicável). Limites e filtro no banco.
import { useCallback, useEffect, useId, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { comunidadeAtiva } from '@/config/publico'
import { useConta } from '@/lib/comunidade/local'
import type { Mural, Recado } from '@/lib/comunidade/cliente-real'
import { rpcPublico } from '@/lib/medidor'
import { Avatar } from '../avatar'
import { Denunciar, Tempo } from './pecas'
import { TagsAutor } from './tags-autor'

const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })
const real = () => import('@/lib/comunidade/cliente-real')
const MAX = 500

export function Recados({ usuario }: { usuario: string }) {
  const conta = useConta()
  const quem = conta?.usuario ?? ''
  const [mural, setMural] = useState<Mural | null>(null)
  const [texto, setTexto] = useState('')
  const [msg, setMsg] = useState<{ ok: boolean; texto: string } | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [entrar, setEntrar] = useState(false)
  const campo = useId()

  const ler = useCallback(async (antes?: number) => {
    const d = quem ? await (await real()).recadosDe(usuario, antes) : await rpcPublico<Mural>('recados_de', { p_usuario: usuario, p_antes: antes ?? null })
    if (!d) return
    setMural((m) => (antes && m ? { ...d, lista: [...m.lista, ...d.lista] } : d))
  }, [usuario, quem])
  useEffect(() => { if (comunidadeAtiva) ler().catch(() => {}) }, [ler])
  if (!comunidadeAtiva) return null

  const meuPerfil = Boolean(conta && conta.usuario.toLowerCase() === usuario.toLowerCase())
  const resta = MAX - texto.length

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    const t = texto.trim()
    if (t.length < 2) return setMsg({ ok: false, texto: 'Escreva pelo menos 2 caracteres.' })
    setEnviando(true); setMsg(null)
    try {
      const r = await (await real()).deixarRecado(usuario, t)
      setTexto('')
      setMsg(r.estado === 'revisao' ? { ok: false, texto: 'Seu recado foi para a revisão da equipe antes de aparecer (tem uma palavra que o filtro segura).' } : { ok: true, texto: 'Recado deixado.' })
      await ler()
    } catch (x) { setMsg({ ok: false, texto: (x as Error).message }) } finally { setEnviando(false) }
  }
  async function alternar() {
    const fechar = !mural?.fechado
    setEnviando(true); setMsg(null)
    try {
      await (await real()).fecharMural(fechar)
      setMural((m) => m && { ...m, fechado: fechar })
      setMsg({ ok: true, texto: fechar ? 'Mural fechado: ninguém deixa recado novo.' : 'Mural aberto para recados.' })
    } catch (x) { setMsg({ ok: false, texto: (x as Error).message }) } finally { setEnviando(false) }
  }
  async function apagar(r: Recado) {
    if (!confirm('Apagar este recado?')) return
    try {
      await (await real()).apagarRecado(r.id)
      setMural((m) => m && { ...m, total: m.total - (r.estado === 'publicado' ? 1 : 0), lista: m.lista.filter((x) => x.id !== r.id) })
      setMsg({ ok: true, texto: 'Recado apagado.' })
    } catch (x) { setMsg({ ok: false, texto: (x as Error).message }) }
  }

  const total = mural?.total ?? 0
  return (
    <section id="recados" aria-labelledby="recados-titulo" className="mt-4 scroll-mt-20 rounded-2xl border border-borda bg-chao p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="recados-titulo" className="text-lg font-extrabold">Recados {total > 0 && <span className="font-mono text-sm text-apagado">({total})</span>}</h2>
        {meuPerfil && mural && (
          <button type="button" onClick={alternar} disabled={enviando} aria-pressed={Boolean(mural.fechado)} className="botao botao-contorno !min-h-9 text-sm">
            {mural.fechado ? 'Abrir mural' : 'Fechar mural'}
          </button>
        )}
      </div>
      {mural?.fechado && <p className="mt-2 text-sm text-apagado">{meuPerfil ? 'Seu mural está fechado: ninguém deixa recado novo. Os que já estão aqui continuam (você pode apagar).' : `@${usuario} fechou o mural para recados novos.`}</p>}

      {!meuPerfil && !mural?.fechado && (conta ? (
        <form onSubmit={enviar} className="mt-3 grid gap-2">
          <label htmlFor={campo} className="sr-only">Recado para @{usuario}</label>
          <textarea id={campo} value={texto} onChange={(e) => setTexto(e.target.value.slice(0, MAX))} rows={2} maxLength={MAX} disabled={enviando}
            placeholder={`Deixe um recado para @${usuario}…`} aria-describedby={`${campo}-resta`}
            className="w-full resize-y rounded-xl border border-borda bg-[#0f0f11] px-3.5 py-2.5 text-[.95rem] text-osso placeholder:text-apagado focus:border-white/30 focus:outline-none" />
          <div className="flex items-center justify-between gap-2">
            <span id={`${campo}-resta`} className="font-mono text-xs text-apagado" aria-live={resta <= 50 ? 'polite' : 'off'}>{resta} {resta === 1 ? 'caractere restante' : 'caracteres restantes'}</span>
            <button className="botao botao-sangue !min-h-10 text-sm" disabled={enviando || texto.trim().length < 2}>{enviando ? 'Enviando…' : 'Deixar recado'}</button>
          </div>
        </form>
      ) : (
        <button type="button" onClick={() => setEntrar(true)} className="mt-3 flex w-full items-center rounded-xl border border-borda bg-[#0f0f11] px-4 py-3 text-left text-[.95rem] text-apagado transition-colors hover:border-white/25">
          Entre para deixar um recado
        </button>
      ))}
      <div role="status" aria-live="polite">{msg && <p className={`mt-2 text-sm ${msg.ok ? 'text-vivo' : 'text-alerta'}`}>{msg.texto}</p>}</div>

      {mural && (mural.lista.length === 0 ? (
        <p className="mt-3 text-sm text-apagado">{meuPerfil || mural.fechado ? 'Nenhum recado.' : 'Nenhum recado ainda. Seja o primeiro.'}</p>
      ) : (
        <ol className="mt-4 grid gap-2.5">
          {mural.lista.map((r) => (
            <li key={r.id}>
              <article className="flex gap-3 rounded-xl border border-white/[.06] bg-white/[.02] p-3" aria-label={`Recado de ${r.autor.usuario}`}>
                <Link href={`/comunidade/u/${r.autor.usuario}`} className="shrink-0" aria-label={`Perfil de ${r.autor.usuario}`}><Avatar perfil={r.autor} tamanho={34} /></Link>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[.8rem] text-apagado">
                    <Link href={`/comunidade/u/${r.autor.usuario}`} className="font-bold text-osso hover:underline">{r.autor.usuario}</Link>
                    <TagsAutor usuario={r.autor.usuario} n={r.autor.pioneiro} />
                    {r.autor.papel !== 'usuario' && <span className="rounded bg-vivo/15 px-1 font-mono text-[.7rem] font-extrabold uppercase text-vivo">{r.autor.papel === 'admin' ? 'canal' : 'mod'}</span>}
                    <span aria-hidden>·</span><Tempo iso={r.criado_em} />
                    {r.estado === 'revisao' && <span className="rounded bg-alerta/15 px-1 font-mono text-[.7rem] font-extrabold uppercase text-alerta">em revisão</span>}
                  </div>
                  <p className="mt-1 whitespace-pre-line break-words text-[.95rem] text-osso">{r.texto}</p>
                  <div className="mt-1 flex items-center gap-0.5">
                    {r.pode_apagar && <button type="button" onClick={() => apagar(r)} className="inline-flex h-11 items-center rounded-full px-2.5 text-xs font-semibold text-apagado hover:bg-white/[.06] hover:text-sangue sm:h-8">Apagar</button>}
                    {r.estado === 'publicado' && quem !== r.autor.usuario && <Denunciar alvo={`r:${r.id}`} />}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      ))}
      {mural?.mais && <button type="button" onClick={() => ler(mural.lista.at(-1)?.id).catch(() => {})} className="botao botao-fantasma mt-3 !min-h-10 w-full text-sm">Ver mais recados</button>}
      {entrar && <EntrarModal fechar={() => setEntrar(false)} motivo="Para deixar um recado, entre ou crie sua conta." />}
    </section>
  )
}
