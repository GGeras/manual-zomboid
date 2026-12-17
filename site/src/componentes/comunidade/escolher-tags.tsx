'use client'
// "Tags nas mensagens" (só o dono, em Sua conta): até 3 das tags já ganhas, ao lado do nome no chat, tópicos, respostas e recados.
// Salva na hora a cada toque. Regras no banco (20261217220000_chat_reacoes_tags_visitas.sql).
import { useEffect, useState } from 'react'
import { comunidadeAtiva } from '@/config/publico'
import type { TagMsg } from '@/lib/comunidade/cliente-real'
import { cx } from '@/lib/util'
import { TAGS } from './perfil-social'
import { NOME_DIA1 } from './selo-dia1'
import { esquecerTags } from './tags-autor'

const real = () => import('@/lib/comunidade/cliente-real')
const ORDEM: TagMsg[] = ['pioneiro', 'ativo', 'bem_avaliado', 'respeitoso', 'inteligente', 'prestativo']
const MAX = 3

export function EscolherTags({ usuario }: { usuario: string }) {
  const [escolhidas, setEscolhidas] = useState<TagMsg[] | null>(null)
  const [ganhas, setGanhas] = useState<TagMsg[]>([])
  const [msg, setMsg] = useState<string | null>(null)
  const [salvando, setSalvando] = useState(false)

  useEffect(() => {
    if (!comunidadeAtiva) return
    real().then((c) => c.minhasTagsMsg()).then((d) => { setEscolhidas(d.escolhidas); setGanhas(d.ganhas) }).catch((x) => setMsg((x as Error).message))
  }, [])
  if (!comunidadeAtiva) return null

  async function alternar(t: TagMsg) {
    if (!escolhidas || salvando) return
    const antes = escolhidas
    const depois = antes.includes(t) ? antes.filter((x) => x !== t) : [...antes, t]
    if (depois.length > MAX) return setMsg(`No máximo ${MAX}. Tire uma para pôr outra.`)
    setEscolhidas(depois); setSalvando(true); setMsg(null)
    try { await (await real()).escolherTagsMsg(depois); esquecerTags(usuario); setMsg('Salvo.') }
    catch (x) { setEscolhidas(antes); setMsg((x as Error).message) }
    finally { setSalvando(false) }
  }

  return (
    <fieldset className="mt-6 rounded-xl border border-borda p-4">
      <legend className="px-1 text-sm font-bold text-osso">Tags nas mensagens</legend>
      <p className="text-sm text-osso-2">Escolha até {MAX} das tags que você já ganhou para aparecer ao lado do seu nome no chat, nos tópicos, nas respostas e nos recados. A de equipe aparece sempre.</p>
      {escolhidas === null ? <p className="mt-3 text-sm text-apagado">{msg ?? 'Carregando…'}</p> : (
        <ul className="mt-3 flex flex-wrap gap-2">
          {ORDEM.map((t) => {
            const ganhou = ganhas.includes(t), on = escolhidas.includes(t), { cor, dica } = TAGS[t]
            return (
              <li key={t}>
                <button type="button" aria-pressed={on} disabled={!ganhou || salvando} onClick={() => alternar(t)}
                  title={ganhou ? dica : `Ainda não ganhou: ${dica.toLowerCase()}`}
                  style={on ? { color: cor, background: `${cor}14`, boxShadow: `inset 0 0 0 1px ${cor}66` } : undefined}
                  className={cx('inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 font-mono text-xs font-extrabold uppercase tracking-wide transition-colors sm:min-h-9',
                    on ? 'border-transparent' : 'border-white/10 text-osso-2 hover:border-white/25 hover:text-osso', !ganhou && 'cursor-not-allowed opacity-40 hover:border-white/10')}>
                  <span aria-hidden>{on ? '✓' : ganhou ? '+' : '🔒'}</span>{t === 'pioneiro' ? NOME_DIA1 : TAGS[t].nome}
                  {!ganhou && <span className="sr-only"> (ainda não ganhou)</span>}
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <p aria-live="polite" className="mt-2 text-sm text-vivo empty:hidden">{escolhidas !== null && msg}</p>
    </fieldset>
  )
}
