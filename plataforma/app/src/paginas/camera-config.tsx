/** Catálogo de configurações dos vídeos 3D: cada ponto a especificar, trabalhar e definir. */
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../auth'
import { Vazio } from '../componentes/ui'
import { prefetchNotas, useAcoesCatalogo, useNotas } from '../dados'
import type { ItemCatalogo } from '../tipos'
import { SITUACOES, pontosDoCatalogo, type Ponto, type Situacao } from '../videoPontos'

const COR: Record<Situacao, string> = {
  'a definir': 'var(--color-sangue)', 'a confirmar': 'var(--color-alerta)', 'em trabalho': 'var(--color-alerta)',
  conferir: 'var(--color-osso)', definido: 'var(--color-vivo)',
}
const EXPLICA: Record<Situacao, string> = {
  'a definir': 'sem definição ainda', 'a confirmar': 'há um texto, falta o seu ok', 'em trabalho': 'há anotação aberta para o Claude',
  conferir: 'o texto mudou: confira', definido: 'aprovado',
}
const chip = (ativo: boolean) => `rounded-full border px-3 py-1 text-xs font-semibold ${ativo ? 'border-osso bg-osso text-noite' : 'border-borda text-osso-2 hover:border-osso-2'}`
const sem = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

function Marca({ s }: { s: Situacao }) {
  return (
    <span className="hud inline-flex items-center gap-1.5 whitespace-nowrap text-osso-2" title={EXPLICA[s]}>
      <span className="size-2 rounded-full" style={{ background: COR[s] }} />{s}
    </span>
  )
}

