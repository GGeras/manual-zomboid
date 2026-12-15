'use client'
// Painel de moderação e controle da Comunidade (site.md, "Painel de moderação"): visão geral, acessos do site, comunidade,
// moderação (fila, denúncias, suspensões, papéis, palavras, log), usuários, todo o conteúdo, sistema e ajustes.
// Só moderador e admin: o banco confere o papel em cada função (migração 20261215100000_painel_moderacao.sql).
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { comunidadeAtiva } from '@/config/publico'
import { useConta } from '@/lib/comunidade/local'
import { cx } from '@/lib/util'

// cada aba só é baixada quando aberta (quem não é da equipe não baixa nenhuma)
const carregandoAba = () => <p className="mt-6 text-sm text-apagado">Carregando…</p>
const VisaoGeral = dynamic(() => import('@/componentes/moderacao/abas-dados').then((m) => m.VisaoGeral), { ssr: false, loading: carregandoAba })
const AbaAcessos = dynamic(() => import('@/componentes/moderacao/abas-dados').then((m) => m.AbaAcessos), { ssr: false, loading: carregandoAba })
const AbaComunidade = dynamic(() => import('@/componentes/moderacao/abas-dados').then((m) => m.AbaComunidade), { ssr: false, loading: carregandoAba })
const AbaModeracao = dynamic(() => import('@/componentes/moderacao/aba-moderacao').then((m) => m.AbaModeracao), { ssr: false, loading: carregandoAba })
const AbaUsuarios = dynamic(() => import('@/componentes/moderacao/aba-usuarios').then((m) => m.AbaUsuarios), { ssr: false, loading: carregandoAba })
const AbaConteudo = dynamic(() => import('@/componentes/moderacao/aba-usuarios').then((m) => m.AbaConteudo), { ssr: false, loading: carregandoAba })
const AbaSistema = dynamic(() => import('@/componentes/moderacao/aba-sistema').then((m) => m.AbaSistema), { ssr: false, loading: carregandoAba })
const AbaAjustes = dynamic(() => import('@/componentes/moderacao/aba-sistema').then((m) => m.AbaAjustes), { ssr: false, loading: carregandoAba })
const AbaChat = dynamic(() => import('@/componentes/moderacao/aba-chat').then((m) => m.AbaChat), { ssr: false, loading: carregandoAba })

const ABAS = { geral: 'Visão geral', acessos: 'Acessos', comunidade: 'Comunidade', moderacao: 'Moderação', chat: 'Chat', usuarios: 'Usuários', conteudo: 'Conteúdo', sistema: 'Sistema', ajustes: 'Ajustes' } as const
type Aba = keyof typeof ABAS
const PERIODOS = [[1, '24 h'], [7, '7 dias'], [30, '30 dias'], [90, '90 dias'], [365, '1 ano']] as const
const COM_PERIODO: Aba[] = ['geral', 'acessos', 'comunidade', 'moderacao', 'chat']

