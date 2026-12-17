'use client'
// Quadro da tierlist: a média dos votos de cada item decide a linha (S+ ... D). Clique num item -> painel de voto:
// escolher o tier, votar anônimo ou com nome, e ver quem votou (só logado; voto anônimo aparece só na contagem).
import { memo, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { comunidadeAtiva } from '@/config/publico'
import { mudar, useConta, useLocal } from '@/lib/comunidade/local'
import { comMudanca, comVotoLocal, filtrar, placar, quadro as montarQuadro, type LinhaPlacar, type StatusVoto } from '@/lib/tierlist/placar'
import { TIERS, type ItemTier, type Tier, type Tierlist, type Visibilidade, type VotoTier } from '@/lib/tierlist/tipos'
import type { FichaTier } from '@/lib/tierlist/jogo'
import { cx } from '@/lib/util'
import { Jogo } from '../icones'
import { Modal } from '../modal'
import { Etiqueta, IconeItem, Maos } from './item'
import { TelaVoto } from './votar'

const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })
const VAZIO = {} as Record<string, { tier: Tier; anonimo: boolean }>

const num = (v: number | undefined) => (v == null ? '—' : v.toLocaleString('pt-BR', { maximumFractionDigits: 2 }))
const LIMITE = 60

export function QuadroTierlist({ t, votosServidor, fichaSobDemanda = false }: { t: Tierlist; votosServidor: VotoTier[]; fichaSobDemanda?: boolean }) {
  const conta = useConta()
  const meus = useLocal((e) => e.tlVotos, VAZIO)
  const [aberto, setAberto] = useState<string | null>(null)
  const [aviso, setAviso] = useState('')
  // placar lido agora + os votos da pessoa que ele já conta
  const [fresco, setFresco] = useState<{ votos: VotoTier[]; contado: Record<string, Tier> } | null>(null)

  // modo real + logado: os próprios votos (para marcar "seu voto") e o placar de agora. Quem votou é buscado por item, no painel.
  useEffect(() => {
    if (!comunidadeAtiva || !conta) { setFresco(null); return }
    let vivo = true
    import('@/lib/comunidade/cliente-real').then(async (r) => {
      const [mv, agora] = await Promise.all([r.meusVotos(t.slug), r.placarAgora(t.slug)])
      if (!vivo) return
      setFresco({ votos: agora, contado: Object.fromEntries(mv.map((v) => [v.item, v.tier])) })
      mudar((e) => { const tl = Object.fromEntries(Object.entries(e.tlVotos).filter(([k]) => !k.startsWith(`${t.slug}::`))); mv.forEach((v) => (tl[`${t.slug}::${v.item}`] = { tier: v.tier, anonimo: v.anonimo })); return { ...e, tlVotos: tl } })
    }).catch(() => {})
    return () => { vivo = false }
  }, [conta, t.slug])

  const votos = useMemo(() => {
    // modo real: parte do placar lido agora e aplica o que a pessoa mudou nesta visita
    if (comunidadeAtiva) {
      if (!fresco) return votosServidor
      const agora = Object.fromEntries(Object.entries(meus).filter(([k]) => k.startsWith(`${t.slug}::`)).map(([k, v]) => [k.slice(t.slug.length + 2), v.tier]))
      return comMudanca(fresco.votos, fresco.contado, agora)
    }
    return comVotoLocal(votosServidor, meus, conta?.usuario ?? null, t.slug)
  }, [votosServidor, fresco, meus, conta, t.slug])
  const linhas = useMemo(() => placar(t.itens, votos), [t.itens, votos])
  const linhaAberta = linhas.find((l) => l.item.id === aberto) ?? null
  const total = linhas.reduce((n, l) => n + l.votos, 0)

  // lista grande (as oficiais têm centenas de itens): abre na tela de voto (por tipo, com busca); quadro e tabela ao lado
  const grande = Boolean(t.grupos?.length) || t.itens.length > 30
  const [grupo, setGrupo] = useState('todos')
  const [busca, setBusca] = useState('')
  const [status, setStatus] = useState<StatusVoto>('todos')
  const [visao, setVisao] = useState<'votar' | 'quadro' | 'tabela'>(grande ? 'votar' : 'quadro')
  const [todos, setTodos] = useState(false)
  const filtradas = useMemo(() => filtrar(linhas, { grupo, busca }), [linhas, grupo, busca])
  const porGrupo = useMemo(() => { const n: Record<string, number> = {}; for (const l of linhas) if (l.item.grupo) n[l.item.grupo] = (n[l.item.grupo] ?? 0) + 1; return n }, [linhas])
  const q = useMemo(() => montarQuadro(filtradas), [filtradas])
  const nomeGrupo = (id?: string) => t.grupos?.find((g) => g.id === id)?.nome ?? ''
  const semVotos = todos ? q.semVotos : q.semVotos.slice(0, LIMITE)
  const nVotei = linhas.filter((l) => meus[`${t.slug}::${l.item.id}`]).length
  // trocar a visão lá embaixo da lista volta para o começo dela (a barra fica presa no topo)
  function trocarVisao(v: typeof visao) {
    setVisao(v)
    const barra = document.querySelector('.barra-visao')
    if (barra && barra.getBoundingClientRect().top < 80) requestAnimationFrame(() => barra.parentElement?.scrollIntoView({ block: 'start' }))
  }

  return (
    <>
      {grande && (
        <div className="barra-visao sticky top-[calc(var(--cabecalho)+env(safe-area-inset-top))] z-20 -mx-3 mb-3 bg-[#0e0e10]/92 px-3 pb-2.5 pt-2 backdrop-blur-md sm:static sm:mx-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
          <div role="group" aria-label="Visão" className="grid grid-cols-3 rounded-xl bg-white/[.06] p-1 sm:w-fit">
            {([['votar', 'Votar'], ['quadro', 'Ranking'], ['tabela', 'Tabela']] as const).map(([v, rotulo]) => (
              <button key={v} type="button" aria-pressed={visao === v} onClick={() => trocarVisao(v)} className={cx('min-h-10 rounded-lg px-5 py-1.5 text-sm font-bold transition-colors active:scale-[.97]', visao === v ? 'bg-osso text-noite shadow sm:bg-chao-2 sm:text-osso' : 'text-osso-2 hover:text-osso')}>{rotulo}</button>
            ))}
          </div>
          {(conta || nVotei > 0) && (
            <div className="mt-2 flex items-center gap-2.5 text-xs text-osso-2 sm:hidden">
              <span aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[.08]"><span className="block h-full rounded-full bg-vivo transition-[width] duration-500" style={{ width: `${(nVotei / Math.max(1, linhas.length)) * 100}%` }} /></span>
              <span className="tabular-nums">você votou em <b className="text-osso">{nVotei}</b> de {linhas.length}</span>
            </div>
          )}
        </div>
      )}
      {grande && visao !== 'votar' && (
        <div className="mb-3 grid grid-cols-[minmax(0,1fr)] gap-2.5">
            <>
              {t.grupos && t.grupos.length > 1 && (
                <div role="group" aria-label="Tipo" className="trilho flex gap-1.5 overflow-x-auto py-1 sm:flex-wrap">
                  {[{ id: 'todos', nome: 'Todos' }, ...t.grupos].map((g) => {
                    const n = g.id === 'todos' ? linhas.length : porGrupo[g.id] ?? 0
                    return (
                      <button key={g.id} type="button" aria-pressed={grupo === g.id} onClick={() => { setGrupo(g.id); setTodos(false) }}
                        className={cx('min-h-11 shrink-0 rounded-full border px-3.5 py-1.5 sm:min-h-9 text-sm font-semibold transition-colors', grupo === g.id ? 'border-alerta/60 bg-alerta/10 text-osso' : 'border-white/10 text-osso-2 hover:border-white/25 hover:text-osso')}>
                        {g.nome} <span className="font-mono text-xs text-apagado">{n}</span>
                      </button>
                    )
                  })}
                </div>
              )}
              <input type="search" value={busca} onChange={(e) => { setBusca(e.target.value); setTodos(false) }} placeholder={`Buscar entre ${linhas.length} itens`} aria-label="Buscar item" className="campo !min-h-11 min-w-0" />
            </>
        </div>
      )}

      {visao === 'votar' ? (
        <TelaVoto t={t} linhas={linhas} meus={meus} logado={Boolean(conta)} grupo={grupo} setGrupo={setGrupo} busca={busca} setBusca={setBusca} status={status} setStatus={setStatus} abrir={setAberto} />
      ) : visao === 'tabela' ? (
        <TabelaTier t={t} linhas={filtradas} meus={meus} grupo={grupo} nomeGrupo={nomeGrupo} abrir={setAberto} />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-borda bg-[#0f0f11]">
          {q.tiers.map((linha) => (
            <div key={linha.id} className="flex min-h-[3.4rem] border-b border-white/[.06] last:border-b-0 sm:min-h-[5.2rem]">
              <div className="flex w-16 shrink-0 flex-col items-center justify-center sm:w-24" style={{ background: `color-mix(in srgb, ${linha.cor} 16%, #0f0f11)`, boxShadow: `inset -3px 0 0 ${linha.cor}` }}>
                <span className="titulo text-3xl sm:text-4xl" style={{ color: linha.cor }}>{linha.id}</span>
                <span className="mt-0.5 hidden px-1 text-center text-[.75rem] font-semibold leading-tight text-osso-2 sm:block">{linha.frase}</span>
              </div>
              <ul className="flex flex-1 flex-wrap content-center gap-2 p-2.5">
                {linha.itens.map((l) => <li key={l.item.id}><Peca l={l} meu={meus[`${t.slug}::${l.item.id}`]?.tier} cor={linha.cor} abrir={setAberto} /></li>)}
                {linha.itens.length === 0 && <li className="self-center px-2 text-xs text-apagado">ninguém aqui (ainda)</li>}
              </ul>
            </div>
          ))}
          {grande && !busca && q.semVotos.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-white/10 bg-black/20 p-3">
              <p className="text-sm text-osso-2">{q.semVotos.length} {q.semVotos.length === 1 ? 'item ainda sem voto' : 'itens ainda sem voto'}{grupo !== 'todos' && ` em ${nomeGrupo(grupo)}`}.</p>
              <button type="button" onClick={() => { setStatus('todos'); setVisao('votar') }} className="botao botao-contorno !min-h-11 text-sm">Achar um item para votar</button>
            </div>
          )}
          {(!grande || busca) && q.semVotos.length > 0 && (
            <div className="flex min-h-[4.5rem] border-t border-dashed border-white/10 bg-black/20">
              <div className="flex w-16 shrink-0 flex-col items-center justify-center text-center font-mono text-[.75rem] font-extrabold uppercase leading-tight text-apagado sm:w-24">sem<br />votos<span className="mt-1 text-[.75rem] text-osso-2">{q.semVotos.length}</span></div>
              <div className="flex-1 p-2.5">
                <ul className="flex flex-wrap content-center gap-2">
                  {semVotos.map((l) => <li key={l.item.id}><Peca l={l} meu={meus[`${t.slug}::${l.item.id}`]?.tier} cor="#8f8875" abrir={setAberto} /></li>)}
                </ul>
                {q.semVotos.length > semVotos.length && (
                  <button type="button" onClick={() => setTodos(true)} className="mt-3 w-full rounded-xl border border-dashed border-white/15 py-2.5 text-sm font-semibold text-osso-2 hover:border-white/30 hover:text-osso">Mostrar todos ({q.semVotos.length})</button>
                )}
              </div>
            </div>
          )}
          {filtradas.length === 0 && <p className="p-6 text-center text-sm text-apagado">Nada com esse nome{grupo !== 'todos' ? ` em ${nomeGrupo(grupo)}` : ''}.</p>}
        </div>
      )}
      <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm font-semibold text-vivo">{aviso}</p>
      <p className="mt-1 text-sm text-apagado">{total.toLocaleString('pt-BR')} votos · a média decide a linha · votação aberta, sem data pra acabar. <span className="text-osso-2">Toque num item para votar.</span></p>
      {t.fonte && <p className="mt-1 text-xs text-apagado">Números e textos: {t.fonte}.</p>}

      <Modal aberto={Boolean(linhaAberta)} fechar={() => setAberto(null)} titulo={linhaAberta?.item.nome ?? ''} largura="max-w-xl">
        {linhaAberta && <PainelVoto t={t} l={linhaAberta} fechar={() => setAberto(null)} avisar={setAviso} sobDemanda={fichaSobDemanda} />}
      </Modal>
    </>
  )
}

