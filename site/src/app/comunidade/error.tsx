'use client'
// Falha ao ler a Comunidade (banco fora, rede caiu): mensagem curta e botão para tentar de novo.
import { useEffect } from 'react'
import Link from 'next/link'
import { Jogo } from '@/componentes/icones'

export default function ErroComunidade({ error, retry, reset }: { error: unknown; retry?: () => void; reset?: () => void }) {
  useEffect(() => { console.error(error) }, [error])
  return (
    <div role="alert" className="mx-auto max-w-xl px-4 py-16 text-center sm:py-24">
      <Jogo nome="moodles/Mood_Bored" tamanho={56} className="mx-auto size-14 opacity-80" />
      <p className="mt-4 text-lg font-bold">A conexão caiu como a energia no dia 7. Tente de novo.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => (retry ?? reset)?.()} className="botao botao-sangue">Tentar de novo</button>
        <Link href="/guias" className="botao botao-contorno">Ler os Guias</Link>
      </div>
    </div>
  )
}
