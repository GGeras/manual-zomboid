import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../auth'
import { usePWA } from '../pwa'
import { BuscaRapida } from './busca'
import { carregarModulo, moduloDaRota } from '../modulos'
import { ESPACOS, espaco, mudarEspaco, useEspaco, type EspacoId } from '../espacos'

// Casca de programa (PWA): trilho de módulos à esquerda, barra de título em cima, barra de status embaixo.
// Só a área do módulo rola; a casca fica parada, como num editor. --area = altura útil do módulo (estilo.css).

const ic = (d: string) => (
  <svg viewBox="0 0 24 24" aria-hidden className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
)
const ZOMBOID: EspacoId[] = ['dicas', 'cinema']
export const MODULOS: { para: string; nome: string; icone: ReactNode; em?: EspacoId[] }[] = [
  { para: '/', nome: 'Início', icone: ic('M4 11l8-7 8 7M6 10v10h12V10') },
  { para: '/catalogo', nome: 'Catálogo', icone: ic('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 17h6M17 14v6'), em: ZOMBOID },
  { para: '/mapas', nome: 'Mapas', icone: ic('M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14'), em: ZOMBOID },
  { para: '/sandbox', nome: 'Sandbox', icone: ic('M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5'), em: ZOMBOID },
  { para: '/cameras', nome: 'Câmeras', icone: ic('M4 7h11v10H4zM15 10l5-3v10l-5-3'), em: ['cinema'] },
  { para: '/sandbox/roteiros', nome: 'Roteiros 3D', icone: ic('M5 4h14v16H5zM9 9h6M9 13h6M9 17h3'), em: ['cinema'] },
  { para: '/regras', nome: 'Regras', icone: ic('M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 10V4M12 14v6M10 12H4M14 12h6M6 4h0M18 4h0M6 20h0M18 20h0') },
  // Painel + Episódios viraram uma aba só, no fim (pouco usadas)
  { para: '/episodios', nome: 'Episódios', icone: ic('M4 5h16v14H4zM10 9l5 3-5 3z'), em: ZOMBOID },
]

export function Marca() {
  return (
    <span className="titulo block text-[22px]">
      Manual
      <br />
      Zomboid
    </span>
  )
}

const ativo = (para: string, caminho: string) => (para === '/' ? caminho === '/' : caminho.startsWith(para))
/** Módulos do espaço (sem `em` = todos). */
export const modulosDo = (id: EspacoId) => MODULOS.filter((m) => !m.em || m.em.includes(id))
/** O módulo da rota: o caminho mais específico (/sandbox/roteiros antes de /sandbox). */
const daRota = (caminho: string) => MODULOS.filter((m) => ativo(m.para, caminho)).sort((a, b) => b.para.length - a.para.length)[0]

