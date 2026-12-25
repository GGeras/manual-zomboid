'use client'
// Sino (site.md §4 v2): respostas no seu tópico, respostas à sua resposta, melhor resposta, menções @usuario, reações (comentários e chat), recados no perfil, pedido de e-mail e Jogar junto (topou seu chamado / chamou pelo cadastro).
// Só no modo real. Atualiza na hora (Supabase Realtime; a RLS só entrega as da própria pessoa).
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { Notificacao } from '@/lib/comunidade/cliente-real'
import { useConta } from '@/lib/comunidade/local'
import { tempoRelativo } from '@/lib/util'
import { Sino as SinoIcone } from './icones'

const real = () => import('@/lib/comunidade/cliente-real')
const TEXTO: Record<Exclude<Notificacao['tipo'], 'moderacao' | 'recado' | 'jogar' | 'email'>, string> = { resposta: 'respondeu em', melhor: 'marcou sua resposta como a melhor em', mencao: 'mencionou você em', reacao: 'reagiu ao seu comentário em' }

export function Sino() {
  const conta = useConta()
  const [lista, setLista] = useState<Notificacao[]>([])
  const [aberto, setAberto] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const carregar = useCallback(async () => setLista(await (await real()).notificacoes()), [])

  useEffect(() => {
    // vivo: se desmontar antes da assinatura terminar, ela é desfeita na hora (não fica canal aberto)
    let vivo = true
    let parar: (() => void) | null = null
    carregar().catch(() => {})
    real().then((r) => r.ouvirNotificacoes(() => { if (vivo) carregar().catch(() => {}) })).then((p) => {
      if (vivo) parar = p
      else p()
    }).catch(() => {})
    return () => { vivo = false; parar?.() }
  }, [carregar])
  useEffect(() => {
    if (!aberto) return
    const fora = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setAberto(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setAberto(false) }
    document.addEventListener('mousedown', fora); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', fora); document.removeEventListener('keydown', esc) }
  }, [aberto])

  const novas = lista.filter((n) => !n.lida).length
  async function abrir() {
    const ab = !aberto
    setAberto(ab)
    if (ab && novas) { await (await real()).marcarLidas(); setTimeout(() => setLista((l) => l.map((n) => ({ ...n, lida: true }))), 2500) }
  }

  return (
    <div ref={ref} className="relative">
      <p className="sr-only" aria-live="polite">{novas ? `${novas} ${novas === 1 ? 'aviso novo' : 'avisos novos'}` : ''}</p>
      <button type="button" onClick={abrir} aria-expanded={aberto} aria-label={novas ? `Avisos: ${novas} novos` : 'Avisos'}
        className="relative grid size-11 place-items-center sm:size-10 rounded-full text-osso-2 hover:bg-white/[.06] hover:text-osso">
        <SinoIcone />
        {novas > 0 && <span className="absolute right-1 top-1 grid min-w-4 place-items-center rounded-full bg-sangue px-1 font-mono text-[.7rem] font-extrabold leading-4 text-white">{novas > 9 ? '9+' : novas}</span>}
      </button>
      {aberto && (
        <div className="fixed inset-x-2 top-[calc(var(--cabecalho)+env(safe-area-inset-top)+.25rem)] z-50 rounded-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[min(22rem,calc(100vw-1.5rem))] sm:rounded-xl border border-borda bg-[#141416] p-1.5 shadow-2xl shadow-black/60">
          <p className="hud px-3 pb-1 pt-2 text-osso-2">Avisos</p>
          {lista.length === 0 ? <p className="px-3 py-6 text-center text-sm text-apagado">Silêncio. Nenhum zumbi por perto.</p> : (
            <ul className="max-h-[60vh] overflow-y-auto">
              {lista.map((n) => (
                <li key={n.id}>
                  {n.tipo === 'moderacao' ? (
                    <Link href="/comunidade/regras" onClick={() => setAberto(false)} className="flex gap-2.5 rounded-lg border border-alerta/30 bg-alerta/[.06] px-3 py-2.5 text-sm hover:bg-alerta/10">
                      <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${n.lida ? 'bg-transparent' : 'bg-alerta'}`} />
                      <span className="min-w-0">
                        <strong className="text-alerta">Aviso da moderação</strong>
                        <span className="mt-0.5 block whitespace-pre-line break-words text-osso">{n.texto}</span>
                        <span className="mt-0.5 block text-xs text-apagado">{tempoRelativo(n.criado_em)} · ver as regras</span>
                      </span>
                    </Link>
                  ) : n.tipo === 'email' ? (
                    <Link href={conta ? `/comunidade/u/${conta.usuario}#email` : '/comunidade'} onClick={() => setAberto(false)} className="flex gap-2.5 rounded-lg border border-alerta/30 bg-alerta/[.06] px-3 py-2.5 text-sm hover:bg-alerta/10">
                      <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${n.lida ? 'bg-transparent' : 'bg-alerta'}`} />
                      <span className="min-w-0">
                        <strong className="text-alerta">Adicione seu e-mail</strong>
                        <span className="mt-0.5 block text-osso">Recomendado para recuperar a conta e confirmar que ela é sua.</span>
                        <span className="mt-0.5 block text-xs text-apagado">{tempoRelativo(n.criado_em)} · abrir meu perfil</span>
                      </span>
                    </Link>
                  ) : n.tipo === 'reacao' && n.sala ? (
                    <Link href={n.sala === 'geral' ? '/comunidade/chat' : `/comunidade/chat?sala=${n.sala}`} onClick={() => setAberto(false)} className="flex gap-2.5 rounded-lg px-3 py-2.5 text-sm hover:bg-white/5">
                      <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${n.lida ? 'bg-transparent' : 'bg-sangue'}`} />
                      <span className="min-w-0">
                        <span className="text-osso-2"><strong className="text-osso">{n.de ?? 'Alguém'}</strong> reagiu à sua mensagem no chat</span>
                        {n.texto && <span className="mt-0.5 block truncate text-osso">“{n.texto}”</span>}
                        <span className="mt-0.5 block text-xs text-apagado">{tempoRelativo(n.criado_em)}</span>
                      </span>
                    </Link>
                  ) : n.tipo === 'jogar' ? (
                    <Link href="/comunidade/chat?sala=jogar-junto" onClick={() => setAberto(false)} className="flex gap-2.5 rounded-lg px-3 py-2.5 text-sm hover:bg-white/5">
                      <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${n.lida ? 'bg-transparent' : 'bg-vivo'}`} />
                      <span className="min-w-0">
                        <span className="text-osso-2">🎮 <strong className="text-osso">{n.de ?? 'Alguém'}</strong> {n.texto ?? 'quer jogar com você'}</span>
                        <span className="mt-0.5 block text-xs text-apagado">{tempoRelativo(n.criado_em)} · abrir Jogar junto</span>
                      </span>
                    </Link>
                  ) : n.tipo === 'recado' ? (
                    <Link href={conta ? `/comunidade/u/${conta.usuario}#recados` : '/comunidade'} onClick={() => setAberto(false)} className="flex gap-2.5 rounded-lg px-3 py-2.5 text-sm hover:bg-white/5">
                      <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${n.lida ? 'bg-transparent' : 'bg-sangue'}`} />
                      <span className="min-w-0">
                        <span className="text-osso-2"><strong className="text-osso">{n.de ?? 'Alguém'}</strong> deixou um recado no seu perfil</span>
                        {n.texto && <span className="mt-0.5 block truncate text-osso">“{n.texto}”</span>}
                        <span className="mt-0.5 block text-xs text-apagado">{tempoRelativo(n.criado_em)}</span>
                      </span>
                    </Link>
                  ) : (
                  <Link href={n.tierlist ? `/comunidade/tierlists/${n.tierlist}#conversa-titulo` : n.topico ? `/comunidade/t/${n.topico}${n.comentario ? `#c-${n.comentario}` : ''}` : '/comunidade'} onClick={() => setAberto(false)}
                    className="flex gap-2.5 rounded-lg px-3 py-2.5 text-sm hover:bg-white/5">
                    <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${n.lida ? 'bg-transparent' : 'bg-sangue'}`} />
                    <span className="min-w-0">
                      <span className="text-osso-2"><strong className="text-osso">{n.de ?? 'Alguém'}</strong> {TEXTO[n.tipo]} </span>
                      <span className="font-semibold text-osso">{n.titulo ?? 'um tópico'}</span>
                      <span className="mt-0.5 block text-xs text-apagado">{tempoRelativo(n.criado_em)}</span>
                    </span>
                  </Link>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
