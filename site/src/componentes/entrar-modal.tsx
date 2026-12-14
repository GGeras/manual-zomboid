'use client'
import { useEffect, useRef, useState } from 'react'
import { CONFIG, comunidadeAtiva, PROVEDORES_PRONTOS } from '@/config/publico'
import { criarContaTeste, USUARIO_OK } from '@/lib/comunidade/local'
import { Discord, Email, Fechar, Google } from './icones'

/** Entrar em 1 clique (Discord, Google ou link por e-mail). Sem senha. No modo prévia: conta de teste só neste navegador. */
export function EntrarModal({ fechar, motivo }: { fechar: () => void; motivo?: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [email, setEmail] = useState('')
  const [usuario, setUsuario] = useState('')
  const [aviso, setAviso] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  useEffect(() => { ref.current?.showModal() }, [])
  // Discord/Google só entram quando estiverem configurados no Supabase (comunidade.provedores); até lá ficam "interditados" embaixo
  const prontos = comunidadeAtiva ? (['discord', 'google'] as const).filter((p) => PROVEDORES_PRONTOS.includes(p)) : []
  const emObras = (['discord', 'google'] as const).filter((p) => !prontos.includes(p))
  // Anti-spam (Cloudflare Turnstile) no cadastro por e-mail, quando a chave pública existir. O Supabase confere o token.
  const chaveTurnstile = comunidadeAtiva ? CONFIG.comunidade.turnstileSiteKey : null
  const caixaTs = useRef<HTMLDivElement>(null)
  const [tokenTs, setTokenTs] = useState<string | null>(null)
  useEffect(() => {
    if (!chaveTurnstile || !email.includes('@')) return
    type TS = { render: (el: HTMLElement, o: Record<string, unknown>) => string; remove: (id: string) => void }
    const w = window as unknown as { turnstile?: TS }
    let id: string | null = null
    const montar = () => { if (caixaTs.current && w.turnstile && !id) id = w.turnstile.render(caixaTs.current, { sitekey: chaveTurnstile, theme: 'dark', language: 'pt-br', callback: (t: string) => setTokenTs(t), 'expired-callback': () => setTokenTs(null) }) }
    if (w.turnstile) montar()
    else if (!document.getElementById('turnstile-js')) {
      const sc = document.createElement('script'); sc.id = 'turnstile-js'; sc.async = true
      sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; sc.onload = montar; document.head.appendChild(sc)
    } else document.getElementById('turnstile-js')!.addEventListener('load', montar)
    return () => { if (id && w.turnstile) w.turnstile.remove(id) }
  }, [chaveTurnstile, email.includes('@')]) // eslint-disable-line react-hooks/exhaustive-deps

  async function provedor(p: 'discord' | 'google') {
    if (!comunidadeAtiva) return setAviso('Login com Discord e Google chega em breve. Por enquanto, crie uma conta aqui embaixo.')
    setEnviando(true)
    const { entrarCom } = await import('@/lib/comunidade/cliente-real')
    const { error } = await entrarCom(p)
    if (error) { setEnviando(false); setAviso('A conexão caiu como a energia no dia 7. Tente de novo.') }
  }
  async function porEmail(e: React.FormEvent) {
    e.preventDefault()
    if (!comunidadeAtiva) return setAviso('O link por e-mail chega quando a Comunidade abrir.')
    if (chaveTurnstile && !tokenTs) return setAviso('Confirme que você não é um zumbi (caixinha acima).')
    setEnviando(true)
    const { entrarEmail } = await import('@/lib/comunidade/cliente-real')
    const { error } = await entrarEmail(email, tokenTs ?? undefined)
    setEnviando(false)
    setAviso(error ? 'Não deu para mandar o link. Confira o e-mail e tente de novo.' : 'Pronto. Abra o link que chegou no seu e-mail.')
  }
  function contaTeste(e: React.FormEvent) {
    e.preventDefault()
    if (!USUARIO_OK.test(usuario)) return setAviso('Use de 3 a 20 letras minúsculas, números ou _.')
    criarContaTeste(usuario)
    fechar()
  }

  return (
    <dialog ref={ref} onClose={fechar} onClick={(e) => { if (e.target === ref.current) ref.current?.close() }} aria-labelledby="entrar-titulo"
      className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-2xl border border-borda bg-[#131315] p-0 text-osso shadow-2xl shadow-black backdrop:bg-black/70 backdrop:backdrop-blur-sm open:animate-[surgir_.25s_var(--ease-snap)]">
      <div className="relative p-6 sm:p-7">
        <button type="button" onClick={() => ref.current?.close()} className="absolute right-3 top-3 rounded-lg p-2 text-apagado hover:bg-white/5 hover:text-osso" aria-label="Fechar"><Fechar /></button>
        <p className="hud text-sangue">Comunidade</p>
        <h2 id="entrar-titulo" className="titulo mt-2 text-3xl">Entre e <span className="text-vivo">poste</span></h2>
        <p className="mt-2 text-sm text-osso-2">{motivo ?? 'Ler não precisa de conta. Para postar, votar e comentar, entre em 1 clique. Sem senha.'}</p>

        {prontos.length > 0 && (
          <div className="mt-5 grid gap-2.5">
            {prontos.map((p) => <BotaoProvedor key={p} p={p} disabled={enviando} onClick={() => provedor(p)} />)}
          </div>
        )}
        <form onSubmit={porEmail} className="mt-4 flex gap-2">
          <label className="sr-only" htmlFor="entrar-email">E-mail</label>
          <input id="entrar-email" type="email" required autoComplete="email" placeholder={prontos.length ? 'ou receba um link no e-mail' : 'Receba um link no e-mail'} value={email} onChange={(e) => setEmail(e.target.value)} className="campo !py-2.5 text-sm" />
          <button className="botao botao-contorno !min-h-0 shrink-0 !px-3" aria-label="Mandar link por e-mail" disabled={enviando}><Email /></button>
        </form>
        {chaveTurnstile && email.includes('@') && <div ref={caixaTs} className="mt-3 min-h-[65px]" />}

        {!comunidadeAtiva && (
          <form onSubmit={contaTeste} className="mt-5 rounded-xl border border-dashed border-alerta/40 bg-alerta/[.04] p-4">
            <p className="hud text-alerta">Conta de teste</p>
            <p className="mt-1.5 text-[.83rem] leading-snug text-osso-2">Crie uma conta para experimentar. Fica só neste navegador.</p>
            <div className="mt-3 flex gap-2">
              <label className="sr-only" htmlFor="entrar-usuario">Nome de usuário</label>
              <input id="entrar-usuario" autoComplete="off" spellCheck={false} placeholder="seu_usuario" value={usuario} maxLength={20}
                onChange={(e) => setUsuario(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))} className="campo !py-2.5 font-mono text-sm" />
              <button className="botao botao-vivo !min-h-0 shrink-0 !px-4 text-sm">Testar</button>
            </div>
          </form>
        )}
        {emObras.length > 0 && (
          <div className="interditado mt-5" role="group" aria-labelledby="interditado-rotulo">
            <span id="interditado-rotulo" className="fita-interditado" aria-hidden>EM DESENVOLVIMENTO · INTERDITADO · EM DESENVOLVIMENTO</span>
            <p className="sr-only">Entrar com {emObras.map((p) => NOME[p]).join(' e ')}: em desenvolvimento.</p>
            <div className="grid gap-2.5" aria-hidden>
              {emObras.map((p) => <BotaoProvedor key={p} p={p} disabled tabIndex={-1} />)}
            </div>
          </div>
        )}
        {aviso && <p role="status" className="mt-4 rounded-lg bg-white/[.04] p-3 text-sm text-osso-2">{aviso}</p>}
        <p className="mt-5 text-xs leading-relaxed text-apagado">Ao entrar você concorda com os <a className="underline hover:text-osso" href="/termos">termos</a>, a <a className="underline hover:text-osso" href="/privacidade">privacidade</a> e as <a className="underline hover:text-osso" href="/comunidade/regras">regras</a>.</p>
      </div>
    </dialog>
  )
}

const NOME = { discord: 'Discord', google: 'Google' } as const
function BotaoProvedor({ p, ...resto }: { p: 'discord' | 'google' } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return p === 'discord'
    ? <button type="button" {...resto} className="botao w-full bg-[#5865F2] text-white hover:bg-[#6873f5]"><Discord /> Entrar com Discord</button>
    : <button type="button" {...resto} className="botao w-full bg-osso text-noite hover:bg-white"><Google /> Entrar com Google</button>
}
