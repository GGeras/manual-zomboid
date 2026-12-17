/**
 * Painéis do Catálogo por tipo de item (13/12): personagem (ficha + voz), voz (ElevenLabs + personagens),
 * céu 360° e filtro de cinema (prévia ao vivo, sem arquivo renderizado).
 * Os dados vêm do campo `parametros` (JSON gerado por projeto/pipeline/catalogo.py). Vínculo voz ↔ personagem:
 * anotação "[Voz] voz.<id>" no personagem; `catalogo_central.py --vozes` grava em canal/vozes.json.
 */
import { lazy, Suspense, useMemo, useState, type ReactNode } from 'react'
import { Carregando } from '../componentes/ui'
import { useAcoesCatalogo, usePrevia } from '../dados'
import { MiniaturaItem } from '../sandbox/miniatura'
import type { ItemCatalogo, NotaCatalogo } from '../tipos'

const VisorCeu = lazy(() => import('../componentes/visores-vivos'))
const VisorFiltro = lazy(() => import('../componentes/visores-vivos').then((m) => ({ default: m.VisorFiltro })))

/** Categorias sem arquivo de prévia: o Catálogo mostra a prévia ao vivo. */
export const VIVOS = new Set(['voz', 'ceu', 'filtro'])
/** Categorias com parâmetros em JSON (o "Uso" cru some do rodapé: o painel já mostra tudo). */
export const COM_PAINEL = new Set(['personagem', 'voz', 'ceu', 'filtro'])

type Ficha = Partial<{
  sex: string; skin: string; hair: string; hairColor: string; beard: string; beardColor: string
  layers: (string | [string, string])[]; wear: [string, string, string?, number?][]; hat: [string, string, string?]
  pack: [string, string, string?, number?] | null; masks: string[]; bat: boolean; blood: number
}>
type ParamsPersonagem = { tipo?: 'dicas' | 'curta'; descricao?: string; ficha?: Ficha; voz?: string | null }
type ParamsVoz = {
  id: string; nome: string; uso: string; legenda: string | null; fonte: string; amostra: string | null; versoes: number; tags: string[]; personagens: string[]
  elevenlabs: { voice_id: string; nome: string; modelo: string | null; velocidade: number | null; estabilidade: number | null; similaridade: number | null }
}

export function lerParams<T>(item: ItemCatalogo): T | null {
  try { return JSON.parse(item.parametros) as T } catch { return null }
}
const VOZ = /^\[Voz\]\s*(voz\.[\w-]+|nenhuma)/i
/** Pedido de troca de voz ainda aberto (o mais novo), ou null. */
export function pedidoDeVoz(notas: NotaCatalogo[]) {
  const n = notas.filter((x) => !x.resolvida && VOZ.test(x.nota)).sort((a, b) => (a.criado_em < b.criado_em ? 1 : -1))[0]
  return n ? { nota: n, voz: VOZ.exec(n.nota)![1].toLowerCase() } : null
}

/* ---------- prévia ao vivo ---------- */
export function PreviaViva({ item, itens }: { item: ItemCatalogo; itens: ItemCatalogo[] }) {
  if (item.categoria === 'voz') {
    const v = lerParams<ParamsVoz>(item)
    return (
      <div className="grid w-full gap-2 rounded-md border border-borda bg-chao p-3">
        <p className="flex items-center gap-2 text-sm font-semibold"><span aria-hidden className="text-osso-2">◉</span>{v?.elevenlabs.nome ?? item.nome}
          <span className="hud ml-auto font-normal text-apagado">amostra pública do ElevenLabs</span></p>
        {v?.amostra ? <audio controls preload="none" src={v.amostra} className="w-full" aria-label={`Amostra da voz ${v.nome}`} /> : <p className="text-sm text-apagado">Sem amostra.</p>}
      </div>
    )
  }
  if (item.categoria === 'ceu') {
    const id = item.id.replace(/^ceu\./, '')
    return <Suspense fallback={<Carregando />}><VisorCeu id={id} /></Suspense>
  }
  return <FiltroComAmostra look={item.id.replace(/^filtro\./, '')} itens={itens} />
}

