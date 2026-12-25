'use client'
// "Meu perfil": leva ao perfil público. Conta real que ainda não escolheu o nome escolhe aqui (ou no 1º post).
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { comunidadeAtiva } from '@/config/publico'
import { mudar, USUARIO_OK, useConta } from '@/lib/comunidade/local'

export default function Conta() {
  const conta = useConta()
  const router = useRouter()
  const [pronto, setPronto] = useState(false)
  const [usuario, setUsuario] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  useEffect(() => setPronto(true), [])
  useEffect(() => { if (conta?.usuario) router.replace(`/comunidade/u/${conta.usuario}`) }, [conta?.usuario, router])
  if (!pronto) return null
  if (!conta) return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="titulo text-4xl">Sem conta aberta.</p>
      <p className="mt-3 text-osso-2">Entre pelo botão lá em cima, com seu usuário (ou e-mail) e senha.</p>
      <Link href="/comunidade" className="botao botao-contorno mt-6">Voltar para a Comunidade</Link>
    </div>
  )
  if (conta.usuario) return <p role="status" className="px-4 py-24 text-center text-osso-2">Abrindo seu perfil…</p>
  async function salvar(e: React.FormEvent) {
    e.preventDefault()
    if (!USUARIO_OK.test(usuario)) return setErro('Use de 3 a 20 letras, números ou _.')
    try {
      if (comunidadeAtiva) await (await import('@/lib/comunidade/cliente-real')).definirUsuario(usuario)
      mudar((s) => ({ ...s, conta: s.conta && { ...s.conta, usuario } }))
    } catch (x) { setErro((x as Error).message) }
  }
  return (
    <form onSubmit={salvar} className="mx-auto max-w-md px-4 py-20">
      <p className="hud text-sangue">Comunidade</p>
      <h1 className="titulo mt-2 text-4xl">Seu nome de <span className="text-vivo">sobrevivente</span></h1>
      <p className="mt-3 text-osso-2">Escolha uma vez. Aparece nos seus tópicos, respostas e votos com nome.</p>
      <label htmlFor="conta-usuario" className="sr-only">Nome de usuário</label>
      <input id="conta-usuario" value={usuario} maxLength={20} autoComplete="off" spellCheck={false} placeholder="seu_usuario"
        onChange={(e) => setUsuario(e.target.value.replace(/[^A-Za-z0-9_]/g, ''))} className="campo mt-6 font-mono" />
      {erro && <p role="alert" className="mt-2 text-sm text-sangue">{erro}</p>}
      <button className="botao botao-sangue mt-4 w-full">Salvar</button>
    </form>
  )
}
