'use client'
// Conversa da tierlist, estilo comentário de rede social: comentar, responder (2 níveis), dar Brabo.
// Também é onde a pessoa dá ideia de tierlist nova (botão "Sugerir tierlist" ao lado).
import { useMemo, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { comunidadeAtiva } from '@/config/publico'
import { mudar, novoId, useConta, useLocal, useTotalVoto } from '@/lib/comunidade/local'
import type { ComentarioTier } from '@/lib/tierlist/tipos'
import { cx } from '@/lib/util'
import { Avatar } from '../avatar'
import { Soco } from '../icones'
import { Denunciar, Tempo } from '../comunidade/pecas'
import { TagsAutor } from '../comunidade/tags-autor'
import { Reacoes } from '../comunidade/reacoes'

const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })
const VAZIO: ComentarioTier[] = []
const VAZIO_IDS: string[] = []
const UM_DIA = 864e5
/** comentários (com as respostas) desenhados de cada vez: o resto entra no "Ver mais" */
const POR_VEZ = 20
/** guarda no navegador o comentário recém-feito (some sozinho depois de 1 dia: o servidor já tem) */
const guardar = (c: ComentarioTier) => mudar((s) => ({ ...s, tlComentarios: [...s.tlComentarios.filter((x) => x.id.startsWith('local-') || Date.now() - Date.parse(x.criadoEm) < UM_DIA), c] }))

/** Brabo 👊 numa sugestão (alvo "tl:slug") ou num comentário ("tc:id") */
export function Apoio({ alvo, apoios, grande = false }: { alvo: string; apoios: number; grande?: boolean }) {
  const conta = useConta()
  const { votei: dei, total } = useTotalVoto(alvo, apoios)
  const [entrar, setEntrar] = useState(false)
  async function clicar() {
    if (!conta) return setEntrar(true)
    const ligar = !dei
    mudar((e) => { const v = { ...e.votos }; if (ligar) v[alvo] = true; else delete v[alvo]; return { ...e, votos: v } })
    if (comunidadeAtiva) (await import('@/lib/comunidade/cliente-real')).apoiarTierlist(alvo, ligar).catch(() => mudar((e) => { const v = { ...e.votos }; if (ligar) delete v[alvo]; else v[alvo] = true; return { ...e, votos: v } }))
  }
  return (
    <>
      <button type="button" onClick={clicar} aria-pressed={dei} aria-label={`Brabo, ${total}`}
        className={cx('inline-flex items-center gap-1.5 rounded-full font-mono font-extrabold transition-colors', grande ? 'h-11 px-3.5 text-sm' : 'h-10 px-3 text-xs', dei ? 'bg-sangue/15 text-sangue' : 'text-osso-2 hover:bg-white/[.06] hover:text-osso')}>
        <Soco className={grande ? 'size-5' : 'size-4'} /><span className="tabular-nums">{total}</span>
      </button>
      {entrar && <EntrarModal fechar={() => setEntrar(false)} motivo="Para dar Brabo, entre ou crie sua conta." />}
    </>
  )
}

