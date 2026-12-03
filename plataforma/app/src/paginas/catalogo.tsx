import { useMemo, useState } from 'react'
import { useAuth } from '../auth'
import { Carregando, Erro, Vazio } from '../componentes/ui'
import { useCatalogo, usePrevia, useRevisar } from '../dados'
import { CAT_STATUS, type CatStatus, type ItemCatalogo } from '../tipos'

// Catálogo de elementos e animações: ver a prévia, Aprovar ou Pedir correção.
// Itens vêm do repo (projeto/catalogo/catalogo.json); a revisão vale para a versão (hash) atual.

const COR: Record<CatStatus, string> = { 'a revisar': '#c9a552', corrigir: 'var(--color-sangue)', aprovado: '#6f9a5b' }
const NOME: Record<CatStatus, string> = { 'a revisar': 'A revisar', corrigir: 'Corrigir', aprovado: 'Aprovado' }
const CATEGORIAS: Record<string, string> = {
  personagem: 'Personagem', zumbi: 'Zumbis', animal: 'Animais', animacao: 'Animações', acao: 'Ações v3', efeito: 'Efeitos',
  cenario: 'Cenários', clima: 'Clima', objeto: 'Objetos', veiculo: 'Veículos', modelo: 'Modelos', tela: 'Telas', som: 'Sons',
}
const sem = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
const botao = (ativo: boolean) =>
  `rounded-md border px-3 py-1.5 text-sm font-semibold ${ativo ? 'border-osso bg-osso text-noite' : 'border-borda hover:border-osso-2'}`

function SeloCat({ status }: { status: CatStatus }) {
  return (
    <span className="hud inline-flex items-center gap-1.5 whitespace-nowrap text-osso-2">
      <span className="size-2 rounded-full" style={{ background: COR[status] }} />
      {NOME[status]}
    </span>
  )
}

function Previa({ item }: { item: ItemCatalogo }) {
  const { data: url, isLoading, error } = usePrevia(item.previa_path)
  const caixa = 'aspect-[9/16] w-full rounded-md border border-borda bg-chao'
  if (!item.previa_path) return <div className={`${caixa} grid place-items-center p-4 text-center text-sm text-apagado`}>Sem prévia ainda (rodar catalogo.bat e subir)</div>
  if (isLoading) return <div className={`${caixa} grid place-items-center`}><Carregando /></div>
  if (error || !url) return <div className={`${caixa} grid place-items-center p-4 text-sm text-sangue`}>Prévia indisponível</div>
  const velha = item.previa_hash !== item.hash
  return (
    <div className="relative">
      {item.previa === 'video' && <video src={url} className={caixa} autoPlay loop muted playsInline controls />}
      {item.previa === 'imagem' && <img src={url} alt={item.nome} className={`${caixa} object-contain`} />}
      {item.previa === 'audio' && <audio src={url} controls className="w-full" />}
      {velha && <span className="hud absolute left-2 top-2 rounded bg-sangue px-1.5 py-0.5 text-[10px] text-osso">prévia de versão antiga</span>}
    </div>
  )
}

function Detalhe({ item, autor, fechar }: { item: ItemCatalogo; autor: number; fechar: () => void }) {
  const revisar = useRevisar(autor)
  const [nota, setNota] = useState('')
  const [pedindo, setPedindo] = useState(false)
  const enviar = (decisao: 'aprovado' | 'corrigir') =>
    revisar.mutate({ item, decisao, nota }, { onSuccess: () => { setNota(''); setPedindo(false) } })

  return (
    <aside className="rounded-lg border border-borda p-4 lg:sticky lg:top-6" aria-label={`Item ${item.nome}`}>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold">{item.nome}</h2>
          <p className="hud mt-0.5 text-apagado">{item.id} · v{item.versao}</p>
        </div>
        <button onClick={fechar} className="text-sm text-osso-2 underline-offset-4 hover:underline">Fechar</button>
      </div>
      <Previa item={item} />
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
        <dt className="text-osso-2">Status</dt><dd><SeloCat status={item.status} /></dd>
        <dt className="text-osso-2">Código</dt><dd className="break-all font-mono text-xs">{item.arquivo}</dd>
        {item.parametros && (<><dt className="text-osso-2">Uso</dt><dd className="break-all font-mono text-xs">{item.parametros}</dd></>)}
        <dt className="text-osso-2">Episódios</dt><dd className="font-mono text-xs">{item.episodios.length ? item.episodios.join(', ') : '—'}</dd>
        {item.revisado_por && (<><dt className="text-osso-2">Revisão</dt><dd>{item.revisado_por}{item.nota ? `: ${item.nota}` : ''}</dd></>)}
      </dl>

      {pedindo ? (
        <form className="mt-4" onSubmit={(e) => { e.preventDefault(); if (nota.trim()) enviar('corrigir') }}>
          <label className="block text-sm font-semibold" htmlFor="nota">O que corrigir?</label>
          <textarea id="nota" value={nota} onChange={(e) => setNota(e.target.value)} rows={3} autoFocus
            className="mt-1 w-full rounded-md border border-borda bg-chao px-3 py-2 text-sm focus:border-osso-2 focus:outline-none"
            placeholder="Ex.: mão atravessa o frasco; deixar a câmera mais perto" />
          <div className="mt-2 flex gap-2">
            <button type="submit" disabled={!nota.trim() || revisar.isPending} className={`${botao(true)} disabled:opacity-50`}>Enviar correção</button>
            <button type="button" onClick={() => setPedindo(false)} className={botao(false)}>Cancelar</button>
          </div>
        </form>
      ) : (
        <div className="mt-4 flex gap-2">
          <button onClick={() => enviar('aprovado')} disabled={revisar.isPending || item.status === 'aprovado'}
            className="rounded-md bg-[#6f9a5b] px-4 py-2 text-sm font-semibold text-noite disabled:opacity-50">Aprovar</button>
          <button onClick={() => setPedindo(true)} disabled={revisar.isPending} className={botao(false)}>Pedir correção</button>
        </div>
      )}
      {revisar.error && <p className="mt-2 text-sm text-sangue" role="alert">Não salvou: {revisar.error.message}</p>}
    </aside>
  )
}

