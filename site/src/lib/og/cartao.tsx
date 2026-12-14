// Cartão de compartilhamento (1200×630) para WhatsApp, Discord, X etc. Gerado na hora pelo next/og (satori).
// Só texto e formas (sem imagem externa): rápido e não quebra se o arquivo de imagem mudar.
import type { ReactNode } from 'react'

export const TAMANHO = { width: 1200, height: 630 }
const NOITE = '#0b0b0d', OSSO = '#efe9dc', APAGADO = '#8f8875', SANGUE = '#ff3d55'

export const cortar = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s)

/** moldura comum: marca no topo, conteúdo, rodapé com o endereço */
export function Moldura({ selo, cor, children, rodape }: { selo: string; cor: string; children: ReactNode; rodape: ReactNode }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: NOITE, color: OSSO, padding: '56px 64px', fontSize: 28,
      backgroundImage: `radial-gradient(900px 420px at 0% 0%, ${cor}2e, transparent), radial-gradient(700px 380px at 100% 100%, #ff3d5520, transparent)` }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex', width: 18, height: 18, borderRadius: 9, background: SANGUE }} />
          <div style={{ display: 'flex', fontSize: 30, letterSpacing: 2 }}>MANUAL <span style={{ color: SANGUE, marginLeft: 10 }}>ZOMBOID</span></div>
        </div>
        <div style={{ display: 'flex', padding: '8px 18px', borderRadius: 999, border: `2px solid ${cor}`, color: cor, fontSize: 24, letterSpacing: 1 }}>{selo}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>{children}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: APAGADO, fontSize: 24 }}>
        {rodape}
        <span>manualzomboid.site</span>
      </div>
    </div>
  )
}
export const cores = { NOITE, OSSO, APAGADO, SANGUE }
