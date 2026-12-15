// Esqueleto leve do feed enquanto o servidor busca os tópicos (sem JS, só CSS).
export default function CarregandoComunidade() {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-6 px-3 py-6 sm:px-6 lg:grid-cols-[13.5rem_minmax(0,1fr)_18rem] lg:py-8" aria-busy="true">
      <p role="status" className="sr-only">Carregando a Comunidade…</p>
      <div className="hidden lg:block" />
      <div className="min-w-0">
        <div className="h-12 w-56 animate-pulse rounded-lg bg-white/[.05]" />
        <div className="mt-5 h-11 animate-pulse rounded-full bg-white/[.04]" />
        <div className="mt-4 grid gap-2.5">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="rounded-xl border border-borda bg-chao p-3 sm:p-4">
              <div className="h-3 w-40 animate-pulse rounded bg-white/[.06]" />
              <div className="mt-3 h-5 w-4/5 animate-pulse rounded bg-white/[.07]" />
              <div className="mt-2 h-3.5 w-full animate-pulse rounded bg-white/[.04]" />
              <div className="mt-1.5 h-3.5 w-2/3 animate-pulse rounded bg-white/[.04]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
