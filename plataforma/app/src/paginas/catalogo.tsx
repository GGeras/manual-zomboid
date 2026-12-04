import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { useSearchParams } from 'react-router'
import { useAuth } from '../auth'
import { Carregando, Erro, Vazio } from '../componentes/ui'
import { dadosDoTxt, useAcoesCatalogo, useAcoesSessao, useCatalogo, useNotas, useNotasDasSessoes, usePrevia, useSessoes } from '../dados'
import { baixarTxt, gerarTxt, nomeDoTxt } from '../catalogo-txt'
import { ETAPAS, type Etapa, type EstadoNota, type ItemCatalogo, type Membro, type NotaCatalogo, type SessaoRevisao } from '../tipos'

// Catálogo de elementos e animações. Fluxo de cada anotação:
//   anotada (falta corrigir o código) → sem render (corrigido, falta prévia nova) → para conferir (prévia nova no ar) → resolvida.
// A etapa do item é a anotação aberta mais atrasada; sem anotação aberta: aprovado ou a revisar.

export const ETAPA: Record<Etapa, { nome: string; cor: string; dica: string }> = {
  anotado: { nome: 'Anotado', cor: 'var(--color-sangue)', dica: 'Tem ajuste anotado; o código ainda não mudou' },
  'sem render': { nome: 'Sem render', cor: 'var(--color-alerta)', dica: 'Código corrigido; falta rodar catalogo.bat e subir a prévia' },
  'para conferir': { nome: 'Para conferir', cor: '#5fb4ff', dica: 'Prévia nova no ar: confira e resolva as anotações' },
  'a revisar': { nome: 'A revisar', cor: 'var(--color-osso-2)', dica: 'Ninguém olhou esta versão ainda' },
  aprovado: { nome: 'Aprovado', cor: 'var(--color-vivo)', dica: 'Aprovado na versão atual: pode usar nos vídeos' },
}
export const ESTADO: Record<EstadoNota, { nome: string; cor: string }> = {
  anotada: { nome: 'Anotada', cor: ETAPA.anotado.cor },
  'sem render': { nome: 'Sem render', cor: ETAPA['sem render'].cor },
  'para conferir': { nome: 'Para conferir', cor: ETAPA['para conferir'].cor },
  resolvida: { nome: 'Resolvida', cor: 'var(--color-apagado)' },
}
const CATEGORIAS: Record<string, string> = {
  personagem: 'Personagem', zumbi: 'Zumbis', animal: 'Animais', animacao: 'Animações', acao: 'Ações v3', efeito: 'Efeitos',
  cenario: 'Cenários', clima: 'Clima', objeto: 'Objetos', veiculo: 'Veículos', modelo: 'Modelos', tela: 'Telas', som: 'Sons',
}
const sem = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
const seg = (t: number) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`
export const data = (s: string) => new Date(s).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
export const chip = (ativo: boolean) =>
  `rounded-md border px-2.5 py-1 text-xs font-semibold ${ativo ? 'border-osso bg-osso text-noite' : 'border-borda text-osso-2 hover:border-osso-2'}`
const digitando = (e: KeyboardEvent) => e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)

export function Ponto({ cor }: { cor: string }) {
  return <span className="size-2 shrink-0 rounded-full" style={{ background: cor }} aria-hidden />
}

/* ---------- painel de controle: uma caixa por etapa (clicável = filtro) ---------- */
function Controle({ itens, etapa, setEtapa }: { itens: ItemCatalogo[]; etapa: Etapa | null; setEtapa: (e: Etapa | null) => void }) {
  const soma = (f: (i: ItemCatalogo) => number) => itens.reduce((n, i) => n + f(i), 0)
  const notas: Partial<Record<Etapa, number>> = {
    anotado: soma((i) => i.notas_anotadas), 'sem render': soma((i) => i.notas_sem_render), 'para conferir': soma((i) => i.notas_para_conferir),
  }
  const comNota = itens.filter((i) => i.notas_total > 0).length
  const abertas = soma((i) => i.notas_abertas)
  const resolvidas = soma((i) => i.notas_total - i.notas_abertas)
  return (
    <section aria-label="Controle das anotações" className="mb-5">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {ETAPAS.map((e) => {
          const n = itens.filter((i) => i.etapa === e).length
          const ativo = etapa === e
          return (
            <button key={e} onClick={() => setEtapa(ativo ? null : e)} aria-pressed={ativo} title={ETAPA[e].dica}
              className={`rounded-lg border p-3 text-left transition-colors ${ativo ? 'border-osso bg-chao' : 'border-borda hover:border-osso-2'}`}>
              <span className="hud flex items-center gap-1.5 text-osso-2"><Ponto cor={ETAPA[e].cor} />{ETAPA[e].nome}</span>
              <span className="mt-1 block font-mono text-3xl font-bold leading-none">{n}</span>
              <span className="mt-1 block text-xs text-apagado">
                {notas[e] !== undefined ? `${notas[e]} anotaç${notas[e] === 1 ? 'ão' : 'ões'}` : 'itens'}
              </span>
            </button>
          )
        })}
      </div>
      <p className="mt-2 text-xs text-osso-2">
        <b className="text-osso">{comNota}</b> itens com anotação · <b className="text-osso">{abertas}</b> anotações abertas ·{' '}
        <b className="text-osso">{resolvidas}</b> resolvidas · <b className="text-osso">{itens.filter((i) => i.previa_path).length}</b> de {itens.length} com prévia
      </p>
    </section>
  )
}

/* ---------- sessão de revisão: começar, encerrar e baixar o .txt ---------- */
async function baixarSessao(sessao: SessaoRevisao, revisor: string) {
  const d = await dadosDoTxt({ sessao: sessao.id })
  baixarTxt(nomeDoTxt({ revisor, inicio: sessao.iniciada_em }),
    gerarTxt({ revisor, titulo: 'Revisão', sessaoId: sessao.id, inicio: sessao.iniciada_em, fim: sessao.encerrada_em, ...d }))
}

export function Revisao({ membro, ativa }: { membro: Membro; ativa: SessaoRevisao | null }) {
  const { data: sessoes = [] } = useSessoes()
  const { data: notas = [] } = useNotasDasSessoes()
  const acoes = useAcoesSessao(membro.id)
  const [historico, setHistorico] = useState(false)
  const [baixando, setBaixando] = useState<string | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const conta = (id: string) => {
    const ns = notas.filter((n) => n.sessao_id === id)
    return { notas: ns.length, itens: new Set(ns.map((n) => n.item_id)).size }
  }
  const baixar = async (s: SessaoRevisao, revisor: string) => {
    setBaixando(s.id); setErro(null)
    try { await baixarSessao(s, revisor) } catch (e) { setErro(e instanceof Error ? e.message : String(e)) } finally { setBaixando(null) }
  }
  const encerrar = async (s: SessaoRevisao) => {
    setErro(null)
    try { await acoes.encerrar.mutateAsync(s.id); await baixar({ ...s, encerrada_em: new Date().toISOString() }, membro.nome) }
    catch (e) { setErro(e instanceof Error ? e.message : String(e)) }
  }
  const exportarAbertas = async () => {
    setBaixando('abertas'); setErro(null)
    try {
      const d = await dadosDoTxt({ autorNome: membro.nome })
      baixarTxt(nomeDoTxt({ revisor: membro.nome }).replace('revisao-', 'anotacoes-'), gerarTxt({ revisor: membro.nome, titulo: 'Todas as minhas anotações ainda não corrigidas', ...d, aprovados: [] }))
    } catch (e) { setErro(e instanceof Error ? e.message : String(e)) } finally { setBaixando(null) }
  }
  const c = ativa ? conta(ativa.id) : null
  const botao = 'rounded-md px-3 py-1.5 text-sm font-bold disabled:opacity-40'

  return (
    <section aria-label="Sessão de revisão" className="mb-4">
      {ativa && c ? (
        <div className="flex flex-col gap-2 rounded-lg border border-sangue bg-sangue/10 p-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            <span className="mr-1.5 inline-block size-2 animate-pulse rounded-full bg-sangue align-middle" aria-hidden />
            <b>Revisão em andamento</b> desde {new Date(ativa.iniciada_em).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} ·{' '}
            <b className="font-mono">{c.notas}</b> anotaç{c.notas === 1 ? 'ão' : 'ões'} em <b className="font-mono">{c.itens}</b> ite{c.itens === 1 ? 'm' : 'ns'}
            <span className="block text-xs text-osso-2">Tudo o que você anotar ou aprovar agora entra nesta revisão.</span>
          </p>
          <div className="flex shrink-0 gap-2">
            <button onClick={() => baixar(ativa, membro.nome)} disabled={!!baixando} className={`${botao} border border-borda text-osso hover:border-osso-2`}>Baixar .txt parcial</button>
            <button onClick={() => encerrar(ativa)} disabled={acoes.encerrar.isPending || !!baixando} className={`${botao} bg-sangue text-noite`}>Encerrar e baixar .txt</button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => acoes.comecar.mutate()} disabled={acoes.comecar.isPending} className={`${botao} bg-sangue text-noite`}>Começar revisão</button>
          <button onClick={exportarAbertas} disabled={!!baixando} className="text-sm text-osso-2 underline-offset-4 hover:underline">Baixar todas as minhas anotações abertas (.txt)</button>
        </div>
      )}
      <div className="mt-2">
        <button onClick={() => setHistorico(!historico)} aria-expanded={historico} className="text-xs font-semibold text-osso-2 underline-offset-4 hover:underline">
          {historico ? 'Esconder' : 'Ver'} revisões anteriores ({sessoes.filter((s) => s.encerrada_em).length})
        </button>
        {historico && (
          <ul className="mt-2 divide-y divide-borda rounded-md border border-borda text-sm">
            {sessoes.filter((s) => s.encerrada_em).length === 0 && <li className="px-3 py-2 text-apagado">Nenhuma revisão encerrada ainda.</li>}
            {sessoes.filter((s) => s.encerrada_em).map((s) => {
              const k = conta(s.id)
              const quem = s.membros?.nome ?? '?'
              return (
                <li key={s.id} className="flex items-center justify-between gap-3 px-3 py-2">
                  <span>
                    <b>{quem}</b> · {data(s.iniciada_em)} → {data(s.encerrada_em!)}
                    <span className="ml-2 text-xs text-osso-2">{k.notas} anotaç{k.notas === 1 ? 'ão' : 'ões'} em {k.itens} ite{k.itens === 1 ? 'm' : 'ns'}</span>
                  </span>
                  <button onClick={() => baixar(s, quem)} disabled={!!baixando} className="shrink-0 text-xs font-semibold text-osso underline-offset-4 hover:underline disabled:opacity-40">
                    {baixando === s.id ? 'Gerando…' : 'Baixar .txt'}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      {erro && <p className="mt-2 text-sm text-sangue" role="alert">Não deu: {erro}</p>}
    </section>
  )
}

/* ---------- prévia ---------- */
function Previa({ item, video }: { item: ItemCatalogo; video: RefObject<HTMLVideoElement | null> }) {
  const { data: url, isLoading, error } = usePrevia(item.previa_path)
  const caixa = 'mx-auto aspect-[9/16] max-h-[56vh] w-full rounded-md border border-borda bg-chao object-contain'
  if (!item.previa_path) return <div className={`${caixa} grid place-items-center p-4 text-center text-sm text-apagado`}>Sem prévia ainda<br />(catalogo.bat e subir)</div>
  if (isLoading) return <div className={`${caixa} grid place-items-center`}><Carregando /></div>
  if (error || !url) return <div className={`${caixa} grid place-items-center p-4 text-sm text-sangue`}>Prévia indisponível</div>
  return (
    <div className="relative">
      {item.previa === 'video' && <video ref={video} src={url} className={caixa} autoPlay loop muted playsInline controls />}
      {item.previa === 'imagem' && <img src={url} alt={item.nome} className={caixa} />}
      {item.previa === 'audio' && <audio src={url} controls className="w-full" />}
      {item.previa_hash !== item.hash && (
        <span className="hud absolute left-2 top-2 rounded bg-alerta px-1.5 py-0.5 text-[10px] text-noite">prévia da versão antiga</span>
      )}
    </div>
  )
}

/* ---------- uma anotação ---------- */
export function Nota({ n, minha, acoes, irPara }: {
  n: NotaCatalogo; minha: boolean; acoes: ReturnType<typeof useAcoesCatalogo>; irPara: (t: number) => void
}) {
  const ocupado = acoes.resolver.isPending || acoes.apagar.isPending
  return (
    <li className={`rounded-md border border-borda p-2.5 ${n.resolvida ? 'opacity-60' : ''}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="hud flex items-center gap-1.5 text-osso-2"><Ponto cor={ESTADO[n.estado].cor} />{ESTADO[n.estado].nome}</span>
        <span className="text-[11px] text-apagado">v{n.versao} · {n.autor_nome} · {data(n.criado_em)}</span>
      </div>
      <p className="mt-1.5 whitespace-pre-wrap text-sm">
        {n.tempo != null && (
          <button onClick={() => irPara(n.tempo!)} className="mr-1.5 rounded bg-chao px-1.5 py-0.5 font-mono text-xs text-osso hover:bg-borda" title="Ir para esse momento do vídeo">
            ▶ {seg(n.tempo)}
          </button>
        )}
        {n.ponto && <span className="mr-1.5 rounded bg-chao px-1.5 py-0.5 font-mono text-xs text-osso-2" title="Anotada num ponto do mapa (aba Mapas)">⌖ {n.ponto.x.toFixed(0)}, {n.ponto.z.toFixed(0)}</span>}
        {n.nota}
      </p>
      {n.resolvida && n.resolvida_por_nome && <p className="mt-1 text-[11px] text-apagado">resolvida por {n.resolvida_por_nome} · {data(n.resolvida_em!)}</p>}
      <div className="mt-2 flex gap-3 text-xs">
        <button disabled={ocupado} onClick={() => acoes.resolver.mutate({ id: n.id, resolvida: !n.resolvida })} className="font-semibold text-osso underline-offset-4 hover:underline disabled:opacity-50">
          {n.resolvida ? 'Reabrir' : 'Resolver'}
        </button>
        {minha && !n.resolvida && (
          <button disabled={ocupado} onClick={() => { if (confirm('Apagar esta anotação?')) acoes.apagar.mutate(n.id) }} className="text-apagado underline-offset-4 hover:text-sangue hover:underline disabled:opacity-50">
            Apagar
          </button>
        )}
      </div>
    </li>
  )
}

