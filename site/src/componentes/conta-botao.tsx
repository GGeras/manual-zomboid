'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { comunidadeAtiva } from '@/config/publico'
import { entrarLocal, sairLocal, useConta } from '@/lib/comunidade/local'
import { Avatar } from './avatar'
import { Sino } from './sino'
import dynamic from 'next/dynamic'
import { useCelular } from '@/lib/celular'
import { Folha, classeLinha } from './folha'

const EntrarModal = dynamic(() => import('./entrar-modal').then((m) => m.EntrarModal), { ssr: false })

/** há sessão do Supabase (sb-<projeto>-auth-token) ou conta guardada neste navegador? */
function temSessaoGuardada() {
  try {
    for (let i = 0; i < localStorage.length; i++) if (/^sb-.*-auth-token$/.test(localStorage.key(i) ?? '')) return true
    return Boolean(JSON.parse(localStorage.getItem('mz-comunidade-v1') ?? '{}')?.conta)
  } catch { return true } // sem acesso ao armazenamento: confere do jeito antigo
}

/** fecha o <details> ao clicar num link dele, fora dele ou com Esc */
export function useFecharDetalhes(ref: React.RefObject<HTMLDetailsElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fechar = () => { el.open = false }
    const fora = (e: PointerEvent) => { if (el.open && !el.contains(e.target as Node)) fechar() }
    const esc = (e: KeyboardEvent) => { if (el.open && e.key === 'Escape') { fechar(); el.querySelector('summary')?.focus() } }
    const link = (e: MouseEvent) => { if ((e.target as Element).closest('a')) fechar() }
    document.addEventListener('pointerdown', fora); document.addEventListener('keydown', esc); el.addEventListener('click', link)
    return () => { document.removeEventListener('pointerdown', fora); document.removeEventListener('keydown', esc); el.removeEventListener('click', link) }
  })
}

/** <details> que fecha sozinho (link, clique fora, Esc): para menus de componentes do servidor (cabeçalho) */
export function DetalhesMenu(props: React.DetailsHTMLAttributes<HTMLDetailsElement>) {
  const ref = useRef<HTMLDetailsElement>(null)
  useFecharDetalhes(ref)
  return <details ref={ref} {...props} />
}

export function ContaBotao() {
  const conta = useConta()
  const [aberto, setAberto] = useState(false)
  const [folha, setFolha] = useState(false)
  const celular = useCelular()
  const menu = useRef<HTMLDetailsElement>(null)
  useFecharDetalhes(menu)
  const saiu = useRef(false) // clicou em Sair com a sessão ainda sendo conferida: a resposta atrasada não religa a conta
  // modo real: a conta vem da sessão do Supabase
  useEffect(() => {
    if (!comunidadeAtiva) return
    // visitante sem sessão (nem do Supabase, nem conta guardada): não baixa o supabase-js
    if (!temSessaoGuardada()) return
    import('@/lib/comunidade/cliente-real').then(async (r) => {
      const p = await r.sincronizarConta()
      const extras = p && (await Promise.all([r.meusBrabos(), r.minhaVisibilidade()]))
      if (saiu.current) return
      if (p && extras) entrarLocal(p, ...extras)
      else sairLocal(false) // sessão acabou: o rascunho fica para quando a pessoa entrar de novo
    }).catch(() => {}) // sem rede: fica como estava
  }, [])
  async function sair() {
    saiu.current = true
    if (comunidadeAtiva) await (await import('@/lib/comunidade/cliente-real')).sair()
    sairLocal()
  }
  if (!conta) return (
    <>
      <button type="button" className="botao botao-sangue !min-h-9 !rounded-full !px-4 text-sm md:!min-h-10 md:!rounded-[.6rem]" onClick={() => setAberto(true)}>Entrar</button>
      {aberto && <EntrarModal fechar={() => setAberto(false)} />}
    </>
  )
  return (
    <>
    {comunidadeAtiva && <Sino />}
    {celular ? (
      <>
        <button type="button" onClick={() => setFolha(true)} aria-haspopup="dialog" aria-expanded={folha} aria-label={`Conta de ${conta.usuario}`} className="grid size-11 place-items-center rounded-full">
          <Avatar perfil={conta} tamanho={32} />
        </button>
        <Folha aberto={folha} fechar={() => setFolha(false)} titulo="Sua conta" tituloVisivel={false}>
          <div className="flex items-center gap-3 px-5 pb-3 pt-1">
            <Avatar perfil={conta} tamanho={44} />
            <div className="min-w-0"><p className="truncate font-extrabold">{conta.usuario || 'sobrevivente'}</p><p className="text-xs text-apagado">{conta.papel === 'usuario' ? 'Sobrevivente' : 'Equipe do canal'}</p></div>
          </div>
          <nav aria-label="Sua conta" className="grid gap-0.5 border-t border-white/[.06] px-2 pt-2" onClick={(e) => { if ((e.target as Element).closest('a')) setFolha(false) }}>
            <Link href={conta.usuario ? `/comunidade/u/${conta.usuario}` : '/comunidade/conta'} data-foco="" className={classeLinha}>{conta.usuario ? 'Meu perfil' : 'Escolher meu nome'}</Link>
            <Link href="/comunidade/conta" className={classeLinha}>Configurações da conta</Link>
            <Link href="/comunidade/novo" className={classeLinha}>Criar tópico</Link>
            {conta.papel !== 'usuario' && comunidadeAtiva && <Link href="/comunidade/moderacao" className={`${classeLinha} !text-vivo`}>Moderação</Link>}
            <button type="button" onClick={() => { setFolha(false); sair() }} className={`${classeLinha} !text-sangue`}>Sair</button>
          </nav>
        </Folha>
      </>
    ) : (
    <details ref={menu} className="relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full p-1 pr-2 hover:bg-white/5 [&::-webkit-details-marker]:hidden" aria-label={`Conta de ${conta.usuario}`}>
        <Avatar perfil={conta} tamanho={32} />
        <span className="hidden text-sm font-semibold sm:inline">{conta.usuario || 'sobrevivente'}</span>
      </summary>
      <div className="absolute right-0 top-12 w-56 rounded-xl border border-borda bg-[#141416] p-2 shadow-2xl shadow-black/60">
        <Link href={conta.usuario ? `/comunidade/u/${conta.usuario}` : '/comunidade/conta'} className="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-white/5">{conta.usuario ? 'Meu perfil' : 'Escolher meu nome'}</Link>
        <Link href="/comunidade/novo" className="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-white/5">Criar tópico</Link>
        {conta.papel !== 'usuario' && comunidadeAtiva && <Link href="/comunidade/moderacao" className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-vivo hover:bg-white/5">Moderação</Link>}
        <button type="button" onClick={() => { if (menu.current) menu.current.open = false; sair() }} className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-osso-2 hover:bg-white/5">Sair</button>
      </div>
    </details>
    )}
    </>
  )
}
