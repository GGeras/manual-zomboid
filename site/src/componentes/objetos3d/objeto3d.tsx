// Lugar de um objeto 3D do catálogo na página (o palco desenha nele; componentes/objetos3d/palco.ts).
// Sem 3D (movimento reduzido, economia de dados, sem WebGL, antes de carregar): fica o ícone 2D do jogo no lugar.
// Decorativo (aria-hidden): o nome do caminho está sempre no texto do link ao lado.
import { cx } from '@/lib/util'
import { Jogo } from '../icones'

export function Objeto3D({ nome, cor, icone, className }: { nome: string; cor: string; icone?: string; className?: string }) {
  return (
    <span aria-hidden data-obj3d={nome} style={{ ['--cor' as string]: cor }} className={cx('obj3d', className)}>
      <span className="obj3d-plano">{icone && <Jogo nome={icone} tamanho={48} className="size-[42%] min-w-8 min-h-8 drop-shadow-[0_6px_14px_rgba(0,0,0,.6)]" />}</span>
      <canvas className="obj3d-tela" />
    </span>
  )
}
