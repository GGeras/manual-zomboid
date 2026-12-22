import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router'
import { Selo } from '../componentes/ui'
import { MODULOS, modulosDo } from '../componentes/moldura'
import { useCatalogo, useEpisodios } from '../dados'
import { ordenar, rotulo } from '../dominio'
import { ESPACOS, formatoDe, mudarEspaco, useEspaco, vale } from '../espacos'
import { useMapaRegras, useNotasRegras } from '../regras'

// HUB: um painel por espaço (o que está em produção e as ferramentas dele) + a biblioteca comum do Zomboid.

export function Hub() {
  const atual = useEspaco()
  const eps = useEpisodios().data
  const itens = useCatalogo().data
  const docs = useMapaRegras().data?.docs
  const notas = useNotasRegras().data
  const ir = useNavigate()
  const ordenados = useMemo(() => ordenar(eps ?? []), [eps])
  const n = (v: number | undefined) => v ?? '—'
  const comum = [
    { nome: 'Itens no catálogo', valor: n(itens?.length), para: '/catalogo' },
    { nome: 'Para revisar', valor: n(itens?.filter((i) => i.etapa === 'a revisar' || i.etapa === 'para conferir').length), para: '/catalogo' },
    { nome: 'Mapas', valor: n(itens?.filter((i) => i.mapa).length), para: '/mapas' },
    { nome: 'Notas em regras', valor: n(notas?.filter((x) => !x.resolvida).length), para: '/regras' },
  ]

  return (
    <div className="mx-auto max-w-7xl space-y-3">
      <h1 className="sr-only">Início</h1>
      <div className="grid gap-3 lg:grid-cols-3">
        {ESPACOS.map((e) => {
          const meus = e.id === 'minecraft' ? [] : ordenados.filter((x) => formatoDe(x.slug) === e.id)
          const abertos = meus.filter((x) => x.status !== 'publicado')
          const regras = docs?.filter((d) => !d.ferramenta && vale(d.escopo, e.id)).length
          const on = atual === e.id
          return (
            <section key={e.id} aria-label={e.curto} className="flex flex-col overflow-hidden rounded-lg border bg-chao" style={{ borderColor: on ? e.cor : 'var(--color-borda)' }}>
              <button onClick={() => mudarEspaco(e.id)} aria-pressed={on} className="border-b border-borda px-4 py-3 text-left hover:bg-noite">
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full" style={{ background: e.cor }} />
                  <span className="hud text-apagado">{e.jogo}</span>
                  {on && <span className="hud ml-auto" style={{ color: e.cor }}>ativo</span>}
                </span>
                <span className="titulo mt-1 block text-2xl">{e.nome}</span>
                <span className="block text-xs text-osso-2">{e.camera}</span>
              </button>
              <dl className="grid grid-cols-3 divide-x divide-borda border-b border-borda text-center">
                {([['vídeos', eps ? meus.length : '—'], ['abertos', eps ? abertos.length : '—'], ['docs de regra', n(regras)]] as const).map(([rot, v]) => (
                  <div key={rot} className="py-2"><dd className="text-xl font-bold">{v}</dd><dt className="hud text-apagado">{rot}</dt></div>
                ))}
              </dl>
              <ul className="min-h-40 flex-1 px-2 py-2">
                {abertos.slice(-5).reverse().map((x) => (
                  <li key={x.slug}>
                    <Link to={`/episodios/${x.slug}`} onClick={() => mudarEspaco(e.id)} className="flex items-center gap-2 rounded px-2 py-1 text-sm hover:bg-noite">
                      <span className="w-12 shrink-0 font-mono text-xs font-bold">{rotulo(x)}</span>
                      <span className="min-w-0 flex-1 truncate">{x.tema}</span>
                      <Selo status={x.status} />
                    </Link>
                  </li>
                ))}
                {!abertos.length && <li className="px-2 py-1 text-sm text-apagado">{e.id === 'minecraft' ? 'Área reservada: sem vídeos nem regras próprias.' : eps ? 'Nada em produção.' : 'carregando…'}</li>}
              </ul>
              <div className="flex flex-wrap gap-1.5 border-t border-borda p-3">
                {modulosDo(e.id).filter((m) => m.para !== MODULOS[0].para).map((m) => (
                  <button key={m.para} onClick={() => { mudarEspaco(e.id); ir(m.para) }}
                    className="flex items-center gap-1.5 rounded-md border border-borda px-2.5 py-1.5 text-xs font-semibold text-osso-2 hover:border-osso-2 hover:text-osso">
                    {m.icone}{m.nome}
                  </button>
                ))}
              </div>
            </section>
          )
        })}
      </div>
      <section aria-label="Biblioteca comum do Zomboid" className="rounded-lg border border-borda">
        <p className="hud border-b border-borda px-4 py-1.5 text-apagado">Biblioteca do Zomboid · dicas e cinema usam a mesma</p>
        <div className="grid grid-cols-2 sm:grid-cols-4">
          {comum.map((c) => (
            <Link key={c.nome} to={c.para} className="px-4 py-3 hover:bg-chao">
              <span className="block text-2xl font-bold">{c.valor}</span>
              <span className="hud text-apagado">{c.nome}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
