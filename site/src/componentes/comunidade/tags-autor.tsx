'use client'
// Tags ao lado do nome em chat, tópicos, respostas, comentários de tierlist e recados: as que o autor escolheu (até 3) e já ganhou.
// Migração 20261217220000_chat_reacoes_tags_visitas.sql (tags_msg). Um pedido só por página, juntando os @ visíveis.
// Enquanto não chega, mostra o Dia 1 (o padrão de toda conta). "Equipe" (canal/mod) não passa por aqui: é sempre visível.
import { useEffect, useSyncExternalStore } from 'react'
import { comunidadeAtiva } from '@/config/publico'
import { rpcPublico } from '@/lib/medidor'
import { cx } from '@/lib/util'
import { TAGS } from './perfil-social'
import { SeloDia1 } from './selo-dia1'

let tags: Record<string, string[]> = {}
const pedidos = new Set<string>()
const fila = new Set<string>()
let timer: ReturnType<typeof setTimeout> | null = null
let versao = 0
const ouvintes = new Set<() => void>()
const avisar = () => { versao++; ouvintes.forEach((f) => f()) }
const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }

function garantir(usuario: string) {
  if (pedidos.has(usuario)) return
  pedidos.add(usuario); fila.add(usuario)
  timer ??= setTimeout(buscar, 80)
}
async function buscar() {
  timer = null
  const lista = [...fila]; fila.clear()
  for (let i = 0; i < lista.length; i += 100) {
    const parte = lista.slice(i, i + 100)
    try {
      const d = await rpcPublico<Record<string, string[]>>('tags_msg', { p_usuarios: parte })
      tags = { ...tags }
      for (const u of parte) tags[u] = d?.[u] ?? []
      avisar()
    } catch { parte.forEach((u) => pedidos.delete(u)) }
  }
}
/** depois de trocar a escolha: lê de novo as tags dessa conta */
export function esquecerTags(usuario: string) {
  pedidos.delete(usuario)
  tags = { ...tags }; delete tags[usuario]
  garantir(usuario); avisar()
}

export function TagsAutor({ usuario, n, className }: { usuario: string; /** nº do Dia 1 */ n: number | null | undefined; className?: string }) {
  useSyncExternalStore(assinar, () => versao, () => 0)
  useEffect(() => { if (comunidadeAtiva && usuario) garantir(usuario) }, [usuario])
  const lista = tags[usuario] ?? (n ? ['pioneiro'] : [])
  if (!lista.length) return null
  return (
    <>
      {lista.map((t) => t === 'pioneiro' ? <SeloDia1 key={t} n={n} className={className} /> : TAGS[t] && (
        <span key={t} title={TAGS[t].dica} style={{ color: TAGS[t].cor, background: `${TAGS[t].cor}14`, boxShadow: `inset 0 0 0 1px ${TAGS[t].cor}40` }}
          className={cx('inline-flex shrink-0 items-center whitespace-nowrap rounded-md px-1.5 py-px font-mono text-[.62rem] font-extrabold uppercase leading-4 tracking-wide', className)}>
          {TAGS[t].nome}
        </span>
      ))}
    </>
  )
}