/* ---------- painel do item: prévia + anotar + histórico ---------- */
function Detalhe({ item, membroId, membroNome, posicao, sessao }: { item: ItemCatalogo; membroId: number; membroNome: string; posicao: string; sessao: string | null }) {
  const acoes = useAcoesCatalogo(membroId, sessao)
  const { data: notas = [], isLoading } = useNotas(item.id)
  const video = useRef<HTMLVideoElement>(null)
  const [texto, setTexto] = useState('')
  const [tempo, setTempo] = useState<number | null>(null)
  const [verResolvidas, setVerResolvidas] = useState(false)
  const abertas = notas.filter((n) => !n.resolvida)
  const resolvidas = notas.filter((n) => n.resolvida)
  const irPara = (t: number) => { const v = video.current; if (v) { v.pause(); v.currentTime = t } }
  const marcar = () => { const v = video.current; if (v) { v.pause(); setTempo(Math.round(v.currentTime * 10) / 10) } }
  const salvar = () => {
    if (!texto.trim()) return
    acoes.anotar.mutate({ item, nota: texto, tempo }, { onSuccess: () => { setTexto(''); setTempo(null); video.current?.play() } })
  }
  const erro = acoes.anotar.error ?? acoes.resolver.error ?? acoes.apagar.error ?? acoes.aprovar.error

  return (
    <aside className="rounded-lg border border-borda p-4 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto" aria-label={`Item ${item.nome}`}>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate font-semibold">{item.nome}</h2>
          <p className="hud mt-0.5 truncate text-apagado">{item.id} · v{item.versao}</p>
        </div>
        <span className="hud shrink-0 text-apagado" title="J / K ou ↓ / ↑ trocam de item">{posicao}</span>
      </div>
      <p className="mb-3 flex items-center gap-1.5 text-xs text-osso-2"><Ponto cor={ETAPA[item.etapa].cor} /><b>{ETAPA[item.etapa].nome}</b>: {ETAPA[item.etapa].dica}</p>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,240px)_1fr]">
        <Previa item={item} video={video} />
        <div className="min-w-0">
          {/* anotar */}
          <form onSubmit={(e) => { e.preventDefault(); salvar() }}>
            <label htmlFor="nota" className="text-sm font-semibold">Anotar ajuste {sessao && <span className="hud ml-1 text-sangue">· na revisão</span>}</label>
            <textarea id="nota" value={texto} onChange={(e) => setTexto(e.target.value)} rows={3}
              onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); salvar() } }}
              className="mt-1 w-full rounded-md border border-borda bg-chao px-3 py-2 text-sm placeholder:text-apagado focus:border-osso-2 focus:outline-none"
              placeholder="Um ajuste por anotação. Ex.: mão atravessa o frasco" />
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <button type="submit" disabled={!texto.trim() || acoes.anotar.isPending} className={`${chip(true)} disabled:opacity-40`}>
                Salvar <span className="font-normal opacity-70">Ctrl+Enter</span>
              </button>
              {item.previa === 'video' && item.previa_path && (
                tempo == null
                  ? <button type="button" onClick={marcar} className={chip(false)} title="Pausa o vídeo e guarda o momento">Marcar momento</button>
                  : <button type="button" onClick={() => setTempo(null)} className={chip(false)} title="Tirar o momento">▶ {seg(tempo)} ✕</button>
              )}
            </div>
          </form>

          {/* aprovar */}
          <div className="mt-4 border-t border-borda pt-3">
            <button onClick={() => acoes.aprovar.mutate(item)} disabled={acoes.aprovar.isPending || item.etapa === 'aprovado'}
              className="w-full rounded-md bg-vivo px-4 py-2 text-sm font-bold text-noite disabled:opacity-40">
              {item.etapa === 'aprovado' ? `Aprovado (v${item.versao})` : abertas.length ? `Aprovar v${item.versao} e resolver ${abertas.length} anotaç${abertas.length === 1 ? 'ão' : 'ões'}` : `Aprovar v${item.versao}`}
            </button>
            {item.aprovado_por && <p className="mt-1 text-[11px] text-apagado">aprovado por {item.aprovado_por} · {data(item.aprovado_em!)}</p>}
          </div>
          {erro && <p className="mt-2 text-sm text-sangue" role="alert">Não salvou: {erro.message}</p>}
        </div>
      </div>

      {/* anotações */}
      <div className="mt-4">
        <h3 className="mb-2 text-sm font-semibold">Anotações abertas <span className="font-mono text-osso-2">{abertas.length}</span></h3>
        {isLoading ? <Carregando /> : abertas.length === 0 ? (
          <p className="text-xs text-apagado">Nenhuma. Anote acima o que precisa mudar.</p>
        ) : (
          <ul className="space-y-2">{abertas.map((n) => <Nota key={n.id} n={n} minha={n.autor_nome === membroNome} acoes={acoes} irPara={irPara} />)}</ul>
        )}
        {resolvidas.length > 0 && (
          <div className="mt-3">
            <button onClick={() => setVerResolvidas(!verResolvidas)} className="text-xs font-semibold text-osso-2 underline-offset-4 hover:underline" aria-expanded={verResolvidas}>
              {verResolvidas ? 'Esconder' : 'Ver'} resolvidas ({resolvidas.length})
            </button>
            {verResolvidas && <ul className="mt-2 space-y-2">{resolvidas.map((n) => <Nota key={n.id} n={n} minha={false} acoes={acoes} irPara={irPara} />)}</ul>}
          </div>
        )}
      </div>

      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 border-t border-borda pt-3 text-xs">
        <dt className="text-apagado">Código</dt><dd className="break-all font-mono">{item.arquivo}</dd>
        {item.parametros && (<><dt className="text-apagado">Uso</dt><dd className="break-all font-mono">{item.parametros}</dd></>)}
        <dt className="text-apagado">Episódios</dt><dd className="font-mono">{item.episodios.length ? item.episodios.join(', ') : '—'}</dd>
      </dl>
    </aside>
  )
}

