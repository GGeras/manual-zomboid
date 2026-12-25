'use client'
// No próprio perfil: contas criadas antes do login por e-mail conferem (ou trocam) o e-mail, com a senha.
// Some depois de salvar. Só no modo real (contatos é lido pela RLS: cada um só o seu).
import { useEffect, useRef, useState } from 'react'
import { comunidadeAtiva } from '@/config/publico'
import { useConta } from '@/lib/comunidade/local'

const real = () => import('@/lib/comunidade/cliente-real')

export function AvisoEmail({ usuario }: { usuario: string }) {
  const minha = useConta()?.usuario === usuario
  const ref = useRef<HTMLElement>(null)
  const [estado, setEstado] = useState<'oculto' | 'pedir' | 'salvo'>('oculto')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    if (!minha || !comunidadeAtiva) return
    let vivo = true
    real().then((r) => r.meuEmail()).then((c) => {
      if (!vivo || !c || c.revisado) return
      setEmail(c.email); setEstado('pedir')
    }).catch(() => {})
    return () => { vivo = false }
  }, [minha])
  // o card aparece depois da página: quem veio pelo aviso do sino (#email) é levado até ele
  useEffect(() => { if (estado === 'pedir' && location.hash === '#email') ref.current?.scrollIntoView({ block: 'center' }) }, [estado])

  if (!minha || estado === 'oculto') return null
  if (estado === 'salvo') return <p role="status" className="mt-4 rounded-2xl border border-vivo/30 bg-vivo/[.06] p-4 text-sm text-vivo">E-mail salvo. Agora você também entra com ele.</p>

  async function salvar(e: React.FormEvent) {
    e.preventDefault(); setErro(null); setEnviando(true)
    try {
      await (await real()).salvarEmail(email, senha)
      setEstado('salvo')
    } catch (x) { setErro((x as Error).message) } finally { setEnviando(false) }
  }

  return (
    <section ref={ref} id="email" aria-labelledby="email-titulo" className="mt-4 scroll-mt-24 rounded-2xl border border-alerta/30 bg-alerta/[.06] p-5">
      <h2 id="email-titulo" className="text-lg font-extrabold text-alerta">Adicione seu e-mail de recuperação</h2>
      <p className="mt-1 text-sm text-osso-2">Recomendado: ele serve para recuperar a conta e confirmar que ela é sua. Só você e a equipe veem. Confira e salve com a sua senha.</p>
      <form onSubmit={salvar} className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold text-osso-2">E-mail
          <input type="email" required maxLength={254} autoComplete="email" autoCapitalize="none" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} className="campo !py-2.5" placeholder="voce@exemplo.com" />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold text-osso-2">Sua senha
          <input type="password" required autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} className="campo !py-2.5" />
        </label>
        <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
          <button className="botao botao-sangue !min-h-10 text-sm" disabled={enviando}>{enviando ? 'Um momento…' : 'Salvar e-mail'}</button>
          <p role="alert" className="text-sm text-sangue">{erro}</p>
        </div>
      </form>
    </section>
  )
}
