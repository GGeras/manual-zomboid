import path from 'node:path'
import type { NextConfig } from 'next'
import { cabecalhos } from './src/lib/seguranca'
import cfg from './config.publico.json'
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'

const nextConfig: NextConfig = {
  // As imagens já saem otimizadas do scripts/copiar-assets.mjs (WebP no tamanho certo).
  images: { unoptimized: true },
  poweredByHeader: false,
  outputFileTracingRoot: path.resolve(import.meta.dirname),
  typedRoutes: false,
  headers: async () => [{ source: '/:path*', headers: cabecalhos({ supabase: cfg.comunidade.supabaseUrl, dev: process.env.NODE_ENV === 'development' }) }],
}

export default nextConfig
initOpenNextCloudflareForDev()
