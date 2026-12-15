'use client'
// Filtro de build no formulário de busca do feed: trocar já envia (o resto do filtro vai junto no formulário).
import { BUILDS } from '@/lib/comunidade/categorias'

export function FiltroBuild({ valor }: { valor?: string }) {
  return (
    <>
      <label htmlFor="filtro-build" className="sr-only">Build</label>
      <select id="filtro-build" name="build" defaultValue={valor && BUILDS.includes(valor) ? valor : ''} onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="campo h-11 !w-auto shrink-0 !rounded-full !py-0 !pl-3.5 !pr-8 text-[1rem] sm:text-sm">
        <option value="">Toda build</option>
        {BUILDS.map((b) => <option key={b} value={b}>{b}</option>)}
      </select>
    </>
  )
}
