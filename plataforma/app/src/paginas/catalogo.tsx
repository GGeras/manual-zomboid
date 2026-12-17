import { Fragment, memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState, type KeyboardEvent as TeclaReact, type RefObject } from 'react'
import { useSearchParams } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { NOTA_REVISAR, nota3d, textoNota } from '../moveis3d'
import { useAuth } from '../auth'
import { Carregando, Erro, Vazio } from '../componentes/ui'
import { dadosDoTxt, foraDoCatalogo, prefetchNotas, prefetchPrevia, useAcoesCatalogo, useApagarItem, useAcoesSessao, useCatalogo, useNotas, useNotasAbertas, useNotasDasSessoes, usePrecarregar, usePrevia, usePreviaAnterior, useSessoes } from '../dados'
import { baixarTxt, gerarTxt, nomeDoTxt } from '../catalogo-txt'
import { ERROS, MARCAS, MOTIVOS_RUIDO, TAGS, comParte, comTag, lerParte, partesDa, errosDa, lerErro, lerMarca, lerTag, notaDeMarca, tagDoErro, tagsDa, type Erro as ErroComum, type Tag } from '../catalogo-tags'
import { idsComRascunho, temConteudo, useRascunho, useVersaoRascunhos, type ModoNota, type Rascunho } from '../rascunho'
import { PlayerPrevia } from '../componentes/player-previa'
import { MiniaturaItem } from '../sandbox/miniatura'
import { COM_PAINEL, PainelTipo, PreviaViva, VIVOS } from './catalogo-tipos'
import { FAMILIAS, perfilDe, porFamilia, type Perfil } from '../catalogo-perfis'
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
/** Nome do tipo (perfil em catalogo-perfis.ts: nome, símbolo, o que olhar, layout). */
const nomeCat = (c: string) => perfilDe(c).nome
/** Catálogo do Zomboid × Multiverso: categorias mv_* ficam num catálogo à parte. */
export const ehMultiverso = (categoria: string) => categoria.startsWith('mv_')
const sem = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
const seg = (t: number) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`
export const data = (s: string) => new Date(s).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
export const chip = (ativo: boolean) =>
  `rounded-md border px-2.5 py-1 text-xs font-semibold ${ativo ? 'border-osso bg-osso text-noite' : 'border-borda text-osso-2 hover:border-osso-2'}`
const digitando = (e: KeyboardEvent) => e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)
/** Função com identidade fixa que sempre chama a versão mais nova (deixa as linhas memorizadas não redesenharem). */
function useEstavel<A extends unknown[], R>(f: (...a: A) => R): (...a: A) => R {
  const r = useRef(f)
  r.current = f
  return useCallback((...a: A) => r.current(...a), [])
}

/** Apagar já um item que saiu do catálogo (senão a Central apaga sozinha em 7 dias). Some com anotações e nichos. */
export function BotaoApagar({ item, className = '' }: { item: ItemCatalogo; className?: string }) {
  const apagar = useApagarItem()
  const clique = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation()
    if (confirm(`Apagar ${item.id} da Central agora?
Já saiu do catálogo do repo; some com prévia, anotações e nichos. Não tem volta.`)) apagar.mutate(item.id)
  }
  return (
    <span className={className}>
      <button onClick={clique} disabled={apagar.isPending} className="rounded border border-sangue/60 px-2 py-0.5 text-xs text-sangue hover:bg-sangue/10 disabled:opacity-40">
        {apagar.isPending ? 'Apagando…' : 'Apagar'}
      </button>
      {apagar.error && <span className="ml-2 text-xs text-sangue" role="alert">{apagar.error.message}</span>}
    </span>
  )
}

/** Nota do móvel 3D (contorno × desenho do jogo); abaixo de NOTA_REVISAR fica em alerta. */
function Nota3D({ id }: { id: string }) {
  const n = nota3d(id)
  if (n == null) return null
  const ruim = n < NOTA_REVISAR
  return (
    <span className={ruim ? 'font-bold text-alerta' : 'text-apagado'}
      title={`Modelo 3D: o contorno bate ${Math.round(n * 100)}% com o desenho do jogo${ruim ? ' — rever (anote "[Forma 3D]"; a próxima geração testa outros formatos)' : ''}`}>
      · 3D {textoNota(n)}{ruim ? ' ⚠' : ''}
    </span>
  )
}

export function Ponto({ cor }: { cor: string }) {
  return <span className="size-2 shrink-0 rounded-full" style={{ background: cor }} aria-hidden />
}

/* ---------- painel de controle: uma caixa por etapa (clicável = filtro) ---------- */
const Controle = memo(function Controle({ itens, etapa, setEtapa }: { itens: ItemCatalogo[]; etapa: Etapa | null; setEtapa: (e: Etapa | null) => void }) {
  const soma = (f: (i: ItemCatalogo) => number) => itens.reduce((n, i) => n + f(i), 0)
  const notas: Partial<Record<Etapa, number>> = {
    anotado: soma((i) => i.notas_anotadas), 'sem render': soma((i) => i.notas_sem_render), 'para conferir': soma((i) => i.notas_para_conferir),
  }
  const comNota = itens.filter((i) => i.notas_total > 0).length
  const abertas = soma((i) => i.notas_abertas)
  const resolvidas = soma((i) => i.notas_total - i.notas_abertas)
  return (
    <section aria-label="Etapas" className="flex min-w-0 flex-wrap items-center gap-1">
      {/* uma linha (antes: um card por etapa): a lista e o item ganham a altura */}
      {ETAPAS.map((e) => {
        const n = itens.filter((i) => i.etapa === e).length
        const ativo = etapa === e
        return (
          <button key={e} onClick={() => setEtapa(ativo ? null : e)} aria-pressed={ativo}
            title={`${ETAPA[e].dica}${notas[e] !== undefined ? ` · ${notas[e]} anotação(ões)` : ''} · clique filtra`}
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs ${ativo ? 'border-osso bg-chao text-osso' : 'border-borda text-osso-2 hover:border-osso-2'}`}>
            <Ponto cor={ETAPA[e].cor} />{ETAPA[e].nome}<b className="font-mono text-osso">{n}</b>
          </button>
        )
      })}
      <span className="hud ml-1 text-apagado" title={`${comNota} itens com anotação · ${resolvidas} resolvidas · ${itens.filter((i) => i.previa_path).length} de ${itens.length} com prévia`}>
        {abertas} abertas · {resolvidas} resolvidas
      </span>
    </section>
  )
})

/* ---------- sessão de revisão: começar, encerrar e baixar o .txt ---------- */
async function baixarSessao(sessao: SessaoRevisao, revisor: string) {
  const d = await dadosDoTxt({ sessao: sessao.id })
  baixarTxt(nomeDoTxt({ revisor, inicio: sessao.iniciada_em }),
    gerarTxt({ revisor, titulo: 'Revisão', sessaoId: sessao.id, inicio: sessao.iniciada_em, fim: sessao.encerrada_em, ...d }))
}

export const Revisao = memo(function Revisao({ membro, ativa }: { membro: Membro; ativa: SessaoRevisao | null }) {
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
    <section aria-label="Sessão de revisão" className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        {ativa && c ? (
          <span className="flex flex-wrap items-center gap-2 rounded-full border border-sangue bg-sangue/10 py-0.5 pl-3 pr-0.5 text-xs" title="Tudo o que você anotar ou aprovar agora entra nesta revisão">
            <span className="inline-block size-2 animate-pulse rounded-full bg-sangue" aria-hidden />
            <b>Revisão</b> desde {new Date(ativa.iniciada_em).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} ·
            <b className="font-mono">{c.notas}</b> anotaç{c.notas === 1 ? 'ão' : 'ões'} em <b className="font-mono">{c.itens}</b>
            <button onClick={() => baixar(ativa, membro.nome)} disabled={!!baixando} className="rounded-full px-2 py-0.5 text-osso-2 hover:text-osso disabled:opacity-40" title="Baixar .txt parcial">.txt</button>
            <button onClick={() => encerrar(ativa)} disabled={acoes.encerrar.isPending || !!baixando} className="rounded-full bg-sangue px-2.5 py-0.5 font-bold text-noite disabled:opacity-40">Encerrar e baixar</button>
          </span>
        ) : (
          <>
            <button onClick={() => acoes.comecar.mutate()} disabled={acoes.comecar.isPending} className={`${botao} bg-sangue py-1 text-xs text-noite`} title="Junta o que você anotar e aprovar num .txt para o Claude corrigir em lote">Começar revisão</button>
            <button onClick={exportarAbertas} disabled={!!baixando} className="text-xs text-osso-2 underline-offset-4 hover:underline" title="Baixar todas as minhas anotações abertas (.txt)">minhas abertas (.txt)</button>
          </>
        )}
        <button onClick={() => setHistorico(!historico)} aria-expanded={historico} className="text-xs text-osso-2 underline-offset-4 hover:underline">
          anteriores ({sessoes.filter((s) => s.encerrada_em).length})
        </button>
      </div>
      <div>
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
})

