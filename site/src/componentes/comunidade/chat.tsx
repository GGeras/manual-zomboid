'use client'
// Chat público da Comunidade, em tempo real, por sala. Ler: todo mundo. Escrever: com conta (o banco confere limites e regras).
// Cara de app de mensagens: tela cheia (globals.css .tela-chat), bolhas (as minhas à direita), separador por dia, campo preso
// embaixo e acima do teclado. Tocar numa bolha abre a folha de ações: reagir, mencionar, copiar, ver perfil, denunciar e,
// para a equipe, ocultar/apagar (3 denúncias = some até a equipe ver). No computador: salas na coluna da esquerda.
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { comunidadeAtiva } from '@/config/publico'
import { useConta } from '@/lib/comunidade/local'
import { ajustesPublicos, type AjustesPublicos } from '@/lib/medidor'
import { cx } from '@/lib/util'
import { Avatar } from '../avatar'
import { Folha, classeLinha } from '../folha'
import { Reacoes } from './reacoes'
import { TagsAutor } from './tags-autor'
import { Jogo } from '../icones'
import { Denunciar } from './pecas'
import type { MensagemChat } from '@/lib/comunidade/chat'
import { MAX_CHAT, SALAS, type Sala } from '@/lib/comunidade/chat-salas'

const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })
const api = () => import('@/lib/comunidade/chat')
// sala Jogar junto: chamar pra jogar agora e a lista de quem procura parceiro (só carregam quando abre o painel)
const ChamadosAgora = dynamic(() => import('./jogar-chamados').then((m) => m.ChamadosAgora), { ssr: false })
const Parceiros = dynamic(() => import('./jogar-parceiros').then((m) => m.Parceiros), { ssr: false })

