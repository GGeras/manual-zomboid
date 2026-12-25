import Link from 'next/link'
import { srcFeed, type Topico } from '@/lib/comunidade/tipos'
import { Balao, Jogo, Seta } from '../icones'
import { Tempo } from './pecas'

/** Início da Comunidade: as discussões dos Shorts do canal num carrossel (o feed "Tudo" deixa os Shorts de fora). */
export function FaixaShorts({ topicos }: { topicos: Topico[] }) {
  if (!topicos.length) return null
  return (
    <section aria-labelledby="faixa-shorts-titulo" className="mb-5">
      <div className="flex items-center justify-between gap-3 px-1">
        <h2 id="faixa-shorts-titulo" className="flex items-center gap-2 text-base font-extrabold">
          <span className="grid size-6 place-items-center rounded-md bg-[#FF6F91]/15"><Jogo nome="itens/Item_Flashlight" tamanho={16} className="size-4" /></span>
          Shorts do canal
        </h2>
        <Link href="/comunidade/c/videos" className="inline-flex min-h-10 items-center gap-1 rounded-full px-2 text-sm font-semibold text-alerta hover:underline">Ver todos <Seta className="size-3.5" /></Link>
      </div>
      <ul className="trilho -mx-3 mt-2 flex scroll-px-3 gap-2.5 overflow-x-auto px-3 pb-1 sm:-mx-0 sm:scroll-px-0 sm:px-0">
        {topicos.map((t) => {
          const img = t.imagens[0]
          return (
            <li key={t.id} className="w-[68%] shrink-0 sm:w-56">
              <Link href={`/comunidade/t/${t.id}`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-borda bg-chao transition-colors hover:border-white/25 active:scale-[.98]">
                {/* Short sem capa no tópico: cartão só de texto, com a cor da categoria na borda */}
                {img ? (
                  <span className="relative block aspect-video bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={srcFeed(img)} alt="" width={img.w} height={img.h} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-300 group-hover:scale-105" />
                    {t.episodio && <span className="absolute left-2 top-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[.68rem] font-extrabold text-sangue">EP {t.episodio}</span>}
                  </span>
                ) : <span aria-hidden className="block h-1 bg-[linear-gradient(90deg,#FF6F91,#FF6F9100)]" />}
                <span className="flex flex-1 flex-col p-3">
                  <span className={img ? 'line-clamp-2 text-sm font-bold leading-snug text-osso' : 'line-clamp-3 text-[.95rem] font-bold leading-snug text-osso'}>{t.titulo.replace(/^Discussão:\s*/i, '')}</span>
                  <span className="mt-auto flex items-center gap-2 pt-2 text-xs text-apagado">
                    <span className="inline-flex items-center gap-1"><Balao className="size-3.5" />{t.comentarios}</span>
                    <span aria-hidden>·</span><Tempo iso={t.criadoEm} />
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
