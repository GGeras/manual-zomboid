import { useState } from 'react'
import { Link, NavLink, useParams } from 'react-router'
import { Carregando, Erro, Secao, Selo, Vazio } from '../componentes/ui'
import { useCatalogo, useEpisodios } from '../dados'
import { MiniaturaItem } from '../sandbox/miniatura'
import { ConfiguracoesVideo } from './camera-config'
import { CAMERAS, GRUPOS, NECESSIDADES, NOVOS, VIDEOS, doCatalogo, nomeCamera, type Camera, type Necessidade, type Situacao } from '../primeiraPessoa'
import type { Episodio, ItemCatalogo } from '../tipos'

const ABAS = [
  { id: '', nome: 'Configurações' },
  { id: 'videos', nome: 'Vídeos' },
  { id: 'elementos', nome: 'Elementos' },
  { id: 'pronto', nome: 'Pronto para usar' },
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
  // só a parte Vídeos depende dos episódios: as outras abrem sem esperar por eles
  const episodios = useEpisodios()
  if (catalogo.isLoading) return <Carregando />
  if (catalogo.error) return <Erro erro={catalogo.error} />
  const itens = catalogo.data ?? []

  return (
    <>
      <h1 className="sr-only">Câmeras</h1>
      <p className="mb-5 max-w-3xl text-sm text-osso-2">Vídeos 3D: tudo que precisa ser especificado, trabalhado e definido. Os isométricos ficam nas outras abas.</p>
      <nav aria-label="Partes de câmeras" className="mb-8 flex gap-1.5 overflow-x-auto border-b border-borda pb-3">
        {ABAS.map((a) => (
          <NavLink key={a.id} to={a.id ? `/cameras/${a.id}` : '/cameras'} end className={({ isActive }) => `shrink-0 ${botao(isActive)}`}>
            {a.nome}
          </NavLink>
        ))}
      </nav>
      {aba === 'videos' ? (episodios.isLoading ? <Carregando /> : episodios.error ? <Erro erro={episodios.error} /> : <Videos eps={episodios.data ?? []} />)
        : aba === 'elementos' ? <Elementos itens={itens} />
        : aba === 'pronto' ? <Pronto itens={itens} />
        : aba === '' ? <ConfiguracoesVideo itens={itens} />
        : <Vazio>Parte não encontrada. <Link to="/cameras" className="underline">Voltar às configurações</Link>.</Vazio>}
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
                <Grade itens={meus} max={7} />
              </li>
            )
          })}
        </ul>
      </Secao>
      <Secao titulo="Do catálogo, por elemento" extra={<Link to="/cameras/elementos" className="underline">ver itens</Link>}>
        <ul className="space-y-5">
          {NECESSIDADES.map((n) => {
            const ok = doCatalogo(n, itens).filter((i) => i.etapa === 'aprovado')
            return (
              <li key={n.id}>
                <p className="mb-2 text-sm font-semibold">{n.nome} <span className="font-mono text-osso-2">{ok.length} aprovados</span></p>
                {ok.length > 0 && <Grade itens={ok} max={5} categoria={n.categoria} />}
              </li>
            )
          })}
        </ul>
      </Secao>
    </div>
  )
}

/** Nome curto: a imagem já mostra o que é (o completo fica no passar do mouse). */
const curto = (nome: string) => nome.replace(/^[^:]{0,20}do jogo: |^Ação( v\d+| com objeto)?: /, '').replace(/\s*\([^()]*_[^()]*\)/g, '')

/** Grade visual de itens do catálogo: mostra `max` (com prévia primeiro) e um quadro "mais N". */
function Grade({ itens, max, categoria }: { itens: ItemCatalogo[]; max: number; categoria?: string }) {
  // primeiro o que tem imagem; entre eles, o que ainda pede ação
  const ordem = [...itens].sort((a, b) => Number(!a.previa_path) - Number(!b.previa_path) || Number(a.etapa === 'aprovado') - Number(b.etapa === 'aprovado'))
  const resto = itens.length - max
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-2">
      {ordem.slice(0, max).map((i) => (
        <Link key={i.id} to={`/catalogo?id=${encodeURIComponent(i.id)}`} title={i.nome} className="flex flex-col gap-1 rounded-lg border border-borda bg-chao p-1.5 hover:border-osso-2">
          <MiniaturaItem item={i} className="aspect-square w-full" />
          <span className="line-clamp-2 text-xs leading-tight">{curto(i.nome)}</span>
          {i.etapa !== 'aprovado' && <span className="hud text-alerta">{i.etapa}</span>}
        </Link>
      ))}
      {resto > 0 && (
        <Link to={`/catalogo?cat=${categoria ?? itens[0].categoria}`} className="grid min-h-24 place-items-center rounded-lg border border-dashed border-borda p-2 text-center text-sm text-osso-2 hover:border-osso-2">
          mais {resto} no catálogo
        </Link>
      )}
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

function Linha({ n, itens }: { n: Necessidade; itens: ItemCatalogo[] }) {
  const [aberto, setAberto] = useState(false)
  const meus = doCatalogo(n, itens)
  const ok = meus.filter((i) => i.etapa === 'aprovado').length
  return (
    <li className="py-3">
      <div className="grid gap-2 sm:grid-cols-[110px_1fr_150px] sm:items-start">
        <Marca s={n.situacao} />
        <div>
          <p className="font-semibold">{n.nome}</p>
          <p className="text-sm text-osso-2">{n.nota}</p>
        </div>
        <button className={botao(aberto)} aria-expanded={aberto} onClick={() => setAberto(!aberto)} disabled={meus.length <= 5}>
          <span className="font-mono">{ok}/{meus.length}</span> aprovados{meus.length > 5 && <span className="block text-xs underline">{aberto ? 'ver menos' : 'ver mais'}</span>}
        </button>
      </div>
      {meus.length > 0 && (
        <div className="mt-3 sm:pl-[118px]"><Grade itens={meus} max={aberto ? 40 : 5} categoria={n.categoria} /></div>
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