/** Filtro numa imagem do catálogo: personagens e cenários com prévia em imagem. */
function FiltroComAmostra({ look, itens }: { look: string; itens: ItemCatalogo[] }) {
  const amostras = useMemo(() => {
    const ok = (i: ItemCatalogo) => i.previa === 'imagem' && !!i.previa_path
    return [...itens.filter((i) => i.categoria === 'personagem' && ok(i)), ...itens.filter((i) => i.categoria === 'cenario' && ok(i) && !!i.mapa).slice(0, 4)]
  }, [itens])
  const [escolha, setEscolha] = useState<string>('')
  const atual = amostras.find((i) => i.id === escolha) ?? amostras[0] ?? null
  const { data: url, isLoading } = usePrevia(atual?.previa_path ?? null)
  return (
    <div className="min-w-0 space-y-2">
      {amostras.length > 1 && (
        <select value={atual?.id ?? ''} onChange={(e) => setEscolha(e.target.value)} aria-label="Imagem de amostra"
          className="w-full rounded-md border border-borda bg-noite px-2 py-1 text-xs">
          {amostras.map((i) => <option key={i.id} value={i.id}>{i.nome}</option>)}
        </select>
      )}
      {atual && isLoading ? <Carregando /> : <Suspense fallback={<Carregando />}><VisorFiltro look={look} imagem={atual ? url ?? null : null} /></Suspense>}
    </div>
  )
}

/* ---------- painéis ---------- */
const Bloco = ({ titulo, children, extra }: { titulo: string; children: ReactNode; extra?: ReactNode }) => (
  <section className="rounded-lg border border-borda bg-chao/40 p-3">
    <h3 className="mb-2 flex items-center justify-between gap-2 text-sm font-semibold">{titulo}{extra}</h3>
    {children}
  </section>
)
const Cor = ({ c }: { c?: string | null }) => c ? <span className="inline-block size-3 shrink-0 rounded-sm border border-borda align-middle" style={{ background: c }} title={c} /> : null
const Campo = ({ rotulo, children }: { rotulo: string; children: ReactNode }) => (
  <><dt className="text-apagado">{rotulo}</dt><dd className="flex min-w-0 flex-wrap items-center gap-1.5 break-all font-mono">{children}</dd></>
)
const nada = <span className="text-apagado">—</span>

export function PainelTipo({ item, itens, notas, membroId, sessao, abrir }: {
  item: ItemCatalogo; itens: ItemCatalogo[]; notas: NotaCatalogo[]; membroId: number; sessao: string | null; abrir: (id: string) => void
}) {
  if (item.categoria === 'personagem') return <PainelPersonagem item={item} itens={itens} notas={notas} membroId={membroId} sessao={sessao} abrir={abrir} />
  if (item.categoria === 'voz') return <PainelVoz item={item} itens={itens} abrir={abrir} />
  if (item.categoria === 'ceu') return <PainelCeu item={item} />
  if (item.categoria === 'filtro') return <PainelFiltro item={item} />
  return null
}

/** Vozes do catálogo e quem usa cada uma (o vínculo mora na voz: canal/vozes.json → personagens). */
function useVozes(itens: ItemCatalogo[]) {
  return useMemo(() => itens.filter((i) => i.categoria === 'voz').map((i) => ({ item: i, v: lerParams<ParamsVoz>(i) })).filter((x): x is { item: ItemCatalogo; v: ParamsVoz } => !!x.v), [itens])
}