export function Catalogo() {
  const { membro } = useAuth()
  const { data, isLoading, error } = useCatalogo()
  const [cat, setCat] = useState<string | null>('animacao')
  const [status, setStatus] = useState<CatStatus | null>('a revisar')
  const [busca, setBusca] = useState('')
  const [abertoId, setAbertoId] = useState<string | null>(null)
  // itens com prévia primeiro (dá para revisar na hora), depois por id
  const itens = useMemo(() => [...(data ?? [])].sort((a, b) => Number(!a.previa_path) - Number(!b.previa_path) || a.id.localeCompare(b.id)), [data])
  const cats = useMemo(() => [...new Set(itens.map((i) => i.categoria))], [itens])
  const lista = itens.filter((i) => (!cat || i.categoria === cat) && (!status || i.status === status)
    && (!busca || sem(`${i.id} ${i.nome}`).includes(sem(busca))))
  const aberto = itens.find((i) => i.id === abertoId) ?? null
  const conta = (s: CatStatus) => itens.filter((i) => (!cat || i.categoria === cat) && i.status === s).length

  if (isLoading) return <Carregando />
  if (error) return <Erro erro={error} />

  return (
    <>
      <h1 className="titulo mb-2 text-5xl sm:text-6xl">Catálogo</h1>
      <p className="mb-6 max-w-[70ch] text-sm text-osso-2">
        Elementos e animações dos vídeos. Aprovado fica travado e é reutilizado; se o código mudar, volta para revisão.
      </p>
      <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por categoria">
        <button className={botao(!cat)} aria-pressed={!cat} onClick={() => setCat(null)}>Todas <span className="font-mono">{itens.length}</span></button>
        {cats.map((c) => (
          <button key={c} className={botao(cat === c)} aria-pressed={cat === c} onClick={() => setCat(cat === c ? null : c)}>
            {CATEGORIAS[c] ?? c} <span className="font-mono">{itens.filter((i) => i.categoria === c).length}</span>
          </button>
        ))}
      </div>
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por status">
          <button className={botao(!status)} aria-pressed={!status} onClick={() => setStatus(null)}>Todos</button>
          {CAT_STATUS.map((s) => (
            <button key={s} className={botao(status === s)} aria-pressed={status === s} onClick={() => setStatus(status === s ? null : s)}>
              {NOME[s]} <span className="font-mono">{conta(s)}</span>
            </button>
          ))}
        </div>
        <label className="block lg:w-72">
          <span className="sr-only">Buscar item</span>
          <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar (ex.: s_pills, zumbi)"
            className="w-full rounded-md border border-borda bg-chao px-3 py-2 text-sm placeholder:text-apagado focus:border-osso-2 focus:outline-none" />
        </label>
      </div>

      {itens.length === 0 ? (
        <Vazio>O catálogo ainda não foi sincronizado. Ele chega com o sync do repo (projeto/catalogo/catalogo.json).</Vazio>
      ) : (
        <div className={`grid gap-6 ${aberto ? 'lg:grid-cols-[1fr_360px]' : ''}`}>
          {lista.length === 0 ? (
            <Vazio>Nenhum item com esse filtro.</Vazio>
          ) : (
            <ul className="divide-y divide-borda self-start rounded-md border border-borda">
              {lista.map((i) => (
                <li key={i.id}>
                  <button onClick={() => setAbertoId(i.id)} aria-current={i.id === abertoId}
                    className={`flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left hover:bg-chao ${i.id === abertoId ? 'bg-chao' : ''}`}>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{i.nome}</span>
                      <span className="hud block truncate text-apagado">
                        {i.id} · v{i.versao}{i.episodios.length ? ` · eps ${i.episodios.join(', ')}` : ''}{i.previa_path ? '' : ' · sem prévia'}
                      </span>
                    </span>
                    <SeloCat status={i.status} />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {aberto && membro && <Detalhe key={aberto.id} item={aberto} autor={membro.id} fechar={() => setAbertoId(null)} />}
        </div>
      )}
    </>
  )
}
