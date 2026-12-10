import { useState } from 'react'
import { Link, NavLink, useParams } from 'react-router'
import { Carregando, Erro, Secao, Selo, Vazio } from '../componentes/ui'
import { useCatalogo, useEpisodios } from '../dados'
import { CAMERAS, FUTURO, GRUPOS, NECESSIDADES, NOVOS, REGRAS, VIDEOS, doCatalogo, nomeCamera, type Camera, type Necessidade, type Situacao } from '../primeiraPessoa'
import type { Episodio, ItemCatalogo } from '../tipos'

const ABAS = [
  { id: '', nome: 'Visão geral' },
  { id: 'videos', nome: 'Vídeos' },
  { id: 'regras', nome: 'Regras' },
  { id: 'estilo', nome: 'Câmeras e estilo' },
  { id: 'elementos', nome: 'Elementos' },
  { id: 'pronto', nome: 'Pronto para usar' },
  { id: 'futuro', nome: 'Próximos passos' },
]

const COR: Record<Situacao, string> = { testado: 'var(--color-vivo)', 'a testar': 'var(--color-alerta)', falta: 'var(--color-sangue)' }
const SITUACOES = Object.keys(COR) as Situacao[]

const botao = (ativo: boolean) =>
  `rounded-md border px-3 py-1.5 text-sm font-semibold ${ativo ? 'border-osso bg-osso text-noite' : 'border-borda hover:border-osso-2'}`

function Marca({ s }: { s: Situacao }) {
  return (
    <span className="hud inline-flex items-center gap-1.5 whitespace-nowrap text-osso-2">
      <span className="size-2 rounded-full" style={{ background: COR[s] }} />
      {s}
    </span>
  )
}

/** Aba dos vídeos de câmera cinematográfica: separados dos isométricos, mesmo catálogo. */
export function Cameras() {
  const { aba = '' } = useParams()
  const catalogo = useCatalogo()
  const episodios = useEpisodios()
  if (catalogo.isLoading || episodios.isLoading) return <Carregando />
  if (catalogo.error || episodios.error) return <Erro erro={catalogo.error ?? episodios.error} />
  const itens = catalogo.data ?? []
  const eps = episodios.data ?? []

  return (
    <>
      <h1 className="titulo mb-2 text-5xl sm:text-6xl">Câmeras</h1>
      <p className="mb-5 max-w-3xl text-sm text-osso-2">1ª pessoa, 3ª pessoa, câmera de longe e jogo de câmeras. Os isométricos ficam nas outras abas.</p>
      <nav aria-label="Partes de câmeras" className="mb-8 flex gap-1.5 overflow-x-auto border-b border-borda pb-3">
        {ABAS.map((a) => (
          <NavLink key={a.id} to={a.id ? `/cameras/${a.id}` : '/cameras'} end className={({ isActive }) => `shrink-0 ${botao(isActive)}`}>
            {a.nome}
          </NavLink>
        ))}
      </nav>
      {aba === 'videos' ? <Videos eps={eps} />
        : aba === 'regras' ? <Regras />
        : aba === 'estilo' ? <Estilo />
        : aba === 'elementos' ? <Elementos itens={itens} />
        : aba === 'pronto' ? <Pronto itens={itens} />
        : aba === 'futuro' ? <Futuro />
        : aba === '' ? <Geral itens={itens} />
        : <Vazio>Parte não encontrada. <Link to="/cameras" className="underline">Voltar à visão geral</Link>.</Vazio>}
    </>
  )
}

function Pronto({ itens }: { itens: ItemCatalogo[] }) {
  return (
    <div className="space-y-8">
      <Secao titulo="Feito para essas câmeras">
        <ul className="divide-y divide-borda">
          {NOVOS.map((g) => {
            const meus = itens.filter((i) => g.prefixos.some((p) => i.id.startsWith(p)))
            const ok = meus.filter((i) => i.etapa === 'aprovado').length
            return (
              <li key={g.nome} className="py-3">
                <p className="mb-2 font-semibold">{g.nome} <span className="font-mono text-sm text-osso-2">{ok}/{meus.length} aprovados</span></p>
                <div className="flex flex-wrap gap-1.5">
                  {meus.slice(0, 6).map((i) => <Peca key={i.id} i={i} />)}
                  {meus.length > 6 && <Link to={`/catalogo?cat=${meus[0].categoria}`} className="px-2 py-1 text-sm underline">mais {meus.length - 6} no catálogo</Link>}
                </div>
              </li>
            )
          })}
        </ul>
      </Secao>
      <Secao titulo="Do catálogo, por elemento" extra={<Link to="/cameras/elementos" className="underline">ver itens</Link>}>
        <ul className="grid gap-x-8 text-sm sm:grid-cols-2">
          {NECESSIDADES.map((n) => (
            <li key={n.id} className="flex items-baseline justify-between gap-3 border-b border-borda py-2">
              <span>{n.nome}</span>
              <span className="font-mono whitespace-nowrap">{doCatalogo(n, itens).filter((i) => i.etapa === 'aprovado').length} aprovados</span>
            </li>
          ))}
        </ul>
      </Secao>
    </div>
  )
}

