import { AvisoTopo } from '@/componentes/comunidade/aviso-topo'

export default function ComunidadeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[70vh] bg-[#0e0e10]">
      <AvisoTopo />
      {children}
    </div>
  )
}
