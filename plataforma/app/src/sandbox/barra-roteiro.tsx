/**
 * Roteiro no editor da Sandbox.
 * - Mapa comum: "Usar em roteiro ▾" = nova história com este mapa ou virar o próximo take de uma história (sempre cópia).
 * - Take de roteiro: "← história · Take N de M ▾" (lista de takes, anterior/próximo, "+ Continuar daqui") e o que acontece no take.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../auth'
import { abrirRoteiro, adicionarTake, listarRoteiros, nomeStatus, roteiroDoTake, temRoteiros } from './roteiros'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const botao = 'grid size-7 place-items-center rounded-md text-osso-2 hover:bg-chao hover:text-osso disabled:opacity-30 disabled:hover:bg-transparent'
const itemMenu = 'flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-chao focus:bg-chao focus:outline-none disabled:opacity-40'

/** Menu suspenso: fecha com Esc ou clique fora; o foco volta ao botão. */
function Menu({ rotulo, conteudo, children, className = '', titulo, nome }: { rotulo: ReactNode; titulo: string; conteudo: (fechar: () => void) => ReactNode; children?: ReactNode; className?: string; nome?: string }) {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!aberto) return
    caixa.current?.querySelector<HTMLElement>('[data-menu] button, [data-menu] a')?.focus()
    const fora = (e: MouseEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberto(false) }
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); setAberto(false); btn.current?.focus() }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
      const l = [...(caixa.current?.querySelectorAll<HTMLElement>('[data-menu] button:not(:disabled), [data-menu] a') ?? [])]
      const i = l.indexOf(document.activeElement as HTMLElement)
      e.preventDefault(); e.stopPropagation()   // setas não movem o objeto selecionado no editor
      l[(i + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length]?.focus()
    }
    document.addEventListener('mousedown', fora)
    window.addEventListener('keydown', tecla, true)
    return () => { document.removeEventListener('mousedown', fora); window.removeEventListener('keydown', tecla, true) }
  }, [aberto])
  return (
    <div ref={caixa} className="relative">
      <button ref={btn} onClick={() => setAberto((a) => !a)} aria-expanded={aberto} aria-haspopup="true" aria-label={nome} title={titulo} className={className}>{rotulo}</button>
      {children}
      {aberto && (
        <div data-menu className="absolute left-0 top-full z-30 mt-1 max-h-[70vh] w-80 overflow-y-auto rounded-md border border-borda bg-noite py-1 shadow-xl">
          {conteudo(() => setAberto(false))}
        </div>
      )}
    </div>
  )
}

