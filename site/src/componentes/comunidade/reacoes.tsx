'use client'
// Reações nas respostas de tópico (c:<id>), nos comentários de tierlist (tc:<id>) e nas mensagens do chat (m:<id>).
// Migrações 20261217200000_reacoes_recados.sql e 20261217220000_chat_reacoes_tags_visitas.sql.
// Uma por pessoa em cada comentário (outra troca, a mesma tira); não reage ao próprio. As contagens vêm juntas, num pedido só por página.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import dynamic from 'next/dynamic'
import { comunidadeAtiva } from '@/config/publico'
import { useConta } from '@/lib/comunidade/local'
import type { Reacao, ReacoesDe } from '@/lib/comunidade/cliente-real'
import { rpcPublico } from '@/lib/medidor'
import { cx } from '@/lib/util'
import { MenuAcoes } from '../menu-acoes'

const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })
const real = () => import('@/lib/comunidade/cliente-real')

export const REACOES: { id: Reacao; emoji: string; nome: string }[] = [
  { id: 'curti', emoji: '👍', nome: 'Curti' },
  { id: 'valeu', emoji: '❤️', nome: 'Valeu' },
  { id: 'kkk', emoji: '😂', nome: 'Kkkk' },
  { id: 'aprendi', emoji: '💡', nome: 'Aprendi' },
  { id: 'sinistro', emoji: '😱', nome: 'Sinistro' },
]

// ---- cache da página: junta os alvos visíveis e pede tudo de uma vez ----
let dono: string | null = null // conta que leu (trocou de conta = lê de novo, por causa das "minhas")
let total: ReacoesDe['total'] = {}
let minhas: ReacoesDe['minhas'] = {}
const pedidos = new Set<string>()
const fila = new Set<string>()
let timer: ReturnType<typeof setTimeout> | null = null
let versao = 0
const ouvintes = new Set<() => void>()
const avisar = () => { versao++; ouvintes.forEach((f) => f()) }
const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }

function garantir(alvo: string, quem: string, nova = false) {
  if (dono !== quem) { dono = quem; total = {}; minhas = {}; pedidos.clear(); fila.clear(); avisar() }
  if (pedidos.has(alvo)) return
  if (nova) { pedidos.add(alvo); return } // acabou de chegar pelo tempo real: ainda sem reação, não pede ao banco
  pedidos.add(alvo); fila.add(alvo)
  timer ??= setTimeout(buscar, 60)
}
async function buscar() {
  timer = null
  const alvos = [...fila]; fila.clear()
  const quem = dono
  for (let i = 0; i < alvos.length; i += 300) {
    const parte = alvos.slice(i, i + 300)
    try {
      const d = quem ? await (await real()).reacoesDe(parte) : await rpcPublico<ReacoesDe>('reacoes_de', { p_alvos: parte })
      if (!d || dono !== quem) continue
      Object.assign(total, d.total); Object.assign(minhas, d.minhas)
      avisar()
    } catch { parte.forEach((a) => pedidos.delete(a)) }
  }
}
/** muda na tela antes do banco responder; devolve o desfazer */
function trocar(alvo: string, de: Reacao | null, para: Reacao | null) {
  const c = { ...(total[alvo] ?? {}) }
  if (de) c[de] = Math.max(0, (c[de] ?? 0) - 1)
  if (para) c[para] = (c[para] ?? 0) + 1
  total = { ...total, [alvo]: c }
  minhas = { ...minhas }
  if (para) minhas[alvo] = para; else delete minhas[alvo]
  avisar()
}

/** Reações de um comentário. `autor` = usuário de quem escreveu (não reage ao próprio). `nova` = chegou agora (não consulta).
 *  `parte` = só as contagens ('chips') ou só o botão Reagir ('menu'): o chat põe o botão na barra de ações da mensagem. */
