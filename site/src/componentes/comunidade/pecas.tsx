'use client'
// Peças interativas pequenas da Comunidade (ilhas de JS): voto "Brabo", tempo relativo, denúncia, compartilhar.
import { useEffect, useState } from 'react'
import { comunidadeAtiva } from '@/config/publico'
import { mudar, useConta, useLocal, useTotalVoto } from '@/lib/comunidade/local'
import { cx, tempoRelativo } from '@/lib/util'
import { evento } from '@/lib/medidor'
import { Bandeira, Compartilhar, Soco } from '../icones'
import { MenuAcoes } from '../menu-acoes'
import dynamic from 'next/dynamic'

const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })

/** Voto só positivo ("Brabo" 👊). Sem conta: abre o Entrar. */
export function Brabo({ alvo, votos, vertical = false, tamanho = 'md' }: { alvo: string; votos: number; vertical?: boolean; tamanho?: 'sm' | 'md' }) {
  const conta = useConta()
  const { votei, total } = useTotalVoto(alvo, votos)
  const [entrar, setEntrar] = useState(false)
  const [pulso, setPulso] = useState(0)
  async function clicar() {
    if (!conta) return setEntrar(true)
    const ligar = !votei
    mudar((e) => { const v = { ...e.votos }; if (ligar) v[alvo] = true; else delete v[alvo]; return { ...e, votos: v } })
    if (ligar) setPulso((p) => p + 1)
    if (comunidadeAtiva) {
      const { votar } = await import('@/lib/comunidade/cliente-real')
      const [tipo, id] = alvo.split(':')
      votar(tipo === 't' ? { topico: id } : { comentario: id }, ligar).catch(() => mudar((e) => { const v = { ...e.votos }; if (ligar) delete v[alvo]; else v[alvo] = true; return { ...e, votos: v } }))
    }
  }
  return (
    <>
      <button type="button" onClick={clicar} aria-pressed={votei} aria-label={`Brabo, ${total} ${total === 1 ? 'voto' : 'votos'}`}
        className={cx('group/brabo inline-flex items-center justify-center rounded-full font-mono font-extrabold transition-colors',
          vertical ? 'flex-col gap-0.5 px-1.5 py-2' : 'gap-1.5 px-2.5', tamanho === 'sm' ? 'h-8 text-xs' : !vertical && 'h-9 text-sm',
          votei ? 'bg-sangue/15 text-sangue' : 'text-osso-2 hover:bg-white/[.06] hover:text-osso')}>
        <Soco key={pulso} className={cx(tamanho === 'sm' ? 'size-4' : 'size-5', 'transition-transform group-hover/brabo:-rotate-12', pulso > 0 && 'animate-[soco_.35s_var(--ease-snap)]')} />
        <span className="tabular-nums">{total}</span>
      </button>
      {entrar && <EntrarModal fechar={() => setEntrar(false)} motivo="Para dar Brabo, entre ou crie sua conta." />}
    </>
  )
}

/** "há 3 horas" calculado no navegador (a página pode vir do cache). */
export function Tempo({ iso, className }: { iso: string; className?: string }) {
  const [txt, setTxt] = useState<string | null>(null)
  useEffect(() => { setTxt(tempoRelativo(iso)); const t = setInterval(() => setTxt(tempoRelativo(iso)), 60_000); return () => clearInterval(t) }, [iso])
  return <time dateTime={iso} className={className} title={new Date(iso).toLocaleString('pt-BR')}>{txt ?? new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}</time>
}

const MOTIVOS = ['Spam ou propaganda', 'Ofensa ou assédio', 'Conteúdo impróprio ou ilegal', 'Informação errada de propósito', 'Outro']
/** alvo: t:, c:, m:, tl: ou tc:. Só marca "Denunciado" depois que o banco aceitou. */
export function Denunciar({ alvo }: { alvo: string }) {
  const conta = useConta()
  const ja = useLocal((e) => Boolean(e.denuncias[alvo]), false)
  const [entrar, setEntrar] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  async function enviar(motivo: string) {
    if (!conta) return setEntrar(true)
    setErro(null)
    try {
      if (comunidadeAtiva) await (await import('@/lib/comunidade/cliente-real')).denunciar(alvo, motivo)
      mudar((e) => ({ ...e, denuncias: { ...e.denuncias, [alvo]: true } }))
    } catch (x) { setErro((x as Error).message) }
  }
  if (ja) return <span role="status" className="inline-flex h-8 items-center gap-1.5 px-2 text-xs font-semibold text-apagado"><Bandeira className="size-4" /> Denunciado</span>
  return (
    <>
      <MenuAcoes titulo="Qual o problema? Um moderador vai ver." largura="w-64" itens={MOTIVOS.map((m) => ({ texto: m, acao: () => enviar(m) }))}
        classeBotao="inline-flex h-8 min-w-8 items-center justify-center gap-1.5 rounded-full px-2 text-xs font-semibold text-apagado hover:bg-white/[.06] hover:text-osso">
        <Bandeira className="size-4" /> <span className="sr-only sm:not-sr-only">Denunciar</span>
      </MenuAcoes>
      {erro && <span role="alert" className="text-xs text-sangue">{erro}</span>}
      {entrar && <EntrarModal fechar={() => setEntrar(false)} motivo="Para denunciar, entre ou crie sua conta." />}
    </>
  )
}

export function CompartilharBotao({ caminho, titulo }: { caminho: string; titulo: string }) {
  const [ok, setOk] = useState(false)
  async function clicar() {
    const url = location.origin + caminho
    evento('compartilhar', caminho)
    if (navigator.share) { try { await navigator.share({ url, title: titulo }); return } catch { return } }
    await navigator.clipboard.writeText(url).catch(() => {})
    setOk(true); setTimeout(() => setOk(false), 1800)
  }
  return (
    <button type="button" onClick={clicar} className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-apagado hover:bg-white/[.06] hover:text-osso">
      <Compartilhar className="size-4" /> <span className="sr-only sm:not-sr-only" aria-live="polite">{ok ? 'Link copiado' : 'Compartilhar'}</span>
    </button>
  )
}
