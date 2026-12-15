import type { Perfil } from '@/lib/comunidade/tipos'
import { avatarPadrao, ehAvatarPronto } from '@/lib/comunidade/avatares'

// Cor estável por usuário, dentro da paleta da marca (fundo das fotos prontas).
const CORES = ['#ff3d55', '#8fe04a', '#ffb020', '#6fb7ff', '#c59bff', '#3dd6c6', '#ff8a3d']
const cor = (u: string) => CORES[[...u].reduce((a, c) => a + c.charCodeAt(0), 0) % CORES.length]

/** Foto do perfil: a escolhida (profissão do jogo ou imagem enviada) ou, sem escolha, uma profissão sorteada pelo nome. */
export function Avatar({ perfil, tamanho = 28 }: { perfil: Pick<Perfil, 'usuario' | 'avatar' | 'papel'>; tamanho?: number }) {
  const estilo = { width: tamanho, height: tamanho }
  if (perfil.papel === 'admin' && !perfil.avatar)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/jogo/logo-icone-64.webp" alt="" style={estilo} className="shrink-0 rounded-full bg-black" />
  const src = perfil.avatar || avatarPadrao(perfil.usuario)
  if (!ehAvatarPronto(src))
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" style={estilo} className="shrink-0 rounded-full object-cover" referrerPolicy="no-referrer" />
  const c = cor(perfil.usuario)
  return (
    <span aria-hidden style={{ ...estilo, background: `radial-gradient(circle at 50% 35%, ${c}55, ${c}1f 70%)`, borderColor: `${c}66` }}
      className="grid shrink-0 place-items-center overflow-hidden rounded-full border">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={64} height={64} loading="lazy" style={{ width: tamanho * 0.78, height: tamanho * 0.78, imageRendering: tamanho >= 48 ? 'pixelated' : 'auto' }} />
    </span>
  )
}
