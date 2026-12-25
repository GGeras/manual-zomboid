import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono/700.css'
import './estilo.css'
import { AuthProvider, useAuth } from './auth'
import { useAoVivo } from './dados'
import { Moldura } from './componentes/moldura'
import { Carregando, Vazio } from './componentes/ui'
import { Entrar, SemAcesso } from './paginas/entrar'
import { Episodios } from './paginas/episodios'
import { Ficha } from './paginas/ficha'
import { Catalogo } from './paginas/catalogo'
import { Mapas } from './paginas/mapas'
import { Hub } from './paginas/hub'
import { Instalar } from './paginas/instalar'
import { Regras } from './paginas/regras'
import { iniciarPWA } from './pwa'
import { VOLTAR } from './auth'
import { hidratar, persistir } from './memoria'
import { carregarModulo } from './modulos'
// Sandbox e Câmeras trazem o Three.js: baixam à parte (modulos.ts), logo depois da 1ª tela ou ao passar o mouse no trilho
const Cameras = lazy(() => carregarModulo('cameras').then((m) => ({ default: m.Cameras })))
const Sandbox = lazy(() => carregarModulo('sandbox').then((m) => ({ default: m.Sandbox })))
// Roteiros 3D (sequência de mapas de cada história): leve, sem Three.js
const Roteiros = lazy(() => import('./paginas/roteiros').then((m) => ({ default: m.Roteiros })))

const qc = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, refetchOnWindowFocus: true } } })
// prévia baixada (blob:) sai da memória junto com a consulta
qc.getQueryCache().subscribe((e) => {
  if (e.type !== 'removed') return
  const d = e.query.state.data as unknown
  const url = typeof d === 'string' ? d : (d as { url?: unknown } | null)?.url
  if ((e.query.queryKey[0] === 'previa' || e.query.queryKey[0] === 'previa-anterior') && typeof url === 'string' && url.startsWith('blob:')) URL.revokeObjectURL(url)
})

function AreaDoMembro() {
  useAoVivo()
  const { sessao } = useAuth()
  // guarda as respostas (catálogo, nichos…) no aparelho: a próxima abertura mostra na hora
  const uid = sessao?.user.id
  useEffect(() => (uid ? persistir(qc, uid) : undefined), [uid])
  // Sandbox/Câmeras (Three.js) baixam enquanto a tela está parada: trocar de aba não espera
  useEffect(() => {
    const ocioso = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 1500))
    const id = ocioso(() => { carregarModulo('sandbox'); carregarModulo('cameras') })
    return () => (window.cancelIdleCallback ?? clearTimeout)(id as number)
  }, [])
  // volta para a tela de onde o login saiu (ex.: /instalar)
  const ir = useNavigate()
  useEffect(() => {
    const p = sessionStorage.getItem(VOLTAR)
    if (p) { sessionStorage.removeItem(VOLTAR); if (p !== location.pathname) ir(p, { replace: true }) }
  }, [ir])
  return (
    <Moldura>
      <Routes>
        <Route path="/" element={<Hub />} />
        <Route path="/episodios" element={<Episodios />} />
        <Route path="/episodios/:slug" element={<Ficha />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/mapas" element={<Mapas />} />
        <Route path="/mapas/:id" element={<Mapas />} />
        <Route path="/cameras/:aba?" element={<Suspense fallback={<Carregando />}><Cameras /></Suspense>} />
        <Route path="/primeira-pessoa" element={<Navigate to="/cameras" replace />} />
        <Route path="/instalar" element={<Instalar />} />
        <Route path="/regras" element={<Regras />} />
        <Route path="/sandbox/roteiros/:id?" element={<Suspense fallback={<Carregando />}><Roteiros /></Suspense>} />
        <Route path="/sandbox" element={<Suspense fallback={<Carregando />}><Sandbox /></Suspense>} />
        <Route path="*" element={<Vazio>Página não encontrada. <Link to="/" className="underline">Voltar ao início</Link>.</Vazio>} />
      </Routes>
    </Moldura>
  )
}

function App() {
  const { carregando, sessao, membro } = useAuth()
  if (carregando) return <div className="grid min-h-dvh place-items-center"><Carregando /></div>
  if (!sessao) return <Entrar />
  if (!membro) return <SemAcesso />
  return <AreaDoMembro />
}

iniciarPWA()

// a última resposta guardada entra antes da 1ª tela (no máximo 400 ms de espera; a rede atualiza logo depois)
Promise.race([hidratar(qc), new Promise((r) => setTimeout(r, 400))]).then(() => createRoot(document.getElementById('raiz')!).render(
  <StrictMode>
    <QueryClientProvider client={qc}>
      <AuthProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
))
