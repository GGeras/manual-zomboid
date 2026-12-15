// Ficha dos itens de uma tierlist oficial (dados dos arquivos do jogo, jogo.json): o painel de voto pede só quando abre.
// Estático: gerado no build, um JSON por lista.
import { fichasDe, slugsDoJogo } from '@/lib/tierlist/jogo'

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = () => slugsDoJogo().map((slug) => ({ slug }))

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const f = fichasDe((await params).slug)
  if (!f) return new Response(null, { status: 404 })
  return Response.json(f, { headers: { 'cache-control': 'public, max-age=3600, stale-while-revalidate=86400' } })
}
