/** Abas da Sandbox: Editor (montar um mapa) e Roteiros (a sequência de mapas de cada história). Mesmo lugar nas duas telas. */
import { NavLink } from 'react-router'

const aba = ({ isActive }: { isActive: boolean }) =>
  `rounded px-3 py-1 text-xs font-semibold ${isActive ? 'bg-osso text-noite' : 'text-osso-2 hover:bg-chao hover:text-osso'}`

export function AbasSandbox() {
  return (
    <nav aria-label="Sandbox" className="flex shrink-0 items-center gap-0.5 rounded-md border border-borda p-0.5">
      <NavLink to="/sandbox" end className={aba} title="Editor de mapas">Editor</NavLink>
      <NavLink to="/sandbox/roteiros" className={aba} title="Roteiros 3D: a sequência de mapas de cada história">Roteiros</NavLink>
    </nav>
  )
}
