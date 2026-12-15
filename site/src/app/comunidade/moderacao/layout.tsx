import type { Metadata } from 'next'

// a página é client; título e noindex ficam aqui
export const metadata: Metadata = { title: 'Moderação', robots: { index: false, follow: false } }

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
