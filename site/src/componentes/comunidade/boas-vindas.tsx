'use client'
// "Novo por aqui?": aparece no topo da Comunidade para quem ainda não entrou. Fechou, não volta (guardado no navegador).
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useConta } from '@/lib/comunidade/local'
import { Atalhos, CAMINHOS } from '../atalhos'
import { ConviteDia1 } from './convite-dia1'

const CHAVE = 'mz-boas-vindas-fechado'
// já está na Comunidade: o 2º caminho vira "fazer a primeira pergunta"
const PASSOS = CAMINHOS.map((c) => (c.href === '/comunidade' ? { ...c, href: '/comunidade/novo?categoria=duvida', titulo: 'Faça uma pergunta', linha: 'Travou em algo? Quem joga responde.', acao: 'Perguntar' } : c))

export function BoasVindas() {
  const conta = useConta()
  const [mostrar, setMostrar] = useState(false)
  useEffect(() => { try { setMostrar(!localStorage.getItem(CHAVE)) } catch { setMostrar(true) } }, [])
  if (!mostrar || conta) return null
  const fechar = () => { try { localStorage.setItem(CHAVE, '1') } catch { /* navegador sem armazenamento: só esconde agora */ } setMostrar(false) }
  return (
    <section aria-labelledby="boas-vindas-titulo" className="mb-5 rounded-2xl border border-alerta/25 bg-alerta/[.04] p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="boas-vindas-titulo" className="text-lg font-extrabold tracking-tight text-osso">Novo por aqui? Comece por um destes</h2>
          <p className="mt-1 text-sm text-osso-2">
            Ler é livre. Para votar, postar e falar no chat, <Link href="/comunidade/entrar" className="font-semibold text-alerta hover:underline">crie sua conta</Link>: só escolher um @ e uma senha.
          </p>
          <ConviteDia1 className="mt-2" />
        </div>
        <button type="button" onClick={fechar} aria-label="Fechar as boas-vindas" className="grid size-10 shrink-0 place-items-center rounded-full text-xl leading-none text-apagado hover:bg-white/5 hover:text-osso">×</button>
      </div>
      <Atalhos compacto caminhos={PASSOS} className="mt-4" />
    </section>
  )
}