/* ---------- página ---------- */
export function Catalogo() {
  const { membro } = useAuth()
  const { data: bruto, isLoading, error } = useCatalogo()
  const [params] = useSearchParams()
  const pedido = params.get('id')   // vindo da aba Mapas: abre direto o item
  const [cat, setCat] = useState<string | null>(pedido ? pedido.split('.')[0] : 'animacao')
  const [etapa, setEtapa] = useState<Etapa | null>(null)
  const [busca, setBusca] = useState('')
  const [soPrevia, setSoPrevia] = useState(!pedido)
  const [abertoId, setAbertoId] = useState<string | null>(pedido)
  const lista = useRef<HTMLUListElement>(null)
  const { data: sessoes = [] } = useSessoes()
  const ativa = sessoes.find((x) => membro && x.autor === membro.id && !x.encerrada_em) ?? null

  // com prévia primeiro, depois por id
  const itens = useMemo(() => [...(bruto ?? [])].sort((a, b) => Number(!a.previa_path) - Number(!b.previa_path) || a.id.localeCompare(b.id)), [bruto])
  const daCat = useMemo(() => itens.filter((i) => !cat || i.categoria === cat), [itens, cat])
  const visiveis = useMemo(() => daCat.filter((i) => (!etapa || i.etapa === etapa) && (!soPrevia || i.previa_path)
    && (!busca || sem(`${i.id} ${i.nome}`).includes(sem(busca)))), [daCat, etapa, soPrevia, busca])
  const cats = useMemo(() => [...new Set(itens.map((i) => i.categoria))], [itens])
  const aberto = visiveis.find((i) => i.id === abertoId) ?? visiveis[0] ?? null
  const idx = aberto ? visiveis.indexOf(aberto) : -1

  // J/K ou ↓/↑: próximo/anterior (fora de campos de texto)
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (digitando(e) || e.ctrlKey || e.metaKey || e.altKey) return
      const d = e.key === 'j' || e.key === 'ArrowDown' ? 1 : e.key === 'k' || e.key === 'ArrowUp' ? -1 : 0
      if (!d || !visiveis.length) return
      e.preventDefault()
      const n = visiveis[Math.max(0, Math.min(visiveis.length - 1, idx + d))]
      setAbertoId(n.id)
      lista.current?.querySelector(`[data-id="${CSS.escape(n.id)}"]`)?.scrollIntoView({ block: 'nearest' })
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [visiveis, idx])

  if (isLoading) return <Carregando />
  if (error) return <Erro erro={error} />
  if (!itens.length) return <Vazio>O catálogo ainda não foi sincronizado. Ele chega com o sync do repo (projeto/catalogo/catalogo.json).</Vazio>

  return (
    <>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <h1 className="titulo text-5xl sm:text-6xl">Catálogo</h1>
        <p className="max-w-[52ch] text-xs text-osso-2">
          Anote um ajuste por vez. Corrigido no código, a anotação vai para <b>Sem render</b>; com a prévia nova no ar, para <b>Para conferir</b>. Confira e resolva (ou aprove).
        </p>
      </div>

      {membro && <Revisao membro={membro} ativa={ativa} />}

      <Controle itens={daCat} etapa={etapa} setEtapa={setEtapa} />

      <div className="mb-3 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Categoria">
          <button className={chip(!cat)} aria-pressed={!cat} onClick={() => setCat(null)}>Todas</button>
          {cats.map((c) => (
            <button key={c} className={chip(cat === c)} aria-pressed={cat === c} onClick={() => setCat(cat === c ? null : c)}>
              {CATEGORIAS[c] ?? c} <span className="font-mono font-normal">{itens.filter((i) => i.categoria === c).length}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <label className="flex shrink-0 items-center gap-1.5 text-xs text-osso-2">
            <input type="checkbox" checked={soPrevia} onChange={(e) => setSoPrevia(e.target.checked)} className="accent-[var(--color-osso)]" /> só com prévia
          </label>
          <label className="block w-full lg:w-64">
            <span className="sr-only">Buscar item</span>
            <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar (ex.: s_pills)"
              className="w-full rounded-md border border-borda bg-chao px-3 py-1.5 text-sm placeholder:text-apagado focus:border-osso-2 focus:outline-none" />
          </label>
        </div>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(260px,340px)_1fr]">
        {visiveis.length === 0 ? (
          <Vazio>Nenhum item com esse filtro.{soPrevia && ' Desmarque "só com prévia" para ver os itens ainda sem vídeo.'}</Vazio>
        ) : (
          <ul ref={lista} className="divide-y divide-borda overflow-y-auto rounded-md border border-borda lg:max-h-[calc(100dvh-3rem)]" aria-label="Itens">
            {visiveis.map((i) => (
              <li key={i.id} data-id={i.id}>
                <button onClick={() => setAbertoId(i.id)} aria-current={i.id === aberto?.id}
                  className={`flex w-full items-center gap-2.5 px-3 py-2 text-left ${i.id === aberto?.id ? 'bg-chao shadow-[inset_3px_0_0_var(--color-osso)]' : 'hover:bg-chao'}`}>
                  <Ponto cor={ETAPA[i.etapa].cor} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-mono text-sm font-semibold">{i.id.split('.').slice(1).join('.')}</span>
                    <span className="block truncate text-[11px] text-apagado">
                      {ETAPA[i.etapa].nome}{i.previa_path ? '' : ' · sem prévia'}{i.episodios.length ? ` · ${i.episodios.length} eps` : ''}
                    </span>
                  </span>
                  {i.notas_abertas > 0 && (
                    <span className="shrink-0 rounded-full px-1.5 font-mono text-[11px] font-bold text-noite" style={{ background: ETAPA[i.etapa].cor }}
                      title={`${i.notas_abertas} anotação(ões) aberta(s) de ${i.notas_total}`}>
                      {i.notas_abertas}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
        {aberto && membro && (
          <Detalhe key={aberto.id} item={aberto} membroId={membro.id} membroNome={membro.nome} posicao={`${idx + 1}/${visiveis.length}`} sessao={ativa?.id ?? null} />
        )}
      </div>
    </>
  )
}
