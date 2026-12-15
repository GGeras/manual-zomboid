import type { Metadata } from 'next'
import { Chat } from '@/componentes/comunidade/chat'
import { lerSala } from '@/lib/comunidade/chat-salas'

export const metadata: Metadata = {
  title: 'Chat',
  description: 'Chat da Comunidade Manual Zomboid: papo sobre Project Zomboid em tempo real, ajuda e grupo para jogar junto.',
  alternates: { canonical: '/comunidade/chat' },
}

export default async function ChatPagina({ searchParams }: { searchParams: Promise<{ sala?: string }> }) {
  const { sala } = await searchParams
  return <Chat key={lerSala(sala)} sala={lerSala(sala)} />
}
