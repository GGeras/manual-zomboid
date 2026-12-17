'use client'
// Chat público da Comunidade, em tempo real, por sala. Ler: todo mundo. Escrever: com conta (o banco confere limites e regras).
// Equipe vê Ocultar/Apagar em cada mensagem; qualquer conta pode denunciar (3 denúncias = some até a equipe ver).
// Reações em cada mensagem (o autor recebe aviso no sino) e as tags que o autor escolheu ao lado do nome.
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { comunidadeAtiva } from '@/config/publico'
import { useConta } from '@/lib/comunidade/local'
import { ajustesPublicos, type AjustesPublicos } from '@/lib/medidor'
import { cx } from '@/lib/util'
import { Avatar } from '../avatar'
import { Reacoes } from './reacoes'
import { TagsAutor } from './tags-autor'
import { Jogo } from '../icones'
import { Denunciar, Tempo } from './pecas'
import type { MensagemChat } from '@/lib/comunidade/chat'
import { MAX_CHAT, SALAS, type Sala } from '@/lib/comunidade/chat-salas'

const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })
const api = () => import('@/lib/comunidade/chat')
// sala Jogar junto: chamar pra jogar agora e a lista de quem procura parceiro (só carregam nessa sala)
const ChamadosAgora = dynamic(() => import('./jogar-chamados').then((m) => m.ChamadosAgora), { ssr: false })
const Parceiros = dynamic(() => import('./jogar-parceiros').then((m) => m.Parceiros), { ssr: false })