const ICONE: Record<Sala, string> = { geral: 'itens/Item_Radio', ajuda: 'itens/Item_Book', 'jogar-junto': 'itens/Item_Map' }
const href = (s: Sala) => (s === 'geral' ? '/comunidade/chat' : `/comunidade/chat?sala=${s}`)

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
  const [jogar, setJogar] = useState(false) // painel Jogar agora + parceiros
  const [acoes, setAcoes] = useState<MensagemChat | null>(null) // mensagem com a folha de ações aberta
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

  // teclado abriu (a área visível encolheu) ou o conteúdo cresceu depois (reações, selos e fotos chegam depois):
  // quem está no fim continua vendo a última mensagem
  useEffect(() => {
    const el = caixa.current
    if (!el) return
    const ajustar = () => { if (colado.current) el.scrollTop = el.scrollHeight }
    const ro = new ResizeObserver(ajustar)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    const mo = new MutationObserver(() => { ro.disconnect(); ro.observe(el); for (const f of el.children) ro.observe(f) })
    mo.observe(el, { childList: true })
    for (const f of el.children) ro.observe(f)
    window.visualViewport?.addEventListener('resize', ajustar)
    return () => { ro.disconnect(); mo.disconnect(); window.visualViewport?.removeEventListener('resize', ajustar) }
  }, [])

  useEffect(() => {
    if (espera <= 0) return
    const t = setTimeout(() => setEspera((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [espera])

  // campo cresce com o texto (até 6 linhas), como num app de mensagens
  useLayoutEffect(() => {
    const el = campo.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 152)}px`
  }, [texto])

  const rolou = useCallback(() => {
    const el = caixa.current
    if (!el) return
    colado.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80
    if (colado.current) setNovasAbaixo(0)
  }, [])

  function irParaFim() {
    const el = caixa.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    colado.current = true; setNovasAbaixo(0)
  }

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
      campo.current?.focus({ preventScroll: true })
    }
  }

  const moderar = useCallback(async (id: number, acao: 'ocultar' | 'apagar') => {
    if (acao === 'apagar' && !confirm('Apagar esta mensagem? Não dá para desfazer.')) return
    const { moderar } = await import('@/lib/comunidade/cliente-real')
    try { await moderar(`m:${id}`, acao); setLista((l) => l?.filter((x) => x.id !== id) ?? l) }
    catch (err) { setAviso((err as Error).message) }
  }, [])

  const mencionar = useCallback((u: string) => { setTexto((t) => `${t}${t && !t.endsWith(' ') ? ' ' : ''}@${u} `); campo.current?.focus() }, [])
  const abrirAcoes = useCallback((m: MensagemChat) => setAcoes(m), [])
  const fechado = Boolean(ajustes?.chat_fechado || ajustes?.pausada) && !ehEquipe
  const info = SALAS.find((s) => s.id === sala)!
  const presenca = conectado ? `${presentes || 1} ${presentes === 1 || !presentes ? 'pessoa' : 'pessoas'} aqui agora` : 'conectando…'
  const podeEnviar = Boolean(texto.trim()) && !enviando && espera <= 0

  return (
    <div className="tela-chat">
      {/* computador: salas e avisos na coluna da esquerda */}
      <aside aria-label="Salas do chat" className="hidden min-h-0 flex-col border-r border-white/[.06] bg-[#0b0b0d] md:flex">
        <div className="px-5 pb-3 pt-6">
          <Link href="/comunidade" className="text-xs font-semibold text-apagado hover:text-osso">← Comunidade</Link>
          <h1 className="titulo mt-2 text-3xl">Chat</h1>
          <p className="mt-2 flex items-center gap-2 text-xs text-apagado" aria-live="polite"><Ponto vivo={conectado} />{presenca}</p>
        </div>
        <nav aria-label="Salas" className="grid gap-1 px-3">
          {SALAS.map((s) => (
            <Link key={s.id} href={href(s.id)} scroll={false} aria-current={s.id === sala ? 'page' : undefined}
              className={cx('flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors', s.id === sala ? 'bg-white/[.07] text-osso' : 'text-osso-2 hover:bg-white/[.04] hover:text-osso')}>
              <span className="moodle size-10 shrink-0"><Jogo nome={ICONE[s.id]} tamanho={26} className="size-6" /></span>
              <span className="min-w-0"><span className="block text-sm font-bold"># {s.nome}</span><span className="block truncate text-xs text-apagado">{s.descricao}</span></span>
            </Link>
          ))}
        </nav>
        <p className="mt-auto px-5 pb-6 text-xs leading-relaxed text-apagado">
          O chat é público: qualquer pessoa lê. Não passe dados pessoais (telefone, endereço, senha). <Link href="/comunidade/regras" className="underline hover:text-osso">Regras</Link>
        </p>
      </aside>

      <section aria-label={`Sala ${info.nome}`} className="relative flex min-h-0 flex-col">
        {/* barra de título da sala */}
        <header className="chat-topo z-10 border-b border-white/[.06] bg-[#0c0c0e]/95 backdrop-blur">
          <div className="flex h-14 items-center gap-1 px-1.5 md:h-16 md:px-5">
            <Link href="/comunidade" aria-label="Voltar para a Comunidade" className="grid size-11 shrink-0 place-items-center rounded-full text-osso-2 hover:bg-white/[.06] md:hidden">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
            </Link>
            <span className="moodle size-9 shrink-0 md:size-10"><Jogo nome={ICONE[sala]} tamanho={24} className="size-6" /></span>
            <div className="min-w-0 flex-1 pl-2">
              <h2 className="truncate text-[1.02rem] font-extrabold leading-tight"><span className="text-apagado">#</span> {info.nome}</h2>
              <p className="flex items-center gap-1.5 truncate text-xs text-apagado" aria-live="polite">
                <Ponto vivo={conectado} /><span className="md:hidden">{presenca}</span><span className="hidden md:inline">{info.descricao}</span>
              </p>
            </div>
            {sala === 'jogar-junto' && comunidadeAtiva && (
              <button type="button" onClick={() => setJogar(true)} aria-haspopup="dialog"
                className="mr-1 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-vivo/15 px-3.5 text-sm font-bold text-vivo hover:bg-vivo/25">
                🎮 <span>Jogar agora</span>
              </button>
            )}
          </div>
          {/* celular: salas como abas logo abaixo do título */}
          <nav aria-label="Salas" className="trilho flex gap-1.5 overflow-x-auto px-3 pb-2.5 md:hidden">
            {SALAS.map((s) => (
              <Link key={s.id} href={href(s.id)} scroll={false} replace aria-current={s.id === sala ? 'page' : undefined}
                className={cx('inline-flex h-8 shrink-0 items-center rounded-full px-3.5 text-[.82rem] font-bold transition-colors',
                  s.id === sala ? 'bg-osso text-noite' : 'bg-white/[.06] text-osso-2 active:bg-white/10')}>
                {s.nome}
              </Link>
            ))}
          </nav>
        </header>

        {/* mensagens */}
        <div ref={caixa} onScroll={rolou} className="chat-fundo min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pb-3 pt-2 md:px-6">
          {!comunidadeAtiva && <Centro>O chat abre junto com a Comunidade.</Centro>}
          {erro && <Centro>{erro}</Centro>}
          {comunidadeAtiva && !erro && lista === null && <Carregando />}
          {lista && maisAntigas && lista.length > 0 && (
            <div className="py-2 text-center">
              <button type="button" onClick={carregarAntigas} disabled={carregandoAntigas} className="min-h-10 rounded-full bg-white/[.05] px-4 text-xs font-semibold text-osso-2 hover:bg-white/10 hover:text-osso disabled:opacity-60">
                {carregandoAntigas ? 'Carregando…' : erroAntigas ? 'Não deu. Tentar de novo' : 'Ver mensagens anteriores'}
              </button>
            </div>
          )}
          {lista?.length === 0 && (
            <Centro>
              <Jogo nome={ICONE[sala]} tamanho={48} className="mx-auto mb-3 size-12 opacity-80" />
              <span className="block font-bold text-osso-2">Ninguém falou nada ainda.</span>
              <span className="block">Quebre o silêncio (sem atrair a horda).</span>
            </Centro>
          )}
          {lista && lista.length > 0 && !maisAntigas && <Inicio sala={info.nome} />}
          {lista && <ListaMensagens lista={lista} eu={conta?.usuario ?? null} ocupado={carregandoAntigas} abrir={abrirAcoes} />}
        </div>

        {novasAbaixo > 0 && (
          <button type="button" onClick={irParaFim}
            className="absolute bottom-[4.6rem] left-1/2 md:bottom-24 z-10 inline-flex h-9 -translate-x-1/2 items-center gap-1.5 rounded-full bg-sangue px-4 text-xs font-extrabold text-noite shadow-lg shadow-black/60">
            ↓ {novasAbaixo} {novasAbaixo === 1 ? 'mensagem nova' : 'mensagens novas'}
          </button>
        )}

        {/* campo de envio */}
        <div className="chat-envio border-t border-white/[.06] bg-[#0c0c0e] px-2 pt-2 md:px-6 md:pb-4 md:pt-3">
          {fechado ? (
            <p className="rounded-2xl border border-alerta/30 bg-alerta/[.06] px-4 py-3 text-sm text-osso-2">O chat está fechado agora. Dá para ler, mas não mandar mensagem.</p>
          ) : !conta ? (
            <div className="flex items-center gap-3 rounded-2xl bg-white/[.04] py-2 pl-4 pr-2">
              <p className="min-w-0 flex-1 text-[.84rem] leading-snug text-osso-2">Ler é livre. Para falar, entre com um <span className="text-osso">@</span> e uma senha.</p>
              <button type="button" onClick={() => setEntrar(true)} disabled={!comunidadeAtiva} className="botao botao-sangue !min-h-10 shrink-0 !rounded-full !px-5 text-sm">Entrar</button>
            </div>
          ) : (
            <form onSubmit={enviar}>
              <div className="flex items-end gap-2">
                <div className="flex min-h-11 flex-1 items-end rounded-[1.4rem] border border-white/[.08] bg-[#18181b] focus-within:border-white/25">
                  <label htmlFor="chat-texto" className="sr-only">Mensagem em {info.nome}</label>
                  <textarea id="chat-texto" ref={campo} value={texto} rows={1} maxLength={MAX_CHAT} disabled={!comunidadeAtiva}
                    onChange={(e) => setTexto(e.target.value)}
                    onKeyDown={(e) => {
                      // computador: Enter envia, Shift+Enter quebra linha. Celular: Enter quebra linha (o botão envia), como nos apps
                      if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && !matchMedia('(pointer: coarse)').matches) { e.preventDefault(); enviar() }
                    }}
                    enterKeyHint="send" autoComplete="off" autoCapitalize="sentences"
                    placeholder={`Mensagem em #${info.nome}`}
                    className="block max-h-38 min-h-11 w-full resize-none bg-transparent px-4 py-[.68rem] text-base leading-snug text-osso outline-none placeholder:text-apagado" />
                </div>
                <button type="submit" disabled={!podeEnviar} aria-label={espera > 0 ? `Aguarde ${espera} segundos` : 'Enviar'}
                  className={cx('grid size-11 shrink-0 place-items-center rounded-full font-mono text-sm font-extrabold transition-all active:scale-90',
                    podeEnviar ? 'bg-sangue text-noite shadow-[0_6px_20px_-6px] shadow-sangue' : 'bg-white/[.07] text-apagado')}>
                  {espera > 0 ? espera : <svg viewBox="0 0 24 24" className="size-5 translate-x-px" fill="currentColor" aria-hidden><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z" /></svg>}
                </button>
              </div>
              <p className="mt-1.5 hidden justify-between gap-2 px-3 text-xs text-apagado md:flex">
                <span>Enter envia · Shift+Enter quebra linha · clique numa mensagem para reagir ou mencionar</span>
                {texto.length > MAX_CHAT - 100 && <span className="tabular-nums">{texto.length}/{MAX_CHAT}</span>}
              </p>
              {texto.length > MAX_CHAT - 100 && <p className="mt-1 px-3 text-right text-xs tabular-nums text-apagado md:hidden">{texto.length}/{MAX_CHAT}</p>}
            </form>
          )}
          <p role="status" className="mt-1.5 px-3 text-sm text-alerta empty:hidden">{aviso}</p>
        </div>
      </section>

      <AcoesMensagem m={acoes} fechar={() => setAcoes(null)} eu={conta?.usuario ?? null} logado={Boolean(conta)} ehEquipe={ehEquipe} mencionar={mencionar} moderar={moderar} />

      {sala === 'jogar-junto' && comunidadeAtiva && (
        <Folha aberto={jogar} fechar={() => setJogar(false)} titulo="Jogar junto" className="md:!max-w-2xl">
          <div className="grid gap-5 px-3 pb-2 md:px-5 [&>section]:mt-0">
            <ChamadosAgora aviso={avisoJogar} />
            <Parceiros />
          </div>
        </Folha>
      )}
      {entrar && <EntrarModal fechar={() => setEntrar(false)} motivo="Para falar no chat, entre ou crie sua conta." />}
    </div>
  )
}

/** folha de ações de uma mensagem (tocar na bolha) */
function AcoesMensagem({ m, fechar, eu, logado, ehEquipe, mencionar, moderar }: {
  m: MensagemChat | null; fechar: () => void; eu: string | null; logado: boolean; ehEquipe: boolean
  mencionar: (u: string) => void; moderar: (id: number, acao: 'ocultar' | 'apagar') => void
}) {
  const [copiado, setCopiado] = useState(false)
  useEffect(() => setCopiado(false), [m?.id])
  if (!m) return null
  const minha = eu === m.usuario
  async function copiar() {
    await navigator.clipboard?.writeText(m!.texto).catch(() => {})
    setCopiado(true); setTimeout(fechar, 500)
  }
  return (
    <Folha aberto fechar={fechar} titulo={`Mensagem de ${m.usuario}`} tituloVisivel={false}>
      <div className="px-4 pb-3 pt-1">
        <div className="flex items-center gap-2.5">
          <Avatar perfil={{ usuario: m.usuario, avatar: m.avatar ?? null, papel: m.papel }} tamanho={36} />
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold">{m.usuario}</p>
            <p className="text-xs text-apagado">{dataHora(m.criado_em)}</p>
          </div>
        </div>
        <p className="mt-3 line-clamp-4 whitespace-pre-wrap break-words rounded-2xl bg-white/[.04] px-3.5 py-2.5 text-[.93rem] leading-relaxed text-osso-2">{m.texto}</p>
        {!minha && <div className="mt-3"><Reacoes alvo={`m:${m.id}`} autor={m.usuario} nova={m.aoVivo} parte="barra" aoEscolher={fechar} /></div>}
      </div>
      <div className="grid gap-0.5 border-t border-white/[.06] px-2 pt-2">
        {logado && !minha && <button type="button" data-foco="" onClick={() => { fechar(); setTimeout(() => mencionar(m.usuario), 50) }} className={classeLinha}><Icone>@</Icone>Mencionar @{m.usuario}</button>}
        <button type="button" data-foco={logado && !minha ? undefined : ''} onClick={copiar} className={classeLinha}><Icone>⧉</Icone>{copiado ? 'Copiado' : 'Copiar texto'}</button>
        <Link href={`/comunidade/u/${m.usuario}`} onClick={fechar} className={classeLinha}><Icone><Avatar perfil={{ usuario: m.usuario, avatar: m.avatar ?? null, papel: m.papel }} tamanho={22} /></Icone>Ver perfil</Link>
        {!minha && <Denunciar alvo={`m:${m.id}`} classeBotao={`${classeLinha} [&>svg]:mx-2 [&>svg]:size-5 !text-osso-2`} />}
        {ehEquipe && <>
          <button type="button" onClick={() => { fechar(); moderar(m.id, 'ocultar') }} className={classeLinha}><Icone>⊘</Icone>Ocultar (equipe)</button>
          <button type="button" onClick={() => { fechar(); moderar(m.id, 'apagar') }} className={`${classeLinha} !text-sangue`}><Icone>✕</Icone>Apagar (equipe)</button>
        </>}
      </div>
    </Folha>
  )
}

const Icone = ({ children }: { children: React.ReactNode }) => <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[.06] text-base text-osso-2">{children}</span>

// separada e com memo: digitar, o contador de espera e "quem está aqui" não redesenham as mensagens
const ListaMensagens = memo(function ListaMensagens({ lista, eu, ocupado, abrir }: {
  lista: MensagemChat[]; eu: string | null; ocupado: boolean; abrir: (m: MensagemChat) => void
}) {
  return (
    <div role="log" aria-live="polite" aria-relevant="additions" aria-busy={ocupado} aria-label="Mensagens">
      <ol className="flex flex-col">
        {lista.map((m, i) => {
          const anterior = lista[i - 1], seguinte = lista[i + 1]
          const novoDia = !anterior || dia(anterior.criado_em) !== dia(m.criado_em)
          const junto = !novoDia && anterior.usuario === m.usuario && +new Date(m.criado_em) - +new Date(anterior.criado_em) < 5 * 60_000
          const fimGrupo = !seguinte || seguinte.usuario !== m.usuario || dia(seguinte.criado_em) !== dia(m.criado_em) || +new Date(seguinte.criado_em) - +new Date(m.criado_em) >= 5 * 60_000
          const minha = eu === m.usuario
          return (
            <li key={m.id} className={cx(novoDia ? 'mt-1' : junto ? 'mt-0.5' : 'mt-3')}>
              {novoDia && <p className="sticky top-1 z-[1] my-3 flex justify-center"><span className="rounded-full bg-[#1d1d21]/95 px-3 py-1 text-[.7rem] font-bold uppercase tracking-wider text-apagado shadow backdrop-blur">{rotuloDia(m.criado_em)}</span></p>}
              <div className={cx('flex items-end gap-2', minha && 'flex-row-reverse')}>
                {!minha && (
                  <div className="w-8 shrink-0 self-start">
                    {!junto && <Link href={`/comunidade/u/${m.usuario}`} aria-label={`Perfil de ${m.usuario}`} tabIndex={-1}><Avatar perfil={{ usuario: m.usuario, avatar: m.avatar ?? null, papel: m.papel }} tamanho={32} /></Link>}
                  </div>
                )}
                <div className={cx('flex min-w-0 flex-1 flex-col', minha ? 'items-end' : 'items-start')}>
                  {!junto && !minha && (
                    <p className="mb-1 flex max-w-full flex-wrap items-center gap-x-1.5 px-1 text-[.78rem]">
                      <span className="truncate font-bold text-osso">{m.usuario}</span>
                      <TagsAutor usuario={m.usuario} n={m.pioneiro} />
                      {m.papel !== 'usuario' && <span className="rounded border border-alerta/40 px-1 font-mono text-[.62rem] font-bold uppercase tracking-wider text-alerta">equipe</span>}
                    </p>
                  )}
                  <div role="button" tabIndex={0} aria-haspopup="dialog" aria-label={`${minha ? 'Sua mensagem' : `Mensagem de ${m.usuario}`}, ${hora(m.criado_em)}. Abrir ações`}
                    onClick={() => { if (!getSelection()?.toString()) abrir(m) }}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(m) } }}
                    className={cx('bolha cursor-pointer select-text', minha ? 'bolha-minha' : 'bolha-outro', !junto && 'bolha-inicio', fimGrupo && 'mb-0.5')}>
                    <span className="whitespace-pre-wrap break-words text-[.95rem] leading-[1.4] text-osso [overflow-wrap:anywhere]">{m.texto}</span>
                    <time dateTime={m.criado_em} className={cx('float-right ml-2.5 mt-1.5 translate-y-0.5 text-[.66rem] tabular-nums', minha ? 'text-osso/55' : 'text-apagado')}>{hora(m.criado_em)}</time>
                  </div>
                  <div className={cx('mt-1 empty:hidden', minha && 'flex justify-end')}><Reacoes alvo={`m:${m.id}`} autor={m.usuario} nova={m.aoVivo} parte="chips" alinhar={minha ? 'fim' : undefined} /></div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
})

const dia = (iso: string) => new Date(iso).toDateString()
const hora = (iso: string) => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
const dataHora = (iso: string) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
function rotuloDia(iso: string) {
  const d = new Date(iso), hoje = new Date()
  const ontem = new Date(hoje); ontem.setDate(hoje.getDate() - 1)
  if (d.toDateString() === hoje.toDateString()) return 'Hoje'
  if (d.toDateString() === ontem.toDateString()) return 'Ontem'
  return d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', ...(d.getFullYear() !== hoje.getFullYear() && { year: 'numeric' }) })
}

function Ponto({ vivo }: { vivo: boolean }) {
  return <span aria-hidden className={cx('inline-block size-2 shrink-0 rounded-full', vivo ? 'bg-vivo shadow-[0_0_8px] shadow-vivo' : 'bg-apagado')} />
}

function Inicio({ sala }: { sala: string }) {
  return (
    <div className="mx-auto my-4 max-w-sm rounded-2xl border border-white/[.06] bg-white/[.02] px-4 py-3 text-center text-xs leading-relaxed text-apagado">
      Começo da sala <strong className="text-osso-2">#{sala}</strong>. O chat é público: não passe dados pessoais. <Link href="/comunidade/regras" className="underline hover:text-osso">Regras</Link>
    </div>
  )
}

function Carregando() {
  // esqueleto de bolhas enquanto a sala carrega
  return (
    <div aria-label="Sintonizando o rádio…" role="status" className="flex flex-col gap-3 pt-4">
      {[62, 40, 75, 52, 34].map((w, i) => (
        <div key={i} className={cx('flex items-end gap-2', i % 3 === 2 && 'flex-row-reverse')}>
          {i % 3 !== 2 && <span className="size-8 shrink-0 animate-pulse rounded-full bg-white/[.06]" />}
          <span className="h-10 animate-pulse rounded-2xl bg-white/[.05]" style={{ width: `${w}%` }} />
        </div>
      ))}
    </div>
  )
}

function Centro({ children }: { children: React.ReactNode }) {
  return <div className="grid h-full min-h-48 place-items-center px-6 text-center text-sm text-apagado"><div>{children}</div></div>
}