export function ConversaTierlist({ slug, servidor, contagem = 0, limite = Infinity }: { slug: string; servidor: ComentarioTier[]; contagem?: number; limite?: number }) {
  const [mostrar, setMostrar] = useState(POR_VEZ)
  const locais = useLocal((e) => e.tlComentarios, VAZIO)
  const apagados = useLocal((e) => e.tlApagados ?? VAZIO_IDS, VAZIO_IDS)
  const lista = useMemo(() => {
    // a página vem do cache (ISR): o que a pessoa acabou de comentar ou apagar entra/sai aqui na hora
    const ids = new Set(servidor.map((c) => c.id))
    const fora = new Set(apagados)
    const novos = locais.filter((c) => c.tierlist === slug && !ids.has(c.id))
    const meus = new Set(novos.map((c) => c.id))
    const todos = [...servidor, ...novos].filter((c) => !fora.has(c.id) && !(c.pai && fora.has(c.pai)))
    // o que a pessoa acabou de comentar fica no topo (senão sumiria atrás do "Ver mais")
    const raiz = todos.filter((c) => !c.pai).sort((a, b) => Number(meus.has(b.id)) - Number(meus.has(a.id)) || b.apoios - a.apoios || b.criadoEm.localeCompare(a.criadoEm))
    return raiz.map((c) => ({ ...c, respostas: todos.filter((r) => r.pai === c.id).sort((a, b) => a.criadoEm.localeCompare(b.criadoEm)) }))
  }, [servidor, locais, apagados, slug])
  const soma = lista.reduce((n, c) => n + 1 + c.respostas.length, 0)
  // o servidor manda só os últimos `limite`: aí o total vem do contador do banco
  const total = servidor.length >= limite ? Math.max(soma, contagem) : soma
  return (
    <section aria-labelledby="conversa-titulo" className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="conversa-titulo" className="scroll-mt-20 text-xl font-black tracking-tight">{total} {total === 1 ? 'comentário' : 'comentários'}</h2>
        <Link href="/comunidade/tierlists/sugerir" className="text-sm font-bold text-alerta hover:underline">Tem ideia de tierlist nova? Sugira →</Link>
      </div>
      <div className="mt-4"><Escrever slug={slug} pai={null} /></div>
      <ol className="mt-6 grid gap-4">
        {lista.slice(0, mostrar).map((c) => (
          <li key={c.id}>
            <Comentario c={c} slug={slug} />
            {c.respostas.length > 0 && (
              <ol className="ml-5 mt-2 grid gap-2 border-l-2 border-white/[.07] pl-3 sm:ml-12 sm:pl-4">
                {c.respostas.map((r) => <li key={r.id}><Comentario c={r} slug={slug} nivel2 /></li>)}
              </ol>
            )}
          </li>
        ))}
      </ol>
      {lista.length > mostrar && (
        <button type="button" onClick={() => setMostrar((n) => n + POR_VEZ)} className="botao botao-fantasma mt-4 !min-h-11 w-full text-sm">
          Ver mais comentários ({lista.length - mostrar})
        </button>
      )}
      {lista.length === 0 && <p className="mt-6 rounded-2xl border border-dashed border-white/10 p-8 text-center text-osso-2">Ninguém comentou ainda. Discorda do placar? Fala aí.</p>}
    </section>
  )
}

function Comentario({ c, slug, nivel2 = false }: { c: ComentarioTier; slug: string; nivel2?: boolean }) {
  const [respondendo, setRespondendo] = useState(false)
  const conta = useConta()
  // apagar: o autor ou moderador
  const podeApagar = Boolean(conta && (comunidadeAtiva ? conta.usuario === c.autor.usuario || conta.papel !== 'usuario' : conta.usuario === c.autor.usuario && c.id.startsWith('local-')))
  async function apagar() {
    if (!confirm('Apagar este comentário?')) return
    if (comunidadeAtiva) { try { await (await import('@/lib/comunidade/cliente-real')).apagar(`tc:${c.id}`); mudar((s) => ({ ...s, tlApagados: [...(s.tlApagados ?? []).slice(-50), c.id] })) } catch (x) { alert((x as Error).message) } }
    else mudar((s) => ({ ...s, tlComentarios: s.tlComentarios.filter((x) => x.id !== c.id && x.pai !== c.id) }))
  }
  return (
    <article className="flex gap-3" aria-label={`Comentário de ${c.autor.usuario}`}>
      <Link href={`/comunidade/u/${c.autor.usuario}`} className="shrink-0" aria-label={`Perfil de ${c.autor.usuario}`}><Avatar perfil={c.autor} tamanho={nivel2 ? 30 : 38} /></Link>
      <div className="min-w-0 flex-1">
        <div className="rounded-2xl rounded-tl-md bg-chao px-3.5 py-2.5">
          <p className="flex flex-wrap items-center gap-x-2 text-[.8rem]">
            <Link href={`/comunidade/u/${c.autor.usuario}`} className="font-bold text-osso hover:underline">{c.autor.usuario}</Link>
            <TagsAutor usuario={c.autor.usuario} n={c.autor.pioneiro} />
            {c.autor.papel !== 'usuario' && <span className="rounded bg-vivo/15 px-1 font-mono text-[.7rem] font-extrabold uppercase text-vivo">{c.autor.papel === 'admin' ? 'canal' : 'mod'}</span>}
          </p>
          <p className="mt-0.5 whitespace-pre-line break-words text-[.95rem] leading-relaxed text-osso-2">{c.corpo}</p>
        </div>
        <div className="mt-1 flex items-center gap-1 pl-1 text-xs text-apagado">
          <Tempo iso={c.criadoEm} className="mr-1" />
          <Apoio alvo={`tc:${c.id}`} apoios={c.apoios} />
          {!c.id.startsWith('local-') && <Reacoes alvo={`tc:${c.id}`} autor={c.autor.usuario} />}
          {!nivel2 && <button type="button" onClick={() => setRespondendo((r) => !r)} aria-expanded={respondendo} className="inline-flex h-10 items-center rounded-full px-3 font-bold text-osso-2 hover:bg-white/[.06] hover:text-osso">Responder</button>}
          {podeApagar && <button type="button" onClick={apagar} className="inline-flex h-10 items-center rounded-full px-3 font-bold text-apagado hover:bg-white/[.06] hover:text-sangue">Apagar</button>}
          {conta?.usuario !== c.autor.usuario && <span className="ml-auto flex items-center"><Denunciar alvo={`tc:${c.id}`} /></span>}
        </div>
        {respondendo && <div className="mt-2"><Escrever slug={slug} pai={c.id} aoEnviar={() => setRespondendo(false)} autoFoco /></div>}
      </div>
    </article>
  )
}

