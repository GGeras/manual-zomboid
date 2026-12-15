'use client'
import { useEffect, useRef, useState } from 'react'
import { CONFIG, PROVEDORES_PRONTOS, type Provedor } from '@/config/publico'
import { mudar, USUARIO_OK } from '@/lib/comunidade/local'
import { cx } from '@/lib/util'
import { ajustesPublicos, evento } from '@/lib/medidor'
import { Discord, Email, Fechar, Google } from './icones'

/** Entrar com nome de usuário e senha (quem pegar o nome primeiro, fica). Forma de entrar ainda não configurada aparece interditada. */
export function EntrarModal({ fechar, motivo }: { fechar: () => void; motivo?: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [aviso, setAviso] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  useEffect(() => { ref.current?.showModal(); evento('abrir_entrar') }, [])

  // só aparece pronto o que está configurado (comunidade.provedores); o resto fica "interditado" embaixo
  const senhaPronta = PROVEDORES_PRONTOS.includes('senha')
  const sociais = (['discord', 'google'] as const).filter((p) => PROVEDORES_PRONTOS.includes(p))
  const emailPronto = PROVEDORES_PRONTOS.includes('email')
  const emObras = (['discord', 'google', 'email'] as const).filter((p) => !PROVEDORES_PRONTOS.includes(p))
  const nenhum = !senhaPronta && !sociais.length && !emailPronto

  async function provedor(p: 'discord' | 'google') {
    setEnviando(true)
    const { entrarCom } = await import('@/lib/comunidade/cliente-real')
    const { error } = await entrarCom(p)
    if (error) { setEnviando(false); setAviso('A conexão caiu como a energia no dia 7. Tente de novo.') }
  }
  /** depois de entrar: a conta e os Brabos dela vão para a tela, e o modal fecha */
  async function entrou() {
    const r = await import('@/lib/comunidade/cliente-real')
    const p = await r.sincronizarConta()
    const brabos = p ? await r.meusBrabos() : {}
    mudar((e) => ({ ...e, conta: p, votos: brabos, base: brabos }))
    ref.current?.close()
  }

  return (
    <dialog ref={ref} onClose={fechar} onClick={(e) => { if (e.target === ref.current) ref.current?.close() }} aria-labelledby="entrar-titulo"
      className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-2xl border border-borda bg-[#131315] p-0 text-osso shadow-2xl shadow-black backdrop:bg-black/70 backdrop:backdrop-blur-sm open:animate-[surgir_.25s_var(--ease-snap)]">
      <div className="relative p-6 sm:p-7">
        <button type="button" onClick={() => ref.current?.close()} className="absolute right-3 top-3 rounded-lg p-2 text-apagado hover:bg-white/5 hover:text-osso" aria-label="Fechar"><Fechar /></button>
        <p className="hud text-sangue">Comunidade</p>
        <h2 id="entrar-titulo" className="titulo mt-2 text-3xl">Entre e <span className="text-vivo">poste</span></h2>
        <p className="mt-2 text-sm text-osso-2">{nenhum ? 'Ler não precisa de conta. Postar, votar e comentar vão pedir uma conta, e a criação de contas está em obras.' : motivo ?? 'Ler não precisa de conta. Para postar, votar e comentar, entre com seu nome de usuário.'}</p>

        {senhaPronta && <PorSenha enviando={enviando} setEnviando={setEnviando} setAviso={setAviso} entrou={entrou} />}
        {sociais.length > 0 && (
          <div className="mt-5 grid gap-2.5">
            {sociais.map((p) => <BotaoProvedor key={p} p={p} disabled={enviando} onClick={() => provedor(p)} />)}
          </div>
        )}
        {emailPronto && <PorLinkEmail enviando={enviando} setEnviando={setEnviando} setAviso={setAviso} />}

        {aviso && <p role="status" className="mt-4 rounded-lg bg-white/[.04] p-3 text-sm text-osso-2">{aviso}</p>}

        {emObras.length > 0 && (
          <div className="interditado mt-5" role="group" aria-labelledby="interditado-rotulo">
            <span id="interditado-rotulo" className="fita-interditado" aria-hidden>EM DESENVOLVIMENTO · INTERDITADO · EM DESENVOLVIMENTO</span>
            <p className="sr-only">Entrar com {emObras.map((p) => NOME[p]).join(', ')}: em desenvolvimento.</p>
            <div className="grid gap-2.5" aria-hidden>
              {emObras.map((p) => <BotaoProvedor key={p} p={p} disabled tabIndex={-1} />)}
            </div>
          </div>
        )}
        <p className="mt-5 text-xs leading-relaxed text-apagado">Ao entrar você concorda com os <a className="underline hover:text-osso" href="/termos">termos</a>, a <a className="underline hover:text-osso" href="/privacidade">privacidade</a> e as <a className="underline hover:text-osso" href="/comunidade/regras">regras</a>.</p>
      </div>
    </dialog>
  )
}

type Envio = { enviando: boolean; setEnviando: (v: boolean) => void; setAviso: (v: string | null) => void }

/** Nome de usuário + senha. Criar conta pede também o e-mail (só a equipe vê; servirá para recuperar a senha). */
function PorSenha({ enviando, setEnviando, setAviso, entrou }: Envio & { entrou: () => Promise<void> }) {
  const [modo, setModo] = useState<'entrar' | 'criar'>('entrar')
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [email, setEmail] = useState('')
  const [verSenha, setVerSenha] = useState(false)
  const [livre, setLivre] = useState<boolean | null>(null)
  const MIN = 8

  // criar conta: confere o nome enquanto a pessoa digita (quem pegar primeiro, fica)
  useEffect(() => {
    setLivre(null)
    if (modo !== 'criar' || !USUARIO_OK.test(usuario)) return
    let vivo = true
    const t = setTimeout(async () => {
      try { const ok = await (await import('@/lib/comunidade/cliente-real')).usuarioLivre(usuario); if (vivo) setLivre(ok) } catch { /* sem rede: o cadastro confere de novo */ }
    }, 450)
    return () => { vivo = false; clearTimeout(t) }
  }, [usuario, modo])

  function trocar(m: 'entrar' | 'criar') { setModo(m); setAviso(null) }
  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    setAviso(null)
    if (!USUARIO_OK.test(usuario)) return setAviso('Nome de usuário: de 3 a 20 letras minúsculas, números ou _.')
    if (modo === 'criar' && senha.length < MIN) return setAviso(`A senha precisa de pelo menos ${MIN} caracteres.`)
    if (modo === 'criar' && livre === false) return setAviso('Esse nome já tem dono. Tente outro.')
    setEnviando(true)
    try {
      const r = await import('@/lib/comunidade/cliente-real')
      if (modo === 'criar') {
        if ((await ajustesPublicos())?.cadastro_fechado) throw new Error('Cadastro fechado no momento. Quem já tem conta continua entrando normalmente.')
        await r.criarContaSenha(usuario, email, senha); evento('criar_conta')
      } else { await r.entrarSenha(usuario, senha); evento('entrar') }
      await entrou()
    } catch (x) {
      setAviso((x as Error).message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={enviar} className="mt-5" noValidate>
      <div role="tablist" aria-label="Entrar ou criar conta" className="grid grid-cols-2 rounded-xl border border-borda bg-black/30 p-1 text-sm font-semibold">
        {([['entrar', 'Entrar'], ['criar', 'Criar conta']] as const).map(([m, rotulo]) => (
          <button key={m} type="button" role="tab" aria-selected={modo === m} onClick={() => trocar(m)}
            className={cx('rounded-lg px-3 py-2 transition-colors', modo === m ? 'bg-chao-2 text-osso shadow' : 'text-osso-2 hover:text-osso')}>{rotulo}</button>
        ))}
      </div>

      <label htmlFor="entrar-usuario" className="mt-4 block text-sm font-semibold">Nome de usuário</label>
      <div className="relative mt-1.5">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-apagado" aria-hidden>@</span>
        <input id="entrar-usuario" required autoComplete="username" autoCapitalize="none" spellCheck={false} maxLength={20} value={usuario}
          onChange={(e) => setUsuario(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
          aria-describedby="entrar-usuario-dica" className="campo !py-2.5 !pl-7 font-mono text-sm" placeholder="seu_nome" />
      </div>
      <p id="entrar-usuario-dica" aria-live="polite" className={cx('mt-1 text-xs', modo === 'criar' && livre === false ? 'text-sangue' : modo === 'criar' && livre ? 'text-vivo' : 'text-apagado')}>
        {modo === 'entrar' ? 'O mesmo nome que aparece no seu perfil.'
          : livre === false ? 'Esse nome já tem dono.'
          : livre ? 'Livre. É seu se criar agora.'
          : '3 a 20: letras minúsculas, números e _. Quem pegar primeiro, fica.'}
      </p>

      {modo === 'criar' && (
        <>
          <label htmlFor="entrar-email" className="mt-3 block text-sm font-semibold">E-mail</label>
          <input id="entrar-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="campo mt-1.5 !py-2.5 text-sm" placeholder="voce@exemplo.com" aria-describedby="entrar-email-dica" />
          <p id="entrar-email-dica" className="mt-1 text-xs text-apagado">Não aparece no site. Serve para recuperar a senha.</p>
        </>
      )}

      <label htmlFor="entrar-senha" className="mt-3 block text-sm font-semibold">Senha</label>
      <div className="relative mt-1.5">
        <input id="entrar-senha" type={verSenha ? 'text' : 'password'} required minLength={modo === 'criar' ? MIN : undefined} autoComplete={modo === 'criar' ? 'new-password' : 'current-password'}
          value={senha} onChange={(e) => setSenha(e.target.value)} className="campo !py-2.5 !pr-16 text-sm" aria-describedby={modo === 'criar' ? 'entrar-senha-dica' : undefined} />
        <button type="button" onClick={() => setVerSenha((v) => !v)} aria-pressed={verSenha} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-osso-2 hover:text-osso">{verSenha ? 'Ocultar' : 'Mostrar'}</button>
      </div>
      {modo === 'criar' && <p id="entrar-senha-dica" className="mt-1 text-xs text-apagado">Pelo menos {MIN} caracteres.</p>}

      <button type="submit" disabled={enviando || (modo === 'criar' && livre === false)} className="botao botao-sangue mt-4 w-full">
        {enviando ? 'Um momento…' : modo === 'criar' ? 'Criar conta' : 'Entrar'}
      </button>
    </form>
  )
}

/** Link de entrada por e-mail (só quando houver SMTP próprio no Supabase). Anti-spam: Cloudflare Turnstile, se a chave existir. */
function PorLinkEmail({ enviando, setEnviando, setAviso }: Envio) {
  const [email, setEmail] = useState('')
  const chaveTurnstile = CONFIG.comunidade.turnstileSiteKey
  const caixaTs = useRef<HTMLDivElement>(null)
  const [tokenTs, setTokenTs] = useState<string | null>(null)
  const temArroba = email.includes('@')
  useEffect(() => {
    if (!chaveTurnstile || !temArroba) return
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
  }, [chaveTurnstile, temArroba])

  async function porEmail(e: React.FormEvent) {
    e.preventDefault()
    if (chaveTurnstile && !tokenTs) return setAviso('Confirme que você não é um zumbi (caixinha acima).')
    setEnviando(true)
    const { entrarEmail } = await import('@/lib/comunidade/cliente-real')
    const { error } = await entrarEmail(email, tokenTs ?? undefined)
    setEnviando(false)
    setAviso(error ? 'Não deu para mandar o link. Confira o e-mail e tente de novo.' : 'Pronto. Abra o link que chegou no seu e-mail.')
  }
  return (
    <>
      <form onSubmit={porEmail} className="mt-4 flex gap-2">
        <label className="sr-only" htmlFor="entrar-link-email">E-mail</label>
        <input id="entrar-link-email" type="email" required autoComplete="email" placeholder="ou receba um link no e-mail" value={email} onChange={(e) => setEmail(e.target.value)} className="campo !py-2.5 text-sm" />
        <button className="botao botao-contorno !min-h-0 shrink-0 !px-3" aria-label="Mandar link por e-mail" disabled={enviando}><Email /></button>
      </form>
      {chaveTurnstile && temArroba && <div ref={caixaTs} className="mt-3 min-h-[65px]" />}
    </>
  )
}

const NOME: Record<Exclude<Provedor, 'senha'>, string> = { discord: 'Discord', google: 'Google', email: 'link no e-mail' }
function BotaoProvedor({ p, ...resto }: { p: Exclude<Provedor, 'senha'> } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  if (p === 'discord') return <button type="button" {...resto} className="botao w-full bg-[#5865F2] text-white hover:bg-[#6873f5]"><Discord /> Entrar com Discord</button>
  if (p === 'google') return <button type="button" {...resto} className="botao w-full bg-osso text-noite hover:bg-white"><Google /> Entrar com Google</button>
  return <button type="button" {...resto} className="botao botao-contorno w-full"><Email /> Receber link no e-mail</button>
}