function TabelaTier({ t, linhas, meus, grupo, nomeGrupo, abrir }: { t: Tierlist; linhas: LinhaPlacar[]; meus: Record<string, { tier: Tier } | undefined>; grupo: string; nomeGrupo: (id?: string) => string; abrir: (id: string) => void }) {
  const cols = t.colunas ?? []
  const [ordem, setOrdem] = useState<{ col: string; desc: boolean }>({ col: 'tier', desc: true })
  const valor = (l: LinhaPlacar, col: string) => (col === 'tier' ? l.media ?? -1 : col === 'votos' ? l.votos : col === 'nome' ? 0 : l.item.valores?.[col] ?? -Infinity)
  const ord = [...linhas].sort((a, b) => {
    if (ordem.col === 'nome') return (ordem.desc ? -1 : 1) * a.item.nome.localeCompare(b.item.nome)
    return (ordem.desc ? -1 : 1) * (valor(a, ordem.col) - valor(b, ordem.col)) || a.item.nome.localeCompare(b.item.nome)
  })
  const cab = (col: string, rotulo: string, num = true) => (
    <th scope="col" aria-sort={ordem.col === col ? (ordem.desc ? 'descending' : 'ascending') : undefined} className={cx('whitespace-nowrap px-2.5 py-2 font-semibold', num && 'text-right')}>
      <button type="button" onClick={() => setOrdem((o) => ({ col, desc: o.col === col ? !o.desc : col !== 'nome' }))} className="hover:text-osso">
        {rotulo}{ordem.col === col ? (ordem.desc ? ' ↓' : ' ↑') : ''}
      </button>
    </th>
  )
  return (
    <div className="overflow-x-auto rounded-2xl border border-borda bg-[#0f0f11]">
      <table className="w-full min-w-[36rem] text-sm">
        <thead className="border-b border-white/[.08] text-left text-xs text-osso-2">
          <tr>{cab('nome', 'Item', false)}{grupo === 'todos' && t.grupos && <th scope="col" className="px-2.5 py-2 font-semibold">Tipo</th>}{cols.map((c) => cab(c.id, c.rotulo))}{cab('tier', 'Comunidade')}{cab('votos', 'Votos')}<th scope="col" className="px-2.5 py-2 text-right font-semibold">Seu voto</th></tr>
        </thead>
        <tbody>
          {ord.map((l) => {
            const meu = meus[`${t.slug}::${l.item.id}`]?.tier
            const cor = (tier: Tier | null | undefined) => TIERS.find((x) => x.id === tier)?.cor
            return (
              <tr key={l.item.id} className="border-b border-white/[.05] last:border-b-0 hover:bg-white/[.03]">
                <td className="px-2.5 py-1.5">
                  <button type="button" onClick={() => abrir(l.item.id)} aria-haspopup="dialog" className="flex items-center gap-2.5 text-left font-semibold text-osso hover:underline">
                    <span className="grid size-8 shrink-0 place-items-center"><IconeItem item={l.item} /></span>{l.item.nome}
                  </button>
                </td>
                {grupo === 'todos' && t.grupos && <td className="whitespace-nowrap px-2.5 text-xs text-apagado">{nomeGrupo(l.item.grupo)}</td>}
                {cols.map((c) => (
                  <td key={c.id} className="whitespace-nowrap px-2.5 text-right font-mono tabular-nums text-osso-2">
                    {c.id === 'maos' && l.item.maos ? <Maos n={l.item.maos} /> : (c.id === 'custo' || c.id === 'pontos') && l.item.etiqueta ? <Etiqueta e={l.item.etiqueta} /> : num(l.item.valores?.[c.id])}
                  </td>
                ))}
                <td className="px-2.5 text-right"><span className="titulo text-lg" style={{ color: cor(l.tier) }}>{l.tier ?? '—'}</span></td>
                <td className="px-2.5 text-right font-mono tabular-nums text-apagado">{l.votos}</td>
                <td className="px-2.5 text-right">
                  <button type="button" onClick={() => abrir(l.item.id)} className={cx('min-h-10 min-w-14 rounded-lg border px-2.5 py-1 text-xs font-bold', meu ? 'text-noite' : 'border-white/15 text-osso-2 hover:border-white/30')} style={meu ? { background: cor(meu), borderColor: cor(meu) } : undefined}>{meu ?? 'Votar'}</button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {ord.length === 0 && <p className="p-6 text-center text-sm text-apagado">Nada encontrado.</p>}
    </div>
  )
}

// memo: abrir o painel (setAberto) não redesenha as centenas de peças
const Peca = memo(function Peca({ l, meu, cor, abrir }: { l: LinhaPlacar; meu?: Tier; cor: string; abrir: (id: string) => void }) {
  return (
    // nome acessível = o texto visível (nome, votos, "você: X") + o que só o leitor de tela precisa (tier e a ação)
    <button type="button" onClick={() => abrir(l.item.id)} aria-haspopup="dialog"
      className="group relative flex w-[6.2rem] flex-col items-center gap-1 rounded-xl border border-white/[.08] bg-chao px-1.5 pb-2 pt-2.5 text-center transition-all hover:-translate-y-0.5 hover:border-white/25 sm:w-[6.8rem]"
      style={{ boxShadow: meu ? `0 0 0 1.5px ${cor}` : undefined }}>
      <span className="grid size-10 place-items-center"><IconeItem item={l.item} /></span>
      <span className="line-clamp-2 text-[.78rem] font-bold leading-tight text-osso">{l.item.nome}</span>
      {(l.item.maos || l.item.etiqueta) && (
        <span className="flex items-center gap-1.5 text-osso-2">{l.item.maos && <Maos n={l.item.maos} />}{l.item.etiqueta && <Etiqueta e={l.item.etiqueta} />}</span>
      )}
      {l.item.resumo && l.item.resumo.length > 0 && !l.item.etiqueta && (
        <span className="font-mono text-[.75rem] leading-tight text-osso-2">{l.item.resumo.join(' · ')}</span>
      )}
      <span className="font-mono text-[.75rem] font-extrabold tabular-nums text-apagado">{l.votos} {l.votos === 1 ? 'voto' : 'votos'}</span>
      {meu && <span className="absolute -right-1.5 -top-1.5 rounded-md px-1 font-mono text-[.75rem] font-extrabold text-noite" style={{ background: TIERS.find((x) => x.id === meu)!.cor }}>você: {meu}</span>}
      <span className="sr-only">{l.tier ? `, tier ${l.tier}` : ''}. Votar</span>
    </button>
  )
})

function PainelVoto({ t, l, fechar, avisar, sobDemanda }: { t: Tierlist; l: LinhaPlacar; fechar: () => void; avisar: (texto: string) => void; sobDemanda: boolean }) {
  const conta = useConta()
  const chave = `${t.slug}::${l.item.id}`
  const meu = useLocal((e) => e.tlVotos[chave], undefined)
  const pref = useLocal((e) => e.visibilidade, 'perguntar' as Visibilidade)
  const [anonimo, setAnonimo] = useState(meu ? meu.anonimo : pref !== 'visivel')
  const [lembrar, setLembrar] = useState(true)
  const [entrar, setEntrar] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const maior = Math.max(1, ...TIERS.map((x) => l.porTier[x.id]))

  // quem votou neste item (só logado; modo real busca na hora, só deste item)
  const [nomes, setNomes] = useState<VotoTier[] | null>(null)
  const [erroNomes, setErroNomes] = useState(false)
  const [tentativa, setTentativa] = useState(0)
  useEffect(() => {
    if (!conta || !comunidadeAtiva) return
    let vivo = true
    setErroNomes(false)
    import('@/lib/comunidade/cliente-real')
      .then((r) => r.votantes(t.slug, l.item.id))
      .then((vs) => { if (vivo) setNomes(vs.map((v) => ({ item: v.item, tier: v.tier, usuario: v.usuario, criadoEm: v.criado_em }))) })
      .catch(() => { if (vivo) setErroNomes(true) })
    return () => { vivo = false }
  }, [conta, t.slug, l.item.id, tentativa])

  async function votar(tier: Tier | null, anon = anonimo) {
    if (!conta) return setEntrar(true)
    if (enviando) return
    setErro(null); setEnviando(true)
    const antes = meu
    const primeiraEscolha = pref === 'perguntar' && lembrar && tier
    mudar((e) => {
      const tl = { ...e.tlVotos }; if (tier) tl[chave] = { tier, anonimo: anon }; else delete tl[chave]
      return { ...e, tlVotos: tl, visibilidade: primeiraEscolha ? (anon ? 'anonimo' : 'visivel') : e.visibilidade }
    })
    if (comunidadeAtiva) {
      try {
        const r = await import('@/lib/comunidade/cliente-real')
        await r.votarTier(t.slug, l.item.id, tier, anon)
        if (primeiraEscolha) await r.definirVisibilidade(anon ? 'anonimo' : 'visivel', false)
      } catch (x) {
        mudar((e) => { const tl = { ...e.tlVotos }; if (antes) tl[chave] = antes; else delete tl[chave]; return { ...e, tlVotos: tl } })
        setEnviando(false)
        return setErro((x as Error).message)
      }
    }
    setEnviando(false)
    avisar(tier ? `Voto ${tier} em ${l.item.nome} salvo${anon ? ' (anônimo)' : ''}.` : `Voto em ${l.item.nome} retirado.`)
    if (tier && tier !== antes?.tier) setTimeout(fechar, 350)
  }
  /** mudar anônimo/com nome depois de votar regrava o voto com a nova escolha */
  function escolher(anon: boolean) {
    setAnonimo(anon)
    if (meu && meu.anonimo !== anon) votar(meu.tier, anon)
  }

  // o meu nome entra e sai na hora (o voto acabou de mudar e a busca pode ser de antes)
  const quem = nomes || !comunidadeAtiva ? comVotoLocal(nomes ?? [], { [chave]: meu }, conta?.usuario ?? null, t.slug) : null
  const visiveis = (quem ?? []).filter((v) => v.item === l.item.id && v.usuario)
  const porTier = TIERS.map((x) => ({ ...x, nomes: [...new Set(visiveis.filter((v) => v.tier === x.id).map((v) => v.usuario!))] })).filter((x) => x.nomes.length)
  const anonimos = Math.max(0, l.votos - visiveis.length)

  return (
    <div className="p-4 sm:p-7">
      <div className="flex items-center gap-3.5 pr-10">
        <span className="grid size-14 shrink-0 place-items-center rounded-xl border border-white/10 bg-chao"><IconeItem item={l.item} tamanho={52} /></span>
        <div className="min-w-0">
          <p className="hud text-[.75rem] text-apagado">{t.titulo}</p>
          <h2 className="truncate text-xl font-black tracking-tight">{l.item.nome}</h2>
          <p className="text-sm text-osso-2">{l.tier ? <>A comunidade diz <b style={{ color: TIERS.find((x) => x.id === l.tier)!.cor }}>{l.tier}</b> · {l.votos} votos</> : 'Ninguém votou ainda. Seja o primeiro.'}</p>
        </div>
      </div>

      <h3 className="hud mt-5 text-[.75rem] text-osso-2">{meu ? 'Seu voto (pode mudar quando quiser)' : 'Seu voto'}</h3>
      <div className="mt-2.5 grid grid-cols-6 gap-1.5" aria-busy={enviando}>
        {TIERS.map((x) => (
          <button key={x.id} type="button" onClick={() => votar(x.id)} aria-pressed={meu?.tier === x.id} disabled={enviando}
            className={cx('titulo grid h-14 place-items-center rounded-xl border-2 text-2xl transition-transform hover:-translate-y-0.5 active:scale-90 disabled:opacity-60 sm:h-14', meu?.tier === x.id ? 'text-noite' : 'bg-transparent')}
            style={{ borderColor: x.cor, color: meu?.tier === x.id ? undefined : x.cor, background: meu?.tier === x.id ? x.cor : undefined }}>{x.id}</button>
        ))}
      </div>
      {enviando && <p className="mt-2 text-xs text-apagado">Salvando…</p>}
      {meu && <button type="button" onClick={() => votar(null)} disabled={enviando} className="mt-2 inline-flex min-h-11 items-center px-1 text-sm font-semibold text-apagado hover:text-sangue">Tirar meu voto</button>}
      {erro && <p role="alert" className="mt-2 text-sm text-sangue">{erro}</p>}

      <fieldset className="mt-5">
        <legend className="hud text-[.75rem] text-osso-2">Como seu voto aparece</legend>
        <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-xl bg-white/[.04] p-1">
          {[[true, 'Votar anônimo', 'só conta no placar'], [false, 'Mostrar meu nome', 'aparece em "quem votou"']].map(([v, r, d]) => (
            <label key={String(v)} className={cx('min-h-11 cursor-pointer rounded-lg px-3 py-2 text-center transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-alerta', anonimo === v ? 'bg-chao-2 text-osso shadow' : 'text-osso-2 hover:text-osso')}>
              <input type="radio" name="visibilidade" className="sr-only" checked={anonimo === v} onChange={() => escolher(v as boolean)} disabled={enviando} />
              <span className="block text-sm font-bold">{r as string}</span><span className="block text-[.75rem] text-apagado">{d as string}</span>
            </label>
          ))}
        </div>
        {pref === 'perguntar' ? (
          <label className="mt-2.5 flex min-h-11 items-center gap-2 text-sm text-osso-2"><input type="checkbox" checked={lembrar} onChange={(e) => setLembrar(e.target.checked)} className="size-5 accent-[var(--color-alerta)]" />Usar essa escolha nos próximos votos (muda no seu perfil)</label>
        ) : (
          <p className="mt-2.5 text-xs text-apagado">Padrão: {pref === 'anonimo' ? 'sempre anônimo' : 'sempre com nome'}. {conta && <Link href={`/comunidade/u/${conta.usuario}#votos`} className="font-semibold text-alerta hover:underline">Mudar no perfil</Link>}</p>
        )}
      </fieldset>

      <h3 className="hud mt-6 text-[.75rem] text-osso-2">Como a comunidade votou</h3>
      {/* distribuição dos votos */}
      <ul className="mt-2.5 grid grid-cols-6 items-end gap-1.5">
        {TIERS.map((x) => (
          <li key={x.id} className="flex flex-col items-center gap-1">
            <span className="font-mono text-[.75rem] font-bold tabular-nums text-apagado"><span className="sr-only">{x.id}: </span>{l.porTier[x.id]}<span className="sr-only"> {l.porTier[x.id] === 1 ? 'voto' : 'votos'}</span></span>
            <span aria-hidden className="w-full rounded-t-sm" style={{ height: `${6 + (l.porTier[x.id] / maior) * 46}px`, background: x.cor, opacity: l.tier === x.id ? 1 : 0.45 }} />
          </li>
        ))}
      </ul>

      {sobDemanda ? <FichaSobDemanda slug={t.slug} item={l.item} /> : <FichaItem item={l.item} />}

      <h3 className="hud mt-7 text-[.75rem] text-osso-2">Quem votou</h3>
      {!conta ? (
        <button type="button" onClick={() => setEntrar(true)} className="mt-2.5 w-full rounded-xl border border-dashed border-white/15 p-4 text-sm text-osso-2 hover:border-white/30">Entre para ver quem votou em cada tier.</button>
      ) : erroNomes ? (
        <p className="mt-2.5 text-sm text-apagado">Não deu para carregar. <button type="button" onClick={() => setTentativa((n) => n + 1)} className="inline-flex min-h-11 items-center font-semibold text-alerta hover:underline">Tentar de novo</button></p>
      ) : quem == null ? (
        <p className="mt-2.5 text-sm text-apagado">Carregando…</p>
      ) : (
        <div className="mt-2.5 grid gap-2">
          {porTier.map((x) => (
            <div key={x.id} className="flex items-start gap-2.5">
              <span className="titulo w-8 shrink-0 text-center text-lg" style={{ color: x.cor }}>{x.id}</span>
              <p className="flex flex-wrap gap-1.5">{x.nomes.map((n) => <Link key={n} href={`/comunidade/u/${n}`} className="inline-flex min-h-9 items-center rounded-full bg-white/[.06] px-3 text-xs font-semibold text-osso-2 hover:bg-white/10 hover:text-osso">{n}</Link>)}</p>
            </div>
          ))}
          {anonimos > 0 && <p className="text-xs text-apagado">+ {anonimos} {anonimos === 1 ? 'voto anônimo' : 'votos anônimos'}</p>}
          {porTier.length === 0 && anonimos === 0 && <p className="text-sm text-apagado">Ninguém votou ainda.</p>}
        </div>
      )}
      {entrar && <EntrarModal fechar={() => setEntrar(false)} motivo="Para votar e ver quem votou, entre ou crie sua conta." />}
    </div>
  )
}

// fichas de cada lista: um pedido por lista, guardado enquanto a página estiver aberta
const fichas = new Map<string, Promise<Record<string, FichaTier>>>()
function pedirFichas(slug: string) {
  let p = fichas.get(slug)
  if (!p) {
    p = fetch(`/comunidade/tierlists/${slug}/ficha`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
    p.catch(() => fichas.delete(slug)) // falhou: a próxima abertura tenta de novo
    fichas.set(slug, p)
  }
  return p
}

/** a ficha vem só quando o painel abre (tira ~60 KB do HTML da lista de armas) */
function FichaSobDemanda({ slug, item }: { slug: string; item: ItemTier }) {
  const [todas, setTodas] = useState<Record<string, FichaTier> | null | 'erro'>(null)
  useEffect(() => {
    let vivo = true
    pedirFichas(slug).then((f) => vivo && setTodas(f), () => vivo && setTodas('erro'))
    return () => { vivo = false }
  }, [slug])
  if (todas === 'erro') return <p className="mt-4 text-sm text-apagado">Não deu para carregar a ficha do item agora.</p>
  if (!todas) return <div aria-hidden className="mt-4 h-24 animate-pulse rounded-xl border border-white/[.07] bg-white/[.02]" />
  return <FichaItem item={{ ...item, ...todas[item.id] }} />
}

/** o que o jogo diz do item: descrição, números, traços que vêm junto e receitas */
function FichaItem({ item }: { item: ItemTier }) {
  if (!item.ficha?.length && !item.texto) return null
  return (
    <div className="mt-4 grid gap-3 rounded-xl border border-white/[.07] bg-white/[.02] p-3.5">
      {item.texto && <p className="whitespace-pre-line text-sm leading-relaxed text-osso-2">{item.texto}</p>}
      {item.ficha && item.ficha.length > 0 && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
          {item.ficha.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-apagado">{k}</dt>
              <dd className="font-semibold text-osso">{k === 'Mãos' && item.maos ? <span className="inline-flex items-center gap-1.5"><Maos n={item.maos} />{v}</span> : v}</dd>
            </div>
          ))}
        </dl>
      )}
      {item.tracos && item.tracos.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Traços que vêm junto">
          {item.tracos.map((x) => (
            <li key={x.nome} className="inline-flex items-center gap-1.5 rounded-lg bg-white/[.05] py-1 pl-1 pr-2.5 text-xs font-semibold text-osso-2">
              {x.icone && <Jogo nome={`itens/${x.icone}`} tamanho={18} alt="" />}{x.nome}
            </li>
          ))}
        </ul>
      )}
      {item.lista && item.lista.length > 0 && (
        <details className="text-sm">
          <summary className="cursor-pointer font-semibold text-osso-2 hover:text-osso">Receitas que já começa sabendo ({item.lista.length} com nome no jogo)</summary>
          <p className="mt-1.5 text-xs leading-relaxed text-apagado">{item.lista.join(' · ')}</p>
        </details>
      )}
    </div>
  )
}
