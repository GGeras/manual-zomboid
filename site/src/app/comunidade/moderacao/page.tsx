'use client'
// Painel de moderação (site.md §5): fila (revisão, oculto pelas denúncias, denúncia aberta), suspensão, papéis, palavras e log.
// Só para moderador e admin: o banco confere o papel em cada função (fila_moderacao, moderar, suspender, definir_papel).
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { comunidadeAtiva } from '@/config/publico'
import type { AcaoModeracao, ItemFila, Metricas } from '@/lib/comunidade/cliente-real'
import { useConta } from '@/lib/comunidade/local'
import { cx, tempoRelativo } from '@/lib/util'

const real = () => import('@/lib/comunidade/cliente-real')
type Log = Awaited<ReturnType<typeof import('@/lib/comunidade/cliente-real').logModeracao>>
const COR: Record<string, string> = { revisao: 'text-alerta', oculto: 'text-sangue', publicado: 'text-vivo', apagado: 'text-apagado' }

export default function Moderacao() {
  const conta = useConta()
  const [fila, setFila] = useState<ItemFila[] | null>(null)
  const [log, setLog] = useState<Log>([])
  const [palavras, setPalavras] = useState<string[]>([])
  const [numeros, setNumeros] = useState<Metricas | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const ehMod = Boolean(conta && conta.papel !== 'usuario')

  const carregar = useCallback(async () => {
    const r = await real()
    try { const [f, l, p] = await Promise.all([r.filaModeracao(), r.logModeracao(), r.palavrasBloqueadas()]); setFila(f); setLog(l); setPalavras(p) } catch (x) { setMsg((x as Error).message) }
    r.metricas(30).then(setNumeros).catch(() => {})
  }, [])
  useEffect(() => { if (comunidadeAtiva && ehMod) carregar() }, [ehMod, carregar])

  if (!comunidadeAtiva) return <Aviso titulo="Moderação" texto="O painel funciona quando a Comunidade abrir (modo real). No modo prévia não há nada para moderar." />
  if (!conta) return <Aviso titulo="Entre primeiro" texto="O painel é só para moderadores." />
  if (!ehMod) return <Aviso titulo="Área de moderação" texto="Só moderadores e o canal entram aqui." />

  async function agir(alvo: string, acao: AcaoModeracao) {
    const motivo = acao === 'publicar' || acao === 'ignorar' ? '' : prompt('Motivo (fica no log):')
    if (motivo === null) return
    try { await (await real()).moderar(alvo, acao, motivo || undefined); setMsg('Feito.'); carregar() } catch (x) { setMsg((x as Error).message) }
  }
  async function suspender(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    try { await (await real()).suspender(String(d.get('usuario')).trim(), Number(d.get('dias')), String(d.get('motivo') || '') || undefined); setMsg('Feito.'); carregar() } catch (x) { setMsg((x as Error).message) }
  }
  async function papel(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    try { await (await real()).definirPapel(String(d.get('usuario')).trim(), d.get('papel') as 'usuario' | 'moderador' | 'admin'); setMsg('Feito.'); carregar() } catch (x) { setMsg((x as Error).message) }
  }
  async function palavra(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget, termo = String(new FormData(f).get('termo')).trim().toLowerCase()
    if (!termo) return
    try { await (await real()).mudarPalavra(termo, true); f.reset(); carregar() } catch (x) { setMsg((x as Error).message) }
  }

  return (
    <div className="mx-auto max-w-5xl px-3 pb-24 pt-8 sm:px-6">
      <p className="hud text-vivo">Comunidade</p>
      <h1 className="titulo mt-1 text-4xl">Moderação</h1>
      {msg && <p role="status" className="mt-3 rounded-lg bg-white/[.04] p-3 text-sm text-osso-2">{msg}</p>}
      {numeros && <PainelMetricas m={numeros} />}

      <section className="mt-8" aria-labelledby="fila-t">
        <h2 id="fila-t" className="text-lg font-extrabold">Fila {fila && <span className="font-mono text-sm text-apagado">({fila.length})</span>}</h2>
        {fila === null ? <p className="mt-3 text-sm text-apagado">Carregando…</p> : fila.length === 0 ? (
          <p className="mt-3 rounded-xl border border-dashed border-white/10 p-8 text-center text-osso-2">Fila limpa. Knox County em paz (por enquanto).</p>
        ) : (
          <ul className="mt-3 grid gap-3">
            {fila.map((i) => (
              <li key={i.alvo} className="rounded-xl border border-borda bg-chao p-4">
                <p className="flex flex-wrap items-center gap-x-2 text-xs text-apagado">
                  <span className="font-mono font-extrabold uppercase text-osso-2">{i.tipo}</span>
                  <span className={cx('font-mono font-extrabold uppercase', COR[i.estado])}>{i.estado}</span>
                  <span>· {i.autor ? <Link href={`/comunidade/u/${i.autor}`} className="underline">{i.autor}</Link> : '[conta apagada]'}{i.suspenso && ' (suspenso)'}</span>
                  <span>· {tempoRelativo(i.criado_em)}</span>
                  <Link href={i.link} target="_blank" className="ml-auto font-semibold text-alerta hover:underline">Abrir ↗</Link>
                </p>
                <p className="mt-2 whitespace-pre-line break-words text-sm text-osso">{i.texto}</p>
                {i.denuncias.length > 0 && <p className="mt-2 text-xs text-sangue">{i.denuncias.length} denúncia(s): {[...new Set(i.denuncias)].join(' · ')}</p>}
                <div className="mt-3 flex flex-wrap gap-2">
                  {i.estado !== 'publicado' && <button type="button" onClick={() => agir(i.alvo, 'publicar')} className="botao botao-contorno !min-h-9 text-xs">Publicar</button>}
                  {i.estado === 'publicado' && i.denuncias.length > 0 && <button type="button" onClick={() => agir(i.alvo, 'ignorar')} className="botao botao-contorno !min-h-9 text-xs">Denúncia sem razão</button>}
                  {i.estado !== 'oculto' && <button type="button" onClick={() => agir(i.alvo, 'ocultar')} className="botao botao-fantasma !min-h-9 text-xs text-alerta">Ocultar</button>}
                  <button type="button" onClick={() => agir(i.alvo, 'apagar')} className="botao botao-fantasma !min-h-9 text-xs text-sangue">Apagar</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <form onSubmit={suspender} className="cartao grid gap-2.5 p-4">
          <h2 className="font-extrabold">Suspender (ou liberar)</h2>
          <input name="usuario" required placeholder="usuario" className="campo !py-2 font-mono text-sm" />
          <select name="dias" className="campo !py-2 text-sm" defaultValue="7"><option value="1">1 dia</option><option value="7">7 dias</option><option value="30">30 dias</option><option value="3650">Para sempre</option><option value="0">Liberar agora</option></select>
          <input name="motivo" placeholder="motivo" className="campo !py-2 text-sm" />
          <button className="botao botao-sangue !min-h-9 text-sm">Aplicar</button>
        </form>
        {conta.papel === 'admin' && (
          <form onSubmit={papel} className="cartao grid gap-2.5 p-4">
            <h2 className="font-extrabold">Papel (só o canal)</h2>
            <input name="usuario" required placeholder="usuario" className="campo !py-2 font-mono text-sm" />
            <select name="papel" className="campo !py-2 text-sm" defaultValue="moderador"><option value="moderador">Moderador</option><option value="usuario">Usuário</option><option value="admin">Canal (admin)</option></select>
            <button className="botao botao-contorno !min-h-9 text-sm">Definir</button>
          </form>
        )}
        <div className="cartao p-4">
          <h2 className="font-extrabold">Palavras que mandam para revisão</h2>
          <form onSubmit={palavra} className="mt-2.5 flex gap-2"><input name="termo" placeholder="palavra ou trecho" className="campo !py-2 text-sm" /><button className="botao botao-contorno !min-h-9 shrink-0 text-sm">Adicionar</button></form>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {palavras.map((p) => <li key={p}><button type="button" onClick={async () => { await (await real()).mudarPalavra(p, false); carregar() }} title="Tirar" className="chip border-white/15 text-xs text-osso-2 hover:border-sangue hover:text-sangue">{p} ×</button></li>)}
            {palavras.length === 0 && <li className="text-xs text-apagado">Nenhuma ainda.</li>}
          </ul>
        </div>
      </div>

      <section className="mt-10" aria-labelledby="log-t">
        <h2 id="log-t" className="text-lg font-extrabold">Log</h2>
        <ul className="mt-3 divide-y divide-white/[.06] rounded-xl border border-borda bg-chao text-sm">
          {log.map((l, n) => <li key={n} className="flex flex-wrap gap-x-3 px-4 py-2.5"><span className="font-semibold">{l.quem ?? '—'}</span><span className="font-mono text-xs text-alerta">{l.acao}</span><span className="font-mono text-xs text-apagado">{l.alvo}</span>{l.motivo && <span className="text-osso-2">“{l.motivo}”</span>}<span className="ml-auto text-xs text-apagado">{tempoRelativo(l.quando)}</span></li>)}
          {log.length === 0 && <li className="px-4 py-6 text-center text-apagado">Nada ainda.</li>}
        </ul>
      </section>
    </div>
  )
}

function Aviso({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="titulo text-4xl">{titulo}</p>
      <p className="mt-3 text-osso-2">{texto}</p>
      <Link href="/comunidade" className="botao botao-contorno mt-6">Voltar para a Comunidade</Link>
    </div>
  )
}

/** As metas do lançamento (site.md §7), últimos 30 dias. Verde = na meta. */
function PainelMetricas({ m }: { m: Metricas }) {
  const itens: { nome: string; valor: number | null; meta: number; sufixo: string; dica: string }[] = [
    { nome: 'Contas que postam em 7 dias', valor: m.postam_7d, meta: m.metas.postam_7d, sufixo: '%', dica: 'contas com 7+ dias que postaram na 1ª semana' },
    { nome: 'Tópicos novos por semana', valor: m.topicos_semana, meta: m.metas.topicos_semana, sufixo: '', dica: 'sem contar os dos Shorts' },
    { nome: 'Tópicos com resposta em 24 h', valor: m.resposta_24h, meta: m.metas.resposta_24h, sufixo: '%', dica: 'resposta de outra pessoa' },
    { nome: 'Voltam em 7 dias', valor: m.voltam_7d, meta: m.metas.voltam_7d, sufixo: '%', dica: 'fizeram algo de novo em outro dia da 1ª semana' },
  ]
  return (
    <section aria-labelledby="metricas-t" className="mt-8">
      <h2 id="metricas-t" className="text-lg font-extrabold">Metas do lançamento <span className="font-mono text-sm text-apagado">(últimos {m.dias} dias · {m.contas_novas} contas novas)</span></h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {itens.map((i) => {
          const ok = i.valor != null && i.valor >= i.meta
          return (
            <li key={i.nome} title={i.dica} className="rounded-xl border border-borda bg-chao p-4">
              <p className="text-xs font-semibold text-osso-2">{i.nome}</p>
              <p className={cx('mt-1 font-mono text-3xl font-extrabold tabular-nums', i.valor == null ? 'text-apagado' : ok ? 'text-vivo' : 'text-alerta')}>{i.valor == null ? '—' : `${i.valor}${i.sufixo}`}</p>
              <p className="text-xs text-apagado">meta ≥ {i.meta}{i.sufixo}</p>
            </li>
          )
        })}
      </ul>
      <p className="mt-2 text-xs text-apagado">Total: {m.base.contas} contas · {m.base.topicos} tópicos · {m.base.respostas} respostas · {m.base.tierlist_votos} votos em tierlist. Visitantes que criam conta: no Cloudflare Web Analytics.</p>
    </section>
  )
}
