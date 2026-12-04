'use client'
// Portão do Abrigo: confere login (Supabase da Comunidade) + compra (kit_compradores, via tenho_kit()).
// Modo prévia (Comunidade sem chave): abre o Abrigo de demonstração com progresso só neste navegador.
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { comunidadeAtiva } from '@/config/publico'
import { Email, Google, Seta } from '@/componentes/icones'
import { DIAS, INVENTARIO, NOVIDADES, type Arquivo } from '@/lib/kit/conteudo'

type Estado = { fase: 'carregando' } | { fase: 'fora' } | { fase: 'sem-compra'; email: string } | { fase: 'dentro'; email: string | null; feitas: Set<string> }
const CHAVE_DEMO = 'mz-kit-progresso'
const cliente = () => import('@/lib/comunidade/cliente-real')

export function Portao() {
  const [e, setE] = useState<Estado>({ fase: 'carregando' })

  useEffect(() => {
    (async () => {
      if (!comunidadeAtiva) return setE({ fase: 'dentro', email: null, feitas: new Set(JSON.parse(localStorage.getItem(CHAVE_DEMO) ?? '[]')) })
      const sb = (await cliente()).supabase()
      const { data } = await sb.auth.getSession()
      const email = data.session?.user.email
      if (!email) return setE({ fase: 'fora' })
      const { data: tem } = await sb.rpc('tenho_kit')
      if (!tem) return setE({ fase: 'sem-compra', email })
      const { data: prog } = await sb.from('kit_progresso').select('aula')
      setE({ fase: 'dentro', email, feitas: new Set((prog ?? []).map((p: { aula: string }) => p.aula)) })
    })()
  }, [])

  async function alternar(aula: string) {
    if (e.fase !== 'dentro') return
    const feitas = new Set(e.feitas)
    const marcar = !feitas.has(aula)
    marcar ? feitas.add(aula) : feitas.delete(aula)
    setE({ ...e, feitas })
    if (!comunidadeAtiva) return localStorage.setItem(CHAVE_DEMO, JSON.stringify([...feitas]))
    const sb = (await cliente()).supabase()
    const { error } = marcar ? await sb.from('kit_progresso').insert({ aula }) : await sb.from('kit_progresso').delete().eq('aula', aula)
    if (error) setE({ ...e }) // volta ao estado anterior
  }

  async function baixar(a: Arquivo) {
    if (!a.caminho || !comunidadeAtiva) return
    const sb = (await cliente()).supabase()
    const { data } = await sb.storage.from('kit').createSignedUrl(a.caminho, 60, { download: true })
    if (data?.signedUrl) location.href = data.signedUrl
  }

  async function sair() { await (await cliente()).sair(); location.reload() }

  if (e.fase === 'carregando') return <p role="status" className="py-32 text-center font-mono text-sm text-apagado">Abrindo a porta do abrigo…</p>
  if (e.fase === 'fora') return <Entrar />
  if (e.fase === 'sem-compra') return (
    <Cartaz titulo="Porta trancada." texto={<>Não achamos compra do kit para <strong className="text-osso">{e.email}</strong>. Entre com o mesmo e-mail usado no pagamento. Acabou de comprar? Espere 1 minuto e recarregue.</>}>
      <button onClick={sair} className="botao botao-contorno">Entrar com outro e-mail</button>
      <Link href="/oficina-k7q2x" className="botao botao-sangue">Ver o kit <Seta /></Link>
    </Cartaz>
  )
  return <Abrigo feitas={e.feitas} email={e.email} alternar={alternar} baixar={baixar} sair={sair} />
}

