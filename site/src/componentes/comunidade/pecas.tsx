'use client'
// Peças interativas pequenas da Comunidade (ilhas de JS): voto "Brabo", tempo relativo, denúncia, compartilhar.
import { useRef, useState, useSyncExternalStore } from 'react'
import { comunidadeAtiva } from '@/config/publico'
import { mudar, useConta, useLocal, useTotalVoto } from '@/lib/comunidade/local'
import { cx, tempoRelativo } from '@/lib/util'
import { evento } from '@/lib/medidor'
import { Bandeira, Compartilhar, Soco } from '../icones'
import { MenuAcoes } from '../menu-acoes'
import dynamic from 'next/dynamic'

const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })

/** Voto só positivo ("Brabo" 👊). Sem conta: abre o Entrar e, se a pessoa entrar, o voto segue. */
export function Brabo({ alvo, votos, vertical = false, tamanho = 'md' }: { alvo: string; votos: number; vertical?: boolean; tamanho?: 'sm' | 'md' }) {
  const conta = useConta()
  const { votei, total } = useTotalVoto(alvo, votos)
  const [entrar, setEntrar] = useState(false)
  const [pulso, setPulso] = useState(0)
  const [aviso, setAviso] = useState<string | null>(null)
  const ocupado = useRef(false) // toque repetido com o pedido ainda no ar é ignorado
  async function votar(ligar: boolean) {
    if (ocupado.current) return
    ocupado.current = true
    setAviso(null)
    mudar((e) => { const v = { ...e.votos }; if (ligar) v[alvo] = true; else delete v[alvo]; return { ...e, votos: v } })
    if (ligar) setPulso((p) => p + 1)
    try {
      if (comunidadeAtiva) {
        const real = await import('@/lib/comunidade/cliente-real')
        const [tipo, id] = alvo.split(':')
        await real.votar(tipo === 't' ? { topico: id } : { comentario: id }, ligar)
      }
    } catch (x) {
      mudar((e) => { const v = { ...e.votos }; if (ligar) delete v[alvo]; else v[alvo] = true; return { ...e, votos: v } })
      setAviso((x as Error).message || 'Não deu. Tente de novo.')
      setTimeout(() => setAviso(null), 4000)
    } finally { ocupado.current = false }
  }
  function clicar() {
    if (!conta) return setEntrar(true)
    votar(!votei)
  }
  function depoisDeEntrar() {
    let ja = false
    mudar((e) => { ja = Boolean(e.votos[alvo]); return e }) // estado já com os Brabos da conta que entrou
    if (!ja) votar(true)
  }
  return (
    <>
      <button type="button" onClick={clicar} aria-pressed={votei} aria-label={`Brabo, ${total} ${total === 1 ? 'voto' : 'votos'}`}
        className={cx('group/brabo inline-flex items-center justify-center rounded-full font-mono font-extrabold transition-colors',
          vertical ? 'min-h-11 min-w-11 flex-col gap-0.5 px-1.5 py-2' : 'min-w-11 gap-1.5 px-2.5', tamanho === 'sm' ? 'h-11 text-xs sm:h-8 sm:min-w-0' : !vertical && 'h-11 text-sm sm:h-9',
          votei ? 'bg-sangue/15 text-sangue' : 'text-osso-2 hover:bg-white/[.06] hover:text-osso')}>
        <Soco key={pulso} className={cx(tamanho === 'sm' ? 'size-4' : 'size-5', 'transition-transform group-hover/brabo:-rotate-12', pulso > 0 && 'animate-[soco_.35s_var(--ease-snap)]')} />
        <span className="tabular-nums">{total}</span>
      </button>
      {aviso && <span role="status" className="text-xs text-sangue">{aviso}</span>}
      {/* entrou pelo modal: o Brabo vale (só liga; nunca desfaz um voto que a conta já tinha) */}
      {entrar && <EntrarModal fechar={() => setEntrar(false)} aoEntrar={depoisDeEntrar} motivo="Para dar Brabo, entre ou crie sua conta." />}
    </>
  )
}

// um relógio só para todos os "há 3 horas" da página: 1 intervalo de 60 s, ligado só enquanto alguém está na tela
let agora = 0
const relogio = new Set<() => void>()
let tique: ReturnType<typeof setInterval> | null = null
function assinarRelogio(f: () => void) {
  relogio.add(f)
  if (!tique) { agora = Date.now(); tique = setInterval(() => { agora = Date.now(); relogio.forEach((g) => g()) }, 60_000) }
  return () => { relogio.delete(f); if (!relogio.size && tique) { clearInterval(tique); tique = null } }
}
const lerRelogio = () => agora || (agora = Date.now())

/** "há 3 horas" calculado no navegador (a página pode vir do cache). */
export function Tempo({ iso, className }: { iso: string; className?: string }) {
  const t = useSyncExternalStore(assinarRelogio, lerRelogio, () => 0)
  return <time dateTime={iso} className={className} title={new Date(iso).toLocaleString('pt-BR')}>{t ? tempoRelativo(iso) : new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}</time>
}

const MOTIVOS = ['Spam ou propaganda', 'Ofensa ou assédio', 'Conteúdo impróprio ou ilegal', 'Informação errada de propósito', 'Outro']
/** alvo: t:, c:, m:, tl:, tc:, r: (recado) ou j: (cadastro do Jogar junto). Só marca "Denunciado" depois que o banco aceitou. */
export function Denunciar({ alvo, classeBotao }: { alvo: string; /** botão em linha (folha de ações do chat): rótulo sempre à vista */ classeBotao?: string }) {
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
  if (ja) return <span role="status" className={classeBotao ? `${classeBotao} !text-apagado` : 'inline-flex h-11 items-center sm:h-8 gap-1.5 px-2 text-xs font-semibold text-apagado'}><Bandeira className="size-4" /> Denunciado</span>
  return (
    <>
      <MenuAcoes titulo="Qual o problema? Um moderador vai ver." largura="w-64" itens={MOTIVOS.map((m) => ({ texto: m, acao: () => enviar(m) }))}
        classeBotao={classeBotao ?? 'inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2 sm:h-8 sm:min-w-8 text-xs font-semibold text-apagado hover:bg-white/[.06] hover:text-osso'}>
        <Bandeira className="size-4" /> <span className={classeBotao ? undefined : 'sr-only sm:not-sr-only'}>Denunciar</span>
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
    <button type="button" onClick={clicar} className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2.5 sm:h-8 sm:min-w-0 text-xs font-semibold text-apagado hover:bg-white/[.06] hover:text-osso">
      <Compartilhar className="size-4" /> <span className="sr-only sm:not-sr-only" aria-live="polite">{ok ? 'Link copiado' : 'Compartilhar'}</span>
    </button>
  )
}
