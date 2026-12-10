import { Link } from 'react-router'
import { Carregando, Erro } from '../componentes/ui'
import { useCatalogo } from '../dados'
import { GRUPOS, NECESSIDADES, contar, type Necessidade } from '../primeiraPessoa'

/** Aba dos vídeos em primeira pessoa: separados dos isométricos, mesmo catálogo. */
export function PrimeiraPessoa() {
  const { data, isLoading, error } = useCatalogo()
  if (isLoading) return <Carregando />
  if (error) return <Erro erro={error} />
  const itens = data ?? []
  const grupos = Object.keys(GRUPOS) as Necessidade['grupo'][]

  return (
    <>
      <h1 className="titulo mb-2 text-5xl sm:text-6xl">Primeira pessoa</h1>
      <p className="mb-6 max-w-3xl text-sm text-osso-2">
        Vídeos com a câmera nos olhos do sobrevivente. Ficam separados dos isométricos, mas usam o <Link to="/catalogo" className="underline">mesmo catálogo</Link>.
        Abaixo, o que a 1ª pessoa precisa e quanto o catálogo já cobre. Lista de busca: <code className="font-mono">canal/primeira-pessoa.md</code>.
      </p>

      <section className="mb-8 rounded-lg border border-borda p-4">
        <h2 className="mb-2 text-lg font-semibold">Vídeos</h2>
        <p className="text-sm text-osso-2">
          Roteiro em 1ª pessoa leva <code className="font-mono">camera: primeira-pessoa</code> no cabeçalho. Teste atual: <code className="font-mono">projeto/teste-fp.html</code> (rascunho, não é episódio).
        </p>
      </section>

      {grupos.map((g) => (
        <section key={g} className="mb-6">
          <h2 className="mb-2 text-lg font-semibold">{GRUPOS[g]}</h2>
          <div className="overflow-x-auto rounded-lg border border-borda">
            <table className="w-full text-sm">
              <thead className="text-left text-osso-2">
                <tr><th className="p-2">Elemento</th><th className="p-2">Catálogo</th><th className="p-2">Aprovados</th><th className="p-2">Na 1ª pessoa</th></tr>
              </thead>
              <tbody>
                {NECESSIDADES.filter((n) => n.grupo === g).map((n) => {
                  const c = contar(n, itens)
                  return (
                    <tr key={n.id} className="border-t border-borda">
                      <td className="p-2 font-semibold">{n.nome}<div className="font-mono text-xs text-osso-2">{n.categoria}{n.prefixos ? ` · ${n.prefixos.join(', ')}` : ''}</div></td>
                      <td className="p-2 font-mono">{c.total}</td>
                      <td className={`p-2 font-mono ${c.aprovados ? '' : 'text-red-400'}`}>{c.aprovados}</td>
                      <td className="p-2 text-osso-2">{n.nota}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </>
  )
}
