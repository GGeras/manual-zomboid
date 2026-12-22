import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { useAuth } from '../auth'
import { Carregando, Erro, Vazio } from '../componentes/ui'
import {
  LEITURA, SINAL, TAGS_REGRA, custoVideo, estadoNota, lerTagRegra, useAcoesRegras, useMapaRegras, useNotasRegras,
  type Doc, type Leitura, type NotaRegra, type Sinal,
} from '../regras'
import { semAcento } from '../sandbox/catalogo'
import { ESCOPOS, ESPACOS, useEspaco, vale, type EspacoId } from '../espacos'

// Aba Regras: mapa mental das regras, processos e ferramentas do projeto (sempre a main), custo em tokens,
// sinais de ruído/automação e notas do Jose, como no catálogo. Doc: plataforma/regras.md.

const mil = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace('.', ',')} mil` : String(n))
const chip = (on: boolean) => `rounded-md border px-2 py-0.5 text-xs font-semibold ${on ? 'border-osso bg-osso text-noite' : 'border-borda text-osso-2 hover:border-osso-2'}`
const nomeCurto = (id: string) => id.split('/').pop()!.replace(/\.(md|py|bat)$/, '')
const todosSinais = (d: Doc) => [...d.sinais, ...d.secoes.flatMap((s) => s.sinais)]

export function Regras() {
  const { membro } = useAuth()
  const mapa = useMapaRegras()
  const notasQ = useNotasRegras()
  const [params, setParams] = useSearchParams()
  const sel = params.get('doc')
  const [vista, setVista] = useState<'mapa' | 'lista'>('mapa')
  const [filtro, setFiltro] = useState<Sinal['tipo'] | 'nota' | null>(null)
  const [busca, setBusca] = useState('')
  // "vale para": abre no espaço ativo; trocar o espaço na barra acompanha
  const atual = useEspaco()
  const [para, setPara] = useState<EspacoId | null>(atual)
  useEffect(() => setPara(atual), [atual])

  const docs = mapa.data?.docs ?? []
  const notas = notasQ.data ?? []
  const hash = useMemo(() => {
    const m = new Map<string, string>()
    for (const d of docs) for (const s of d.secoes) m.set(s.id, s.hash)
    return (alvo: string) => m.get(alvo)
  }, [docs])
  const abertasPorDoc = useMemo(() => {
    const m = new Map<string, number>()
    for (const n of notas) if (!n.resolvida) { const d = n.alvo.split('#')[0]; m.set(d, (m.get(d) ?? 0) + 1) }
    return m
  }, [notas])
  const passa = (d: Doc) => (!para || vale(d.escopo, para) || d.secoes.some((s) => vale(s.escopo, para)))
    && (!filtro || (filtro === 'nota' ? abertasPorDoc.has(d.id) : todosSinais(d).some((s) => s.tipo === filtro)))
    && (!busca || semAcento(`${d.id} ${d.titulo} ${d.secoes.map((s) => s.titulo).join(' ')}`).includes(semAcento(busca)))
  const visiveis = useMemo(() => new Set(docs.filter(passa).map((d) => d.id)), [docs, para, filtro, busca, abertasPorDoc])
  const doc = docs.find((d) => d.id === sel) ?? null
  const abrir = (id: string | null) => setParams((p) => { const n = new URLSearchParams(p); if (id) n.set('doc', id); else n.delete('doc'); return n }, { replace: true })

  if (mapa.isLoading) return <Carregando />
  if (mapa.error) return <Erro erro={mapa.error} />
  const m = mapa.data!
  const conta = (t: Sinal['tipo']) => docs.filter((d) => todosSinais(d).some((s) => s.tipo === t)).length
  const caros = [...docs].filter((d) => custoVideo(d) > 0).sort((a, b) => b.tokens - a.tokens).slice(0, 10)

  return (
    <div className="grid gap-3 lg:h-[calc(var(--area)-2.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(360px,42%)]">
      <h1 className="sr-only">Regras</h1>
      <section className="flex min-h-0 flex-col gap-3">
        {/* custo e filtros */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Cartao titulo="Toda sessão" valor={`~${mil(m.custo.sessao)}`} dica="tokens lidos ao começar (CLAUDE.md, README.md, COLABORACAO.md)" />
          <Cartao titulo="Todo vídeo" valor={`~${mil(m.custo.video)}`} dica="sessão + docs que o CLAUDE.md manda ler para vídeo" />
          <Cartao titulo="Docs e ferramentas" valor={String(docs.length)} dica={`gerado da ${m.gerado_de}`} />
          <Cartao titulo="Notas abertas" valor={notasQ.data === null ? '—' : String(notas.filter((n) => !n.resolvida).length)}
            dica={notasQ.data === null ? 'banco ainda sem a tabela' : 'o Claude lê no início da sessão'} />
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Vale para">
          <span className="hud mr-1 text-apagado">vale para</span>
          {ESPACOS.map((e) => (
            <button key={e.id} className={chip(para === e.id)} aria-pressed={para === e.id} onClick={() => setPara(e.id)}>
              {e.curto} {docs.filter((d) => vale(d.escopo, e.id)).length}
            </button>
          ))}
          <button className={chip(para === null)} aria-pressed={para === null} onClick={() => setPara(null)}>Todas {docs.length}</button>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button className={chip(vista === 'mapa')} onClick={() => setVista('mapa')}>Mapa</button>
          <button className={chip(vista === 'lista')} onClick={() => setVista('lista')}>Lista</button>
          <span className="mx-1 h-4 w-px bg-borda" />
          {(Object.keys(SINAL) as Sinal['tipo'][]).map((t) => (
            <button key={t} className={chip(filtro === t)} onClick={() => setFiltro(filtro === t ? null : t)}>
              <span className="mr-1 inline-block size-2 rounded-full" style={{ background: SINAL[t].cor }} />{SINAL[t].nome} {conta(t)}
            </button>
          ))}
          <button className={chip(filtro === 'nota')} onClick={() => setFiltro(filtro === 'nota' ? null : 'nota')}>Com nota {abertasPorDoc.size}</button>
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar regra…" aria-label="Buscar regra"
            className="ml-auto w-44 rounded-md border border-borda bg-noite px-2 py-1 text-xs" />
        </div>
        {notasQ.data === null && (
          <p className="rounded-md border border-alerta/60 px-3 py-2 text-xs text-alerta">
            Notas desligadas: falta criar a tabela no banco (Supabase › SQL Editor › colar <code>plataforma/supabase/migrations/20261211150000_regras_notas.sql</code>).
          </p>
        )}
        <div className="min-h-[520px] flex-1 overflow-hidden rounded-lg border border-borda">
          {vista === 'mapa'
            ? <MapaMental docs={docs} visiveis={visiveis} sel={sel} notas={abertasPorDoc} abrir={abrir} />
            : <Lista docs={docs.filter((d) => visiveis.has(d.id))} sel={sel} notas={abertasPorDoc} abrir={abrir} />}
        </div>
        <div className="rounded-lg border border-borda p-3">
          <p className="hud mb-2 text-apagado">onde gasta token (lido em todo vídeo)</p>
          {caros.map((d) => (
            <button key={d.id} onClick={() => abrir(d.id)} className="flex w-full items-center gap-2 py-0.5 text-left text-xs hover:text-osso">
              <span className="w-56 truncate font-mono text-osso-2">{d.id}</span>
              <span className="h-2 rounded" style={{ width: `${(d.tokens / caros[0].tokens) * 60}%`, background: LEITURA[d.leitura].cor }} />
              <span className="text-apagado">{mil(d.tokens)}</span>
            </button>
          ))}
        </div>
      </section>
      <aside className="min-h-0 overflow-y-auto rounded-lg border border-borda p-4" aria-label="Detalhe">
        {doc ? <Detalhe doc={doc} notas={notas} hash={hash} membro={membro?.id ?? 0} semBanco={notasQ.data === null} abrir={abrir} />
          : <Vazio>Clique num ponto do mapa (ou na lista) para ver as regras, os sinais e anotar.</Vazio>}
      </aside>
    </div>
  )
}

function Cartao({ titulo, valor, dica }: { titulo: string; valor: string; dica: string }) {
  return (
    <div className="rounded-lg border border-borda px-3 py-2" title={dica}>
      <p className="hud text-apagado">{titulo}</p>
      <p className="text-xl font-bold">{valor}</p>
      <p className="truncate text-[0.6875rem] text-apagado">{dica}</p>
    </div>
  )
}

/** Mapa mental radial: centro = projeto, anel 1 = grupos, anel 2 = docs (tamanho = tokens, cor = quando é lido). */
function MapaMental({ docs, visiveis, sel, notas, abrir }: {
  docs: Doc[]; visiveis: Set<string>; sel: string | null; notas: Map<string, number>; abrir: (id: string) => void
}) {
  const W = 1000, C = W / 2
  const grupos = useMemo(() => {
    const g = new Map<string, Doc[]>()
    for (const d of docs) g.set(d.grupo, [...(g.get(d.grupo) ?? []), d])
    return [...g.entries()]
  }, [docs])
  const total = docs.length
  let ang = -Math.PI / 2
  const pos = new Map<string, { x: number; y: number }>()
  const nos = grupos.map(([nome, ds]) => {
    const fatia = (ds.length / total) * Math.PI * 2
    const meio = ang + fatia / 2
    const g = { nome, x: C + Math.cos(meio) * 150, y: C + Math.sin(meio) * 150, tx: C + Math.cos(meio) * 225, ty: C + Math.sin(meio) * 225 + 8, ds }
    ds.forEach((d, i) => {
      const a = ang + (fatia * (i + 0.5)) / ds.length
      const r = 300 + (i % 3) * 55
      pos.set(d.id, { x: C + Math.cos(a) * r, y: C + Math.sin(a) * r })
    })
    ang += fatia
    return g
  })
  const raio = (d: Doc) => Math.max(6, Math.min(30, 4 + Math.sqrt(d.tokens) / 3.2))
  const doSel = sel ? docs.find((d) => d.id === sel) : null
  return (
    <svg viewBox={`0 0 ${W} ${W}`} className="h-full w-full select-none" role="img" aria-label="Mapa das regras">
      {nos.map((g) => g.ds.map((d) => { const p = pos.get(d.id)!; return <line key={d.id} x1={g.x} y1={g.y} x2={p.x} y2={p.y} stroke="currentColor" className="text-borda" strokeWidth={0.6} opacity={visiveis.has(d.id) ? 0.7 : 0.15} /> }))}
      {nos.map((g) => <line key={g.nome} x1={C} y1={C} x2={g.x} y2={g.y} stroke="currentColor" className="text-osso-2" strokeWidth={1.5} />)}
      {/* ligações do doc escolhido: quem ele cita (claro) e quem cita ele (tracejado) */}
      {doSel && pos.has(doSel.id) && [...doSel.refs.map((r) => [r, false] as const), ...doSel.citado.map((r) => [r, true] as const)].map(([r, tr]) => {
        const a = pos.get(doSel.id)!, b = pos.get(r)
        return b && <line key={`${r}${tr}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#e9e2d0" strokeWidth={1.2} strokeDasharray={tr ? '4 3' : undefined} opacity={0.8} />
      })}
      <circle cx={C} cy={C} r={56} className="fill-chao stroke-sangue" strokeWidth={2} />
      <text x={C} y={C + 5} textAnchor="middle" className="fill-osso text-[24px] font-bold">Projeto</text>
      {nos.map((g) => (
        <g key={g.nome}>
          <circle cx={g.x} cy={g.y} r={8} className="fill-osso" />
          <text x={g.tx} y={g.ty} textAnchor="middle" stroke="#111" strokeWidth={5} paintOrder="stroke" className="fill-osso text-[26px] font-semibold">{g.nome}</text>
        </g>
      ))}
      {docs.map((d) => {
        const p = pos.get(d.id)!, on = visiveis.has(d.id), r = raio(d), n = notas.get(d.id)
        return (
          <g key={d.id} transform={`translate(${p.x},${p.y})`} opacity={on ? 1 : 0.18} className="cursor-pointer" onClick={() => abrir(d.id)}>
            <title>{`${d.id}\n${d.titulo}\n~${d.tokens} tokens · ${d.leitura}${todosSinais(d).length ? `\n${todosSinais(d).length} sinal(is)` : ''}${n ? `\n${n} nota(s) aberta(s)` : ''}`}</title>
            <circle r={r} fill={LEITURA[d.leitura].cor} stroke={sel === d.id ? '#fff' : n ? '#ffcc33' : 'none'} strokeWidth={sel === d.id || n ? 3 : 0} opacity={d.ferramenta ? 0.75 : 1} />
            {d.ferramenta && <rect x={-r / 2} y={-r / 2} width={r} height={r} className="fill-noite" opacity={0.5} />}
            {(r > 16 || sel === d.id) && <text y={r + 13} textAnchor="middle" className="fill-osso-2 text-[19px]">{nomeCurto(d.id)}</text>}
          </g>
        )
      })}
      <g transform={`translate(16,${W - 16 - Object.keys(LEITURA).length * 28})`}>
        {(Object.keys(LEITURA) as Leitura[]).map((l, i) => (
          <g key={l} transform={`translate(0,${i * 28})`}><circle cx={9} cy={9} r={9} fill={LEITURA[l].cor} /><text x={26} y={16} className="fill-osso-2 text-[20px]">{l}</text></g>
        ))}
      </g>
    </svg>
  )
}

