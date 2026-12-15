import type { MetadataRoute } from 'next'

// App instalável (PWA): "Adicionar à tela inicial" no Android/iPhone e "Instalar" no Chrome/Edge do PC.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Manual Zomboid',
    short_name: 'Manual Zomboid',
    description: 'Dicas de Project Zomboid em 60 segundos, Guias conferidos e a Comunidade em português.',
    lang: 'pt-BR',
    start_url: '/?origem=app',
    scope: '/',
    display: 'standalone',
    background_color: '#111111',
    theme_color: '#111111',
    categories: ['games', 'entertainment'],
    icons: [
      { src: '/icone-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icone-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icone-mascara-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Comunidade', url: '/comunidade', icons: [{ src: '/icone-192.png', sizes: '192x192' }] },
      { name: 'Criar tópico', url: '/comunidade/novo', icons: [{ src: '/icone-192.png', sizes: '192x192' }] },
      { name: 'Guias', url: '/guias', icons: [{ src: '/icone-192.png', sizes: '192x192' }] },
    ],
  }
}