export default function Moderacao() {
  const conta = useConta()
  const [aba, setAba] = useState<Aba>('geral')
  const [dias, setDias] = useState(30)
  const [usuario, setUsuario] = useState<string | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const [versao, setVersao] = useState(0)
  const ehMod = Boolean(conta && conta.papel !== 'usuario')

  // aba na URL (#acessos, #usuarios/fulano) para abrir direto e voltar com o botão do navegador
  useEffect(() => {
    const ler = () => {
      const [a, u] = location.hash.slice(1).split('/')
      if (a in ABAS) setAba(a as Aba)
      setUsuario(a === 'usuarios' && u ? decodeURIComponent(u) : null)
    }
    ler()
    addEventListener('hashchange', ler)
    return () => removeEventListener('hashchange', ler)
  }, [])
  const ir = useCallback((a: Aba, u?: string | null) => { location.hash = u ? `${a}/${encodeURIComponent(u)}` : a }, [])
  const avisar = useCallback((m: string) => { setMsg(m); setTimeout(() => setMsg((x) => (x === m ? null : x)), 5000) }, [])

  if (!comunidadeAtiva) return <Aviso titulo="Comunidade desligada" texto="Sem banco configurado." />
  if (!conta) return <Aviso titulo="Entre primeiro" texto="O painel é só para a equipe de moderação." />
  if (!ehMod) return <Aviso titulo="Área de moderação" texto="Só moderadores e o canal entram aqui." />
  const admin = conta.papel === 'admin'

  return (
    <div className="mx-auto max-w-7xl px-3 pb-24 pt-8 sm:px-6">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <p className="hud text-vivo">Comunidade · equipe</p>
          <h1 className="titulo mt-1 text-4xl">Painel de moderação</h1>
        </div>
        <p className="ml-auto text-xs text-apagado">Você: @{conta.usuario} ({conta.papel})</p>
      </div>

      <nav aria-label="Seções do painel" className="sticky top-14 z-20 -mx-3 mt-5 overflow-x-auto border-b border-borda bg-[#0e0e10]/95 px-3 backdrop-blur sm:-mx-6 sm:px-6">
        <ul className="flex gap-1">
          {(Object.keys(ABAS) as Aba[]).map((a) => (
            <li key={a}>
              <button type="button" onClick={() => ir(a)} aria-current={aba === a ? 'page' : undefined}
                className={cx('min-h-11 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-semibold', aba === a ? 'border-vivo text-osso' : 'border-transparent text-apagado hover:text-osso')}>{ABAS[a]}</button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {COM_PERIODO.includes(aba) && (
          <div role="group" aria-label="Período" className="flex gap-1 rounded-full border border-borda p-0.5">
            {PERIODOS.map(([d, t]) => (
              <button key={d} type="button" aria-pressed={dias === d} onClick={() => setDias(d)}
                className={cx('min-h-10 rounded-full px-3 py-1 text-xs font-semibold sm:min-h-8', dias === d ? 'bg-white/10 text-osso' : 'text-apagado hover:text-osso')}>{t}</button>
            ))}
          </div>
        )}
        <button type="button" onClick={() => setVersao((v) => v + 1)} className="ml-auto min-h-10 px-2 text-xs font-semibold text-alerta hover:underline">Recarregar dados</button>
      </div>
      {/* sempre montado: leitor de tela só anuncia região viva que já existia */}
      <p role="status" className="fixed bottom-[calc(1rem+var(--nav-inferior,0px)+env(safe-area-inset-bottom))] left-1/2 z-50 -translate-x-1/2 rounded-lg border border-borda bg-[#141416] px-4 py-2.5 text-sm text-osso shadow-2xl empty:hidden">{msg}</p>

      <div key={`${aba}-${versao}`} className="mt-4">
        {aba === 'geral' && <VisaoGeral dias={dias} />}
        {aba === 'acessos' && <AbaAcessos dias={dias} />}
        {aba === 'comunidade' && <AbaComunidade dias={dias} />}
        {aba === 'moderacao' && <AbaModeracao dias={dias} admin={admin} avisar={avisar} abrirUsuario={(u) => ir('usuarios', u)} />}
        {aba === 'chat' && <AbaChat dias={dias} avisar={avisar} abrirUsuario={(u) => ir('usuarios', u)} />}
        {aba === 'usuarios' && <AbaUsuarios avisar={avisar} aberto={usuario} abrir={(u) => ir('usuarios', u)} />}
        {aba === 'conteudo' && <AbaConteudo avisar={avisar} />}
        {aba === 'sistema' && <AbaSistema />}
        {aba === 'ajustes' && <AbaAjustes admin={admin} avisar={avisar} />}
      </div>
    </div>
  )
}

function Aviso({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="titulo text-4xl">{titulo}</p>
      <p className="mt-3 text-osso-2">{texto}</p>
      <Link href="/comunidade" className="botao botao-contorno mt-6">Voltar para a Comunidade</Link>
    </div>
  )
}
