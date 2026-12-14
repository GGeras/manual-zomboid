import { ImageResponse } from 'next/og'
import { categoria } from '@/lib/comunidade/categorias'
import { comunidade } from '@/lib/comunidade/dados'
import { textoPuro } from '@/lib/markdown'
import { cores, cortar, Moldura, TAMANHO } from '@/lib/og/cartao'

export const size = TAMANHO
export const contentType = 'image/png'
export const alt = 'Tópico da Comunidade Manual Zomboid'

export default async function Imagem({ params }: { params: Promise<{ id: string }> }) {
  const t = (await params).id.startsWith('local-') ? null : await comunidade.topico((await params).id)
  const c = t ? categoria(t.categoria) : undefined
  const cor = c?.cor ?? cores.SANGUE
  const titulo = t ? cortar(t.titulo, 110) : 'Comunidade Manual Zomboid'
  const resumo = t ? cortar(textoPuro(t.corpo, 160), 150) : 'Dúvidas, bases e mortes de Project Zomboid em português.'
  return new ImageResponse(
    <Moldura selo={c?.curto.toUpperCase() ?? 'COMUNIDADE'} cor={cor}
      rodape={t ? <span style={{ display: 'flex', gap: 28 }}><span>@{t.autor.usuario}</span><span>{t.votos} Brabo</span><span>{t.comentarios} {t.comentarios === 1 ? 'resposta' : 'respostas'}</span>{t.resolvido && <span style={{ color: '#8fe04a' }}>resolvido</span>}</span> : <span>Comunidade</span>}>
      <div style={{ display: 'flex', fontSize: titulo.length > 70 ? 58 : 70, lineHeight: 1.08, letterSpacing: -1 }}>{titulo}</div>
      {resumo && <div style={{ display: 'flex', marginTop: 26, fontSize: 30, lineHeight: 1.35, color: '#c9c2b2' }}>{resumo}</div>}
    </Moldura>,
    TAMANHO,
  )
}