export function Reacoes({ alvo, autor, nova = false, parte = 'tudo', aoEscolher, alinhar }: {
  alvo: string; autor: string; nova?: boolean; parte?: 'tudo' | 'chips' | 'menu' | 'barra'
  /** 'barra' (folha de ações do chat): chamado depois de escolher, para fechar a folha */ aoEscolher?: () => void
  /** chips do lado de quem falou (bolha minha à direita) */ alinhar?: 'fim'
}) {
  const conta = useConta()
  const quem = conta?.usuario ?? ''
  useSyncExternalStore(assinar, () => versao, () => 0)
  const [entrar, setEntrar] = useState<Reacao | null>(null)
  const [aviso, setAviso] = useState<string | null>(null)
  const ocupado = useRef(false)
  useEffect(() => { if (comunidadeAtiva) garantir(alvo, quem, nova) }, [alvo, quem, nova])
  if (!comunidadeAtiva) return null

  const cont = total[alvo] ?? {}
  const minha = minhas[alvo] ?? null
  const proprio = Boolean(conta && conta.usuario === autor)
  const usadas = REACOES.filter((r) => (cont[r.id] ?? 0) > 0)

  async function escolher(r: Reacao) {
    if (!conta) return setEntrar(r)
    if (proprio || ocupado.current) return
    ocupado.current = true
    setAviso(null)
    const antes = minha, depois = minha === r ? null : r
    trocar(alvo, antes, depois)
    try { await (await real()).reagir(alvo, depois) } catch (x) {
      trocar(alvo, depois, antes)
      setAviso((x as Error).message || 'Não deu. Tente de novo.')
      setTimeout(() => setAviso(null), 4000)
    } finally { ocupado.current = false }
  }

  if (parte === 'barra') return (
    <>
      <div role="group" aria-label={proprio ? 'Reações (não dá para reagir à própria mensagem)' : 'Reagir'} className="flex justify-between gap-1.5">
        {REACOES.map((r) => {
          const eu = minha === r.id
          return (
            <button key={r.id} type="button" disabled={proprio} aria-pressed={eu} aria-label={`${r.nome}${eu ? ' (tirar a sua)' : ''}`}
              onClick={() => { escolher(r.id); if (conta) aoEscolher?.() }}
              className={cx('grid aspect-square flex-1 place-items-center rounded-2xl border text-[1.6rem] leading-none transition-transform active:scale-90 disabled:opacity-40',
                eu ? 'border-alerta/60 bg-alerta/15' : 'border-white/[.07] bg-white/[.04] hover:bg-white/[.08]')}>
              <span aria-hidden>{r.emoji}</span>
            </button>
          )
        })}
      </div>
      {aviso && <p role="status" className="mt-2 text-xs text-sangue">{aviso}</p>}
      {entrar && <EntrarModal fechar={() => setEntrar(null)} motivo="Para reagir, entre ou crie sua conta." />}
    </>
  )

  return (
    <>
      {parte !== 'menu' && usadas.length > 0 && (
        <ul className={cx('flex flex-wrap items-center gap-1', alinhar === 'fim' && 'justify-end')} aria-label="Reações">
          {usadas.map((r) => {
            const n = cont[r.id] ?? 0, eu = minha === r.id
            return (
              <li key={r.id}>
                <button type="button" onClick={() => escolher(r.id)} disabled={proprio} aria-pressed={eu}
                  aria-label={`${r.nome}: ${n} ${n === 1 ? 'reação' : 'reações'}${eu ? ', a sua' : ''}`} title={proprio ? r.nome : eu ? `${r.nome} (tirar a sua)` : r.nome}
                  className={cx('inline-flex h-11 items-center gap-1 rounded-full border px-2.5 font-mono text-xs font-bold transition-colors sm:h-8',
                    eu ? 'border-alerta/50 bg-alerta/10 text-alerta' : 'border-white/10 text-osso-2', !proprio && 'hover:border-white/25 hover:text-osso', proprio && 'cursor-default')}>
                  <span aria-hidden className="text-sm leading-none">{r.emoji}</span><span className="tabular-nums">{n}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
      {parte !== 'chips' && !proprio && (
        <MenuAcoes titulo="Reagir" largura="w-44"
          itens={[...REACOES.map((r) => ({ texto: `${r.emoji}  ${r.nome}${minha === r.id ? ' ✓' : ''}`, acao: () => escolher(r.id) })),
            ...(minha ? [{ texto: 'Tirar minha reação', acao: () => escolher(minha) }] : [])]}
          classeBotao="inline-flex h-11 min-w-11 items-center justify-center gap-1 rounded-full px-2.5 text-xs font-bold text-osso-2 hover:bg-white/[.06] hover:text-osso sm:h-8 sm:min-w-0">
          <span aria-hidden className="text-sm leading-none">{minha ? REACOES.find((r) => r.id === minha)?.emoji : '☺'}</span>
          <span className="sr-only sm:not-sr-only">{minha ? 'Mudar reação' : 'Reagir'}</span>
        </MenuAcoes>
      )}
      {aviso && <span role="status" className="text-xs text-sangue">{aviso}</span>}
      {entrar && <EntrarModal fechar={() => setEntrar(null)} motivo="Para reagir, entre ou crie sua conta." />}
    </>
  )
}