function Escrever({ slug, pai, aoEnviar, autoFoco }: { slug: string; pai: string | null; aoEnviar?: () => void; autoFoco?: boolean }) {
  const conta = useConta()
  const [texto, setTexto] = useState('')
  const [entrar, setEntrar] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    const corpo = texto.trim(); if (!corpo) return
    if (!conta) return setEntrar(true)
    setEnviando(true); setErro(null)
    try {
      let id: string
      if (comunidadeAtiva) {
        const real = await import('@/lib/comunidade/cliente-real')
        id = await real.comentarTierlist(slug, corpo, pai)
        // retido pelo filtro: não aparece para ninguém ainda; avisa em vez de mostrar como publicado
        if (await real.emRevisao('tierlist_comentarios', id).catch(() => false)) { setTexto(''); setErro(real.AVISO_REVISAO); return }
      } else id = novoId()
      guardar({ id, tierlist: slug, pai, autor: conta, corpo, apoios: 0, criadoEm: new Date().toISOString() })
      setTexto(''); aoEnviar?.()
    } catch (x) { setErro((x as Error).message) } finally { setEnviando(false) }
  }
  return (
    <form onSubmit={enviar} className="flex items-start gap-2.5">
      {conta ? <Avatar perfil={conta} tamanho={pai ? 30 : 38} /> : <span className="size-[38px] shrink-0 rounded-full bg-white/[.06]" />}
      <div className="flex-1">
        <label htmlFor={`tl-${pai ?? 'raiz'}`} className="sr-only">{pai ? 'Sua resposta' : 'Seu comentário'}</label>
        <textarea id={`tl-${pai ?? 'raiz'}`} autoFocus={autoFoco} value={texto} onChange={(e) => setTexto(e.target.value)} readOnly={!conta} onClick={() => !conta && setEntrar(true)} onKeyDown={(e) => { if (!conta && e.key === 'Enter') setEntrar(true) }} maxLength={3000} rows={texto ? 3 : 1}
          placeholder={conta ? (pai ? 'Responda…' : 'O que você acha do placar?') : 'Entre para comentar'} className="campo resize-none !rounded-2xl" />
        {texto.trim() && (
          <div className="mt-2 flex justify-end gap-2">
            <button type="button" onClick={() => { setTexto(''); aoEnviar?.() }} className="botao botao-fantasma !min-h-9 text-sm">Cancelar</button>
            <button className="botao botao-sangue !min-h-9 text-sm" disabled={enviando}>{enviando ? 'Enviando…' : pai ? 'Responder' : 'Comentar'}</button>
          </div>
        )}
        {erro && <p role="alert" className="mt-1 text-sm text-sangue">{erro}</p>}
      </div>
      {entrar && <EntrarModal fechar={() => setEntrar(false)} motivo="Para comentar, entre ou crie sua conta." />}
    </form>
  )
}
