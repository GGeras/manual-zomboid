// Dicas conferidas (fatos de info-validada/) dos episódios pedidos: o modal da landing pede só quando abre,
// em vez de todas virem no HTML. ?eps=33,34&n=8 -> Dica[] na mesma ordem de dicasDosEpisodios.
import { dicasDosEpisodios } from '@/lib/conteudo'

export async function GET(req: Request) {
  const u = new URL(req.url)
  const eps = (u.searchParams.get('eps') ?? '').split(',').filter((e) => /^\d{1,3}$/.test(e)).slice(0, 40)
  const n = Math.min(12, Math.max(1, Number(u.searchParams.get('n')) || 8))
  if (!eps.length) return Response.json([], { status: 400 })
  return Response.json(dicasDosEpisodios(eps, n), { headers: { 'cache-control': 'public, max-age=3600, s-maxage=86400' } })
}