export function BarraRoteiro({ cenaId, onIr, garantirSalvo, onErro }: {
  cenaId: string
  onIr: (id: string) => void
  /** salva o mapa se preciso e devolve o id no banco (null = não deu) */
  garantirSalvo: () => Promise<string | null>
  onErro: (m: string) => void
}) {
  const { membro } = useAuth()
  const ir = useNavigate()
  const qc = useQueryClient()
  const banco = useQuery({ queryKey: ['roteiros-banco'], queryFn: temRoteiros, staleTime: Infinity })
  const { data: rid } = useQuery({ queryKey: ['take-roteiro', cenaId], queryFn: () => roteiroDoTake(cenaId), enabled: banco.data === true && UUID.test(cenaId), staleTime: Infinity })
  const { data: r } = useQuery({ queryKey: ['roteiro', rid], queryFn: () => abrirRoteiro(rid!), enabled: !!rid })
  const [ocupado, setOcupado] = useState(false)
  const [nota, setNota] = useState(false)

  async function fazer(f: () => Promise<void>) {
    if (ocupado) return
    setOcupado(true)
    try { await f() } catch (e) { onErro((e as Error).message) } finally { setOcupado(false) }
  }
  const atualizar = () => Promise.all(['roteiro', 'roteiros', 'sandbox-cenarios'].map((k) => qc.invalidateQueries({ queryKey: [k] })))

  if (banco.data !== true) return null

  // ---------- mapa comum: levar para um roteiro ----------
  if (!rid || !r) return <UsarEmRoteiro ocupado={ocupado} onNova={() => fazer(async () => {
    const id = await garantirSalvo()
    if (id) ir(`/sandbox/roteiros?novo=${id}`)
  })} onAdicionar={(alvo) => fazer(async () => {
    const id = await garantirSalvo()
    if (!id) return
    const completo = await abrirRoteiro(alvo)
    await adicionarTake(completo, { tipo: 'copia', cenaId: id }, membro?.id ?? null, { nome: `Take ${completo.takes.length + 1}` })
    await atualizar()
    ir(`/sandbox/roteiros/${alvo}`)
  })} />

  // ---------- take de roteiro ----------
  const i = r.takes.findIndex((t) => t.id === cenaId)
  const t = r.takes[i]
  const continuar = () => fazer(async () => {
    if (!(await garantirSalvo())) return
    const novo = await adicionarTake(r, { tipo: 'copia', cenaId }, membro?.id ?? null, { nome: `Take ${i + 2}`, depois: i + 1 })
    await atualizar()
    onIr(novo)
  })
  return (
    <nav aria-label={`Roteiro ${r.titulo}`} className="relative flex items-center gap-0.5 rounded-md border border-osso-2/40 bg-chao/60 py-0.5 pl-2 pr-0.5 text-xs">
      <Link to={`/sandbox/roteiros/${r.id}`} className="max-w-44 truncate font-semibold hover:underline" title="Voltar à sequência de takes desta história">← {r.titulo}</Link>
      <span className="mx-1 h-4 w-px bg-borda" aria-hidden />
      <button className={botao} disabled={i <= 0} onClick={() => onIr(r.takes[i - 1].id)} aria-label="Take anterior" title="Take anterior">‹</button>
      <Menu titulo="Ir para outro take desta história" className="hud whitespace-nowrap rounded px-1.5 py-1 text-osso hover:bg-chao"
        rotulo={<>Take {i + 1} de {r.takes.length} ▾</>} nome={`Take ${i + 1} de ${r.takes.length}: escolher outro take`}
        conteudo={(fechar) => (
          <>
            <p className="hud px-3 pb-1 pt-1 text-apagado">Takes de “{r.titulo}”, na ordem</p>
            <ol>
              {r.takes.map((x, k) => (
                <li key={x.id}>
                  <button className={`${itemMenu} ${x.id === cenaId ? 'bg-chao' : ''}`} aria-current={x.id === cenaId ? 'true' : undefined}
                    onClick={() => { fechar(); if (x.id !== cenaId) onIr(x.id) }}>
                    <span className="titulo w-6 text-right text-base">{k + 1}</span>
                    {x.miniatura ? <img src={x.miniatura} alt="" className="aspect-video w-14 rounded object-cover" /> : <span className="aspect-video w-14 rounded bg-chao" />}
                    <span className="min-w-0 flex-1 truncate">{x.nome}</span>
                    {x.id === cenaId && <span className="hud text-apagado">aqui</span>}
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-1 border-t border-borda pt-1">
              <button className={itemMenu} disabled={ocupado} onClick={() => { fechar(); continuar() }}>＋ Continuar daqui <span className="text-apagado">(take {i + 2}, cópia deste)</span></button>
              <Link to={`/sandbox/roteiros/${r.id}`} className={itemMenu}>Ver a sequência completa</Link>
            </div>
          </>
        )} />
      <button className={botao} disabled={i < 0 || i >= r.takes.length - 1} onClick={() => onIr(r.takes[i + 1].id)} aria-label="Próximo take" title="Próximo take">›</button>
      <button className={botao} disabled={ocupado} onClick={continuar} aria-label={`Continuar daqui: criar o take ${i + 2} copiando este`} title={`Continuar daqui: take ${i + 2} = cópia deste mapa`}>＋</button>
      <button className={botao} onClick={() => setNota((v) => !v)} aria-expanded={nota} aria-label="O que acontece neste take" title="O que acontece neste take">ⓘ</button>
      {nota && t && (
        <div role="note" className="absolute left-0 top-full z-20 mt-1 w-80 rounded-md border border-borda bg-noite p-3 text-sm shadow-lg">
          <p className="hud mb-1 text-apagado">Take {i + 1} · o que acontece</p>
          <p className="whitespace-pre-wrap text-osso-2">{t.nota?.trim() || 'Ainda sem nota. Escreva na sequência da história.'}</p>
          <Link to={`/sandbox/roteiros/${r.id}`} className="mt-2 inline-block text-xs underline">Editar na sequência</Link>
        </div>
      )}
    </nav>
  )
}

function UsarEmRoteiro({ ocupado, onNova, onAdicionar }: { ocupado: boolean; onNova: () => void; onAdicionar: (roteiro: string) => void }) {
  const lista = useQuery({ queryKey: ['roteiros'], queryFn: listarRoteiros })
  const abertos = (lista.data ?? []).filter((x) => x.status === 'rascunho')
  return (
    <Menu titulo="Usar este mapa numa história (vai uma cópia; este mapa não muda)"
      className="whitespace-nowrap rounded-md border border-borda px-2 py-1 text-xs hover:border-osso-2 disabled:opacity-50"
      rotulo={ocupado ? 'Salvando…' : 'Usar em roteiro ▾'}
      conteudo={(fechar) => (
        <>
          <p className="px-3 pb-2 pt-1 text-xs text-apagado">Vai uma <b className="text-osso-2">cópia</b> deste mapa (salvo antes); este continua igual.</p>
          <button className={itemMenu} onClick={() => { fechar(); onNova() }}>＋ Nova história com este mapa <span className="text-apagado">(take 1)</span></button>
          <p className="hud mt-1 border-t border-borda px-3 pb-1 pt-2 text-apagado">ou virar o próximo take de</p>
          {lista.isLoading ? <p className="px-3 py-1.5 text-sm text-apagado">Carregando…</p>
            : abertos.length ? abertos.map((x) => (
              <button key={x.id} className={itemMenu} onClick={() => { fechar(); onAdicionar(x.id) }}>
                <span className="min-w-0 flex-1 truncate">{x.titulo}</span>
                <span className="hud whitespace-nowrap text-apagado">vira o take {x.takes.length + 1}</span>
              </button>
            )) : <p className="px-3 py-1.5 text-sm text-apagado">Nenhuma história em “{nomeStatus('rascunho')}”.</p>}
          <div className="mt-1 border-t border-borda pt-1">
            <Link to="/sandbox/roteiros" className={itemMenu}>Ver todas as histórias</Link>
          </div>
        </>
      )} />
  )
}