function Futuro() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {FUTURO.map((f) => (
        <Secao key={f.grupo} titulo={f.grupo}>
          <p className="mb-2 text-sm text-osso-2">{f.diz}</p>
          <ul className="list-disc space-y-2 pl-5 text-sm">
            {f.itens.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </Secao>
      ))}
    </div>
  )
}

function Peca({ i }: { i: ItemCatalogo }) {
  return (
    <Link to={`/catalogo?id=${encodeURIComponent(i.id)}`} className="inline-flex items-baseline gap-1.5 rounded border border-borda bg-chao px-2 py-1 text-sm hover:border-osso-2">
      {i.nome}
      {i.etapa !== 'aprovado' && <span className="hud text-alerta">{i.etapa}</span>}
    </Link>
  )
}

function Cartao({ para, numero, nome, diz }: { para: string; numero: number; nome: string; diz: string }) {
  return (
    <Link to={para} className="rounded-lg border border-borda bg-chao p-4 hover:border-osso-2">
      <span className="block font-mono text-3xl font-bold">{numero}</span>
      <span className="block font-semibold">{nome}</span>
      <span className="block text-sm text-osso-2">{diz}</span>
    </Link>
  )
}

function Geral({ itens }: { itens: ItemCatalogo[] }) {
  const abertas = NECESSIDADES.filter((n) => n.situacao !== 'testado')
  const semAprovado = NECESSIDADES.filter((n) => !doCatalogo(n, itens).some((i) => i.etapa === 'aprovado'))
  return (
    <div className="space-y-8">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Cartao para="/cameras/videos" numero={VIDEOS.length} nome="Vídeos e testes" diz={`${VIDEOS.filter((v) => v.slug).length} episódio(s)`} />
        <Cartao para="/cameras/regras" numero={REGRAS.reduce((s, r) => s + r.itens.length, 0)} nome="Regras" diz="o que vale aqui" />
        <Cartao para="/cameras/estilo" numero={CAMERAS.filter((c) => c.situacao === 'testado').length} nome="Câmeras testadas" diz={`de ${CAMERAS.length}`} />
        <Cartao para="/cameras/elementos" numero={NECESSIDADES.length - abertas.length} nome="Elementos testados" diz={`de ${NECESSIDADES.length}`} />
      </div>
      <Secao titulo="Pendências" extra={<Link to="/cameras/elementos" className="underline">ver elementos</Link>}>
        <ul className="divide-y divide-borda text-sm">
          {abertas.map((n) => (
            <li key={n.id} className="grid gap-1 py-2.5 sm:grid-cols-[110px_1fr]">
              <Marca s={n.situacao} />
              <span><strong>{n.nome}.</strong> <span className="text-osso-2">{n.nota}</span></span>
            </li>
          ))}
        </ul>
        {semAprovado.length > 0 && <p className="mt-3 text-sm text-sangue">Sem nada aprovado no catálogo: {semAprovado.map((n) => n.nome).join('; ')}.</p>}
      </Secao>
    </div>
  )
}

