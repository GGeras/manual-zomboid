/** Módulos pesados (Three.js) baixados uma vez só: pelo lazy() da rota, no tempo ocioso ou ao passar o mouse no trilho. */
const carregadores = {
  sandbox: () => import('./paginas/sandbox'),
  cameras: () => import('./paginas/primeira-pessoa'),
}
type Nome = keyof typeof carregadores
const pedidos = new Map<Nome, Promise<unknown>>()

export function carregarModulo<N extends Nome>(n: N): ReturnType<(typeof carregadores)[N]> {
  let p = pedidos.get(n)
  if (!p) { p = carregadores[n](); pedidos.set(n, p); p.catch(() => pedidos.delete(n)) }
  return p as ReturnType<(typeof carregadores)[N]>
}

/** Rota do trilho → módulo para adiantar. */
export const moduloDaRota = (para: string): Nome | null => (para.startsWith('/sandbox') ? 'sandbox' : para.startsWith('/cameras') ? 'cameras' : null)