function PainelPersonagem({ item, itens, notas, membroId, sessao, abrir }: {
  item: ItemCatalogo; itens: ItemCatalogo[]; notas: NotaCatalogo[]; membroId: number; sessao: string | null; abrir: (id: string) => void
}) {
  const p = lerParams<ParamsPersonagem>(item) ?? {}
  const f = p.ficha ?? {}
  const vozes = useVozes(itens)
  const atual = vozes.find((x) => x.v.personagens.includes(item.id)) ?? null
  const pedido = pedidoDeVoz(notas)
  const [escolha, setEscolha] = useState('')
  const acoes = useAcoesCatalogo(membroId, sessao)
  const ouvir = vozes.find((x) => x.item.id === (escolha || pedido?.voz || atual?.item.id))?.v ?? null
  const vincular = () => {
    if (!escolha) return
    const nome = escolha === 'nenhuma' ? 'sem voz' : vozes.find((x) => x.item.id === escolha)?.v.nome ?? ''
    acoes.anotar.mutate({ item, nota: `[Voz] ${escolha} — ${nome}`, tempo: null }, { onSuccess: () => setEscolha('') })
  }
  const chave = item.id.replace(/^personagem\./, '')
  const roupa = (x: string | [string, string]) => (typeof x === 'string' ? <span key={x} className="rounded bg-borda px-1">{x}</span>
    : <span key={x[0]} className="inline-flex items-center gap-1 rounded bg-borda px-1"><Cor c={x[1]} />{x[0]}</span>)

  return (
    <div className="mt-4 grid gap-3 lg:grid-cols-2">
      <Bloco titulo="Ficha do personagem" extra={
        <span className={`hud rounded px-1.5 py-0.5 ${p.tipo === 'dicas' ? 'bg-alerta/20 text-alerta' : 'bg-vivo/15 text-vivo'}`}
          title={p.tipo === 'dicas' ? 'Regra 3: sempre igual nos vídeos de dicas' : 'Regra 17: curta/história 3D tem personagem, roupa e voz livres'}>
          {p.tipo === 'dicas' ? 'fixo · vídeos de dicas' : 'livre · curta/história 3D'}
        </span>}>
        {p.descricao && <p className="mb-2 text-sm text-osso-2">{p.descricao}</p>}
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-xs">
          <Campo rotulo="Corpo">{f.sex === 'F' ? 'feminino' : f.sex === 'M' ? 'masculino' : nada}{f.skin && <span className="text-apagado">· {f.skin}</span>}</Campo>
          <Campo rotulo="Cabelo">{f.hair ? <><Cor c={f.hairColor} />{f.hair}</> : nada}</Campo>
          <Campo rotulo="Barba">{f.beard ? <><Cor c={f.beardColor} />{f.beard}</> : nada}</Campo>
          <Campo rotulo="Roupas">{f.layers?.length ? f.layers.map(roupa) : nada}</Campo>
          <Campo rotulo="Por cima">{f.wear?.length ? f.wear.map((w) => <span key={w[0]} className="inline-flex items-center gap-1 rounded bg-borda px-1"><Cor c={w[2]} />{w[0]} <span className="text-apagado">{w[1]}</span></span>) : nada}</Campo>
          <Campo rotulo="Chapéu">{f.hat ? <><Cor c={f.hat[2]} />{f.hat[0]} <span className="text-apagado">{f.hat[1]}</span></> : nada}</Campo>
          <Campo rotulo="Mochila">{f.pack ? <><Cor c={f.pack[2]} />{f.pack[0]} <span className="text-apagado">{f.pack[1]}</span></> : nada}</Campo>
          <Campo rotulo="Extras">{[f.bat && 'taco', f.blood ? `sangue ${f.blood}` : null].filter(Boolean).join(' · ') || nada}</Campo>
        </dl>
        <p className="mt-2 text-[0.6875rem] text-apagado">Peças e texturas originais do jogo (regra 14), ids do pz.js. Trocar peça: anote com a etiqueta Roupa / cor.</p>
        <p className="mt-1 break-all font-mono text-[0.6875rem] text-osso-2">
          {p.tipo === 'dicas' ? 'PZ.SOBREVIVENTE (personagem padrão do engine)' : `window.EP.visual = PZ.PERSONAGENS.${chave}`}
        </p>
      </Bloco>

      <Bloco titulo="Voz">
        <div className="space-y-2 text-xs">
          <p>
            Atual: {atual ? <button onClick={() => abrir(atual.item.id)} className="font-semibold underline underline-offset-2">{atual.v.nome}</button>
              : <span className="text-apagado">{p.tipo === 'dicas' ? 'não fala (a narração é do Narrador)' : 'sem voz vinculada'}</span>}
          </p>
          {pedido && (
            <p className="rounded-md border border-alerta/60 bg-alerta/10 px-2 py-1.5">
              <b className="text-alerta">Pedido:</b> {pedido.voz === 'nenhuma' ? 'sem voz' : vozes.find((x) => x.item.id === pedido.voz)?.v.nome ?? pedido.voz}
              <span className="text-apagado"> · {pedido.nota.autor_nome} · entra com </span><code>catalogo_central.py --vozes</code>
            </p>
          )}
          <div className="flex gap-2">
            <select value={escolha} onChange={(e) => setEscolha(e.target.value)} aria-label="Escolher voz"
              className="min-w-0 flex-1 rounded-md border border-borda bg-noite px-2 py-1">
              <option value="">Trocar voz…</option>
              {vozes.map((x) => <option key={x.item.id} value={x.item.id} disabled={x.item.id === atual?.item.id}>{x.v.nome}</option>)}
              {atual && <option value="nenhuma">Sem voz</option>}
            </select>
            <button onClick={vincular} disabled={!escolha || acoes.anotar.isPending}
              className="rounded-md bg-osso px-3 py-1 font-semibold text-noite disabled:opacity-40">{acoes.anotar.isPending ? 'Salvando…' : 'Vincular'}</button>
          </div>
          {acoes.anotar.error && <p className="text-sangue">Não salvou: {acoes.anotar.error.message}</p>}
          {ouvir && (
            <div className="space-y-1 rounded-md border border-borda p-2">
              <p className="font-semibold">{ouvir.nome}</p>
              {ouvir.amostra && <audio controls preload="none" src={ouvir.amostra} className="h-8 w-full" />}
              <ConfigVoz v={ouvir} />
            </div>
          )}
        </div>
      </Bloco>
    </div>
  )
}

