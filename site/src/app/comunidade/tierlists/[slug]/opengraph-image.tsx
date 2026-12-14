import { ImageResponse } from 'next/og'
import { tierlists } from '@/lib/tierlist/dados'
import { placar, quadro } from '@/lib/tierlist/placar'
import { cores, cortar, Moldura, TAMANHO } from '@/lib/og/cartao'

export const size = TAMANHO
export const contentType = 'image/png'
export const alt = 'Tierlist da Comunidade Manual Zomboid'

export default async function Imagem({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const t = await tierlists.uma(slug)
  const q = t ? quadro(placar(t.itens, await tierlists.votos(slug))) : null
  return new ImageResponse(
    <Moldura selo={t?.tipo === 'oficial' ? 'TIERLIST OFICIAL' : 'TIERLIST'} cor="#ffb020"
      rodape={<span>{t ? `${t.votos} ${t.votos === 1 ? 'voto' : 'votos'} · vote de S+ a D` : 'Vote de S+ a D'}</span>}>
      <div style={{ display: 'flex', fontSize: 56, lineHeight: 1.05, letterSpacing: -1 }}>{cortar(t?.titulo ?? 'Tierlists', 60)}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 26 }}>
        {(q?.tiers ?? []).slice(0, 4).map((tier) => (
          <div key={tier.id} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', width: 64, height: 44, borderRadius: 8, background: tier.cor, color: cores.NOITE, fontSize: 26, alignItems: 'center', justifyContent: 'center' }}>{tier.id}</div>
            <div style={{ display: 'flex', fontSize: 26, color: tier.itens.length ? cores.OSSO : cores.APAGADO }}>
              {tier.itens.length ? cortar(tier.itens.slice(0, 4).map((l) => l.item.nome).join(' · '), 70) : '—'}
            </div>
          </div>
        ))}
      </div>
    </Moldura>,
    TAMANHO,
  )
}
