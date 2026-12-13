/** Barra do editor quando o mapa aberto é um take de roteiro: de qual história é, qual take, anterior/próximo e o que acontece nele. */
import { useState } from 'react'
import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { abrirRoteiro, roteiroDoTake } from './roteiros'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const botao = 'grid size-7 place-items-center rounded-md text-osso-2 hover:bg-chao hover:text-osso disabled:opacity-30 disabled:hover:bg-transparent'

export function BarraRoteiro({ cenaId, onIr }: { cenaId: string; onIr: (id: string) => void }) {
  const { data: rid } = useQuery({ queryKey: ['take-roteiro', cenaId], queryFn: () => roteiroDoTake(cenaId), enabled: UUID.test(cenaId), staleTime: Infinity })
  const { data: r } = useQuery({ queryKey: ['roteiro', rid], queryFn: () => abrirRoteiro(rid!), enabled: !!rid })
  const [nota, setNota] = useState(false)
  if (!rid || !r) {
    return (
      <Link to="/sandbox/roteiros" className="whitespace-nowrap rounded-md border border-borda px-2 py-1 text-xs hover:border-osso-2" title="Roteiros 3D: a sequência de mapas de cada história">
        Roteiros
      </Link>
    )
  }
  const i = r.takes.findIndex((t) => t.id === cenaId)
  const t = r.takes[i]
  return (
    <nav aria-label={`Roteiro ${r.titulo}`} className="relative flex items-center gap-0.5 rounded-md border border-osso-2/40 bg-chao/60 py-0.5 pl-2 pr-0.5 text-xs">
      <Link to={`/sandbox/roteiros/${r.id}`} className="max-w-48 truncate font-semibold hover:underline" title="Voltar à sequência de takes deste roteiro">← {r.titulo}</Link>
      <span className="mx-1 h-4 w-px bg-borda" aria-hidden />
      <button className={botao} disabled={i <= 0} onClick={() => onIr(r.takes[i - 1].id)} aria-label="Take anterior" title="Take anterior">‹</button>
      <span className="hud whitespace-nowrap px-1 text-osso" aria-live="polite">Take {i + 1} de {r.takes.length}</span>
      <button className={botao} disabled={i < 0 || i >= r.takes.length - 1} onClick={() => onIr(r.takes[i + 1].id)} aria-label="Próximo take" title="Próximo take">›</button>
      <button className={botao} onClick={() => setNota((v) => !v)} aria-expanded={nota} aria-label="O que acontece neste take" title="O que acontece neste take">ⓘ</button>
      {nota && t && (
        <div role="note" className="absolute left-0 top-full z-20 mt-1 w-80 rounded-md border border-borda bg-noite p-3 text-sm shadow-lg">
          <p className="hud mb-1 text-apagado">Take {i + 1} · o que acontece</p>
          <p className="whitespace-pre-wrap text-osso-2">{t.nota?.trim() || 'Ainda sem nota. Escreva na tela do roteiro.'}</p>
          <Link to={`/sandbox/roteiros/${r.id}`} className="mt-2 inline-block text-xs underline">Editar na sequência</Link>
        </div>
      )}
    </nav>
  )
}