export function Chat({ sala }: { sala: Sala }) {
  const conta = useConta()
  const [lista, setLista] = useState<MensagemChat[] | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [aviso, setAviso] = useState<string | null>(null)
  const [texto, setTexto] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [espera, setEspera] = useState(0)
  const [presentes, setPresentes] = useState(0)
  const [conectado, setConectado] = useState(false)
  const [maisAntigas, setMaisAntigas] = useState(true)
  const [carregandoAntigas, setCarregandoAntigas] = useState(false)
  const [erroAntigas, setErroAntigas] = useState(false)
  const [novasAbaixo, setNovasAbaixo] = useState(0)
  const [entrar, setEntrar] = useState(false)
  const [ajustes, setAjustes] = useState<AjustesPublicos | null>(null)
  const [avisoJogar, setAvisoJogar] = useState(0) // chamado novo chegou pelo chat: a faixa "Jogar agora" lê de novo
  const caixa = useRef<HTMLDivElement>(null)
  const campo = useRef<HTMLTextAreaElement>(null)
  const colado = useRef(true) // a pessoa está no fim da conversa?
  const ehEquipe = conta?.papel === 'admin' || conta?.papel === 'moderador'

  useEffect(() => { ajustesPublicos().then(setAjustes) }, [])

  // carrega a sala (só quando ela muda: a conta chegar depois da 1ª renderização não busca de novo)
  useEffect(() => {
    if (!comunidadeAtiva) return
    let vivo = true
    setLista(null); setErro(null); setNovasAbaixo(0); setMaisAntigas(true); colado.current = true
    api().then(async (c) => {
      try {
        const l = await c.mensagens(sala)
        if (!vivo) return
        setLista(l); setMaisAntigas(l.length >= 60)
      } catch (e) { if (vivo) setErro((e as Error).message) }
    })
    return () => { vivo = false }
  }, [sala])

  // tempo real: depende da conta só por causa do "quem está aqui"
  useEffect(() => {
    if (!comunidadeAtiva) return
    let sair = () => {}
    let vivo = true
    api().then((c) => {
      if (!vivo) return
      sair = c.ouvir(sala, {
        nova: (m) => {
          // chega fora de ordem quando a foto do autor ainda está sendo buscada: ordena pelo id. Corta o começo só se a pessoa está no fim
          setLista((l) => (l && !l.some((x) => x.id === m.id) ? ((n) => (colado.current ? n.slice(-400) : n))([...l, m].sort((a, b) => a.id - b.id)) : l))
          if (!colado.current) setNovasAbaixo((n) => n + 1)
          if (m.texto.startsWith('🎮 Bora jogar agora!')) setAvisoJogar((n) => n + 1)
        },
        removida: (id) => setLista((l) => l?.filter((x) => x.id !== id) ?? l),
        presentes: setPresentes,
        conectado: setConectado,
      }, conta?.usuario)
    })
    return () => { vivo = false; sair() }
  }, [sala, conta?.usuario])

  // rola para o fim quando chega mensagem e a pessoa já estava no fim
  useLayoutEffect(() => {
    const el = caixa.current
    if (el && colado.current) el.scrollTop = el.scrollHeight
  }, [lista])

  useEffect(() => {
    if (espera <= 0) return
    const t = setTimeout(() => setEspera((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [espera])

  const rolou = useCallback(() => {
    const el = caixa.current
    if (!el) return
    colado.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80
    if (colado.current) setNovasAbaixo(0)
  }, [])

  async function carregarAntigas() {
    if (!lista?.length || carregandoAntigas) return
    const el = caixa.current
    const altura = el?.scrollHeight ?? 0
    setCarregandoAntigas(true); setErroAntigas(false)
    try {
      const c = await api()
      const antes = await c.mensagens(sala, lista[0].id)
      setMaisAntigas(antes.length >= 60)
      colado.current = false
      setLista((l) => { const ids = new Set((l ?? []).map((x) => x.id)); return [...antes.filter((x) => !ids.has(x.id)), ...(l ?? [])] })
      requestAnimationFrame(() => { if (el) el.scrollTop = el.scrollHeight - altura })
    } catch { setErroAntigas(true) } finally { setCarregandoAntigas(false) }
  }

  async function enviar(e?: React.FormEvent) {
    e?.preventDefault()
    if (!conta) return setEntrar(true)
    const t = texto.trim()
    if (!t || enviando || espera > 0) return
    setEnviando(true); setAviso(null)
    try {
      const c = await api()
      const r = await c.enviar(sala, t)
      setTexto('')
      colado.current = true
      if (r.estado === 'revisao') setAviso('Sua mensagem foi para a revisão da equipe antes de aparecer.')
      setEspera(ehEquipe ? 0 : (ajustes?.chat_intervalo ?? 3))
    } catch (err) {
      setAviso((err as Error).message)
    } finally {
      setEnviando(false)
      campo.current?.focus()
    }
  }

  const moderar = useCallback(async (id: number, acao: 'ocultar' | 'apagar') => {
    if (acao === 'apagar' && !confirm('Apagar esta mensagem? Não dá para desfazer.')) return
    const { moderar } = await import('@/lib/comunidade/cliente-real')
    try { await moderar(`m:${id}`, acao); setLista((l) => l?.filter((x) => x.id !== id) ?? l) }
    catch (err) { setAviso((err as Error).message) }
  }, [])

  const mencionar = useCallback((u: string) => { setTexto((t) => `${t}${t && !t.endsWith(' ') ? ' ' : ''}@${u} `); campo.current?.focus() }, [])
  const fechado = Boolean(ajustes?.chat_fechado || ajustes?.pausada) && !ehEquipe
  const info = SALAS.find((s) => s.id === sala)!

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-6 sm:py-6 lg:py-8">
      <nav aria-label="Caminho" className="text-sm text-apagado"><Link href="/comunidade" className="hover:text-osso">← Comunidade</Link></nav>
      <header className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="moodle size-12 shrink-0"><Jogo nome="itens/Item_Radio" tamanho={32} className="size-8" /></span>
          <div>
            <h1 className="titulo text-[clamp(2rem,5vw,2.8rem)]">Chat</h1>
            <p className="text-sm text-osso-2">{info.descricao}</p>
          </div>
        </div>
        <p className="flex items-center gap-2 text-xs text-apagado" aria-live="polite">
          <span className={cx('size-2 rounded-full', conectado ? 'bg-vivo shadow-[0_0_8px] shadow-vivo' : 'bg-apagado')} />
          {conectado ? `${presentes || 1} ${presentes === 1 || !presentes ? 'pessoa' : 'pessoas'} aqui agora` : 'conectando…'}
        </p>
      </header>

      <nav aria-label="Salas" className="trilho -mx-3 mt-4 flex gap-1 overflow-x-auto border-b border-white/[.07] px-3 sm:mx-0 sm:px-0">
        {SALAS.map((s) => (
          <Link key={s.id} href={s.id === 'geral' ? '/comunidade/chat' : `/comunidade/chat?sala=${s.id}`} scroll={false} aria-current={s.id === sala ? 'page' : undefined}
            className={cx('relative shrink-0 px-3.5 pb-3 pt-2 text-sm font-bold transition-colors', s.id === sala ? 'text-osso after:absolute after:inset-x-2 after:bottom-[-1px] after:h-0.5 after:rounded-full after:bg-sangue' : 'text-apagado hover:text-osso-2')}>
            {s.nome}
          </Link>
        ))}
      </nav>

      {sala === 'jogar-junto' && comunidadeAtiva && <ChamadosAgora aviso={avisoJogar} />}

      <section aria-label={`Mensagens da sala ${info.nome}`} className="relative mt-4 overflow-hidden rounded-2xl border border-borda bg-chao">
        <div ref={caixa} onScroll={rolou} className="h-[max(15rem,calc(100dvh-var(--nav-inferior)-env(safe-area-inset-bottom)-27rem))] overflow-y-auto sm:h-[min(62dvh,40rem)] overscroll-contain px-2 py-3 sm:px-4">
          {!comunidadeAtiva && <Centro>O chat abre junto com a Comunidade.</Centro>}
          {erro && <Centro>{erro}</Centro>}
          {comunidadeAtiva && !erro && lista === null && <Centro>Sintonizando o rádio…</Centro>}
          {lista && maisAntigas && lista.length > 0 && (
            <div className="mb-2 text-center">
              <button type="button" onClick={carregarAntigas} disabled={carregandoAntigas} className="min-h-11 rounded-full px-4 text-xs font-semibold text-apagado hover:bg-white/5 hover:text-osso disabled:opacity-60">
                {carregandoAntigas ? 'Carregando…' : erroAntigas ? 'Não deu para carregar. Tentar de novo' : 'Carregar mensagens anteriores'}
              </button>
            </div>
          )}
          {lista?.length === 0 && <Centro>Ninguém falou nada ainda. Quebre o silêncio (sem atrair a horda).</Centro>}
          {lista && <ListaMensagens lista={lista} eu={conta?.usuario ?? null} logado={Boolean(conta)} ehEquipe={ehEquipe} ocupado={carregandoAntigas} mencionar={mencionar} moderar={moderar} />}
        </div>
        {novasAbaixo > 0 && (
          <button type="button" onClick={() => { const el = caixa.current; if (el) el.scrollTop = el.scrollHeight; colado.current = true; setNovasAbaixo(0) }}
            className="absolute bottom-3 left-1/2 min-h-10 -translate-x-1/2 rounded-full bg-sangue px-4 py-1.5 text-xs font-bold text-noite shadow-lg">
            {novasAbaixo} {novasAbaixo === 1 ? 'mensagem nova' : 'mensagens novas'} ↓
          </button>
        )}
      </section>

      {fechado ? (
        <p className="mt-3 rounded-xl border border-alerta/30 bg-alerta/[.06] px-4 py-3 text-sm text-osso-2">O chat está fechado no momento. Dá para ler, mas não mandar mensagem.</p>
      ) : !conta ? (
        <button type="button" onClick={() => setEntrar(true)} disabled={!comunidadeAtiva}
          className="mt-3 flex w-full items-center justify-between gap-3 rounded-2xl border border-borda bg-chao px-4 py-3.5 text-left text-sm text-apagado hover:border-white/25 hover:text-osso">
          <span>Ler é livre. <span className="text-osso-2">Para falar, entre ou crie sua conta</span> (só um @ e uma senha).</span> <span className="botao botao-sangue !min-h-[2.4rem] !px-4">Entrar</span>
        </button>
      ) : (
        <form onSubmit={enviar} className="mt-3">
          <div className="flex items-end gap-2 rounded-2xl border border-borda bg-chao p-2 focus-within:border-white/25">
            <span className="mb-1 ml-1 hidden sm:block"><Avatar perfil={conta} tamanho={30} /></span>
            <label htmlFor="chat-texto" className="sr-only">Mensagem</label>
            <textarea id="chat-texto" ref={campo} value={texto} rows={1} maxLength={MAX_CHAT} disabled={!comunidadeAtiva}
              onChange={(e) => setTexto(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); enviar() } }}
              onFocus={(e) => { const el = e.currentTarget; setTimeout(() => el.scrollIntoView({ block: 'nearest' }), 300) }}
              enterKeyHint="send"
              placeholder={`Mensagem em #${info.nome}`}
              className="max-h-40 min-h-[2.6rem] flex-1 resize-none bg-transparent px-2 py-2 text-[15px] text-osso outline-none placeholder:text-apagado [field-sizing:content]" />
            <button type="submit" disabled={!texto.trim() || enviando || espera > 0} className="botao botao-sangue !min-h-[2.6rem] shrink-0 !px-4 disabled:opacity-50">
              {espera > 0 ? `${espera}s` : 'Enviar'}
            </button>
          </div>
          <div className="mt-1.5 flex flex-wrap justify-between gap-2 px-2 text-xs text-apagado">
            <span>Enter envia · Shift+Enter quebra linha · clique num nome para mencionar · <Link href="/comunidade/regras" className="underline hover:text-osso">regras</Link></span>
            {texto.length > MAX_CHAT - 100 && <span className="tabular-nums">{texto.length}/{MAX_CHAT}</span>}
          </div>
          <p role="status" className="mt-2 px-2 text-sm text-alerta empty:hidden">{aviso}</p>
        </form>
      )}
      {sala === 'jogar-junto' && comunidadeAtiva && <Parceiros />}
      <p className="mt-6 text-xs leading-relaxed text-apagado">O chat é público: tudo que você escreve aqui qualquer pessoa lê. Não passe dados pessoais (telefone, endereço, senha). Sem mensagem privada por enquanto.</p>
      {entrar && <EntrarModal fechar={() => setEntrar(false)} motivo="Para falar no chat, entre ou crie sua conta." />}
    </div>
  )
}

// separada e com memo: digitar, o contador de espera e "quem está aqui" não redesenham as mensagens
const ListaMensagens = memo(function ListaMensagens({ lista, eu, logado, ehEquipe, ocupado, mencionar, moderar }: {
  lista: MensagemChat[]; eu: string | null; logado: boolean; ehEquipe: boolean; ocupado: boolean
  mencionar: (u: string) => void; moderar: (id: number, acao: 'ocultar' | 'apagar') => void
}) {
  return (
    <div role="log" aria-live="polite" aria-relevant="additions" aria-busy={ocupado} aria-label="Mensagens">
    <ol className="flex flex-col">
      {lista.map((m, i) => {
        const anterior = lista[i - 1]
        const junto = anterior && anterior.usuario === m.usuario && +new Date(m.criado_em) - +new Date(anterior.criado_em) < 5 * 60_000
        const minha = eu === m.usuario
        return (
          <li key={m.id} className={cx('group relative flex gap-3 rounded-lg px-2 hover:bg-white/[.03]', ehEquipe && '[@media(hover:none)]:flex-wrap', junto ? 'py-0.5' : 'mt-2 py-1.5')}>
            <div className="w-8 shrink-0">{!junto && <Link href={`/comunidade/u/${m.usuario}`} aria-label={`Perfil de ${m.usuario}`}><Avatar perfil={{ usuario: m.usuario, avatar: m.avatar ?? null, papel: m.papel }} tamanho={32} /></Link>}</div>
            <div className="min-w-0 flex-1">
              {!junto && (
                <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
                  <button type="button" onClick={() => mencionar(m.usuario)} title="Mencionar" aria-label={`${m.usuario} (mencionar)`} className={cx('font-bold hover:underline', minha ? 'text-vivo' : 'text-osso')}>{m.usuario}</button>
                  <TagsAutor usuario={m.usuario} n={m.pioneiro} className="self-center" />
                  {m.papel !== 'usuario' && <span className="rounded border border-alerta/40 px-1 font-mono text-[.7rem] font-bold uppercase tracking-wider text-alerta">equipe</span>}
                  <Tempo iso={m.criado_em} className="text-xs text-apagado" />
                </p>
              )}
              <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed text-osso-2">{m.texto}</p>
              <div className="flex flex-wrap items-center gap-1 empty:hidden"><Reacoes alvo={`m:${m.id}`} autor={m.usuario} nova={m.aoVivo} parte="chips" /></div>
            </div>
            {logado && (
              <div className={cx('absolute -top-3 right-2 hidden items-center gap-0.5 rounded-full border border-borda bg-[#141416] px-1 shadow-lg group-focus-within:flex group-hover:flex',
                // tela de toque não tem "passar o mouse": as ações ficam sempre à vista, na linha da mensagem
                '[@media(hover:none)]:static [@media(hover:none)]:flex [@media(hover:none)]:shrink-0 [@media(hover:none)]:self-start [@media(hover:none)]:border-transparent [@media(hover:none)]:bg-transparent [@media(hover:none)]:px-0 [@media(hover:none)]:shadow-none', ehEquipe && '[@media(hover:none)]:basis-full [@media(hover:none)]:pl-9')}>
                {!minha && <Reacoes alvo={`m:${m.id}`} autor={m.usuario} nova={m.aoVivo} parte="menu" />}
                {!minha && <Denunciar alvo={`m:${m.id}`} />}
                {ehEquipe && <>
                  <button type="button" onClick={() => moderar(m.id, 'ocultar')} className="h-10 rounded-full px-3 text-xs font-semibold text-apagado hover:bg-white/[.06] hover:text-osso sm:h-8">Ocultar</button>
                  <button type="button" onClick={() => moderar(m.id, 'apagar')} className="h-10 rounded-full px-3 text-xs font-semibold text-sangue hover:bg-sangue/10 sm:h-8">Apagar</button>
                </>}
              </div>
            )}
          </li>
        )
      })}
    </ol>
    </div>
  )
})

function Centro({ children }: { children: React.ReactNode }) {
  return <p className="grid h-full min-h-40 place-items-center px-6 text-center text-sm text-apagado">{children}</p>
}