/* ---------- prévia: atual, anterior ou as duas lado a lado (player com velocidade, quadro, trecho, zoom e fundo) ---------- */
/** Tipo real da prévia, pela extensão do arquivo: o campo `previa` do catálogo diz 'imagem' para objetos/modelos/animais que são renderizados em .mp4. */
const tipoPor = (caminho: string | null | undefined, padrao: ItemCatalogo['previa']): ItemCatalogo['previa'] => {
  const ext = (caminho ?? '').split('?')[0].split('.').pop()?.toLowerCase()
  return ext === 'mp4' || ext === 'webm' ? 'video' : ext === 'mp3' || ext === 'ogg' ? 'audio' : ext === 'jpg' || ext === 'jpeg' || ext === 'png' ? 'imagem' : padrao
}
type ModoPrevia = 'atual' | 'anterior' | 'lado'
const Previa = memo(function Previa({ item, video, notas, todas, grande, perfil, onAspecto }: {
  item: ItemCatalogo; video: RefObject<HTMLMediaElement | null>; notas: NotaCatalogo[]; todas: NotaCatalogo[]; grande: boolean
  perfil: Perfil; onAspecto: (r: number) => void
}) {
  const { data: url, isLoading, error } = usePrevia(item.previa_path)
  const { data: ant } = usePreviaAnterior(item.previa_path ? item.id : null)
  const videoAnt = useRef<HTMLMediaElement>(null)
  const [modo, setModo] = useState<ModoPrevia>('atual')
  const [juntos, setJuntos] = useState(true)
  const lado = modo === 'lado' && !!ant

  // lado a lado "juntos": a anterior segue play, pausa, posição e velocidade da atual
  useEffect(() => {
    if (!lado || !juntos) return
    const a = video.current, b = videoAnt.current
    if (!a || !b) return
    const seguir = () => {
      b.playbackRate = a.playbackRate
      if (Math.abs(b.currentTime - a.currentTime) > 0.1) b.currentTime = Math.min(a.currentTime, b.duration || a.currentTime)
      if (a.paused && !b.paused) b.pause()
      else if (!a.paused && b.paused) b.play().catch(() => {})
    }
    const evs = ['play', 'pause', 'seeked', 'ratechange']
    evs.forEach((e) => a.addEventListener(e, seguir))
    seguir()
    return () => evs.forEach((e) => a.removeEventListener(e, seguir))
  }, [lado, juntos, url, ant?.url, video])

  const som = perfil.aspecto === 'audio' || tipoPor(item.previa_path, item.previa) === 'audio'
  const caixa = `mx-auto w-full rounded-md border border-borda bg-chao ${som ? 'h-20' : grande ? 'max-h-[calc(var(--area)-20rem)]' : 'max-h-[56vh]'}`
  const prop = som ? undefined : { aspectRatio: String(perfil.aspecto === 'audio' ? 9 / 16 : perfil.aspecto) }
  if (!item.previa_path) return <div className={`${caixa} grid place-items-center p-4 text-center text-sm text-apagado`} style={prop}>Sem prévia ainda<br />(catalogo.bat e subir)</div>
  if (isLoading) return <div className={`${caixa} grid place-items-center`} style={prop}><Carregando /></div>
  if (error || !url) return <div className={`${caixa} grid place-items-center p-4 text-sm text-sangue`} style={prop} role="alert">Prévia indisponível</div>
  const marcasDe = (ns: NotaCatalogo[]) => ns.filter((n) => n.tempo != null).map((n) => ({ tempo: n.tempo!, cor: ESTADO[n.estado].cor, titulo: n.nota }))
  const vAnt = ant?.versao ? `v${ant.versao}` : 'anterior'
  const notasAnt = ant?.versao ? todas.filter((n) => n.versao === ant.versao) : []
  const velha = item.previa_hash !== item.hash && (
    <span className="hud absolute left-2 top-2 z-10 rounded bg-alerta px-1.5 py-0.5 text-[0.625rem] text-noite">prévia da versão antiga</span>
  )
  const rotulo = (t: string) => <p className="hud mb-1 text-center text-osso-2">{t}</p>

  return (
    <div className="min-w-0">
      {ant && (
        <div className="mb-2 flex flex-wrap items-center gap-1" role="group" aria-label="Versão da prévia">
          {([['atual', `Atual v${item.versao}`], ['anterior', `Anterior ${vAnt}`], ['lado', 'Lado a lado']] as const).map(([m, nome]) => (
            <button key={m} onClick={() => setModo(m)} aria-pressed={modo === m} className={chip(modo === m)}
              title={m === 'lado' ? 'As duas versões juntas para comparar' : undefined}>{nome}</button>
          ))}
          {lado && (
            <label className="ml-1 flex items-center gap-1 text-xs text-osso-2" title="A anterior acompanha play, pausa, posição e velocidade da atual">
              <input type="checkbox" checked={juntos} onChange={(e) => setJuntos(e.target.checked)} className="accent-[var(--color-osso)]" /> juntas
            </label>
          )}
        </div>
      )}
      {lado ? (
        <div className="grid grid-cols-2 gap-2">
          <div className="relative min-w-0">{rotulo(`Atual · v${item.versao}`)}{velha}
            <PlayerPrevia key={url} url={url} tipo={tipoPor(item.previa_path, item.previa)} nome={item.nome} video={video} marcas={marcasDe(notas)} grande={grande} aspecto={perfil.aspecto === 'audio' ? undefined : perfil.aspecto} simbolo={perfil.simbolo} onAspecto={onAspecto} />
          </div>
          <div className="min-w-0">{rotulo(`Anterior · ${vAnt}`)}
            <PlayerPrevia key={ant.url} url={ant.url} tipo={tipoPor(ant.caminho, item.previa)} nome={item.nome} video={videoAnt} marcas={marcasDe(notasAnt)} grande={grande} aspecto={perfil.aspecto === 'audio' ? undefined : perfil.aspecto} simbolo={perfil.simbolo}
              atalhos={false} controles={!juntos} />
          </div>
        </div>
      ) : modo === 'anterior' && ant ? (
        <div className="relative">
          <span className="hud absolute left-2 top-2 z-10 rounded bg-osso-2 px-1.5 py-0.5 text-[0.625rem] text-noite">versão anterior · {vAnt}</span>
          <PlayerPrevia key={ant.url} url={ant.url} tipo={tipoPor(ant.caminho, item.previa)} nome={item.nome} video={videoAnt} marcas={marcasDe(notasAnt)} grande={grande} aspecto={perfil.aspecto === 'audio' ? undefined : perfil.aspecto} simbolo={perfil.simbolo} />
        </div>
      ) : (
        <div className="relative">
          {velha}
          <PlayerPrevia key={url} url={url} tipo={tipoPor(item.previa_path, item.previa)} nome={item.nome} video={video} marcas={marcasDe(notas)} grande={grande} aspecto={perfil.aspecto === 'audio' ? undefined : perfil.aspecto} simbolo={perfil.simbolo} onAspecto={onAspecto} />
        </div>
      )}
    </div>
  )
})

/* ---------- histórico por versão: o que foi pedido em cada versão e o que já foi resolvido ---------- */
function Historico({ notas, versao, membroNome, acoes, irPara }: {
  notas: NotaCatalogo[]; versao: number; membroNome: string; acoes: ReturnType<typeof useAcoesCatalogo>; irPara: (t: number) => void
}) {
  const [aberto, setAberto] = useState(false)
  const versoes = [...new Set(notas.map((n) => n.versao))].sort((a, b) => b - a)
  if (!notas.length) return null
  return (
    <div className="mt-3">
      <button onClick={() => setAberto(!aberto)} aria-expanded={aberto} className="text-xs font-semibold text-osso-2 underline-offset-4 hover:underline">
        {aberto ? 'Esconder' : 'Ver'} histórico por versão ({notas.length} anotaç{notas.length === 1 ? 'ão' : 'ões'} em {versoes.length} versõ{versoes.length === 1 ? 'ão' : 'es'})
      </button>
      {aberto && versoes.map((v) => {
        const ns = notas.filter((n) => n.versao === v)
        const feitas = ns.filter((n) => n.resolvida).length
        return (
          <section key={v} className="mt-2" aria-label={`Versão ${v}`}>
            <h4 className="hud mb-1 flex items-center gap-2 text-osso-2">
              <span className="text-osso">v{v}{v === versao ? ' (atual)' : ''}</span>
              <span>{ns.length} pedido{ns.length === 1 ? '' : 's'} · {feitas} resolvido{feitas === 1 ? '' : 's'}</span>
            </h4>
            <ul className="space-y-2">{ns.map((n) => <Nota key={n.id} n={n} minha={!n.resolvida && n.autor_nome === membroNome} acoes={acoes} irPara={irPara} />)}</ul>
          </section>
        )
      })}
    </div>
  )
}

/* ---------- etiqueta da anotação: chip colorido (marca do catálogo em âmbar) ---------- */
function Etiqueta({ tag }: { tag: Tag }) {
  const marca = MARCAS.some((m) => m.id === tag.id)
  return (
    <span title={`Onde corrigir: ${tag.onde}`}
      className={`mr-1.5 inline-block rounded px-1.5 py-0.5 align-[1px] text-[0.6875rem] font-bold ${marca ? 'bg-alerta text-noite' : 'bg-borda text-osso'}`}>
      {tag.nome}
    </span>
  )
}

