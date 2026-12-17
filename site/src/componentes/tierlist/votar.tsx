'use client'
// Tela de voto das listas grandes: primeiro o tipo (cartões), depois os itens daquele tipo em linhas; a busca acha em
// qualquer tipo. Nunca despeja a lista inteira de uma vez. Tocar no item abre o painel de voto (quadro.tsx).
import { memo, useRef } from 'react'
import { filtrar, porTipo, type LinhaPlacar, type StatusVoto } from '@/lib/tierlist/placar'
import { TIERS, type Tier, type Tierlist } from '@/lib/tierlist/tipos'
import { cx } from '@/lib/util'
import { Busca, Seta } from '../icones'
import { Etiqueta, IconeItem, Maos } from './item'

/** até aqui a lista cabe na tela separada por tipo; acima disso, a pessoa escolhe o tipo antes */
const CABE_TUDO = 40

interface Props {
  t: Tierlist; linhas: LinhaPlacar[]; meus: Record<string, { tier: Tier } | undefined>; logado: boolean
  grupo: string; setGrupo: (g: string) => void
  busca: string; setBusca: (q: string) => void
  status: StatusVoto; setStatus: (s: StatusVoto) => void
  abrir: (id: string) => void
}

export function TelaVoto({ t, linhas, meus, logado, grupo, setGrupo, busca, setBusca, status, setStatus, abrir }: Props) {
  const topo = useRef<HTMLDivElement>(null)
  const meuTier = (id: string) => meus[`${t.slug}::${id}`]?.tier
  const votei = (id: string) => Boolean(meuTier(id))
  const nVotei = linhas.filter((l) => votei(l.item.id)).length
  const grupos = t.grupos ?? []

  // sem conta e sem voto guardado, o filtro "já votei" não tem o que mostrar
  const comStatus = logado || nVotei > 0
  const filtro = comStatus ? status : 'todos'
  const escolhendo = grupos.length > 1 && linhas.length > CABE_TUDO && grupo === 'todos' && !busca.trim() && filtro !== 'votei'
  const achados = filtrar(linhas, { busca, status: filtro }, votei)
  const visiveis = filtrar(achados, { grupo })
  const blocos = porTipo(visiveis, grupos)

  function irPara(g: string) {
    setGrupo(g)
    // o cartão tocado sai da tela: sobe para o começo da lista
    requestAnimationFrame(() => { topo.current?.scrollIntoView({ block: 'start' }); topo.current?.focus({ preventScroll: true }) })
  }

  return (
    <div ref={topo} tabIndex={-1} className="grid scroll-mt-24 grid-cols-[minmax(0,1fr)] gap-3 outline-none">
      <div className="relative">
        <Busca className="pointer-events-none absolute left-3.5 top-1/2 size-[1.1rem] -translate-y-1/2 text-apagado" />
        <input type="search" enterKeyHint="search" value={busca} onChange={(e) => { setBusca(e.target.value); setGrupo('todos') }} placeholder={`Buscar entre ${linhas.length} itens`} aria-label="Buscar item" className="campo !min-h-12 !pl-10" />
      </div>

      {comStatus && (
        <div role="group" aria-label="Seu voto" className="flex flex-wrap gap-1.5">
          {([['todos', 'Todos', linhas.length], ['falta', 'Falta votar', linhas.length - nVotei], ['votei', 'Já votei', nVotei]] as const).map(([id, rotulo, n]) => (
            <Chip key={id} ativo={status === id} onClick={() => setStatus(id)} rotulo={rotulo} n={n} />
          ))}
        </div>
      )}

      {escolhendo ? (
        <>
          <h2 className="hud mt-1 text-osso-2">Escolha o tipo</h2>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {porTipo(linhas, grupos).filter((g) => g.id).map((g) => {
              const feitos = g.itens.filter((l) => votei(l.item.id)).length
              return (
                <li key={g.id}>
                  <button type="button" onClick={() => irPara(g.id)} className="group flex size-full flex-col gap-3 rounded-2xl border border-borda bg-chao p-3.5 text-left transition-colors hover:border-alerta/50 hover:bg-chao-2">
                    <span aria-hidden className="flex h-10 items-center gap-1.5 overflow-hidden">
                      {g.itens.filter((l) => l.item.icone).slice(0, 3).map((l) => <span key={l.item.id} className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/[.04]"><IconeItem item={l.item} /></span>)}
                    </span>
                    <span className="flex items-end justify-between gap-2">
                      <span>
                        <span className="block font-extrabold leading-tight text-osso">{g.nome}</span>
                        <span className="mt-0.5 block text-xs text-apagado">{filtro === 'falta' ? `faltam ${g.itens.length - feitos} de ${g.itens.length}` : `${g.itens.length} itens${feitos ? ` · você votou em ${feitos}` : ''}`}</span>
                      </span>
                      <Seta className="size-4 shrink-0 text-apagado group-hover:text-alerta" />
                    </span>
                    {nVotei > 0 && <span aria-hidden className="h-1 overflow-hidden rounded-full bg-white/[.07]"><span className="block h-full rounded-full bg-vivo" style={{ width: `${(feitos / g.itens.length) * 100}%` }} /></span>}
                  </button>
                </li>
              )
            })}
          </ul>
        </>
      ) : (
        <>
          {grupos.length > 1 && (
            <div role="group" aria-label="Tipo" className="trilho flex gap-1.5 overflow-x-auto py-1 sm:flex-wrap">
              <Chip ativo={grupo === 'todos'} onClick={() => irPara('todos')} rotulo={linhas.length > CABE_TUDO && !busca.trim() && filtro !== 'votei' ? '← Tipos' : 'Todos'} />
              {grupos.map((g) => {
                const n = achados.filter((l) => l.item.grupo === g.id).length
                // na busca, só os tipos que têm o que foi digitado
                return n || grupo === g.id || !busca.trim() ? <Chip key={g.id} ativo={grupo === g.id} onClick={() => setGrupo(g.id)} rotulo={g.nome} n={n} /> : null
              })}
            </div>
          )}
          {busca.trim() && <p role="status" className="text-sm text-osso-2">{visiveis.length} {visiveis.length === 1 ? 'item encontrado' : 'itens encontrados'}</p>}
          {blocos.map((g) => (
            <section key={g.id} aria-label={g.nome || t.titulo}>
              {g.nome && (
                <h2 className="mb-2 flex items-center gap-3 text-sm font-extrabold uppercase tracking-wide text-osso">
                  {g.nome} <span className="font-mono text-xs text-apagado">{g.itens.length}</span><span aria-hidden className="h-px flex-1 bg-white/10" />
                </h2>
              )}
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {g.itens.map((l) => <li key={l.item.id}><Linha l={l} meu={meuTier(l.item.id)} abrir={abrir} /></li>)}
              </ul>
            </section>
          ))}
          {!visiveis.length && (
            <p className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-apagado">
              {busca.trim() ? 'Nada com esse nome. Tente outra palavra.' : filtro === 'votei' ? 'Você ainda não votou em nada aqui.' : 'Você já votou em tudo daqui.'}
            </p>
          )}
        </>
      )}
    </div>
  )
}

function Chip({ ativo, onClick, rotulo, n }: { ativo: boolean; onClick: () => void; rotulo: string; n?: number }) {
  return (
    <button type="button" aria-pressed={ativo} onClick={onClick}
      className={cx('min-h-11 shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors sm:min-h-9', ativo ? 'border-alerta/60 bg-alerta/10 text-osso' : 'border-white/10 text-osso-2 hover:border-white/25 hover:text-osso')}>
      {rotulo}{n != null && <span className="ml-1.5 font-mono text-xs text-apagado">{n}</span>}
    </button>
  )
}

const cor = (tier: Tier) => TIERS.find((x) => x.id === tier)!.cor

// memo: abrir o painel não redesenha as linhas
const Linha = memo(function Linha({ l, meu, abrir }: { l: LinhaPlacar; meu?: Tier; abrir: (id: string) => void }) {
  return (
    <button type="button" onClick={() => abrir(l.item.id)} aria-haspopup="dialog"
      className="flex size-full min-h-[4.5rem] items-center gap-3 rounded-xl border border-white/[.08] bg-chao p-2.5 text-left transition-colors hover:border-white/25 hover:bg-chao-2">
      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white/[.04]"><IconeItem item={l.item} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold leading-tight text-osso">{l.item.nome}</span>
        <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[.75rem] text-osso-2">
          {l.item.maos && <Maos n={l.item.maos} />}
          {l.item.etiqueta ? <Etiqueta e={l.item.etiqueta} /> : l.item.resumo && l.item.resumo.length > 0 && <span>{l.item.resumo.join(' · ')}</span>}
        </span>
        <span className="mt-0.5 block text-[.75rem] text-apagado">{l.votos} {l.votos === 1 ? 'voto' : 'votos'}{l.tier && <> · comunidade: <b style={{ color: cor(l.tier) }}>{l.tier}</b></>}</span>
      </span>
      {meu
        ? <span className="shrink-0 rounded-lg px-2 py-1.5 text-center font-mono text-[.75rem] font-extrabold text-noite" style={{ background: cor(meu) }}>você: {meu}</span>
        : <span className="shrink-0 rounded-lg border border-white/15 px-2.5 py-1.5 text-xs font-bold text-osso-2">Votar</span>}
    </button>
  )
})