function Lista({ docs, sel, notas, abrir }: { docs: Doc[]; sel: string | null; notas: Map<string, number>; abrir: (id: string) => void }) {
  const grupos = [...new Set(docs.map((d) => d.grupo))]
  if (!docs.length) return <Vazio>Nada com esse filtro.</Vazio>
  return (
    <div className="h-full overflow-y-auto">
      {grupos.map((g) => (
        <div key={g}>
          <p className="hud sticky top-0 border-b border-borda bg-chao px-3 py-1 text-apagado">{g}</p>
          {docs.filter((d) => d.grupo === g).map((d) => (
            <button key={d.id} onClick={() => abrir(d.id)} aria-current={sel === d.id}
              className={`flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm ${sel === d.id ? 'bg-chao' : 'hover:bg-chao'}`}>
              <span className="size-2 shrink-0 rounded-full" style={{ background: LEITURA[d.leitura].cor }} title={d.leitura} />
              <span className="min-w-0 flex-1 truncate font-mono text-xs">{d.id}</span>
              {todosSinais(d).map((s, i) => <span key={i} className="size-1.5 rounded-full" style={{ background: SINAL[s.tipo].cor }} title={s.texto} />)}
              {notas.get(d.id) ? <span className="rounded-full bg-alerta px-1.5 text-[0.6875rem] font-bold text-noite">{notas.get(d.id)}</span> : null}
              <span className="w-14 text-right text-xs text-apagado">{mil(d.tokens)}</span>
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

function Sinais({ s }: { s: Sinal[] }) {
  if (!s.length) return null
  return (
    <ul className="my-1 space-y-0.5">
      {s.map((x, i) => (
        <li key={i} className="flex items-start gap-1.5 text-xs">
          <span className="mt-0.5 shrink-0 rounded px-1 text-[0.625rem] font-bold text-noite" style={{ background: SINAL[x.tipo].cor }}>{SINAL[x.tipo].nome}</span>
          <span className="text-osso-2">{x.texto}</span>
        </li>
      ))}
    </ul>
  )
}

function Detalhe({ doc, notas, hash, membro, semBanco, abrir }: {
  doc: Doc; notas: NotaRegra[]; hash: (a: string) => string | undefined; membro: number; semBanco: boolean; abrir: (id: string) => void
}) {
  const [aberta, setAberta] = useState<string | null>(null)
  const doDoc = notas.filter((n) => n.alvo === doc.id || n.alvo.startsWith(`${doc.id}#`))
  return (
    <div>
      <p className="hud flex items-center gap-1.5 text-osso-2" title={LEITURA[doc.leitura].dica}>
        <span className="size-2 rounded-full" style={{ background: LEITURA[doc.leitura].cor }} />{doc.leitura} · {doc.grupo} · vale: {ESCOPOS[doc.escopo]} · ~{mil(doc.tokens)} tokens
      </p>
      <h2 className="mt-0.5 text-lg font-semibold">{doc.titulo}</h2>
      <p className="font-mono text-xs text-apagado">{doc.id}</p>
      <Sinais s={doc.sinais} />
      <Ligacoes titulo="cita" ids={doc.refs} abrir={abrir} />
      <Ligacoes titulo="citado por" ids={doc.citado} abrir={abrir} />
      <Notas alvo={doc.id} hash={doc.secoes.map((s) => s.hash).join('')} notas={doDoc.filter((n) => n.alvo === doc.id)} membro={membro} semBanco={semBanco} estado={(n) => estadoNota(n, (a) => (a === doc.id ? doc.secoes.map((s) => s.hash).join('') : hash(a)))} />
      <div className="mt-3 space-y-1.5">
        {doc.secoes.map((s) => {
          const ns = doDoc.filter((n) => n.alvo === s.id)
          const abertas = ns.filter((n) => !n.resolvida).length
          const on = aberta === s.id
          return (
            <section key={s.id} className="rounded-md border border-borda">
              <button onClick={() => setAberta(on ? null : s.id)} aria-expanded={on} className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-chao">
                <span className="text-apagado">{on ? '▾' : '▸'}</span>
                <span className="min-w-0 flex-1 truncate font-semibold">{s.titulo}</span>
                {s.escopo !== doc.escopo && <span className="rounded bg-borda px-1.5 text-[0.6875rem] text-osso-2">{ESCOPOS[s.escopo]}</span>}
                {s.sinais.map((x, i) => <span key={i} className="size-1.5 rounded-full" style={{ background: SINAL[x.tipo].cor }} title={x.texto} />)}
                {abertas > 0 && <span className="rounded-full bg-alerta px-1.5 text-[0.6875rem] font-bold text-noite">{abertas}</span>}
                <span className="text-xs text-apagado">{mil(s.tokens)}</span>
              </button>
              {on && (
                <div className="border-t border-borda px-3 py-2">
                  <Sinais s={s.sinais} />
                  <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-osso-2">{s.texto}</pre>
                  <Notas alvo={s.id} hash={s.hash} notas={ns} membro={membro} semBanco={semBanco} estado={(n) => estadoNota(n, hash)} />
                </div>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}

function Ligacoes({ titulo, ids, abrir }: { titulo: string; ids: string[]; abrir: (id: string) => void }) {
  if (!ids.length) return null
  return (
    <p className="mt-1 flex flex-wrap items-center gap-1 text-xs">
      <span className="hud text-apagado">{titulo}</span>
      {ids.map((i) => <button key={i} onClick={() => abrir(i)} className="rounded bg-borda px-1.5 font-mono text-osso-2 hover:text-osso">{nomeCurto(i)}</button>)}
    </p>
  )
}

const COR_ESTADO = { aberta: 'text-alerta', mudou: 'text-[#6aa0d8]', resolvida: 'text-apagado line-through' }

function Notas({ alvo, hash, notas, membro, semBanco, estado }: {
  alvo: string; hash: string; notas: NotaRegra[]; membro: number; semBanco: boolean; estado: (n: NotaRegra) => 'resolvida' | 'mudou' | 'aberta'
}) {
  const acoes = useAcoesRegras(membro)
  const [tag, setTag] = useState<(typeof TAGS_REGRA)[number] | null>(null)
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const salvar = () => {
    if (!texto.trim()) return
    setErro(null)
    acoes.anotar.mutate({ alvo, hash, nota: tag ? `[${tag.nome}] ${texto.trim()}` : texto.trim() },
      { onSuccess: () => { setTexto(''); setTag(null) }, onError: (e) => setErro((e as Error).message) })
  }
  return (
    <div className="mt-2">
      {notas.map((n) => {
        const e = estado(n), { tag: t, texto: tx } = lerTagRegra(n.nota)
        return (
          <div key={n.id} className="mb-1 rounded bg-noite px-2 py-1 text-xs">
            <p className="flex items-center gap-1.5 text-apagado">
              <span className={`font-bold ${COR_ESTADO[e]}`}>{e === 'mudou' ? 'mudou · conferir' : e}</span>· {n.autor_nome} · {new Date(n.criado_em).toLocaleDateString('pt-BR')}
              <span className="ml-auto flex gap-2">
                <button className="hover:text-osso" onClick={() => acoes.resolver.mutate({ id: n.id, resolvida: !n.resolvida })}>{n.resolvida ? 'reabrir' : 'resolver'}</button>
                {n.autor === membro && !n.resolvida && <button className="hover:text-sangue" onClick={() => acoes.apagar.mutate(n.id)}>apagar</button>}
              </span>
            </p>
            <p className={e === 'resolvida' ? 'text-apagado' : 'text-osso'}>{t && <b className="mr-1">[{t.nome}]</b>}{tx}</p>
          </div>
        )
      })}
      {!semBanco && (
        <div className="mt-1.5">
          <div className="mb-1 flex flex-wrap gap-1">
            {TAGS_REGRA.map((t) => <button key={t.id} title={t.dica} className={chip(tag?.id === t.id)} onClick={() => setTag(tag?.id === t.id ? null : t)}>{t.nome}</button>)}
          </div>
          <textarea value={texto} onChange={(e) => setTexto(e.target.value)} rows={2} placeholder="Anotar nesta regra (Ctrl+Enter salva)"
            onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) salvar() }}
            className="w-full rounded-md border border-borda bg-noite px-2 py-1 text-xs" />
          <div className="flex items-center gap-2">
            <button onClick={salvar} disabled={!texto.trim() || acoes.anotar.isPending} className="rounded-md bg-osso px-2.5 py-1 text-xs font-bold text-noite disabled:opacity-40">Anotar</button>
            {erro && <span className="text-xs text-sangue">{erro}</span>}
          </div>
        </div>
      )}
    </div>
  )
}
