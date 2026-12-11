import { useState } from 'react'
import { useAcoesCatalogo } from '../dados'
import { comParte, comTag, errosDa, lerParte, partesDa, tagsDa } from '../catalogo-tags'
import type { ItemCatalogo } from '../tipos'
import type { Objeto } from './cena'

/**
 * Anotar o item no Catálogo sem sair da Sandbox: mesmas etiquetas, erros comuns e partes do tipo do item.
 * A nota leva onde o objeto estava (posição, altura, giro), para o ajuste ser conferido na mesma situação.
 */
export function AnotarNaSandbox({ item, obj, membro, fechar }: { item: ItemCatalogo; obj: Objeto; membro: number; fechar: () => void }) {
  const acoes = useAcoesCatalogo(membro)
  const [tag, setTag] = useState<string | null>(null)
  const [texto, setTexto] = useState('')
  const tags = tagsDa(item.categoria), erros = errosDa(item.categoria), partes = partesDa(item.categoria)
  const t = tags.find((x) => x.id === tag) ?? null
  const onde = `(Sandbox: x ${obj.x}, z ${obj.z}${obj.y ? `, altura ${obj.y}` : ''}${obj.giro ? `, giro ${obj.giro.join('/')}°` : ''}, rot ${obj.rot})`
  const salvar = () => {
    if (!texto.trim() || acoes.anotar.isPending) return
    acoes.anotar.mutate({ item, nota: `${comTag(t, texto)} ${onde}`, tempo: null }, { onSuccess: () => { setTexto(''); setTag(null); fechar() } })
  }
  const chip = (ativo: boolean) => `rounded border px-1.5 py-0.5 text-[0.6875rem] font-semibold ${ativo ? 'border-osso bg-osso text-noite' : 'border-borda text-osso-2 hover:text-osso'}`
  return (
    <form onSubmit={(e) => { e.preventDefault(); salvar() }} className="space-y-1.5 rounded-md border border-borda bg-noite/85 p-2 text-xs" aria-label={`Anotar ${item.nome} no catálogo`}>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Erros comuns">
        {erros.map((e) => (
          <button key={e.id} type="button" className={chip(texto.startsWith(e.texto))} onClick={() => { setTag(e.tag); setTexto(`${e.texto}. `) }}>{e.texto}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Tipo do ajuste">
        {tags.map((x) => <button key={x.id} type="button" title={`Onde corrigir: ${x.onde}`} className={chip(tag === x.id)} onClick={() => setTag(tag === x.id ? null : x.id)}>{x.nome}</button>)}
      </div>
      {partes.length > 0 && (
        <div className="flex flex-wrap gap-1" role="group" aria-label="Parte do elemento">
          {partes.map((p) => <button key={p} type="button" className={chip(lerParte(texto) === p)} onClick={() => setTexto(comParte(texto, p))}>{p}</button>)}
        </div>
      )}
      <textarea value={texto} onChange={(e) => setTexto(e.target.value)} rows={2} autoFocus aria-label="O que ajustar"
        onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); salvar() } else if (e.key === 'Escape') fechar() }}
        className="w-full rounded border border-borda bg-chao px-2 py-1 text-xs placeholder:text-apagado focus:border-osso-2 focus:outline-none"
        placeholder={t ? `[${t.nome}] o que mudar · Ctrl+Enter salva` : 'O que está errado e como deve ficar · Ctrl+Enter salva'} />
      {acoes.anotar.error && <p role="alert" className="text-sangue">{acoes.anotar.error.message}</p>}
      <div className="flex justify-end gap-1">
        <button type="button" onClick={fechar} className="rounded px-2 py-1 text-osso-2 hover:text-osso">Cancelar</button>
        <button type="submit" disabled={!texto.trim() || acoes.anotar.isPending} className="rounded bg-osso px-2 py-1 font-bold text-noite disabled:opacity-40">
          {acoes.anotar.isPending ? 'Salvando…' : 'Anotar no catálogo'}
        </button>
      </div>
    </form>
  )
}
