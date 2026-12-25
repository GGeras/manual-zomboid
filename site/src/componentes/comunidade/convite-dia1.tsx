'use client'
// Convite do selo Dia 1 (Entrar/Criar conta e "Novo por aqui?"): só números, vindos de pioneiros_vagas() (não expõe ninguém).
import { useEffect, useState } from 'react'
import { comunidadeAtiva } from '@/config/publico'
import { rpcPublico } from '@/lib/medidor'
import { cx } from '@/lib/util'
import { ESTILO_DIA1, NOME_DIA1 } from './selo-dia1'

export interface VagasDia1 { max: number; restam: number }
let vagas: Promise<VagasDia1 | null> | null = null
/** só os números (limite e vagas que restam); uma chamada por carregamento */
export function vagasDia1(): Promise<VagasDia1 | null> {
  if (!comunidadeAtiva || typeof window === 'undefined') return Promise.resolve(null)
  vagas ??= rpcPublico<VagasDia1>('pioneiros_vagas', {}).catch(() => null)
  return vagas
}

/** Convite para criar conta agora. Some sozinho quando as vagas acabam (o selo fica para sempre em quem ganhou). */
export function ConviteDia1({ className }: { className?: string }) {
  const [v, setV] = useState<VagasDia1 | null>(null)
  useEffect(() => { let vivo = true; vagasDia1().then((x) => { if (vivo) setV(x) }); return () => { vivo = false } }, [])
  if (!v || v.restam <= 0) return null
  return (
    <p className={cx('flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-osso-2', className)}>
      <span aria-hidden className={cx(ESTILO_DIA1, 'px-1.5 py-px text-[.62rem] leading-4')}>{NOME_DIA1}</span>
      <span>As primeiras {v.max} contas ganham o selo <strong className="text-alerta">{NOME_DIA1}</strong>: <strong className="text-osso">{v.restam === 1 ? 'resta 1 vaga' : `restam ${v.restam} vagas`}</strong>.</span>
    </p>
  )
}
