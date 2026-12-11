import { useState } from 'react'
import { usePWA } from '../pwa'

// Instalar a Central como programa (PWA). Só membro chega aqui: o login é o mesmo do GitHub e fica salvo no programa.
const PASSOS: { onde: string; como: string }[] = [
  { onde: 'Windows / Mac / Linux (Chrome ou Edge)', como: 'Botão “Instalar” acima, ou o ícone ⊕ na barra de endereço → Instalar. Abre em janela própria, com atalho no menu Iniciar / Dock.' },
  { onde: 'Android (Chrome)', como: 'Botão “Instalar” acima, ou menu ⋮ → Instalar app.' },
  { onde: 'iPhone / iPad (Safari)', como: 'Compartilhar (□↑) → Adicionar à Tela de Início.' },
]

export function Instalar() {
  const pwa = usePWA()
  const [recusou, setRecusou] = useState(false)
  return (
    <div className="max-w-2xl space-y-6">
      <header className="flex items-center gap-4">
        <img src="/icone-192.png" alt="" className="size-16 rounded-xl" />
        <div>
          <h1 className="text-xl font-bold">Central MZ como programa</h1>
          <p className="text-sm text-osso-2">Janela própria, atalho na área de trabalho, abre direto no módulo e atualiza sozinha.</p>
        </div>
      </header>

      {pwa.instalado ? (
        <p role="status" className="rounded-md border border-borda bg-chao p-4 text-sm">✓ A Central já está instalada neste aparelho. Abra pelo atalho “Central MZ”.</p>
      ) : pwa.podeInstalar ? (
        <div className="rounded-md border border-borda bg-chao p-4">
          <button onClick={async () => setRecusou(!(await pwa.instalar()))} className="rounded-md bg-osso px-4 py-2 text-sm font-bold text-noite hover:bg-white">
            Instalar a Central
          </button>
          {recusou && <p className="mt-2 text-xs text-osso-2">Instalação cancelada. Dá para tentar de novo quando quiser.</p>}
        </div>
      ) : (
        <p className="rounded-md border border-borda bg-chao p-4 text-sm text-osso-2">
          Este navegador não ofereceu a instalação automática. Siga o passo do seu aparelho abaixo.
        </p>
      )}

      <section aria-label="Como instalar">
        <h2 className="hud mb-2 text-apagado">Como instalar</h2>
        <ul className="divide-y divide-borda rounded-md border border-borda">
          {PASSOS.map((p) => (
            <li key={p.onde} className="p-3 text-sm"><b className="block">{p.onde}</b><span className="text-osso-2">{p.como}</span></li>
          ))}
        </ul>
      </section>

      <section aria-label="Acesso" className="text-sm text-osso-2">
        <h2 className="hud mb-2 text-apagado">Acesso</h2>
        <p>O programa usa o mesmo login pelo GitHub: só quem é membro da Central entra. Sair (no trilho, embaixo) desconecta o programa também.</p>
        <p className="mt-1">Sem rede, abre a última versão da tela, mas catálogo, cenas e anotações precisam de conexão.</p>
      </section>
    </div>
  )
}