function Cartaz({ titulo, texto, children }: { titulo: string; texto: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-lg py-24 text-center">
      <p className="hud text-sangue">Abrigo · Fábrica de Shorts</p>
      <h1 className="titulo mt-4 text-[clamp(2.4rem,7vw,3.6rem)]">{titulo}</h1>
      <p className="mt-4 text-osso-2">{texto}</p>
      {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  )
}

function Entrar() {
  const [email, setEmail] = useState('')
  const [aviso, setAviso] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  async function porEmail(ev: React.FormEvent) {
    ev.preventDefault(); setEnviando(true)
    const { error } = await (await cliente()).entrarEmail(email)
    setEnviando(false)
    setAviso(error ? 'Não deu para mandar o link. Confira o e-mail e tente de novo.' : 'Pronto. Abra o link que chegou no seu e-mail.')
  }
  async function google() { setEnviando(true); await (await cliente()).entrarCom('google') }
  return (
    <Cartaz titulo="Identifique-se." texto="Use o mesmo e-mail da compra. Sem senha: mandamos um link de entrada.">
      <form onSubmit={porEmail} className="flex w-full max-w-sm gap-2">
        <label className="sr-only" htmlFor="kit-email">E-mail da compra</label>
        <input id="kit-email" type="email" required autoComplete="email" placeholder="seu@email.com" value={email} onChange={(x) => setEmail(x.target.value)} className="campo" />
        <button className="botao botao-sangue shrink-0" disabled={enviando}><Email /> Entrar</button>
      </form>
      <button onClick={google} disabled={enviando} className="botao w-full max-w-sm bg-osso text-noite hover:bg-white"><Google /> Entrar com Google</button>
      {aviso && <p role="status" className="w-full text-sm text-alerta">{aviso}</p>}
    </Cartaz>
  )
}

function Abrigo({ feitas, email, alternar, baixar, sair }: { feitas: Set<string>; email: string | null; alternar: (a: string) => void; baixar: (a: Arquivo) => void; sair: () => void }) {
  const todas = DIAS.flatMap((d) => d.aulas)
  const n = todas.filter((a) => feitas.has(a.id)).length
  const pct = Math.round((n / todas.length) * 100)
  const atual = DIAS.find((d) => d.aulas.some((a) => !feitas.has(a.id))) ?? DIAS[DIAS.length - 1]

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        {email
          ? <p className="text-sm text-apagado">Sobrevivente: <span className="text-osso-2">{email}</span></p>
          : <p className="inline-flex rounded-full border border-dashed border-alerta/40 px-3 py-1 text-xs font-bold text-alerta">Modo prévia · login liga quando a Comunidade tiver as chaves</p>}
        {email && <button onClick={sair} className="text-sm text-apagado hover:text-osso">Sair</button>}
      </div>

      <header className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="hud text-apagado">Abrigo · Fábrica de Shorts</p>
          <h1 className="titulo mt-3 text-[clamp(2.4rem,6vw,4.2rem)]">{pct === 100 ? <>Você <span className="text-vivo">sobreviveu.</span></> : <>Dia {atual.n}: <span className="text-sangue">{atual.nome}.</span></>}</h1>
          <p className="mt-3 text-lg text-osso-2">{pct === 100 ? 'Primeiro vídeo no ar. Agora é repetir toda semana.' : `Objetivo de hoje: ${atual.meta}`}</p>
        </div>
        <div className="cartao p-6">
          <div className="flex items-baseline justify-between"><p className="hud text-osso-2">Habilidade · Criador</p><p className="font-mono text-sm font-extrabold text-vivo">{pct}%</p></div>
          <div className="mt-4 grid grid-cols-10 gap-1" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso no kit">
            {Array.from({ length: 10 }, (_, i) => <span key={i} className={`h-3 rounded-sm transition-colors duration-500 ${i < Math.round(pct / 10) ? 'bg-vivo shadow-[0_0_8px] shadow-vivo/60' : 'bg-white/10'}`} />)}
          </div>
          <p className="mt-3 text-sm text-apagado">{n} de {todas.length} aulas · {DIAS.length} dias até o primeiro vídeo no ar</p>
        </div>
      </header>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="trilha-t">
          <h2 id="trilha-t" className="hud text-osso-2">A trilha</h2>
          <ol className="relative mt-5 space-y-3 before:absolute before:bottom-4 before:left-[1.35rem] before:top-4 before:w-px before:bg-white/10">
            {DIAS.map((d) => {
              const ok = d.aulas.every((a) => feitas.has(a.id))
              const aberto = d.n === atual.n && pct < 100
              return (
                <li key={d.n} className="relative">
                  <details open={aberto} className={`rounded-2xl border ${aberto ? 'border-sangue/40 bg-sangue/[.04]' : 'border-borda bg-chao'}`}>
                    <summary className="flex cursor-pointer list-none items-center gap-4 p-4">
                      <span className={`relative z-10 grid size-11 shrink-0 place-items-center rounded-xl font-mono text-sm font-extrabold ${ok ? 'bg-vivo text-[#0d1606]' : aberto ? 'bg-sangue text-[#140608]' : 'border border-borda bg-breu text-apagado'}`}>{ok ? '✓' : String(d.n).padStart(2, '0')}</span>
                      <span className="flex-1"><span className="block font-extrabold">{d.nome}</span><span className="block text-sm text-apagado">{d.meta}</span></span>
                      <span className="font-mono text-xs text-apagado">{d.aulas.filter((a) => feitas.has(a.id)).length}/{d.aulas.length}</span>
                    </summary>
                    <ul className="space-y-1 px-4 pb-4 sm:pl-[4.75rem]">
                      {d.aulas.map((a) => {
                        const f = feitas.has(a.id)
                        return (
                          <li key={a.id}>
                            <label className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-white/[.04]">
                              <input type="checkbox" checked={f} onChange={() => alternar(a.id)} className="size-4 accent-[#8fe04a]" />
                              <span className={`flex-1 ${f ? 'text-apagado line-through' : 'text-osso'}`}>{a.t}</span>
                              <span className="chip h-5 border-white/15 text-[.6rem] text-osso-2">{a.tipo}</span>
                              <span className="w-12 text-right font-mono text-xs text-apagado">{a.min} min</span>
                            </label>
                          </li>
                        )
                      })}
                    </ul>
                  </details>
                </li>
              )
            })}
          </ol>
        </section>

        <aside className="space-y-8">
          <section aria-labelledby="inv-t">
            <h2 id="inv-t" className="hud text-osso-2">Inventário</h2>
            <ul className="mt-5 grid grid-cols-2 gap-2">
              {INVENTARIO.map((it) => (
                <li key={it.nome}>
                  <button onClick={() => baixar(it)} disabled={!it.caminho} className="w-full rounded-xl border border-borda bg-[radial-gradient(circle_at_50%_0%,#252428,#161618)] p-4 text-left transition-colors enabled:hover:border-white/25 disabled:cursor-default">
                    <span className={`font-mono text-xs font-extrabold ${it.cor}`}>{it.ext}</span>
                    <span className="mt-2 block text-sm font-bold leading-tight">{it.nome}</span>
                    <span className="mt-1 block text-xs text-apagado">{it.caminho ? `${it.peso} · baixar` : 'em breve'}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <section className="cartao p-6">
            <h2 className="hud text-osso-2">Rádio do abrigo</h2>
            <ul className="mt-4 space-y-3 text-sm">{NOVIDADES.map((x) => <li key={x.v}><span className="font-mono text-xs text-vivo">{x.v}</span> <span className="text-osso-2">{x.t}</span></li>)}</ul>
          </section>
          <section className="rounded-2xl border border-[#5865F2]/30 bg-[#141733] p-6">
            <h2 className="hud text-[#9aa3ff]">Grupo de sobreviventes</h2>
            <p className="mt-3 text-sm text-osso-2">Canal privado no Discord para quem comprou: tire dúvida e mostre seu primeiro vídeo.</p>
            <span className="botao mt-4 cursor-default bg-[#5865F2]/40 text-white">Convite em breve</span>
          </section>
        </aside>
      </div>
    </>
  )
}
