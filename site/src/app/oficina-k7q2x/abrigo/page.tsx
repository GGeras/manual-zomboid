import type { Metadata } from 'next'
import { Portao } from './portao'

// Área de quem comprou o kit ("o Abrigo"). Acesso: compra na Kiwify -> Edge Function `kiwify-webhook` grava o e-mail
// em kit_compradores -> a pessoa entra com o mesmo e-mail -> o Portão confere tenho_kit(). Ver supabase/migrations/*kit_abrigo.sql.
export const metadata: Metadata = { title: 'Abrigo — Fábrica de Shorts', robots: { index: false, follow: false } }

export default function AbrigoPagina() {
  return (
    <main className="relative min-h-screen overflow-hidden pb-24 pt-24">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(ellipse_at_30%_0%,rgba(255,154,61,.12),transparent_60%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6"><Portao /></div>
    </main>
  )
}