function Videos({ eps }: { eps: Episodio[] }) {
  const [camera, setCamera] = useState<Camera | null>(null)
  const lista = VIDEOS.filter((v) => !camera || v.camera === camera)
  return (
    <>
      <div className="mb-5 flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por câmera">
        <button className={botao(!camera)} aria-pressed={!camera} onClick={() => setCamera(null)}>Todas <span className="font-mono">{VIDEOS.length}</span></button>
        {CAMERAS.map((c) => (
          <button key={c.id} className={botao(camera === c.id)} aria-pressed={camera === c.id} onClick={() => setCamera(camera === c.id ? null : c.id)}>
            {c.nome} <span className="font-mono">{VIDEOS.filter((v) => v.camera === c.id).length}</span>
          </button>
        ))}
      </div>
      {lista.length === 0 ? <Vazio>Nenhum vídeo com essa câmera ainda.</Vazio> : (
        <ul className="grid gap-3 md:grid-cols-2">
          {lista.map((v) => {
            const e = eps.find((x) => x.slug === v.slug)
            const status = e?.status ?? v.status
            return (
              <li key={v.nome} className="rounded-lg border border-borda bg-chao p-4">
                <div className="mb-1 flex items-center justify-between gap-3">
                  <span className="hud text-apagado">{nomeCamera(v.camera)}</span>
                  {status && <Selo status={status} />}
                </div>
                <h2 className="font-semibold">{e ? <Link to={`/episodios/${e.slug}`} className="underline-offset-4 hover:underline">{v.nome}</Link> : v.nome}</h2>
                <p className="text-sm text-osso-2">{v.mostra}</p>
                <p className="mt-2 break-all font-mono text-xs text-apagado">{v.arquivo}</p>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}

function Regras() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {REGRAS.map((r) => (
        <Secao key={r.grupo} titulo={r.grupo}>
          <ol className="list-decimal space-y-2 pl-5 text-sm">
            {r.itens.map((t) => <li key={t}>{t}</li>)}
          </ol>
        </Secao>
      ))}
    </div>
  )
}

function Estilo() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {CAMERAS.map((c) => (
        <section key={c.id} className="rounded-lg border border-borda bg-chao p-4">
          <div className="mb-1 flex items-center justify-between gap-3">
            <h2 className="titulo text-lg">{c.nome}</h2>
            <Marca s={c.situacao} />
          </div>
          <p className="mb-3 text-sm text-osso-2">{c.diz}</p>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {c.notas.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>
      ))}
    </div>
  )
}

function Linha({ n, itens }: { n: Necessidade; itens: ItemCatalogo[] }) {
  const [aberto, setAberto] = useState(false)
  const meus = doCatalogo(n, itens)
  const ok = meus.filter((i) => i.etapa === 'aprovado').length
  // primeiro o que ainda pede ação
  const amostra = [...meus].sort((a, b) => Number(a.etapa === 'aprovado') - Number(b.etapa === 'aprovado')).slice(0, 40)
  return (
    <li className="py-3">
      <div className="grid gap-2 sm:grid-cols-[110px_1fr_150px] sm:items-start">
        <Marca s={n.situacao} />
        <div>
          <p className="font-semibold">{n.nome}</p>
          <p className="text-sm text-osso-2">{n.nota}</p>
        </div>
        <button className={botao(aberto)} aria-expanded={aberto} onClick={() => setAberto(!aberto)} disabled={!meus.length}>
          <span className="font-mono">{ok}/{meus.length}</span> aprovados
        </button>
      </div>
      {aberto && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:pl-[118px]">
          {amostra.map((i) => <Peca key={i.id} i={i} />)}
          <Link to={`/catalogo?cat=${n.categoria}`} className="px-2 py-1 text-sm underline">
            {meus.length > amostra.length ? `mais ${meus.length - amostra.length} no catálogo` : 'abrir no catálogo'}
          </Link>
        </div>
      )}
    </li>
  )
}

function Elementos({ itens }: { itens: ItemCatalogo[] }) {
  const [filtro, setFiltro] = useState<Situacao | null>(null)
  const lista = NECESSIDADES.filter((n) => !filtro || n.situacao === filtro)
  return (
    <>
      <div className="mb-5 flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por situação">
        <button className={botao(!filtro)} aria-pressed={!filtro} onClick={() => setFiltro(null)}>Todos <span className="font-mono">{NECESSIDADES.length}</span></button>
        {SITUACOES.map((s) => (
          <button key={s} className={botao(filtro === s)} aria-pressed={filtro === s} onClick={() => setFiltro(filtro === s ? null : s)}>
            {s} <span className="font-mono">{NECESSIDADES.filter((n) => n.situacao === s).length}</span>
          </button>
        ))}
      </div>
      {lista.length === 0 ? <Vazio>Nenhum elemento nessa situação.</Vazio> : (
        <div className="space-y-8">
          {(Object.keys(GRUPOS) as Necessidade['grupo'][]).filter((g) => lista.some((n) => n.grupo === g)).map((g) => (
            <Secao key={g} titulo={GRUPOS[g]}>
              <ul className="divide-y divide-borda">
                {lista.filter((n) => n.grupo === g).map((n) => <Linha key={n.id} n={n} itens={itens} />)}
              </ul>
            </Secao>
          ))}
        </div>
      )}
    </>
  )
}
