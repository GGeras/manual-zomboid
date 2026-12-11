import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { useCatalogo, useEpisodios } from '../dados'
import { semAcento } from '../sandbox/catalogo'
import type { Episodio, ItemCatalogo } from '../tipos'
import { MODULOS } from './moldura'

// Busca rápida (Ctrl+K), de qualquer módulo: módulo, episódio, mapa ou item do catálogo.

export type Resultado = { tipo: 'Módulo' | 'Episódio' | 'Mapa' | 'Item'; nome: string; detalhe: string; para: string }

const MAX = 40

/** Junta e filtra; todas as palavras da busca precisam estar no texto (sem acento). Vazio = só os módulos. */
export function buscar(q: string, eps: Episodio[], itens: ItemCatalogo[]): Resultado[] {
  const palavras = semAcento(q).split(/\s+/).filter(Boolean)
  const casa = (t: string) => { const a = semAcento(t); return palavras.every((p) => a.includes(p)) }
  const mods: Resultado[] = MODULOS.map((m) => ({ tipo: 'Módulo', nome: m.nome, detalhe: m.para, para: m.para }))
  if (!palavras.length) return mods
  const out: Resultado[] = mods.filter((m) => casa(m.nome))
  for (const e of eps)
    if (casa(`${e.ep} ${e.titulo ?? ''} ${e.tema} ${e.slug}`))
      out.push({ tipo: 'Episódio', nome: `${e.ep} · ${e.titulo ?? e.tema}`, detalhe: e.status, para: `/episodios/${e.slug}` })
  for (const i of itens) {
    if (out.length >= MAX) break
    if (!casa(`${i.nome} ${i.id}`)) continue
    out.push(i.mapa
      ? { tipo: 'Mapa', nome: i.nome, detalhe: i.id, para: `/mapas/${i.id}` }
      : { tipo: 'Item', nome: i.nome, detalhe: `${i.id} · ${i.etapa}`, para: `/catalogo?id=${encodeURIComponent(i.id)}&cat=todas&prev=0` })
  }
  return out.slice(0, MAX)
}

export function BuscaRapida() {
  const [aberta, setAberta] = useState(false)
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const ir = useNavigate()
  const { data: eps = [] } = useEpisodios()
  const { data: itens = [] } = useCatalogo()
  const lista = useMemo(() => (aberta ? buscar(q, eps, itens) : []), [aberta, q, eps, itens])

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); e.stopPropagation(); setAberta((a) => !a) }
    }
    addEventListener('keydown', tecla, true)   // antes dos atalhos do módulo (a Sandbox também ouve o teclado)
    const abrir = () => setAberta(true)
    addEventListener('mz:busca', abrir)
    return () => { removeEventListener('keydown', tecla, true); removeEventListener('mz:busca', abrir) }
  }, [])
  useEffect(() => { if (aberta) { setQ(''); setI(0) } }, [aberta])
  useEffect(() => setI(0), [q])

  if (!aberta) return null
  const escolher = (r?: Resultado) => { if (r) { ir(r.para); setAberta(false) } }
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-noite/70 p-4 pt-[12vh]" onMouseDown={() => setAberta(false)}>
      <div role="dialog" aria-label="Busca rápida" className="w-full max-w-xl overflow-hidden rounded-lg border border-borda bg-chao shadow-2xl" onMouseDown={(e) => e.stopPropagation()}>
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar módulo, episódio, mapa ou item…"
          aria-label="Buscar" role="combobox" aria-expanded aria-controls="busca-lista" aria-activedescendant={lista[i] ? `busca-${i}` : undefined}
          className="w-full border-b border-borda bg-transparent px-4 py-3 text-base outline-none"
          onKeyDown={(e) => {
            if (e.key === 'Escape') { e.stopPropagation(); setAberta(false) }
            else if (e.key === 'ArrowDown') { e.preventDefault(); setI((v) => Math.min(v + 1, lista.length - 1)) }
            else if (e.key === 'ArrowUp') { e.preventDefault(); setI((v) => Math.max(v - 1, 0)) }
            else if (e.key === 'Enter') escolher(lista[i])
            e.stopPropagation()   // a Sandbox não recebe as letras digitadas como atalho
          }} />
        <ul id="busca-lista" role="listbox" className="max-h-[50vh] overflow-y-auto py-1">
          {lista.map((r, k) => (
            <li key={`${r.tipo}:${r.para}`} id={`busca-${k}`} role="option" aria-selected={k === i}
              onMouseEnter={() => setI(k)} onClick={() => escolher(r)}
              className={`flex cursor-pointer items-baseline gap-3 px-4 py-1.5 text-sm ${k === i ? 'bg-noite text-osso' : 'text-osso-2'}`}>
              <span className="hud w-16 shrink-0 text-apagado">{r.tipo}</span>
              <span className="truncate">{r.nome}</span>
              <span className="ml-auto truncate text-xs text-apagado">{r.detalhe}</span>
            </li>
          ))}
          {!lista.length && <li className="px-4 py-2 text-sm text-apagado">Nada encontrado</li>}
        </ul>
        <p className="hud border-t border-borda px-4 py-1 text-apagado">↑↓ escolhe · Enter abre · Esc fecha</p>
      </div>
    </div>
  )
}