function ConfigVoz({ v }: { v: ParamsVoz }) {
  const e = v.elevenlabs
  const n = (x: number | null, suf = '') => (x == null ? <span className="text-alerta" title="não registrado: perguntar antes de gerar">não registrado</span> : `${x}${suf}`)
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
      <Campo rotulo="Modelo">{e.modelo ?? n(null)}</Campo>
      <Campo rotulo="Velocidade">{n(e.velocidade == null ? null : Number(e.velocidade.toFixed(2)))}</Campo>
      <Campo rotulo="Estabilidade">{n(e.estabilidade)}</Campo>
      <Campo rotulo="Similaridade">{n(e.similaridade)}</Campo>
      <Campo rotulo="voice_id">
        {e.voice_id}
        <button onClick={() => navigator.clipboard?.writeText(e.voice_id)} className="rounded border border-borda px-1 text-[0.625rem] text-osso-2 hover:border-osso-2">copiar</button>
      </Campo>
    </dl>
  )
}

function PainelVoz({ item, itens, abrir }: { item: ItemCatalogo; itens: ItemCatalogo[]; abrir: (id: string) => void }) {
  const v = lerParams<ParamsVoz>(item)
  const personagens = useMemo(() => itens.filter((i) => i.categoria === 'personagem'), [itens])
  if (!v) return null
  return (
    <div className="mt-4 grid gap-3 lg:grid-cols-2">
      <Bloco titulo="ElevenLabs">
        <p className="mb-2 text-sm text-osso-2">{v.uso}</p>
        <ConfigVoz v={v} />
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
          <Campo rotulo="Versões">{`${v.versoes} por texto`}</Campo>
          <Campo rotulo="Legenda">{v.legenda ?? nada}</Campo>
          <Campo rotulo="Fonte">{v.fonte}</Campo>
        </dl>
        {v.tags.length > 0 && <p className="mt-2 flex flex-wrap gap-1">{v.tags.map((t) => <span key={t} className="rounded bg-borda px-1.5 py-0.5 font-mono text-[0.6875rem]">{t}</span>)}</p>}
        <p className="mt-2 text-[0.6875rem] text-apagado">Não clonar voz. Mudar configuração: canal/vozes.json.</p>
      </Bloco>
      <Bloco titulo={`Personagens com esta voz (${v.personagens.length})`}>
        {v.personagens.length === 0 && <p className="mb-2 text-xs text-apagado">Nenhum ainda. Vincule no personagem (Catálogo › Personagem › Voz).</p>}
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2">
          {personagens.map((p) => {
            const usa = v.personagens.includes(p.id)
            return (
              <li key={p.id}>
                <button onClick={() => abrir(p.id)} title={usa ? 'usa esta voz' : 'abrir para vincular'}
                  className={`flex w-full flex-col gap-1 rounded-lg border p-1.5 text-left ${usa ? 'border-vivo' : 'border-borda opacity-60 hover:opacity-100'}`}>
                  <MiniaturaItem item={p} className="aspect-square w-full" />
                  <span className="line-clamp-2 text-xs leading-tight">{p.nome}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </Bloco>
    </div>
  )
}

function PainelCeu({ item }: { item: ItemCatalogo }) {
  const c = lerParams<{ id: string; nome: string; uso: string; topo: string; horizonte: string; chao: string; sol: { azim: number; elev: number; cor: string; lua?: boolean }; nuvens: { cobertura: number; cor: string }; estrelas: number; bruma: { cor: string; forca: number } }>(item)
  if (!c) return null
  return (
    <div className="mt-4 grid gap-3 lg:grid-cols-2">
      <Bloco titulo="Céu 360°">
        <p className="mb-2 text-sm text-osso-2">{c.uso}</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
          <Campo rotulo="Gradiente"><Cor c={c.topo} />topo <Cor c={c.horizonte} />horizonte <Cor c={c.chao} />chão</Campo>
          <Campo rotulo={c.sol.lua ? 'Lua' : 'Sol'}><Cor c={c.sol.cor} />{`${c.sol.azim}° · ${c.sol.elev}° de altura`}</Campo>
          <Campo rotulo="Nuvens"><Cor c={c.nuvens.cor} />{`${Math.round(c.nuvens.cobertura * 100)}%`}</Campo>
          <Campo rotulo="Estrelas">{c.estrelas ? `${Math.round(c.estrelas * 100)}%` : nada}</Campo>
          <Campo rotulo="Bruma"><Cor c={c.bruma.cor} />{`${Math.round(c.bruma.forca * 100)}%`}</Campo>
        </dl>
        <p className="mt-2 text-[0.6875rem] text-apagado">O jogo não tem céu (é isométrico): pintado em código, cores são escolha visual do canal.</p>
      </Bloco>
      <Bloco titulo="Usar">
        <ul className="space-y-1.5 text-xs">
          <li><b>Vídeo 3D:</b> <code className="break-all">aplicarCeu(THREE, scene, '{c.id}')</code> <span className="text-apagado">(ceu.js; largura 2048 no final)</span></li>
          <li><b>Cena da Sandbox:</b> aba Cenário › Céu 360° (o sol segue a hora da cena); o vídeo lê o mesmo campo.</li>
        </ul>
      </Bloco>
    </div>
  )
}

function PainelFiltro({ item }: { item: ItemCatalogo }) {
  const L = lerParams<{ id: string; desc: string; halo: number; sat: number; contraste: number; aberracao: number; vinheta: number; grao: number; base: string | null; cor: string | null }>(item)
  if (!L) return null
  return (
    <div className="mt-4 grid gap-3 lg:grid-cols-2">
      <Bloco titulo="Filtro de cinema">
        <p className="mb-2 text-sm text-osso-2">{L.desc}</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
          <Campo rotulo="Halo">{L.halo}</Campo>
          <Campo rotulo="Saturação">{L.sat}</Campo>
          <Campo rotulo="Contraste">{L.contraste}</Campo>
          <Campo rotulo="Aberração">{`${L.aberracao} px`}</Campo>
          <Campo rotulo="Vinheta">{L.vinheta}</Campo>
          <Campo rotulo="Grão">{L.grao}</Campo>
          <Campo rotulo="Curva">{L.base ?? nada}</Campo>
          <Campo rotulo="Cor">{L.cor ?? nada}</Campo>
        </dl>
      </Bloco>
      <Bloco titulo="Usar">
        <ul className="space-y-1.5 text-xs">
          <li><b>Vídeo 3D:</b> <code>"look": "{L.id}"</code> no <code>epX.plano.json</code> (o <code>pos.py</code> aplica no final; todos levam a curva de celular).</li>
          <li><b>Sandbox:</b> aba Cenário › Filtro de cinema (prévia ao vivo; curvas aproximadas).</li>
          <li className="text-apagado">Mudar valores: projeto/cinema/looks.json (a Central usa uma cópia conferida por teste).</li>
        </ul>
      </Bloco>
    </div>
  )
}
