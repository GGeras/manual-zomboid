// Selo "Dia 1": as primeiras contas da Comunidade (migração 20261217180000_pioneiros.sql). O número é fixo para sempre.
// Um componente só: perfil, autor de tópico/resposta/comentário de tierlist e chat.
import { cx } from '@/lib/util'

export const NOME_DIA1 = 'Dia 1'
export const ESTILO_DIA1 = 'inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md font-mono font-extrabold uppercase tracking-wide text-alerta bg-alerta/[.08] shadow-[inset_0_0_0_1px_rgb(255_176_32/.35)]'

/** "Dia 1 · nº 12" ao lado do nome. `max` = quantas vagas a campanha teve (o título diz "uma das primeiras N contas"). */
export function SeloDia1({ n, max = 100, grande = false, className }: { n: number | null | undefined; max?: number; grande?: boolean; className?: string }) {
  if (!n) return null
  const titulo = `${NOME_DIA1} nº ${n}: uma das primeiras ${max} contas da Comunidade`
  return (
    <span title={titulo} className={cx(ESTILO_DIA1, grande ? 'px-2 py-0.5 text-[.72rem]' : 'px-1.5 py-px text-[.62rem] leading-4', className)}>
      <span aria-hidden>{NOME_DIA1} · nº {n}</span>
      <span className="sr-only">{titulo}</span>
    </span>
  )
}