/* ---------- uma anotação ---------- */
export function Nota({ n, minha, acoes, irPara, abrir }: {
  n: NotaCatalogo; minha: boolean; acoes: ReturnType<typeof useAcoesCatalogo>; irPara: (t: number) => void; abrir?: (id: string) => void
}) {
  const ocupado = acoes.resolver.isPending || acoes.apagar.isPending
  const { tag, texto } = lerTag(n.nota)
  const marca = lerMarca(n.nota)
  return (
    <li className={`rounded-md border p-2.5 ${marca && !n.resolvida ? 'border-alerta/60' : 'border-borda'} ${n.resolvida ? 'opacity-60' : ''}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="hud flex items-center gap-1.5 text-osso-2"><Ponto cor={ESTADO[n.estado].cor} />{ESTADO[n.estado].nome}</span>
        <span className="text-[0.6875rem] text-apagado">v{n.versao} · {n.autor_nome} · {data(n.criado_em)}</span>
      </div>
      <p className="mt-1.5 whitespace-pre-wrap text-sm">
        {n.tempo != null && (
          <button onClick={() => irPara(n.tempo!)} className="mr-1.5 rounded bg-chao px-1.5 py-0.5 font-mono text-xs text-osso hover:bg-borda" title="Ir para esse momento do vídeo">
            ▶ {seg(n.tempo)}
          </button>
        )}
        {n.ponto && <span className="mr-1.5 rounded bg-chao px-1.5 py-0.5 font-mono text-xs text-osso-2" title="Anotada num ponto do mapa (aba Mapas)">⌖ {n.ponto.x.toFixed(0)}, {n.ponto.z.toFixed(0)}</span>}
        {tag && <Etiqueta tag={tag} />}
        {marca?.marca === 'duplicado' ? (
          <>de {abrir
            ? <button onClick={() => abrir(marca.alvo)} className="font-mono font-semibold underline underline-offset-2 hover:text-alerta" title="Abrir esse item">{marca.alvo}</button>
            : <b className="font-mono">{marca.alvo}</b>}
            {marca.porque && ` — ${marca.porque}`}</>
        ) : texto}
      </p>
      {n.resolvida && n.resolvida_por_nome && <p className="mt-1 text-[0.6875rem] text-apagado">resolvida por {n.resolvida_por_nome} · {data(n.resolvida_em!)}</p>}
      <div className="mt-2 flex gap-3 text-xs">
        <button disabled={ocupado} onClick={() => acoes.resolver.mutate({ id: n.id, resolvida: !n.resolvida, itemId: n.item_id })} className="font-semibold text-osso underline-offset-4 hover:underline disabled:opacity-50">
          {n.resolvida ? 'Reabrir' : 'Resolver'}
        </button>
        {minha && !n.resolvida && (
          <button disabled={ocupado} onClick={() => { if (confirm('Apagar esta anotação?')) acoes.apagar.mutate({ id: n.id, itemId: n.item_id }) }} className="text-apagado underline-offset-4 hover:text-sangue hover:underline disabled:opacity-50">
            Apagar
          </button>
        )}
      </div>
    </li>
  )
}

/* ---------- anotar: ajuste (etiquetas da categoria) · duplicado · ruído — rascunho guardado no navegador ---------- */
const MODOS: { id: ModoNota; nome: string; dica: string }[] = [
  { id: 'ajuste', nome: 'Ajuste', dica: 'Algo para corrigir no código' },
  { id: 'duplicado', nome: 'Duplicado', dica: 'O mesmo que outro item do catálogo' },
  { id: 'ruido', nome: 'Ruído', dica: 'Não devia estar no catálogo' },
]
const campoCss = 'w-full rounded-md border border-borda bg-chao px-3 py-2 text-sm placeholder:text-apagado focus:border-osso-2 focus:outline-none'
/** Base do id para achar parecidos: "animal.cow_02" → "cow". */
const base = (id: string) => sem(id.split('.').slice(1).join('.')).replace(/[_\-.]?\d+$/, '').replace(/[_\-.](ogg|wav|mp3)$/, '')

/** Última anotação de ajuste salva (nesta aba): R repete no item seguinte. */
const K_ULTIMA = 'mz:catalogo-ultima'
type Ultima = { tag: string | null; texto: string }
export const lerUltima = (): Ultima | null => { try { return JSON.parse(sessionStorage.getItem(K_ULTIMA) ?? 'null') } catch { return null } }
const guardarUltima = (u: Ultima) => { try { sessionStorage.setItem(K_ULTIMA, JSON.stringify(u)) } catch { /* sem espaço: só não repete */ } }

function Anotar({ item, itens, r, mudar, campo, video, tempoOk, sessao, salvando, onSalvar, abrir, marcar }: {
  item: ItemCatalogo; itens: ItemCatalogo[]; r: Rascunho; mudar: (m: Partial<Rascunho>) => void
  campo: RefObject<HTMLTextAreaElement | null>; video: RefObject<HTMLMediaElement | null>; tempoOk: boolean; sessao: string | null
  salvando: boolean; onSalvar: (nota: string, tempo: number | null, modo: ModoNota, proximo: boolean) => void; abrir: (id: string) => void; marcar: () => void
}) {
  const erros = errosDa(item.categoria), tags = tagsDa(item.categoria), partes = partesDa(item.categoria)
  const tag = TAGS.find((t) => t.id === r.tag) ?? null
  const alvoItem = r.modo === 'duplicado' ? itens.find((i) => i.id === r.alvo.trim()) : undefined
  const problema = r.modo === 'ajuste' ? (r.texto.trim() ? null : 'Escreva o ajuste')
    : r.modo === 'duplicado'
      ? (!r.alvo.trim() ? 'Diga de qual item é duplicado' : !alvoItem ? 'Esse id não está no catálogo' : alvoItem.id === item.id ? 'Não pode ser duplicado de si mesmo' : null)
      : (r.alvo.trim() ? null : 'Escolha ou escreva o motivo')
  const parecidos = useMemo(() => {
    if (r.modo !== 'duplicado') return []
    const b = base(item.id)
    return itens.filter((i) => i.id !== item.id && i.categoria === item.categoria && b && base(i.id) === b).slice(0, 6)
  }, [r.modo, item.id, item.categoria, itens])
  const opcoes = useMemo(() => [...itens].filter((i) => i.id !== item.id)
    .sort((a, b) => Number(a.categoria !== item.categoria) - Number(b.categoria !== item.categoria) || a.id.localeCompare(b.id)), [itens, item.id, item.categoria])

  // erro comum: troca a etiqueta e o começo do texto, mantendo o detalhe que já foi escrito
  const usarErro = (e: ErroComum) => {
    const atual = lerErro(r.texto)
    const resto = atual ? r.texto.slice(atual.texto.length).replace(/^[.:;,\s]+/, '') : r.texto
    const novo = `${e.texto}. ${resto}`
    mudar({ tag: e.tag, texto: novo })
    requestAnimationFrame(() => { const c = campo.current; if (c) { c.focus(); c.setSelectionRange(novo.length, novo.length) } })
  }
  const trocar = (m: ModoNota) => { if (m !== r.modo) mudar({ modo: m, alvo: '', porque: '' }) }
  const salvar = (proximo = false) => {
    if (problema || salvando) return
    if (r.modo === 'ajuste') { guardarUltima({ tag: r.tag, texto: r.texto }); onSalvar(comTag(tag, r.texto), r.tempo, 'ajuste', proximo) }
    else onSalvar(notaDeMarca(r.modo, r.alvo, r.porque), null, r.modo, proximo)
  }
  const ctrlEnter = (e: TeclaReact) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); salvar(e.shiftKey) }
    else if (e.key === 'Escape') (e.target as HTMLElement).blur()   // sai do campo: os atalhos voltam a valer (o rascunho fica)
  }
  const ultima = lerUltima()
  const repetir = () => {
    if (!ultima) return
    mudar({ modo: 'ajuste', alvo: '', porque: '', tag: ultima.tag, texto: ultima.texto })
    requestAnimationFrame(() => { const c = campo.current; if (c) { c.focus(); c.setSelectionRange(ultima.texto.length, ultima.texto.length) } })
  }
  // erro comum + o que já foi escrito, salvo de uma vez (Shift+número) e vai ao próximo
  const anotarErroEIr = (e: ErroComum) => {
    if (salvando) return
    const atual = r.modo === 'ajuste' ? lerErro(r.texto) : null
    const resto = r.modo !== 'ajuste' ? '' : atual ? r.texto.slice(atual.texto.length).replace(/^[.:;,\s]+/, '') : r.texto
    const texto = `${e.texto}.${resto.trim() ? ` ${resto.trim()}` : ''}`
    const t = TAGS.find((x) => x.id === e.tag) ?? null
    guardarUltima({ tag: e.tag, texto })
    onSalvar(comTag(t, texto), r.modo === 'ajuste' ? r.tempo : null, 'ajuste', true)
  }
  // fora do campo: 1–9 aplica o erro comum daquele número; Shift+1–9 anota e vai ao próximo; R repete a última
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (digitando(e) || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'r' && ultima) { e.preventDefault(); repetir(); return }
      const num = /^Digit([1-9])$/.exec(e.code)?.[1] ?? (/^[1-9]$/.test(e.key) ? e.key : null)
      if (!num) return
      const x = erros[Number(num) - 1]
      if (!x) return
      e.preventDefault()
      if (e.shiftKey) { anotarErroEIr(x); return }
      if (r.modo !== 'ajuste') mudar({ modo: 'ajuste', alvo: '', porque: '' })
      usarErro(x)
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  })
  const pilula = (ativo: boolean, cor: 'sangue' | 'alerta' = 'sangue') => `rounded-full border px-2 py-0.5 text-[0.6875rem] font-semibold ${
    cor === 'sangue'
      ? ativo ? 'border-sangue bg-sangue text-noite' : 'border-sangue/50 text-osso hover:border-sangue'
      : ativo ? 'border-alerta bg-alerta text-noite' : 'border-alerta/50 text-osso hover:border-alerta'}`

  return (
    <form onSubmit={(e) => { e.preventDefault(); salvar() }} className="rounded-md border border-borda p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-semibold">Anotar {sessao && <span className="hud ml-1 text-sangue">· na revisão</span>}</span>
        {temConteudo(r) && <span className="hud text-alerta" title="Guardado neste navegador: F5 ou trocar de item não apaga">● rascunho guardado</span>}
      </div>

      <div className="mb-2 grid grid-cols-3 gap-1 rounded-md bg-chao p-1" role="tablist" aria-label="Tipo da anotação">
        {MODOS.map((m) => (
          <button key={m.id} type="button" role="tab" aria-selected={r.modo === m.id} onClick={() => trocar(m.id)} title={m.dica}
            className={`rounded px-2 py-1 text-xs font-bold ${r.modo === m.id ? (m.id === 'ajuste' ? 'bg-osso text-noite' : 'bg-alerta text-noite') : 'text-osso-2 hover:text-osso'}`}>
            {m.nome}
          </button>
        ))}
      </div>

      {r.modo === 'ajuste' && (
        <>
          {ultima && !temConteudo(r) && (
            <button type="button" onClick={repetir} className="mb-2 flex w-full items-center gap-2 rounded-md border border-dashed border-borda px-2 py-1 text-left text-xs text-osso-2 hover:border-osso-2 hover:text-osso"
              title="Repetir a última anotação salva (R)">
              <span className="shrink-0 font-semibold">↻ Repetir a última</span>
              <span className="min-w-0 flex-1 truncate text-apagado">{ultima.tag ? `[${TAGS.find((t) => t.id === ultima.tag)?.nome}] ` : ''}{ultima.texto}</span>
              <kbd className="shrink-0 font-mono opacity-70">R</kbd>
            </button>
          )}
          <p className="hud mb-1 text-apagado">Erros comuns · {nomeCat(item.categoria)} <span className="normal-case opacity-70">· número aplica · Shift+número anota e segue</span></p>
          <div className="flex flex-wrap gap-1" role="group" aria-label="Erros comuns">
            {erros.map((x, k) => {
              const ativo = lerErro(r.texto)?.id === x.id
              return (
                <button key={x.id} type="button" onClick={(ev) => (ev.shiftKey ? anotarErroEIr(x) : usarErro(x))} aria-pressed={ativo}
                  title={`Etiqueta: ${tagDoErro(x)?.nome}${k < 9 ? ` · tecla ${k + 1} (Shift+${k + 1} ou Shift+clique: anota e vai ao próximo)` : ' · Shift+clique: anota e vai ao próximo'}`} className={pilula(ativo)}>
                  {k < 9 && <span className="mr-1 font-mono opacity-60">{k + 1}</span>}{x.texto}
                </button>
              )
            })}
          </div>
          <p className="hud mb-1 mt-2 text-apagado">Tipo do ajuste</p>
          <div className="flex flex-wrap gap-1" role="group" aria-label="Tipo do ajuste">
            {tags.map((x) => (
              <button key={x.id} type="button" onClick={() => mudar({ tag: tag?.id === x.id ? null : x.id })} aria-pressed={tag?.id === x.id} title={`Onde corrigir: ${x.onde}`}
                className={`rounded px-1.5 py-0.5 text-[0.6875rem] font-semibold ${tag?.id === x.id ? 'bg-osso text-noite' : 'bg-chao text-osso-2 hover:text-osso'}`}>{x.nome}</button>
            ))}
          </div>
          {partes.length > 0 && (
            <>
              <p className="hud mb-1 mt-2 text-apagado">Parte · {nomeCat(item.categoria)}</p>
              <div className="flex flex-wrap gap-1" role="group" aria-label="Parte do elemento">
                {partes.map((x) => {
                  const ativo = lerParte(r.texto) === x
                  return (
                    <button key={x} type="button" aria-pressed={ativo} onClick={() => mudar({ texto: comParte(r.texto, x) })} title="Acrescenta “Parte: …” no fim do texto"
                      className={`rounded border px-1.5 py-0.5 text-[0.6875rem] font-semibold ${ativo ? 'border-osso bg-osso text-noite' : 'border-borda text-osso-2 hover:text-osso'}`}>{x}</button>
                  )
                })}
              </div>
            </>
          )}
          <textarea id="nota" ref={campo} value={r.texto} onChange={(e) => mudar({ texto: e.target.value })} rows={3} onKeyDown={ctrlEnter}
            className={`${campoCss} mt-2`}
            placeholder={tag ? `[${tag.nome}] o que mudar (N foca aqui)` : 'Um ajuste por anotação: o que está errado e como deve ficar (N foca aqui)'} />
        </>
      )}

      {r.modo === 'duplicado' && (
        <>
          <label className="block text-xs text-osso-2" htmlFor="dup">Duplicado de qual item? <span className="text-apagado">(o que deve ficar)</span></label>
          <input id="dup" list="ids-catalogo" value={r.alvo} onChange={(e) => mudar({ alvo: e.target.value })} onKeyDown={ctrlEnter} autoComplete="off"
            className={`${campoCss} mt-1 font-mono`} placeholder={`ex.: ${item.categoria}.…`} />
          <datalist id="ids-catalogo">{opcoes.map((i) => <option key={i.id} value={i.id}>{i.nome}</option>)}</datalist>
          {parecidos.length > 0 && (
            <div className="mt-1.5 flex flex-wrap items-center gap-1">
              <span className="text-[0.6875rem] text-apagado">Parecidos:</span>
              {parecidos.map((i) => (
                <button key={i.id} type="button" onClick={() => mudar({ alvo: i.id })} aria-pressed={r.alvo === i.id} className={pilula(r.alvo === i.id, 'alerta')}>{i.id.split('.').slice(1).join('.')}</button>
              ))}
            </div>
          )}
          {alvoItem && alvoItem.id !== item.id && (
            <p className="mt-1.5 flex items-center gap-2 text-xs text-osso-2">
              <Ponto cor={ETAPA[alvoItem.etapa].cor} /><span className="truncate">{alvoItem.nome}</span>
              <button type="button" onClick={() => abrir(alvoItem.id)} className="shrink-0 font-semibold text-osso underline-offset-4 hover:underline">abrir para comparar</button>
            </p>
          )}
          <textarea ref={campo} value={r.porque} onChange={(e) => mudar({ porque: e.target.value })} rows={2} onKeyDown={ctrlEnter} className={`${campoCss} mt-2`}
            placeholder="Por quê? Ex.: mesma malha e textura, só muda o nome (N foca aqui)" />
        </>
      )}

      {r.modo === 'ruido' && (
        <>
          <p className="mb-1 text-xs text-osso-2">Por que é ruído?</p>
          <div className="flex flex-wrap gap-1" role="group" aria-label="Motivo do ruído">
            {MOTIVOS_RUIDO.map((m) => <button key={m} type="button" onClick={() => mudar({ alvo: r.alvo === m ? '' : m })} aria-pressed={r.alvo === m} className={pilula(r.alvo === m, 'alerta')}>{m}</button>)}
          </div>
          <input value={MOTIVOS_RUIDO.includes(r.alvo) ? '' : r.alvo} onChange={(e) => mudar({ alvo: e.target.value })} onKeyDown={ctrlEnter}
            className={`${campoCss} mt-2`} placeholder="ou escreva outro motivo" aria-label="Outro motivo" />
          <textarea ref={campo} value={r.porque} onChange={(e) => mudar({ porque: e.target.value })} rows={2} onKeyDown={ctrlEnter} className={`${campoCss} mt-2`}
            placeholder="Detalhe (opcional): o que você viu (N foca aqui)" aria-label="Detalhe do que você viu" />
        </>
      )}

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="submit" disabled={!!problema || salvando} title={problema ?? 'Ctrl+Enter'} className={`${chip(true)} disabled:opacity-40`}>
          {salvando ? 'Salvando…' : r.modo === 'ajuste' ? 'Salvar' : `Marcar como ${r.modo === 'duplicado' ? 'duplicado' : 'ruído'}`} <span className="font-normal opacity-70">Ctrl+Enter</span>
        </button>
        <button type="button" onClick={() => salvar(true)} disabled={!!problema || salvando} title={problema ?? 'Salva e abre o próximo item (Ctrl+Shift+Enter)'} className={`${chip(false)} disabled:opacity-40`}>
          e próximo <span className="font-normal opacity-70">+Shift</span>
        </button>
        {r.modo === 'ajuste' && tempoOk && (
          r.tempo == null
            ? <button type="button" onClick={marcar} className={chip(false)} title="Pausa o vídeo e guarda o momento (M)">Marcar momento</button>
            : <button type="button" onClick={() => { const v = video.current; if (v) { v.pause(); v.currentTime = r.tempo! } }} className={chip(false)} title="Ir para o momento">▶ {seg(r.tempo)}</button>
        )}
        {r.modo === 'ajuste' && r.tempo != null && <button type="button" onClick={() => mudar({ tempo: null })} className="text-xs text-apagado hover:text-osso" title="Tirar o momento">✕ momento</button>}
        {temConteudo(r) && (
          <button type="button" onClick={() => { if (confirm('Apagar o que foi escrito?')) mudar({ texto: '', tag: null, tempo: null, alvo: '', porque: '' }) }}
            className="ml-auto text-xs text-apagado underline-offset-4 hover:text-sangue hover:underline">Limpar</button>
        )}
      </div>
      {problema && temConteudo(r) && <p className="mt-1 text-[0.6875rem] text-alerta">{problema}.</p>}
    </form>
  )
}

/* ---------- o que olhar no tipo: lista curta do perfil, abre/fecha e o navegador lembra ---------- */
const K_OLHAR = 'mz:catalogo-olhar'
function OQueOlhar({ perfil }: { perfil: Perfil }) {
  const [aberto, setAberto] = useState(() => { try { return localStorage.getItem(K_OLHAR) !== '0' } catch { return true } })
  if (!perfil.revisar.length) return null
  return (
    <details open={aberto} onToggle={(e) => { const v = e.currentTarget.open; setAberto(v); try { localStorage.setItem(K_OLHAR, v ? '1' : '0') } catch { /* sem espaço */ } }}
      className="rounded-md border border-borda bg-chao/40 px-3 py-2 text-xs">
      <summary className="cursor-default select-none font-semibold text-osso-2 hover:text-osso">O que olhar · {perfil.nome}</summary>
      <ul className="mt-1.5 space-y-1 text-osso-2">
        {perfil.revisar.map((x) => <li key={x} className="flex gap-1.5"><span aria-hidden className="text-apagado">☐</span>{x}</li>)}
      </ul>
    </details>
  )
}

/** Última proporção medida de cada tipo: o próximo item do mesmo tipo já abre no layout certo (sem pular). */
const aspectoVisto = new Map<string, number>()

/* ---------- painel do item: cabeçalho + prévia + decidir (aprovar / anotar) + anotações ---------- */
const Detalhe = memo(function Detalhe({ item, itens, fora, membroId, membroNome, posicao, pendentes, sessao, foco, ir, irPendente, abrir }: {
  item: ItemCatalogo; itens: ItemCatalogo[]; fora: boolean; membroId: number; membroNome: string; posicao: string; pendentes: number; sessao: string | null; foco: boolean
  ir: (d: 1 | -1) => void; irPendente: (d: 1 | -1) => void; abrir: (id: string) => void
}) {
  const acoes = useAcoesCatalogo(membroId, sessao)
  const { data: notas = [], isLoading } = useNotas(item.id)
  const video = useRef<HTMLMediaElement>(null)
  const campo = useRef<HTMLTextAreaElement>(null)
  const perfil = perfilDe(item.categoria)
  // layout pelo formato: som e prévia deitada (tela, céu, cenário largo) = prévia em cima, largura toda; em pé ou quadrada = prévia ao lado
  const [aspecto, setAspecto] = useState<number | 'audio'>(() => (perfil.aspecto === 'audio' ? 'audio' : aspectoVisto.get(item.categoria) ?? perfil.aspecto))
  const mediu = useCallback((r: number) => { aspectoVisto.set(item.categoria, r); setAspecto((a) => (a === 'audio' ? a : r)) }, [item.categoria])
  const largo = aspecto === 'audio' || aspecto >= 1.2 || item.categoria === 'ceu'
  const colunas = largo ? '' : foco ? 'xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]' : aspecto > 0.8 ? 'xl:grid-cols-[minmax(0,360px)_1fr]' : 'xl:grid-cols-[minmax(0,320px)_1fr]'
  const [r, mudar] = useRascunho(item.id)
  const rascunho = temConteudo(r)
  const abertas = useMemo(() => notas.filter((n) => !n.resolvida), [notas])
  const marcas = abertas.flatMap((n) => { const m = lerMarca(n.nota); return m ? [{ n, m }] : [] })
  const tipoPrevia = tipoPor(item.previa_path, item.previa)
  const tempoOk = (tipoPrevia === 'video' || tipoPrevia === 'audio') && !!item.previa_path
  const irPara = (t: number) => { const v = video.current; if (v) { v.pause(); v.currentTime = t } }
  const marcar = () => { const v = video.current; if (v) { v.pause(); mudar({ modo: 'ajuste', tempo: Math.round(v.currentTime * 10) / 10 }) } }
  const aprovado = item.etapa === 'aprovado'
  const podeAprovar = !aprovado && !rascunho && !acoes.aprovar.isPending
  const aprovar = () => { if (podeAprovar) acoes.aprovar.mutate(item, { onSuccess: () => ir(1) }) }
  const salvar = (nota: string, tempo: number | null, modo: ModoNota, proximo: boolean) =>
    acoes.anotar.mutate({ item, nota, tempo }, {
      onSuccess: () => {
        if (modo === 'ajuste') mudar({ texto: '', tag: null, tempo: null })
        else mudar({ modo: 'ajuste', alvo: '', porque: '' })
        if (proximo) ir(1)
        else if (modo === 'ajuste') video.current?.play().catch(() => {})
      },
    })
  const erro = acoes.anotar.error ?? acoes.resolver.error ?? acoes.apagar.error ?? acoes.aprovar.error
  // atalhos do item: N anotar · M marcar momento · Shift+A aprovar
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (digitando(e) || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'n') {
        e.preventDefault()
        const v = video.current
        if (tempoOk && r.modo === 'ajuste' && r.tempo == null && v && !v.paused) marcar()   // N com o vídeo rodando: já guarda o momento
        campo.current?.focus()
      }
      else if (e.key === 'm' && tempoOk) { e.preventDefault(); marcar() }
      else if (e.key === 'A' && e.shiftKey) { e.preventDefault(); aprovar() }
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  })
  const nav = 'grid size-8 place-items-center rounded-md border border-borda text-osso-2 hover:border-osso-2 hover:text-osso'

  return (
    <aside className="rounded-lg border border-borda p-4 lg:h-full lg:overflow-y-auto" aria-label={`Item ${item.nome}`}>
      <header className="mb-3 flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="hud flex flex-wrap items-center gap-1.5 text-osso-2">
            <span className="inline-flex items-center gap-1 rounded bg-borda px-1.5 py-0.5 text-osso" title={perfil.resumo}>
              <span aria-hidden>{perfil.simbolo}</span>{perfil.nome}
            </span>
            <span className="inline-flex items-center gap-1.5" title={ETAPA[item.etapa].dica}><Ponto cor={ETAPA[item.etapa].cor} />{ETAPA[item.etapa].nome}</span>
            <span className="text-apagado">· v{item.versao}</span>
            <Nota3D id={item.id} />
          </p>
          <h2 className="mt-0.5 truncate text-lg font-semibold">{item.nome}</h2>
          <p className="truncate font-mono text-xs text-apagado">{item.id}</p>
        </div>
        <span className="hud shrink-0 text-apagado">{posicao}</span>
      </header>

      {marcas.map(({ n, m }) => (
        <p key={n.id} className="mb-2 rounded-md border border-alerta/60 bg-alerta/10 px-3 py-2 text-xs">
          <b className="text-alerta">{m.marca === 'duplicado' ? 'Marcado como duplicado' : 'Marcado como ruído'}</b>{' '}
          {m.marca === 'duplicado'
            ? <>de <button onClick={() => abrir(m.alvo)} className="font-mono font-semibold underline underline-offset-2">{m.alvo}</button></>
            : <>: {m.alvo}</>}
          {m.porque && <span className="text-osso-2"> — {m.porque}</span>}
          <span className="text-apagado"> · {n.autor_nome}</span>
        </p>
      ))}

      <div className={`grid gap-4 ${colunas}`}>
        <div className={`min-w-0 ${largo && aspecto !== 'audio' ? 'mx-auto w-full max-w-3xl' : ''}`}>
          {VIVOS.has(item.categoria) ? <PreviaViva item={item} itens={itens} />
            : <Previa item={item} video={video} notas={abertas} todas={notas} grande={foco} perfil={perfil} onAspecto={mediu} />}
        </div>
        <div className="min-w-0 space-y-3">
          <OQueOlhar perfil={perfil} />
          {(item.aprovado_por || fora) && (
            <div>
              {item.aprovado_por && <p className="text-[0.6875rem] text-apagado">aprovado por {item.aprovado_por} · {data(item.aprovado_em!)}</p>}
              {fora && <p className="mt-1 flex items-center gap-2 text-[0.6875rem] text-alerta">Saiu do catálogo do repo (a Central apaga em 7 dias). <BotaoApagar item={item} /></p>}
            </div>
          )}

          <Anotar item={item} itens={itens} r={r} mudar={mudar} campo={campo} video={video} tempoOk={tempoOk} sessao={sessao}
            salvando={acoes.anotar.isPending} onSalvar={salvar} abrir={abrir} marcar={marcar} />
          {erro && <p className="text-sm text-sangue" role="alert">Não salvou: {erro.message}</p>}
        </div>
      </div>

      {/* configuração do tipo: ficha e voz do personagem, ElevenLabs da voz, céu, filtro */}
      {COM_PAINEL.has(item.categoria) && <PainelTipo item={item} itens={itens} notas={notas} membroId={membroId} sessao={sessao} abrir={abrir} />}

      {/* anotações */}
      <div className="mt-4">
        <h3 className="mb-2 text-sm font-semibold">Anotações abertas <span className="font-mono text-osso-2">{abertas.length}</span></h3>
        {isLoading ? <Carregando /> : abertas.length === 0 ? (
          <p className="text-xs text-apagado">Nenhuma. Se estiver certo, aprove; se não, anote acima.</p>
        ) : (
          <ul className="space-y-2">{abertas.map((n) => <Nota key={n.id} n={n} minha={n.autor_nome === membroNome} acoes={acoes} irPara={irPara} abrir={abrir} />)}</ul>
        )}
        <Historico notas={notas} versao={item.versao} membroNome={membroNome} acoes={acoes} irPara={irPara} />
      </div>

      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 border-t border-borda pt-3 text-xs">
        <dt className="text-apagado">Código</dt><dd className="break-all font-mono">{item.arquivo}</dd>
        {item.parametros && !COM_PAINEL.has(item.categoria) && (<><dt className="text-apagado">Uso</dt><dd className="break-all font-mono">{item.parametros}</dd></>)}
        <dt className="text-apagado">Episódios</dt><dd className="font-mono">{item.episodios.length ? item.episodios.join(', ') : '—'}</dd>
      </dl>

      {/* decidir: sempre à vista no pé do painel (aprovar só sem rascunho escrito) */}
      <div className="sticky -bottom-4 z-10 -mx-4 -mb-4 mt-4 border-t border-borda bg-noite/95 px-4 py-2 backdrop-blur" role="group" aria-label="Decidir">
        {rascunho && !aprovado && <p className="mb-1 text-[0.6875rem] text-alerta">Tem anotação escrita: salve (Ctrl+Enter) ou limpe para poder aprovar.</p>}
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={aprovar} disabled={!podeAprovar} title={rascunho ? 'Salve ou limpe a anotação antes de aprovar' : 'Aprova e vai para o próximo (Shift+A)'}
            className="rounded-md bg-vivo px-4 py-2 text-sm font-bold text-noite disabled:cursor-not-allowed disabled:opacity-40">
            {aprovado ? `✓ Aprovado v${item.versao}` : acoes.aprovar.isPending ? 'Aprovando…'
              : `✓ Aprovar${abertas.length ? ` e resolver ${abertas.length}` : ''}`} <span className="font-normal opacity-70">Shift+A</span>
          </button>
          <button onClick={() => campo.current?.focus()} className={chip(false)} title="Escrever um ajuste (N)">✎ Anotar <span className="font-normal opacity-70">N</span></button>
          <span className="flex-1" />
          <button onClick={() => irPendente(1)} disabled={!pendentes} className={`${chip(false)} disabled:opacity-40`} title="Próximo item a revisar ou para conferir (Shift+J)">
            Próximo pendente <span className="font-mono font-normal opacity-70">{pendentes}</span>
          </button>
          <button onClick={() => ir(-1)} className={nav} title="Anterior (K ou ↑)" aria-label="Item anterior">↑</button>
          <button onClick={() => ir(1)} className={nav} title="Próximo (J ou ↓)" aria-label="Próximo item">↓</button>
        </div>
      </div>
    </aside>
  )
})

/* ---------- uma linha da lista (memorizada: só redesenha a que mudou) ---------- */
let antes = 0
/** O que o leitor de tela fala do item: nome, tipo, etapa e o que pede atenção (cor e sigla não bastam). */
const rotuloItem = (i: ItemCatalogo, marcas: string, rascunho: boolean) => [
  i.id.split('.').slice(1).join('.'), nomeCat(i.categoria), ETAPA[i.etapa].nome,
  i.previa_path ? '' : 'sem prévia',
  i.notas_abertas ? `${i.notas_abertas} anotaç${i.notas_abertas === 1 ? 'ão aberta' : 'ões abertas'}` : '',
  marcas ? `marcado como ${marcas.replace('ruido', 'ruído').replace(',', ' e ')}` : '',
  rascunho ? 'anotação escrita não salva' : '',
].filter(Boolean).join(', ')

/* ---------- um quadro da grade: miniatura + nome (tipos que se reconhecem pela imagem) ---------- */
const QuadroItem = memo(function QuadroItem({ i, atual, marcado, rascunho, comCat, marcas, alterna, abrir, antecipar }: {
  i: ItemCatalogo; atual: boolean; marcado: boolean; rascunho: boolean; comCat: boolean; marcas: string
  alterna: (id: string) => void; abrir: (id: string) => void; antecipar: (i: ItemCatalogo) => void
}) {
  return (
    <li data-id={i.id} className="relative [contain-intrinsic-size:auto_132px] [content-visibility:auto]">
      <button onClick={() => abrir(i.id)} aria-current={atual} aria-label={rotuloItem(i, marcas, rascunho)} title={i.nome}
        onPointerEnter={() => { clearTimeout(antes); antes = window.setTimeout(() => antecipar(i), 120) }} onPointerLeave={() => clearTimeout(antes)}
        className={`flex w-full flex-col gap-1 rounded-md border p-1 text-left ${atual ? 'border-osso bg-chao' : 'border-borda hover:border-osso-2'}`}>
        <MiniaturaItem item={i} className="aspect-square w-full" />
        <span className="flex min-w-0 items-center gap-1">
          <Ponto cor={ETAPA[i.etapa].cor} />
          <span className="truncate font-mono text-[0.6875rem] font-semibold">{i.id.split('.').slice(1).join('.')}</span>
        </span>
        {comCat && <span className="truncate text-[0.625rem] text-apagado">{nomeCat(i.categoria)}</span>}
      </button>
      <input type="checkbox" checked={marcado} onChange={() => alterna(i.id)} aria-label={`Selecionar ${i.id}`} title="Selecionar (X)"
        className={`absolute left-1.5 top-1.5 accent-[var(--color-vivo)] ${marcado ? '' : 'opacity-40 hover:opacity-100 focus:opacity-100'}`} />
      <span className="pointer-events-none absolute right-1.5 top-1.5 flex gap-0.5">
        {marcas && marcas.split(',').map((m) => <span key={m} className="rounded bg-alerta px-1 text-[0.625rem] font-bold text-noite">{m === 'duplicado' ? 'DUP' : 'RUÍDO'}</span>)}
        {rascunho && <span className="rounded bg-noite/80 px-1 text-alerta">✎</span>}
        {i.notas_abertas > 0 && <span className="rounded-full px-1.5 font-mono text-[0.6875rem] font-bold text-noite" style={{ background: ETAPA[i.etapa].cor }}>{i.notas_abertas}</span>}
      </span>
    </li>
  )
})
const LinhaItem = memo(function LinhaItem({ i, atual, marcado, rascunho, comCat, marcas, alterna, abrir, antecipar }: {
  i: ItemCatalogo; atual: boolean; marcado: boolean; rascunho: boolean; comCat: boolean; marcas: string
  alterna: (id: string) => void; abrir: (id: string) => void; antecipar: (i: ItemCatalogo) => void
}) {
  const n3 = nota3d(i.id)
  return (
    // content-visibility: o navegador só desenha as linhas que aparecem (a lista passa de 2000)
    <li data-id={i.id} className="flex items-center [contain-intrinsic-size:auto_44px] [content-visibility:auto]">
      <input type="checkbox" checked={marcado} onChange={() => alterna(i.id)} aria-label={`Selecionar ${i.id}`} title="Selecionar (X)"
        className="ml-3 shrink-0 accent-[var(--color-vivo)]" />
      <button onClick={() => abrir(i.id)} aria-current={atual} aria-label={rotuloItem(i, marcas, rascunho)}
        onPointerEnter={() => { clearTimeout(antes); antes = window.setTimeout(() => antecipar(i), 120) }} onPointerLeave={() => clearTimeout(antes)}
        className={`flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2 text-left ${atual ? 'bg-chao shadow-[inset_3px_0_0_var(--color-osso)]' : 'hover:bg-chao'}`}>
        <Ponto cor={ETAPA[i.etapa].cor} />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-mono text-sm font-semibold">{i.id.split('.').slice(1).join('.')}</span>
          <span className="flex items-center gap-1.5 truncate text-[0.6875rem] text-apagado">
            {comCat && <span className="rounded bg-borda px-1 text-osso-2">{nomeCat(i.categoria)}</span>}
            <span className="truncate">{ETAPA[i.etapa].nome}{i.previa_path ? '' : ' · sem prévia'}{i.episodios.length ? ` · ${i.episodios.length} eps` : ''}</span>
          </span>
        </span>
        {marcas && marcas.split(',').map((m) => <span key={m} className="shrink-0 rounded bg-alerta px-1 text-[0.625rem] font-bold text-noite" title={`Marcado como ${m === 'duplicado' ? 'duplicado' : 'ruído'}`}>{m === 'duplicado' ? 'DUP' : 'RUÍDO'}</span>)}
        {(n3 ?? 1) < NOTA_REVISAR && <span className="shrink-0 rounded bg-alerta px-1 text-[0.625rem] font-bold text-noite" title={`Móvel 3D: contorno ${textoNota(n3!)} — rever a forma`}>3D</span>}
        {rascunho && <span className="shrink-0 text-alerta" title="Anotação escrita e não salva">✎</span>}
        {i.notas_abertas > 0 && (
          <span className="shrink-0 rounded-full px-1.5 font-mono text-[0.6875rem] font-bold text-noite" style={{ background: ETAPA[i.etapa].cor }}
            title={`${i.notas_abertas} anotação(ões) aberta(s) de ${i.notas_total}`}>
            {i.notas_abertas}
          </span>
        )}
      </button>
    </li>
  )
})

/* ---------- página ---------- */
// Filtros e item aberto moram na URL (F5 e link compartilhado voltam ao mesmo ponto); o rascunho mora no navegador.
export function Catalogo() {
  const { membro } = useAuth()
  const { data: bruto, isLoading, error } = useCatalogo()
  const [params, setParams] = useSearchParams()
  const veioDoMapa = params.has('id') && !params.has('cat')   // vindo da aba Mapas: abre direto o item, com ou sem prévia
  const cat = params.has('cat') ? (params.get('cat') === 'todas' ? null : params.get('cat')) : (params.get('id')?.split('.')[0] ?? (params.get('mundo') === 'multiverso' ? null : 'animacao'))
  const mv = params.has('mundo') ? params.get('mundo') === 'multiverso' : ehMultiverso(cat ?? params.get('id') ?? '')   // catálogo aberto: Zomboid ou Multiverso
  const soPrevia = params.has('prev') ? params.get('prev') !== '0' : !veioDoMapa
  const etapa = (ETAPAS as readonly string[]).includes(params.get('etapa') ?? '') ? params.get('etapa') as Etapa : null
  const busca = params.get('q') ?? ''
  const ep = params.get('ep')                       // filtro: itens que um episódio usa
  const ajuste = params.get('erro')                 // filtro: 'erro:<id>' ou 'tag:<id>' nas anotações abertas
  const abertoId = params.get('id')
  const foco = params.get('foco') === '1'           // modo foco: tela inteira, prévia grande
  const soRascunho = params.get('rasc') === '1'     // filtro: só itens com anotação escrita e não salva
  const rever3d = params.get('m3d') === 'rever'     // filtro: móveis 3D cujo contorno não bate com o desenho do jogo
  const perfilCat = cat ? perfilDe(cat) : null
  const vista = (params.get('vista') ?? perfilCat?.vista ?? 'lista') as 'lista' | 'grade'   // grade = miniaturas (padrão do tipo; o botão troca)
  const url = (m: Record<string, string | null>) => setParams((p) => {
    const n = new URLSearchParams(p)
    n.set('cat', cat ?? 'todas'); n.set('prev', soPrevia ? '1' : '0'); n.set('mundo', mv ? 'multiverso' : 'zomboid')
    for (const [k, v] of Object.entries(m)) { if (v == null || v === '') n.delete(k); else n.set(k, v) }
    return n
  }, { replace: true })
  const setCat = (c: string | null) => url({ cat: c ?? 'todas', erro: null, vista: null })
  const setEtapa = useEstavel((e: Etapa | null) => url({ etapa: e }))
  const setAbertoId = useEstavel((id: string) => url({ id }))
  const setFoco = (v: boolean) => url({ foco: v ? '1' : null })

  const { data: abertasTodas = [] } = useNotasAbertas()
  const [sel, setSel] = useState<Set<string>>(new Set())          // seleção para aprovar em lote
  const [ajuda, setAjuda] = useState(false)
  const [lote, setLote] = useState<{ feito: number; total: number } | null>(null)
  const [ajLote, setAjLote] = useState<{ tag: string | null; texto: string } | null>(null)   // ajuste escrito uma vez para todos os selecionados
  const acoesLote = useAcoesCatalogo(membro?.id ?? 0, null)
  const lista = useRef<HTMLUListElement>(null)
  const ultimo = useRef(0)
  const { data: sessoes = [] } = useSessoes()
  const ativa = sessoes.find((x) => membro && x.autor === membro.id && !x.encerrada_em) ?? null
  const versaoRascunhos = useVersaoRascunhos()
  const comRascunho = useMemo(() => idsComRascunho(), [versaoRascunhos])

  // com prévia primeiro, depois por id
  const contaMundo = useMemo(() => (bruto ?? []).reduce((c, i) => { if (i.categoria !== 'camera') c[ehMultiverso(i.categoria) ? 1 : 0]++; return c }, [0, 0]), [bruto])
  const setMundo = (m: boolean) => { setSel(new Set()); url({ mundo: m ? 'multiverso' : 'zomboid', cat: m ? 'todas' : 'animacao', id: null, ep: null, erro: null, etapa: null, q: null }) }
  const itens = useMemo(() => (bruto ?? []).filter((i) => i.categoria !== 'camera' && ehMultiverso(i.categoria) === mv).sort((a, b) => Number(!a.previa_path) - Number(!b.previa_path) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)), [bruto, mv])
  const daCat = useMemo(() => itens.filter((i) => (!cat || i.categoria === cat) && (!ep || i.episodios.includes(ep))), [itens, cat, ep])
  const eps = useMemo(() => [...new Set(itens.flatMap((i) => i.episodios))].sort(), [itens])
  // contas dos filtros: uma passada só quando a lista muda (antes era a cada tecla)
  const porCat = useMemo(() => itens.reduce((m, i) => m.set(i.categoria, (m.get(i.categoria) ?? 0) + 1), new Map<string, number>()), [itens])
  const faltaNoEp = useMemo(() => {
    const m = new Map<string, number>()
    for (const i of itens) if (i.etapa !== 'aprovado') for (const e of i.episodios) m.set(e, (m.get(e) ?? 0) + 1)
    return m
  }, [itens])
  const fora = useMemo(() => foraDoCatalogo(itens), [itens])
  // busca: texto sem acento de cada item feito uma vez; a lista filtra sem travar a digitação
  const textoBusca = useMemo(() => new Map(itens.map((i) => [i.id, sem(`${i.id} ${i.nome}`)])), [itens])
  const buscaAdiada = useDeferredValue(busca)
  // item → erros comuns, etiquetas e marcas das anotações abertas
  const ajustes = useMemo(() => {
    const m = new Map<string, Set<string>>()
    for (const n of abertasTodas) {
      const s = m.get(n.item_id) ?? new Set<string>()
      const e = lerErro(n.nota), t = lerTag(n.nota).tag
      if (e) s.add(`erro:${e.id}`)
      if (t) s.add(`tag:${t.id}`)
      m.set(n.item_id, s)
    }
    return m
  }, [abertasTodas])
  const visiveis = useMemo(() => {
    const b = sem(buscaAdiada)
    return daCat.filter((i) => (!etapa || i.etapa === etapa) && (!soPrevia || i.previa_path)
      && (!ajuste || ajustes.get(i.id)?.has(ajuste))
      && (!soRascunho || comRascunho.has(i.id))
      && (!rever3d || (nota3d(i.id) ?? 1) < NOTA_REVISAR)
      && (!b || (textoBusca.get(i.id) ?? '').includes(b)))
  }, [daCat, etapa, soPrevia, buscaAdiada, textoBusca, ajuste, ajustes, soRascunho, comRascunho, rever3d])
  const contasAjuste = useMemo(() => {
    const m = new Map<string, number>()
    for (const i of daCat) for (const k of ajustes.get(i.id) ?? []) m.set(k, (m.get(k) ?? 0) + 1)
    return m
  }, [daCat, ajustes])
  const contaAjuste = (k: string) => contasAjuste.get(k) ?? 0
  // marcas (duplicado/ruído) de cada item, em texto: a linha memorizada compara barato
  const marcasPorItem = useMemo(() => {
    const m = new Map<string, string>()
    for (const [id, set] of ajustes) { const t = MARCAS.filter((x) => set.has(`tag:${x.id}`)).map((x) => x.id).join(','); if (t) m.set(id, t) }
    return m
  }, [ajustes])
  const cats = useMemo(() => [...porCat.keys()], [porCat])
  // item aberto; se saiu da lista (aprovado com filtro de etapa, por ex.), fica o que tomou o lugar dele
  const aberto = visiveis.find((i) => i.id === abertoId) ?? visiveis[Math.min(ultimo.current, visiveis.length - 1)] ?? null
  const idx = aberto ? visiveis.indexOf(aberto) : -1
  useEffect(() => { if (idx >= 0) ultimo.current = idx })
  // as próximas 8 prévias (e as 2 de trás) já ficam baixadas; dos 3 mais perto, também anotações e prévia anterior: J/K mostra na hora
  usePrecarregar(idx < 0 ? [] : [visiveis[idx + 1], visiveis[idx - 1], ...visiveis.slice(idx + 2, idx + 9), visiveis[idx - 2]])
  const alterna = useCallback((id: string) => setSel((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n }), [])
  // passar o mouse numa linha: a prévia e as anotações daquele item começam a baixar
  const qc = useQueryClient()
  const antecipar = useCallback((i: ItemCatalogo) => { prefetchPrevia(qc, i.previa_path); prefetchNotas(qc, i.id) }, [qc])
  const aprovarLote = async () => {
    const todos = itens.filter((i) => sel.has(i.id) && i.etapa !== 'aprovado')
    const alvo = todos.filter((i) => !comRascunho.has(i.id))
    const pulados = todos.length - alvo.length
    if (!alvo.length) { if (pulados) alert(`${pulados} ite${pulados === 1 ? 'm tem' : 'ns têm'} anotação escrita: salve ou limpe antes de aprovar.`); return }
    if (!confirm(`Aprovar ${alvo.length} ite${alvo.length === 1 ? 'm' : 'ns'} na versão atual? As anotações abertas deles ficam resolvidas.${pulados ? `\n${pulados} com anotação escrita fica${pulados === 1 ? '' : 'm'} de fora.` : ''}`)) return
    setLote({ feito: 0, total: alvo.length })
    try { for (const [k, i] of alvo.entries()) { await acoesLote.aprovar.mutateAsync(i); setLote({ feito: k + 1, total: alvo.length }) } setSel(new Set()) }
    finally { setLote(null) }
  }
  const ir = useEstavel((d: 1 | -1) => {
    if (!visiveis.length) return
    const n = visiveis[Math.max(0, Math.min(visiveis.length - 1, idx + d))]
    setAbertoId(n.id)
    lista.current?.querySelector(`[data-id="${CSS.escape(n.id)}"]`)?.scrollIntoView({ block: 'nearest' })
  })
  // Shift+J / Shift+K: pula para o próximo item que pede decisão (a revisar ou para conferir)
  const pendentes = useMemo(() => visiveis.filter((i) => i.etapa === 'a revisar' || i.etapa === 'para conferir').length, [visiveis])
  const irPendente = useEstavel((d: 1 | -1) => {
    for (let k = idx + d; k >= 0 && k < visiveis.length; k += d) {
      const i = visiveis[k]
      if (i.etapa === 'a revisar' || i.etapa === 'para conferir') { setAbertoId(i.id); lista.current?.querySelector(`[data-id="${CSS.escape(i.id)}"]`)?.scrollIntoView({ block: 'nearest' }); return }
    }
  })
  const ruidoLote = async () => {
    const alvo = itens.filter((i) => sel.has(i.id))
    const motivo = prompt(`Marcar ${alvo.length} ite${alvo.length === 1 ? 'm' : 'ns'} como ruído. Motivo (ex.: ${MOTIVOS_RUIDO.join(', ')}):`, MOTIVOS_RUIDO[0])?.trim()
    if (!alvo.length || !motivo) return
    setLote({ feito: 0, total: alvo.length })
    try { for (const [k, i] of alvo.entries()) { await acoesLote.anotar.mutateAsync({ item: i, nota: notaDeMarca('ruido', motivo, ''), tempo: null }); setLote({ feito: k + 1, total: alvo.length }) } setSel(new Set()) }
    finally { setLote(null) }
  }
  const duplicadoLote = async () => {
    const id = prompt(`Marcar ${sel.size} ite${sel.size === 1 ? 'm' : 'ns'} como duplicado de qual item? Id do original:`)?.trim()
    if (!id) return
    const orig = itens.find((i) => i.id === id)
    if (!orig) { alert('Esse id não está no catálogo.'); return }
    const alvo = itens.filter((i) => sel.has(i.id) && i.id !== orig.id)
    if (!alvo.length) return
    setLote({ feito: 0, total: alvo.length })
    try { for (const [k, i] of alvo.entries()) { await acoesLote.anotar.mutateAsync({ item: i, nota: notaDeMarca('duplicado', orig.id, ''), tempo: null }); setLote({ feito: k + 1, total: alvo.length }) } setSel(new Set()) }
    finally { setLote(null) }
  }
  // categorias da seleção: erros comuns e etiquetas valem para qualquer uma delas
  const catsSel = useMemo(() => [...new Set(itens.filter((i) => sel.has(i.id)).map((i) => i.categoria))], [itens, sel])
  const tagsSel = useMemo(() => TAGS.filter((t) => catsSel.some((c) => tagsDa(c).includes(t))), [catsSel])
  const errosSel = useMemo(() => ERROS.filter((e) => catsSel.some((c) => errosDa(c).includes(e))), [catsSel])
  const ajusteLote = async () => {
    const alvo = itens.filter((i) => sel.has(i.id))
    if (!ajLote || !alvo.length || !ajLote.texto.trim()) return
    const tag = TAGS.find((t) => t.id === ajLote.tag) ?? null
    const nota = comTag(tag, ajLote.texto)
    if (!confirm(`Anotar este ajuste em ${alvo.length} ite${alvo.length === 1 ? 'm' : 'ns'}?

${nota}`)) return
    setLote({ feito: 0, total: alvo.length })
    try { for (const [k, i] of alvo.entries()) { await acoesLote.anotar.mutateAsync({ item: i, nota, tempo: null }); setLote({ feito: k + 1, total: alvo.length }) } setSel(new Set()); setAjLote(null) }
    finally { setLote(null) }
  }
  // abrir outro item (duplicado): mostra mesmo fora do filtro atual
  const abrir = useEstavel((id: string) => {
    const i = itens.find((x) => x.id === id)
    if (!i) return
    url({ id, cat: cat ? i.categoria : 'todas', etapa: null, erro: null, q: null, ep: null, prev: i.previa_path && soPrevia ? '1' : '0' })
  })

  // J/K ou ↓/↑: próximo/anterior (fora de campos de texto)
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (digitando(e) || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'f') { e.preventDefault(); setFoco(!foco); return }
      if (e.key === 'Escape') { setFoco(false); setAjuda(false); return }
      if (e.key === '?') { e.preventDefault(); setAjuda((v) => !v); return }
      if (e.key === 'x' && aberto) { e.preventDefault(); alterna(aberto.id); return }
      if (e.shiftKey && (e.key === 'J' || e.key === 'K')) { e.preventDefault(); irPendente(e.key === 'J' ? 1 : -1); return }
      const d = e.key === 'j' || e.key === 'ArrowDown' ? 1 : e.key === 'k' || e.key === 'ArrowUp' ? -1 : 0
      if (!d) return
      e.preventDefault()
      ir(d)
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  })

  if (isLoading) return <Carregando />
  if (error) return <Erro erro={error} />
  if (!(bruto ?? []).length) return <Vazio>O catálogo ainda não foi sincronizado. Ele chega com o sync do repo (projeto/catalogo/catalogo.json).</Vazio>

  const ATALHOS = [['J / K  ↓ / ↑', 'item seguinte / anterior'], ['Espaço', 'play / pausa'], ['← →', 'um quadro'], ['[ ]', 'velocidade'],
    ['I / O / L', 'início / fim / tira o trecho em loop'], ['Z  ·  B', 'zoom (duplo clique) · fundo'], ['M', 'marcar momento'], ['N', 'escrever anotação'],
    ['Shift+J / K', 'próximo / anterior que pede decisão'], ['1 – 9', 'erro comum daquele número'], ['Shift+1 – 9', 'anota o erro comum e vai ao próximo'], ['R', 'repetir a última anotação'], ['N (vídeo rodando)', 'pausa, guarda o momento e foca'],
    ['Ctrl+Enter', 'salvar anotação'], ['Ctrl+Shift+Enter', 'salvar e ir ao próximo'], ['Shift+A', 'aprovar e ir ao próximo'], ['X', 'selecionar para aprovar / anotar em lote'], ['F  ·  Esc', 'modo foco · sair (no campo: sai do campo)'], ['?', 'esta ajuda']]
  const errosCat = errosDa(cat), tagsCat = tagsDa(cat)
  const select = 'rounded-md border border-borda bg-chao px-2 py-1 text-xs text-osso focus:border-osso-2 focus:outline-none'
  const filtrando = !!(etapa || ep || ajuste || busca || soRascunho || rever3d)
  const rascunhosNaLista = visiveis.filter((i) => comRascunho.has(i.id)).length

  const mundos = (
    <div className="mb-3 grid grid-cols-2 gap-2" role="tablist" aria-label="Catálogo">
      {([[false, 'Catálogo Zomboid', 'Do jogo: malha, textura, som e clipe originais. Vídeos de dicas.'],
        [true, 'Multiverso', 'Fora do jogo: personagens, memes, desenho animado, dublagem. Outra estética de vídeo.']] as const).map(([m, nome, sub]) => (
        <button key={nome} role="tab" aria-selected={mv === m} onClick={() => mv !== m && setMundo(m)}
          className={`rounded-lg border-2 px-3 py-2 text-left transition ${mv === m
            ? (m ? 'border-fuchsia-400 bg-fuchsia-500/15 text-osso' : 'border-osso bg-osso/10 text-osso')
            : 'border-borda text-osso-2 opacity-70 hover:opacity-100'}`}>
          <span className="block text-sm font-bold">{nome} <span className="font-mono text-xs font-normal">{contaMundo[m ? 1 : 0]}</span></span>
          <span className="block text-[11px] leading-tight text-apagado">{sub}</span>
        </button>
      ))}
    </div>
  )
  const filtros = (
    <div className="mb-2 space-y-1.5">
      {mundos}
      {mv && <p className="rounded-md border border-fuchsia-400/40 bg-fuchsia-500/10 px-2 py-1 text-xs text-osso-2">Multiverso: nada daqui é do jogo — <b>não entra nos vídeos de dicas</b> (regras 2 e 14). Item novo: <code>projeto/pipeline/multiverso.py</code>.</p>}
      {/* tipos agrupados por família (o nome da família vem antes, pequeno); passar o mouse diz o que é o tipo */}
      <nav className="-mx-1 flex items-center gap-1 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]" aria-label="Tipo do item">
        <button className={`${chip(!cat)} shrink-0`} aria-pressed={!cat} onClick={() => setCat(null)}>Todos <span className="font-mono font-normal">{itens.length}</span></button>
        {porFamilia(cats).map((g) => (
          <div key={g.familia} role="group" aria-label={g.nome} className="flex shrink-0 items-center gap-1 border-l border-borda pl-2">
            {!mv && <span className="hud mr-0.5 whitespace-nowrap text-[0.625rem] uppercase text-apagado" aria-hidden>{FAMILIAS[g.familia]}</span>}
            {g.cats.map((c) => {
              const pf = perfilDe(c)
              return (
                <button key={c} className={`${chip(cat === c)} shrink-0 whitespace-nowrap`} aria-pressed={cat === c} onClick={() => setCat(cat === c ? null : c)} title={pf.resumo}>
                  <span aria-hidden className="mr-1 opacity-70">{pf.simbolo}</span>{pf.nome} <span className="font-mono font-normal">{porCat.get(c) ?? 0}</span>
                </button>
              )
            })}
          </div>
        ))}
      </nav>
      {perfilCat && (
        <p className="flex flex-wrap items-baseline gap-x-2 text-xs text-osso-2">
          <b className="text-osso"><span aria-hidden className="mr-1">{perfilCat.simbolo}</span>{perfilCat.nome}</b>
          <span>{perfilCat.resumo}</span>
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <label className="block w-full sm:w-56">
          <span className="sr-only">Buscar item</span>
          <input type="search" value={busca} onChange={(e) => url({ q: e.target.value })} placeholder="Buscar (ex.: s_pills)"
            className="w-full rounded-md border border-borda bg-chao px-3 py-1.5 text-sm placeholder:text-apagado focus:border-osso-2 focus:outline-none" />
        </label>
        <label className="flex items-center gap-1.5 text-xs text-osso-2">
          Episódio
          <select value={ep ?? ''} onChange={(e) => url({ ep: e.target.value || null })} className={select}>
            <option value="">todos</option>
            {eps.map((e) => {
              const falta = faltaNoEp.get(e) ?? 0
              return <option key={e} value={e}>EP{e}{falta ? ` · ${falta} não aprovado${falta === 1 ? '' : 's'}` : ' · tudo aprovado'}</option>
            })}
          </select>
        </label>
        <label className="flex items-center gap-1.5 text-xs text-osso-2">
          Anotação
          <select value={ajuste ?? ''} onChange={(e) => url({ erro: e.target.value || null })} className={`${select} max-w-52`}>
            <option value="">todas</option>
            <optgroup label="Marcas do catálogo">
              {MARCAS.map((x) => <option key={x.id} value={`tag:${x.id}`}>{x.nome} · {contaAjuste(`tag:${x.id}`)}</option>)}
            </optgroup>
            <optgroup label="Erros comuns (anotações abertas)">
              {errosCat.map((x) => <option key={x.id} value={`erro:${x.id}`}>{x.texto} · {contaAjuste(`erro:${x.id}`)}</option>)}
            </optgroup>
            <optgroup label="Tipo do ajuste">
              {tagsCat.map((x) => <option key={x.id} value={`tag:${x.id}`}>{x.nome} · {contaAjuste(`tag:${x.id}`)}</option>)}
            </optgroup>
          </select>
        </label>
        <label className="flex shrink-0 items-center gap-1.5 text-xs text-osso-2">
          <input type="checkbox" checked={soPrevia} onChange={(e) => url({ prev: e.target.checked ? '1' : '0' })} className="accent-[var(--color-osso)]" /> só com prévia
        </label>
        {(!cat || cat === 'movel') && (
          <label className="flex shrink-0 items-center gap-1.5 text-xs text-osso-2" title={`Móveis cujo modelo 3D tem contorno abaixo de ${textoNota(NOTA_REVISAR)} (não bate com o desenho do jogo)`}>
            <input type="checkbox" checked={rever3d} onChange={(e) => url({ m3d: e.target.checked ? 'rever' : null })} className="accent-[var(--color-osso)]" /> 3D a rever
          </label>
        )}
        {filtrando && <button onClick={() => url({ etapa: null, ep: null, erro: null, q: null, rasc: null, m3d: null })} className="text-xs font-semibold text-osso-2 underline-offset-4 hover:underline">Limpar filtros</button>}
        <span className="flex-1" />
        <button onClick={() => setFoco(!foco)} aria-pressed={foco} className={chip(foco)} title="Tela inteira, prévia grande (F)">{foco ? 'Sair do foco' : 'Modo foco'}</button>
        <button onClick={() => setAjuda(!ajuda)} aria-pressed={ajuda} className={chip(ajuda)} title="Atalhos (?)">?</button>
      </div>
    </div>
  )

  const barraLote = sel.size > 0 && (
    <div className="mb-3 flex flex-wrap items-center gap-2 rounded-md border border-vivo/50 bg-vivo/10 px-3 py-2 text-sm">
      <span role="status" aria-live="polite"><b className="font-mono">{sel.size}</b> selecionado{sel.size === 1 ? '' : 's'}{lote ? ` · ${lote.feito} de ${lote.total} feitos` : ''}</span>
      <button onClick={aprovarLote} disabled={!!lote} className="rounded-md bg-vivo px-3 py-1 text-xs font-bold text-noite disabled:opacity-50">
        {lote ? `Aprovando ${lote.feito}/${lote.total}…` : 'Aprovar selecionados'}
      </button>
      <button onClick={() => setAjLote(ajLote ? null : { tag: null, texto: '' })} disabled={!!lote} aria-pressed={!!ajLote} className="rounded-md border border-osso px-3 py-1 text-xs font-bold text-osso disabled:opacity-50" title="Escreve um ajuste uma vez e anota em todos os selecionados">
        Anotar ajuste
      </button>
      <button onClick={duplicadoLote} disabled={!!lote} className="rounded-md border border-alerta px-3 py-1 text-xs font-bold text-alerta disabled:opacity-50" title="Marca todos os selecionados como duplicados de um mesmo item">
        Marcar como duplicado
      </button>
      <button onClick={ruidoLote} disabled={!!lote} className="rounded-md border border-alerta px-3 py-1 text-xs font-bold text-alerta disabled:opacity-50" title="Marca todos os selecionados como ruído, com um motivo">
        Marcar como ruído
      </button>
      <button onClick={() => setSel(new Set(visiveis.map((i) => i.id)))} className="text-xs font-semibold text-osso-2 underline-offset-4 hover:underline">Selecionar os {visiveis.length} da lista</button>
      <button onClick={() => setSel(new Set())} className="text-xs font-semibold text-osso-2 underline-offset-4 hover:underline">Limpar</button>
      {[...sel].some((id) => comRascunho.has(id)) && <span className="text-xs text-alerta">itens com anotação escrita ficam de fora</span>}
      {(acoesLote.aprovar.error ?? acoesLote.anotar.error) && <span className="text-xs text-sangue" role="alert">Não deu: {(acoesLote.aprovar.error ?? acoesLote.anotar.error)!.message}</span>}
      {ajLote && (
        <div className="mt-1 w-full rounded-md border border-borda bg-chao/60 p-2">
          <p className="hud mb-1 text-apagado">Ajuste para {sel.size} ite{sel.size === 1 ? 'm' : 'ns'}{catsSel.length > 1 ? ' · categorias misturadas: mostro as de todas' : ''}</p>
          <div className="flex flex-wrap gap-1" role="group" aria-label="Erros comuns">
            {errosSel.map((x) => {
              const ativo = lerErro(ajLote.texto)?.id === x.id
              return <button key={x.id} type="button" aria-pressed={ativo} className={`rounded-full border px-2 py-0.5 text-[0.6875rem] font-semibold ${ativo ? 'border-sangue bg-sangue text-noite' : 'border-sangue/50 text-osso hover:border-sangue'}`}
                onClick={() => { const atual = lerErro(ajLote.texto); const resto = atual ? ajLote.texto.slice(atual.texto.length).replace(/^[.:;,\s]+/, '') : ajLote.texto; setAjLote({ tag: x.tag, texto: `${x.texto}. ${resto}` }) }}>{x.texto}</button>
            })}
          </div>
          <div className="mt-1 flex flex-wrap gap-1" role="group" aria-label="Tipo do ajuste">
            {tagsSel.map((x) => (
              <button key={x.id} type="button" aria-pressed={ajLote.tag === x.id} onClick={() => setAjLote({ ...ajLote, tag: ajLote.tag === x.id ? null : x.id })} title={`Onde corrigir: ${x.onde}`}
                className={`rounded px-1.5 py-0.5 text-[0.6875rem] font-semibold ${ajLote.tag === x.id ? 'bg-osso text-noite' : 'bg-chao text-osso-2 hover:text-osso'}`}>{x.nome}</button>
            ))}
          </div>
          <textarea value={ajLote.texto} onChange={(e) => setAjLote({ ...ajLote, texto: e.target.value })} rows={2} className={`${campoCss} mt-2`}
            onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ajusteLote() } else if (e.key === 'Escape') (e.target as HTMLElement).blur() }}
            placeholder="O que está errado e como deve ficar (vale para todos os selecionados)" />
          <div className="mt-1 flex items-center gap-2">
            <button onClick={ajusteLote} disabled={!!lote || !ajLote.texto.trim()} className="rounded-md bg-osso px-3 py-1 text-xs font-bold text-noite disabled:opacity-50">
              {lote ? `Anotando ${lote.feito}/${lote.total}…` : `Anotar em ${sel.size}`} <span className="font-normal opacity-70">Ctrl+Enter</span>
            </button>
            <button onClick={() => setAjLote(null)} className="text-xs font-semibold text-osso-2 underline-offset-4 hover:underline">Cancelar</button>
          </div>
        </div>
      )}
    </div>
  )

  const listaEl = visiveis.length === 0 ? (
    <Vazio>Nenhum item com esse filtro.{soPrevia && ' Desmarque "só com prévia" para ver os itens ainda sem vídeo.'}</Vazio>
  ) : (
    <div className={`flex min-h-0 flex-col overflow-hidden rounded-md border border-borda ${foco ? 'h-full' : 'max-h-[60vh] lg:h-full lg:max-h-none'}`}>
      <p className="hud flex items-center justify-between border-b border-borda bg-chao px-3 py-1.5 text-apagado">
        <span>{visiveis.length} ite{visiveis.length === 1 ? 'm' : 'ns'}{pendentes ? <> · <span className="text-osso-2" title="A revisar ou para conferir (Shift+J pula para o próximo)">{pendentes} pendente{pendentes === 1 ? '' : 's'}</span></> : ' · nada pendente'}</span>
        <span className="flex items-center gap-2">
        {(rascunhosNaLista > 0 || soRascunho) && (
          <button onClick={() => url({ rasc: soRascunho ? null : '1' })} aria-pressed={soRascunho} className={`text-alerta underline-offset-4 hover:underline ${soRascunho ? 'underline' : ''}`}
            title={soRascunho ? 'Mostrar todos' : 'Mostrar só os itens com anotação escrita e não salva'}>
            ✎ {rascunhosNaLista} rascunho{rascunhosNaLista === 1 ? '' : 's'}{soRascunho ? ' · ver todos' : ''}
          </button>
        )}
          <span className="flex overflow-hidden rounded border border-borda" role="group" aria-label="Vista da lista">
            {(['lista', 'grade'] as const).map((v) => (
              <button key={v} onClick={() => url({ vista: v === (perfilCat?.vista ?? 'lista') ? null : v })} aria-pressed={vista === v}
                title={v === 'lista' ? 'Lista de nomes' : 'Grade de miniaturas'} className={`px-1.5 py-0.5 ${vista === v ? 'bg-osso text-noite' : 'text-osso-2 hover:text-osso'}`}>
                {v === 'lista' ? '☰' : '▦'}<span className="sr-only">{v === 'lista' ? 'Lista' : 'Grade'}</span>
              </button>
            ))}
          </span>
        </span>
      </p>
      {vista === 'grade' ? (
        <ul ref={lista} className="grid min-h-0 flex-1 auto-rows-max grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-1.5 overflow-y-auto p-1.5" aria-label="Itens">
          {visiveis.map((i) => (
            <QuadroItem key={i.id} i={i} atual={i.id === aberto?.id} marcado={sel.has(i.id)} rascunho={comRascunho.has(i.id)} comCat={!cat}
              marcas={marcasPorItem.get(i.id) ?? ''} alterna={alterna} abrir={setAbertoId} antecipar={antecipar} />
          ))}
        </ul>
      ) : (
        <ul ref={lista} className="min-h-0 flex-1 divide-y divide-borda overflow-y-auto" aria-label="Itens">
          {visiveis.map((i) => (
            <LinhaItem key={i.id} i={i} atual={i.id === aberto?.id} marcado={sel.has(i.id)} rascunho={comRascunho.has(i.id)} comCat={!cat}
              marcas={marcasPorItem.get(i.id) ?? ''} alterna={alterna} abrir={setAbertoId} antecipar={antecipar} />
          ))}
        </ul>
      )}
    </div>
  )

  const detalhe = aberto && membro && (
    <Detalhe key={aberto.id} item={aberto} itens={itens} fora={fora.has(aberto.id)} membroId={membro.id} membroNome={membro.nome} posicao={`${idx + 1}/${visiveis.length}`}
      pendentes={pendentes} sessao={ativa?.id ?? null} foco={foco} ir={ir} irPendente={irPendente} abrir={abrir} />
  )

  const ajudaEl = ajuda && (
    <div className="mb-3 rounded-md border border-borda bg-chao p-3">
      <p className="mb-2 max-w-[80ch] text-xs text-osso-2">
        Para cada item: está certo, <b>aprova</b> (vai para o próximo); não está, <b>anota</b> um ajuste por vez, ou marca como <b>duplicado</b> / <b>ruído</b> com o porquê.
        O que você escreve fica guardado no navegador até salvar. Erro comum que se repete: <b>Shift+número</b> anota e já vai para o próximo; <b>R</b> repete a última anotação.
      </p>
      <p className="hud mb-2 text-osso-2">Atalhos (fora dos campos de texto)</p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs sm:grid-cols-[auto_1fr_auto_1fr]">
        {ATALHOS.map(([k, v]) => <Fragment key={k}><dt className="font-mono text-osso">{k}</dt><dd className="text-osso-2">{v}</dd></Fragment>)}
      </dl>
    </div>
  )

  // modo foco: tela inteira por cima da moldura — lista estreita + item com a prévia grande
  if (foco) return (
    <div className="fixed inset-0 z-50 flex flex-col bg-noite p-3 lg:p-4">
      {filtros}
      {ajudaEl}
      {barraLote}
      <div className={`grid min-h-0 flex-1 gap-3 ${vista === 'grade' ? 'lg:grid-cols-[minmax(260px,360px)_1fr]' : 'lg:grid-cols-[minmax(220px,280px)_1fr]'}`}>
        {listaEl}
        <div className="min-h-0 overflow-hidden [&>aside]:h-full">{detalhe}</div>
      </div>
    </div>
  )

  // tela de revisão do tamanho da área: lista e item rolam por dentro, a barra de decidir fica sempre à vista
  return (
    <div className="lg:flex lg:h-[calc(var(--area)-2.5rem)] lg:flex-col">
      <h1 className="sr-only">Catálogo</h1>
      {/* topo numa faixa só: sessão de revisão + etapas (filtro) */}
      <div className="mb-2 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        {membro && <Revisao membro={membro} ativa={ativa} />}
        <Controle itens={daCat} etapa={etapa} setEtapa={setEtapa} />
      </div>

      {filtros}
      {ajudaEl}
      {barraLote}

      <div className={`grid items-start gap-4 lg:min-h-0 lg:flex-1 lg:items-stretch ${vista === 'grade' ? 'lg:grid-cols-[minmax(280px,400px)_1fr]' : 'lg:grid-cols-[minmax(240px,300px)_1fr]'}`}>
        {listaEl}
        <div className="min-w-0 lg:min-h-0">{detalhe}</div>
      </div>
    </div>
  )
}
