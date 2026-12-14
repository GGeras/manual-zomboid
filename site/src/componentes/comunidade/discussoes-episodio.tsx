'use client'
// Guia → Comunidade: tópicos do mesmo episódio (Short do canal + dúvidas das pessoas).
// Lido no navegador: a página do guia é estática e a conversa muda a toda hora.
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLocal } from '@/lib/comunidade/local'
import type { Topico } from '@/lib/comunidade/tipos'
import { Seta } from '../icones'
import { CartaoTopico } from './cartao-topico'

const VAZIO: Topico[] = []

export function DiscussoesDoEpisodio({ nn }: { nn: string }) {
  const [lista, setLista] = useState<Topico[] | null>(null)
  const locais = useLocal((e) => e.topicos, VAZIO)
  useEffect(() => {
    let vivo = true
    import('@/lib/comunidade/dados').then((m) => m.comunidade.topicos({ episodio: nn, ordem: 'quente', limite: 4 })).then((l) => { if (vivo) setLista(l) }).catch(() => vivo && setLista([]))
    return () => { vivo = false }
  }, [nn])
  if (lista === null) return null
  const todos = [...locais.filter((t) => t.episodio === nn), ...lista].slice(0, 4)
  return (
    <section aria-labelledby="discussoes-t" className="mt-12">
      <div className="flex items-end justify-between gap-4">
        <h2 id="discussoes-t" className="hud text-apagado">Na Comunidade</h2>
      </div>
      {todos.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-white/10 p-5 text-sm text-osso-2">Ninguém falou deste episódio ainda. Seja o primeiro: o botão acima abre a pergunta já ligada a ele.</p>
      ) : (
        <ul className="mt-4 grid gap-2.5">{todos.map((t) => <li key={t.id}><CartaoTopico t={t} compacto /></li>)}</ul>
      )}
      <Link href="/comunidade" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-alerta hover:underline">Ver a Comunidade <Seta className="size-4" /></Link>
    </section>
  )
}