export function Moldura({ children }: { children: ReactNode }) {
  const { membro, sair } = useAuth()
  const caminho = useLocation().pathname
  const ir = useNavigate()
  const pwa = usePWA()
  const rota = daRota(caminho)
  const modulo = rota?.nome ?? (caminho.startsWith('/instalar') ? 'Instalar' : '')
  const atual = useEspaco()
  const visiveis = modulosDo(atual)
  // chegou por link/busca num módulo de outro espaço: o espaço acompanha a tela (só quando a rota muda)
  useEffect(() => {
    const em = daRota(caminho)?.em
    if (em && !em.includes(espacoAtual.current)) mudarEspaco(em[0])
  }, [caminho])
  const espacoAtual = useRef(atual)
  espacoAtual.current = atual
  const trocar = (id: EspacoId) => {
    mudarEspaco(id)
    // o módulo aberto não existe no espaço novo: volta ao início
    if (rota?.em && !rota.em.includes(id)) ir('/')
  }
  const largo = caminho.startsWith('/sandbox') && !caminho.startsWith('/sandbox/roteiros')   // editor ocupa tudo; Roteiros é página comum

  useEffect(() => { document.title = `${modulo ? `${modulo} · ` : ''}Central MZ` }, [modulo])
  // Alt+1…9 troca de módulo, como abas de um programa
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey) return
      const m = modulosDo(atual)[Number(e.key) - 1]
      if (m) { e.preventDefault(); ir(m.para) }
    }
    addEventListener('keydown', tecla)
    return () => removeEventListener('keydown', tecla)
  }, [ir, atual])

  return (
    <div className="casca grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden lg:grid-cols-[56px_minmax(0,1fr)] lg:grid-rows-[2.25rem_minmax(0,1fr)_1.5rem]">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-osso focus:px-3 focus:py-2 focus:text-noite">
        Pular para o conteúdo
      </a>

      {/* trilho de módulos (no celular vira a barra de abas de baixo) */}
      <nav aria-label="Módulos" className="group row-start-3 flex select-none border-t border-borda bg-chao lg:relative lg:z-40 lg:row-span-3 lg:row-start-1 lg:w-14 lg:flex-col lg:overflow-hidden lg:border-r lg:border-t-0 lg:transition-[width,box-shadow] lg:duration-150 lg:hover:w-48 lg:hover:shadow-2xl lg:focus-within:w-48">
        <Link to="/" title="Central · Manual Zomboid" className="hidden h-9 shrink-0 items-center gap-3 border-b border-borda px-4 lg:flex" aria-label="Início">
          <img src="/favicon.svg" alt="" className="size-6 shrink-0" />
          <span className="hud whitespace-nowrap text-sangue opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">Central</span>
        </Link>
        <ul className="flex flex-1 justify-around lg:mt-1 lg:flex-none lg:flex-col lg:justify-start">
          {visiveis.map((m, i) => (
            <li key={m.para}>
              <NavLink to={m.para} end={m.para === '/' || m.para === '/sandbox'} title={`${m.nome} · Alt+${i + 1}`} aria-label={m.nome}
                onPointerEnter={() => { const n = moduloDaRota(m.para); if (n) carregarModulo(n) }}
                className={({ isActive }) => `relative grid h-12 w-12 place-items-center rounded-md lg:mx-1 lg:my-0.5 lg:flex lg:w-auto lg:items-center lg:gap-3 lg:px-[14px] ${isActive ? 'text-osso before:absolute before:inset-y-2 before:left-[-4px] before:w-[3px] before:rounded before:bg-sangue max-lg:before:hidden' : 'text-apagado hover:bg-noite hover:text-osso'}`}>
                <span className="shrink-0">{m.icone}</span>
                <span className="hidden flex-1 whitespace-nowrap text-sm lg:inline lg:opacity-0 lg:transition-opacity lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">{m.nome}</span>
                <kbd className="hidden text-[0.625rem] text-apagado lg:inline lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">Alt+{i + 1}</kbd>
                <span className="mt-[-6px] text-[0.5625rem] font-semibold leading-none lg:hidden">{m.nome}</span>
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="hidden w-14 shrink-0 flex-col items-center gap-1 pb-2 lg:mt-auto lg:flex">
          {!pwa.instalado && (
            <NavLink to="/instalar" title="Instalar a Central como programa" aria-label="Instalar"
              className={({ isActive }) => `grid size-10 place-items-center rounded-md ${isActive ? 'text-osso' : 'text-apagado hover:bg-noite hover:text-osso'}`}>
              {ic('M12 4v11M7 10l5 5 5-5M5 20h14')}
            </NavLink>
          )}
          <BotaoContraste />
          {membro && (
            <button onClick={sair} title={`${membro.nome} (@${membro.github}) · Sair`} aria-label="Sair"
              className="grid size-8 place-items-center rounded-full border border-borda bg-noite text-xs font-bold uppercase text-osso-2 hover:border-sangue hover:text-sangue">
              {membro.nome.slice(0, 1)}
            </button>
          )}
        </div>
      </nav>

      {/* barra de título: no programa instalado divide espaço com os botões da janela (window-controls-overlay) */}
      <header className="titulo-janela row-start-1 flex h-9 select-none items-center gap-3 border-b border-borda bg-chao px-3 lg:col-start-2">
        <span className="hud text-sangue lg:hidden">central</span>
        <div role="group" aria-label="Espaço de trabalho" className="flex shrink-0 rounded-md border border-borda p-px">
          {ESPACOS.map((e) => (
            <button key={e.id} type="button" onClick={() => trocar(e.id)} aria-pressed={atual === e.id} title={`${e.jogo} · ${e.nome}: ${e.camera}`}
              className={`flex h-6 items-center gap-1.5 rounded px-2 text-xs font-semibold ${atual === e.id ? 'bg-osso text-noite' : 'text-osso-2 hover:text-osso'}`}>
              <span className="size-1.5 rounded-full" style={{ background: e.cor }} />
              <span className="max-sm:sr-only">{e.curto}</span>
            </button>
          ))}
        </div>
        <span className="text-sm font-semibold max-md:hidden">{modulo}</span>
        <button type="button" onClick={() => dispatchEvent(new Event('mz:busca'))} title="Busca rápida (Ctrl+K)"
          className="mx-auto flex h-6 w-full max-w-sm items-center gap-2 rounded-md border border-borda bg-noite px-2 text-xs text-apagado hover:border-osso-2 hover:text-osso-2">
          {ic('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4')}<span>Buscar…</span><kbd className="ml-auto max-lg:hidden">Ctrl K</kbd>
        </button>
        <span className="hud truncate max-xl:hidden" style={{ color: espaco(atual).cor }}>{espaco(atual).camera}</span>
        {membro && <button onClick={sair} className="text-xs text-osso-2 hover:text-osso lg:hidden">Sair</button>}
      </header>

      <main id="conteudo" className={`row-start-2 min-w-0 overflow-y-auto overscroll-contain lg:col-start-2 ${largo ? 'p-2 lg:p-3' : 'px-4 py-4 lg:px-6 lg:py-5'}`}>
        {children}
      </main>
      <BuscaRapida />

      {/* barra de status */}
      <footer className="hidden select-none items-center gap-4 border-t border-borda bg-chao px-3 text-[0.6875rem] text-osso-2 lg:col-start-2 lg:row-start-3 lg:flex">
        <span className="flex items-center gap-1.5" role="status">
          <span className={`size-1.5 rounded-full ${pwa.online ? 'bg-[#5fd38a]' : 'bg-sangue'}`} />{pwa.online ? 'Conectado' : 'Sem rede — mostrando o que já estava aberto'}
        </span>
        {pwa.nova && <button onClick={pwa.atualizar} className="rounded bg-alerta px-1.5 font-bold text-noite">Versão nova · atualizar</button>}
        <span className="ml-auto text-apagado">Ctrl+K busca · Alt+1…{visiveis.length} troca de módulo</span>
        {membro && <span>@{membro.github}</span>}
      </footer>
    </div>
  )
}

const CHAVE_CONTRASTE = 'mz:contraste'
/** Alto contraste (estilo.css: html.contraste): textos secundários e bordas mais claros. Fica salvo neste aparelho. */
function BotaoContraste() {
  const [on, setOn] = useState(() => { try { return localStorage.getItem(CHAVE_CONTRASTE) === '1' } catch { return false } })
  useEffect(() => {
    document.documentElement.classList.toggle('contraste', on)
    try { localStorage.setItem(CHAVE_CONTRASTE, on ? '1' : '0') } catch { /* só nesta sessão */ }
  }, [on])
  return (
    <button onClick={() => setOn(!on)} aria-pressed={on} aria-label="Alto contraste" title={`Alto contraste ${on ? 'ligado' : 'desligado'}`}
      className={`grid size-10 place-items-center rounded-md ${on ? 'text-osso' : 'text-apagado hover:bg-noite hover:text-osso'}`}>
      <svg viewBox="0 0 24 24" aria-hidden className="size-5"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" /></svg>
    </button>
  )
}
