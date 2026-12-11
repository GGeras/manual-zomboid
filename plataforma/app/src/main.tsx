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
import { Instalar } from './paginas/instalar'
import { Regras } from './paginas/regras'
import { iniciarPWA } from './pwa'
import { VOLTAR } from './auth'
// Câmeras usa as miniaturas da Sandbox (Three.js): mesmo carregamento sob demanda
const Cameras = lazy(() => import('./paginas/primeira-pessoa').then((m) => ({ default: m.Cameras })))
// Sandbox traz o Three.js: só baixa quando a aba abre
const Sandbox = lazy(() => import('./paginas/sandbox').then((m) => ({ default: m.Sandbox })))

const qc = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, refetchOnWindowFocus: true } } })
// prévia baixada (blob:) sai da memória junto com a consulta
qc.getQueryCache().subscribe((e) => {
  const d = e.query.state.data
  if (e.type === 'removed' && e.query.queryKey[0] === 'previa' && typeof d === 'string' && d.startsWith('blob:')) URL.revokeObjectURL(d)
})

function AreaDoMembro() {
  useAoVivo()
  // volta para a tela de onde o login saiu (ex.: /instalar)
  const ir = useNavigate()
  useEffect(() => {
    const p = sessionStorage.getItem(VOLTAR)
    if (p) { sessionStorage.removeItem(VOLTAR); if (p !== location.pathname) ir(p, { replace: true }) }
  }, [ir])
  return (
    <Moldura>
      <Routes>
        <Route path="/" element={<Navigate to="/catalogo" replace />} />
        <Route path="/episodios" element={<Episodios />} />
        <Route path="/episodios/:slug" element={<Ficha />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/mapas" element={<Mapas />} />
        <Route path="/mapas/:id" element={<Mapas />} />
        <Route path="/cameras/:aba?" element={<Suspense fallback={<Carregando />}><Cameras /></Suspense>} />
        <Route path="/primeira-pessoa" element={<Navigate to="/cameras" replace />} />
        <Route path="/instalar" element={<Instalar />} />
        <Route path="/regras" element={<Regras />} />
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

createRoot(document.getElementById('raiz')!).render(
  <StrictMode>
    <QueryClientProvider client={qc}>
      <AuthProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
)
