'use client'
// Aba Chat: números do chat (mensagens, quem fala, salas, horas) e todas as mensagens em qualquer estado, com ação.
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { cx, tempoRelativo } from '@/lib/util'
import { SALAS } from '@/lib/comunidade/chat-salas'
import { Estado, painel, real, useDados } from './comum'
import { Barras, Bloco, Colunas, num, Numero, Tabela } from './graficos'
import { COR_ESTADO } from './aba-moderacao'

const ESTADOS = { todos: 'Todos', publicado: 'No ar', revisao: 'Em revisão', oculto: 'Ocultas', apagado: 'Apagadas' } as const
const nomeSala = (s: string) => SALAS.find((x) => x.id === s)?.nome ?? s

export function AbaChat({ dias, avisar, abrirUsuario }: { dias: number; avisar: (m: string) => void; abrirUsuario: (u: string) => void }) {
  const c = useDados(async () => (await painel()).painelChat(dias), [dias])
  const [sala, setSala] = useState('')
  const [estado, setEstado] = useState<keyof typeof ESTADOS>('todos')
  const [busca, setBusca] = useState('')
  const [buscaFinal, setBuscaFinal] = useState('')
  useEffect(() => { const t = setTimeout(() => setBuscaFinal(busca.trim()), 350); return () => clearTimeout(t) }, [busca])
  const lista = useDados(async () => (await painel()).chatAdmin(sala, estado, buscaFinal), [sala, estado, buscaFinal])

  function agir(id: number, acao: 'publicar' | 'ocultar' | 'apagar' | 'ignorar') {
    real().then((r) => r.moderar(`m:${id}`, acao)).then(() => { avisar('Feito.'); lista.recarregar(); c.recarregar() }).catch((x: Error) => avisar(x.message))
  }
  const d = c.dados
  return (
    <div className="grid gap-4">
      {!d ? <Estado erro={c.erro} carregando /> : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            <Numero rotulo="Mensagens no período" valor={num(d.mensagens)} />
            <Numero rotulo="Pessoas que falaram" valor={num(d.pessoas)} />
            <Numero rotulo="Hoje" valor={num(d.hoje)} />
            <Numero rotulo="Última hora" valor={num(d.ultima_hora)} tom={d.ultima_hora > 60 ? 'alerta' : undefined} dica="Muita mensagem numa hora pode ser flood: dá para aumentar o intervalo em Ajustes." />
            <Numero rotulo="Em revisão" valor={num(d.revisao)} tom={d.revisao ? 'alerta' : undefined} sub="palavra bloqueada" />
            <Numero rotulo="Tiradas do ar" valor={num(d.ocultas)} sub="ocultas + apagadas" />
            <Numero rotulo="Denúncias" valor={num(d.denuncias)} tom={d.denuncias ? 'sangue' : undefined} />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <Bloco titulo="Quem mais fala" extra="tiradas = ocultas ou apagadas">
              <Tabela vazio="Ninguém falou ainda." cab={['Conta', { t: 'Mensagens', num: true }, { t: 'Tiradas', num: true }, 'Última']}
                linhas={d.falantes.map((f) => [
                  <button key="u" type="button" onClick={() => abrirUsuario(f.usuario)} className="font-semibold text-osso hover:underline">@{f.usuario}</button>,
                  num(f.n), <span key="t" className={cx(f.tiradas > 0 && 'text-sangue')}>{num(f.tiradas)}</span>, tempoRelativo(f.ultima),
                ])} />
            </Bloco>
            <Bloco titulo="Salas"><Barras itens={d.salas.map((s) => ({ ...s, nome: nomeSala(s.nome) }))} rotuloN="mensagens" /></Bloco>
            <Bloco titulo="Hora do dia" extra="horário de Brasília"><Colunas rotulo="Mensagens por hora" itens={d.horas.map((h) => ({ nome: `${h.hora}h`, n: h.n }))} /></Bloco>
          </div>
        </>
      )}

      <Bloco titulo="Mensagens" extra={<Link href="/comunidade/chat" target="_blank" className="text-alerta hover:underline">Abrir o chat ↗</Link>}>
        <div className="mb-3 flex flex-wrap gap-2">
          <input value={busca} onChange={(e) => setBusca(e.target.value)} type="search" placeholder="Buscar texto ou conta" aria-label="Buscar mensagens" className="campo !py-2 min-w-0 flex-1 text-sm" />
          <select value={sala} onChange={(e) => setSala(e.target.value)} aria-label="Sala" className="campo !w-auto !py-2 text-sm">
            <option value="">Todas as salas</option>{SALAS.map((s) => <option key={s.id} value={s.id}>{s.nome}</option>)}
          </select>
          <select value={estado} onChange={(e) => setEstado(e.target.value as keyof typeof ESTADOS)} aria-label="Estado" className="campo !w-auto !py-2 text-sm">
            {Object.entries(ESTADOS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        {!lista.dados ? <Estado erro={lista.erro} carregando /> : lista.dados.length === 0 ? <p className="py-6 text-center text-sm text-apagado">Nenhuma mensagem.</p> : (
          <ol className="grid gap-1">
            {lista.dados.map((m) => (
              <li key={m.id} className="flex flex-wrap items-start gap-x-3 gap-y-1 rounded-lg px-2 py-2 hover:bg-white/[.03]">
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-baseline gap-x-2 text-xs text-apagado">
                    <button type="button" onClick={() => abrirUsuario(m.usuario)} className="text-sm font-bold text-osso hover:underline">@{m.usuario}</button>
                    <span>#{nomeSala(m.sala)}</span><span title={new Date(m.criado_em).toLocaleString('pt-BR')}>{tempoRelativo(m.criado_em)}</span>
                    <span className={cx('font-semibold', COR_ESTADO[m.estado])}>{m.estado}</span>
                    {m.denuncias > 0 && <span className="font-semibold text-sangue">{m.denuncias} denúncia{m.denuncias > 1 ? 's' : ''}</span>}
                  </p>
                  <p className="mt-0.5 whitespace-pre-wrap break-words text-sm text-osso-2">{m.texto}</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  {m.estado !== 'publicado' && <Acao onClick={() => agir(m.id, 'publicar')}>Publicar</Acao>}
                  {m.estado === 'publicado' && m.denuncias > 0 && <Acao onClick={() => agir(m.id, 'ignorar')}>Sem razão</Acao>}
                  {m.estado !== 'oculto' && m.estado !== 'apagado' && <Acao onClick={() => agir(m.id, 'ocultar')}>Ocultar</Acao>}
                  {m.estado !== 'apagado' && <Acao perigo onClick={() => agir(m.id, 'apagar')}>Apagar</Acao>}
                </div>
              </li>
            ))}
          </ol>
        )}
      </Bloco>
    </div>
  )
}

function Acao({ children, onClick, perigo }: { children: React.ReactNode; onClick: () => void; perigo?: boolean }) {
  return <button type="button" onClick={onClick} className={cx('rounded-full border px-2.5 py-1 text-xs font-semibold', perigo ? 'border-sangue/40 text-sangue hover:bg-sangue/10' : 'border-borda text-osso-2 hover:text-osso')}>{children}</button>
}