export function ConfiguracoesVideo({ itens }: { itens: ItemCatalogo[] }) {
  const pontos = useMemo(() => pontosDoCatalogo(itens), [itens])
  // filtros e ponto aberto ficam no endereço: voltar à aba (ou recarregar) devolve a mesma vista
  const [q, setQ] = useSearchParams()
  const area = q.get('area')
  const situacao = q.get('sit') as Situacao | null
  const aberto = q.get('ponto')
  const [busca, setBuscaBruta] = useState(() => q.get('q') ?? '')
  const buscaAdiada = useDeferredValue(busca)
  const mudar = (k: string, v: string | null) => setQ((a) => { const n = new URLSearchParams(a); if (v) n.set(k, v); else n.delete(k); return n }, { replace: true })
  const setArea = (v: string | null) => mudar('area', v)
  const setSituacao = (v: Situacao | null) => mudar('sit', v)
  const setAberto = (v: string | null) => mudar('ponto', v)
  const setBusca = (v: string) => { setBuscaBruta(v); mudar('q', v || null) }
  const textos = useMemo(() => new Map(pontos.map((p) => [p.item.id, sem(`${p.nome} ${p.pergunta} ${p.definicao}`)])), [pontos])
  const lista = useMemo(() => {
    const b = sem(buscaAdiada)
    return pontos.filter((p) => (!area || p.area === area) && (!situacao || p.situacao === situacao) && (!b || textos.get(p.item.id)!.includes(b)))
  }, [pontos, area, situacao, buscaAdiada, textos])
  const ponto = pontos.find((p) => p.item.id === aberto) ?? null
  const areas = useMemo(() => [...new Set(pontos.map((p) => p.area))], [pontos])   // já vêm ordenados por área
  // passar o mouse num ponto já traz as anotações dele: abrir fica sem espera
  const qc = useQueryClient()
  const espera = useRef(0)
  const antecipar = (id: string) => { clearTimeout(espera.current); espera.current = window.setTimeout(() => prefetchNotas(qc, id), 120) }
  // J/K (ou ↓/↑) andam pelos pontos da lista na ordem da tela; pendente = pula os já definidos
  const posicao = useMemo(() => new Map(pontos.map((p, i) => [p.item.id, i])), [pontos])
  const vizinho = (d: 1 | -1, pendente = false) => {
    const aqui = aberto ? posicao.get(aberto) ?? -1 : -1
    const cands = (d === 1 ? lista : [...lista].reverse()).filter((p) => !pendente || p.situacao !== 'definido')
    return cands.find((p) => (d === 1 ? posicao.get(p.item.id)! > aqui : aqui < 0 || posicao.get(p.item.id)! < aqui)) ?? null
  }
  const ir = (d: 1 | -1, pendente = false) => {
    const v = vizinho(d, pendente)
    if (!v) return
    setAberto(v.item.id)
    prefetchNotas(qc, v.item.id)
    document.querySelector(`[data-ponto="${CSS.escape(v.item.id)}"]`)?.scrollIntoView({ block: 'nearest' })
  }
  const irRef = useRef(ir)
  irRef.current = ir
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      const alvo = e.target as HTMLElement | null
      if (e.ctrlKey || e.metaKey || e.altKey || alvo?.closest('input, textarea, select, [contenteditable="true"]')) return
      if (e.key === 'Escape') { setAberto(null); return }
      const d = e.key === 'j' || e.key === 'J' || e.key === 'ArrowDown' ? 1 : e.key === 'k' || e.key === 'K' || e.key === 'ArrowUp' ? -1 : 0
      if (!d) return
      e.preventDefault()
      irRef.current(d, e.shiftKey)
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [])   // eslint-disable-line react-hooks/exhaustive-deps
  if (!pontos.length) return <Vazio>Os pontos entram na Central na próxima sincronização do catálogo.</Vazio>

  const linhaArea = (nome: string | null) => {
    const meus = pontos.filter((p) => !nome || p.area === nome)
    const ok = meus.filter((p) => p.situacao === 'definido').length
    return (
      <button key={nome ?? 'tudo'} onClick={() => setArea(nome)} aria-pressed={area === nome}
        className={`shrink-0 rounded-md border px-3 py-2 text-left text-sm lg:w-full ${area === nome ? 'border-osso bg-osso/10' : 'border-borda hover:border-osso-2'}`}>
        <span className="flex items-baseline justify-between gap-3"><b>{nome ?? 'Tudo'}</b><span className="hud text-apagado">{ok}/{meus.length}</span></span>
        <span className="mt-1 block h-1 overflow-hidden rounded bg-borda"><span className="block h-full" style={{ width: `${(ok / meus.length) * 100}%`, background: COR.definido }} /></span>
      </button>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        <button className={chip(!situacao)} aria-pressed={!situacao} onClick={() => setSituacao(null)}>Todos {pontos.length}</button>
        {SITUACOES.map((s) => {
          const n = pontos.filter((p) => p.situacao === s).length
          return n > 0 && <button key={s} className={chip(situacao === s)} aria-pressed={situacao === s} title={EXPLICA[s]} onClick={() => setSituacao(situacao === s ? null : s)}>{s} {n}</button>
        })}
        <input value={busca} onChange={(e) => setBusca(e.target.value)} type="search" placeholder="Buscar ponto…" aria-label="Buscar ponto"
          className="ml-auto w-56 rounded-md border border-borda bg-noite px-2.5 py-1.5 text-sm focus:border-osso-2 focus:outline-none" />
      </div>
      <div className="grid gap-4 lg:grid-cols-[200px_minmax(0,1fr)]">
        <nav aria-label="Áreas" className="flex gap-1.5 overflow-x-auto lg:flex-col">{[null, ...areas].map(linhaArea)}</nav>
        <div className={`grid items-start gap-4 ${ponto ? 'xl:grid-cols-[minmax(0,1fr)_380px]' : ''}`}>
          <div className="space-y-6">
            {areas.filter((a) => lista.some((p) => p.area === a)).map((a) => (
              <section key={a}>
                <h2 className="titulo mb-2 text-xl">{a}</h2>
                <ul className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-2">
                  {lista.filter((p) => p.area === a).map((p) => (
                    <li key={p.item.id} data-ponto={p.item.id} className="min-w-0">
                      <button onClick={() => setAberto(p.item.id)} aria-pressed={aberto === p.item.id}
                        onPointerEnter={() => antecipar(p.item.id)} onPointerLeave={() => clearTimeout(espera.current)}
                        className={`flex h-full w-full flex-col gap-1.5 rounded-lg border bg-chao p-3 text-left ${aberto === p.item.id ? 'border-osso' : 'border-borda hover:border-osso-2'}`}>
                        <Marca s={p.situacao} />
                        <b className="leading-tight">{p.nome}</b>
                        <span className="text-xs text-apagado">{p.pergunta}</span>
                        <span className={`line-clamp-3 text-sm ${p.definicao ? 'text-osso-2' : 'italic text-apagado'}`}>{p.definicao || 'A definir'}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            {!lista.length && <Vazio>Nenhum ponto com esse filtro.</Vazio>}
          </div>
          {ponto && <Detalhe key={ponto.item.id} ponto={ponto} onFechar={() => setAberto(null)} onProximo={() => ir(1, true)} temProximo={!!vizinho(1, true)} />}
        </div>
      </div>
    </div>
  )
}

function Detalhe({ ponto, onFechar, onProximo, temProximo }: { ponto: Ponto; onFechar: () => void; onProximo: () => void; temProximo: boolean }) {
  const { membro } = useAuth()
  const { data: notas = [] } = useNotas(ponto.item.id)
  const acoes = useAcoesCatalogo(membro?.id ?? 0)
  const [texto, setTexto] = useState('')
  const erro = acoes.anotar.error ?? acoes.aprovar.error ?? acoes.resolver.error
  const ocupado = acoes.anotar.isPending || acoes.aprovar.isPending
  const podeDefinir = !!ponto.definicao && !!membro && !ocupado && ponto.situacao !== 'definido'
  // definido → já abre o próximo pendente (como o Shift+A do Catálogo)
  const definir = () => { if (podeDefinir) acoes.aprovar.mutate(ponto.item, { onSuccess: onProximo }) }
  const definirRef = useRef(definir)
  definirRef.current = definir
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      const alvo = e.target as HTMLElement | null
      if (e.key !== 'A' || !e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || alvo?.closest('input, textarea, select, [contenteditable="true"]')) return
      e.preventDefault()
      definirRef.current()
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [])
  const enviar = () => {
    if (!texto.trim() || !membro || ocupado) return
    acoes.anotar.mutate({ item: ponto.item, nota: texto, tempo: null }, { onSuccess: () => setTexto('') })
  }
  return (
    <aside aria-label={ponto.nome} className="fixed inset-x-0 bottom-0 z-20 max-h-[80vh] overflow-y-auto border-t border-borda bg-noite p-4 shadow-2xl xl:sticky xl:inset-auto xl:top-4 xl:rounded-lg xl:border">
      <div className="mb-2 flex items-start justify-between gap-3">
        <div><Marca s={ponto.situacao} /><h3 className="text-lg font-semibold leading-tight">{ponto.nome}</h3></div>
        <button onClick={onFechar} className="text-sm text-osso-2 hover:text-osso">Fechar</button>
      </div>
      <p className="mb-2 text-sm text-apagado">{ponto.pergunta}</p>
      <p className={`mb-4 rounded-md border border-borda bg-chao p-3 text-sm ${ponto.definicao ? '' : 'italic text-apagado'}`}>{ponto.definicao || 'Ainda sem definição.'}</p>

      <label className="mb-1 block text-xs font-semibold text-osso-2" htmlFor="definir">{ponto.definicao ? 'O que mudar' : 'Como deve ser'}</label>
      <textarea id="definir" value={texto} onChange={(e) => setTexto(e.target.value)} rows={3}
        onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) enviar() }}
        placeholder="Escreva a definição ou o ajuste (Ctrl+Enter envia)"
        className="w-full rounded-md border border-borda bg-noite p-2 text-sm focus:border-osso-2 focus:outline-none" />
      <div className="mt-2 flex flex-wrap gap-2">
        <button onClick={enviar} disabled={!texto.trim() || !membro || ocupado} className="rounded-md border border-borda px-3 py-1.5 text-sm font-semibold hover:border-osso-2 disabled:opacity-40">Enviar</button>
        <button onClick={definir} disabled={!podeDefinir} title="Shift+A · marca e abre o próximo pendente"
          className="rounded-md bg-osso px-3 py-1.5 text-sm font-semibold text-noite hover:bg-osso-2 disabled:opacity-40">Marcar como definido</button>
        {temProximo && <button onClick={onProximo} title="Próximo pendente (Shift+J) · J/K andam por todos" className="ml-auto rounded-md border border-borda px-3 py-1.5 text-sm text-osso-2 hover:border-osso-2">Próximo pendente ↓</button>}
      </div>
      {erro && <p className="mt-2 text-sm text-sangue">{erro.message}</p>}

      {notas.length > 0 && (
        <ul className="mt-4 divide-y divide-borda border-t border-borda text-sm">
          {notas.map((n) => (
            <li key={n.id} className="py-2">
              <p className={n.resolvida ? 'text-apagado line-through' : ''}>{n.nota}</p>
              <p className="hud flex gap-3 text-apagado">
                <span>{n.autor_nome} · {new Date(n.criado_em).toLocaleDateString('pt-BR')}</span>
                <button className="underline hover:text-osso" onClick={() => acoes.resolver.mutate({ id: n.id, resolvida: !n.resolvida, itemId: ponto.item.id })}>{n.resolvida ? 'reabrir' : 'resolver'}</button>
              </p>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}
