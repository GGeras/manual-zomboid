// Configuração pública do site (config.publico.json). Nada aqui é segredo.
import json from '../../config.publico.json'

type T = string | null
export interface ConfigPublica {
  site: { url: T; dominioImagens: T }
  youtube: { canalId: T; handle: T }
  discord: { servidorId: T; convite: T; appId?: T; canais?: Partial<Record<'jogarJunto' | 'dicas' | 'bases' | 'regras', string>> }
  redes: { instagram: T; tiktok: T; threads: T; facebook: T }
  comunidade: { supabaseUrl: T; supabaseChavePublica: T; turnstileSiteKey: T; aberta?: boolean; provedores?: ('discord' | 'google')[] }
  central: { supabaseUrl: string; supabaseChavePublica: string }
  legal: { emailContato: T; idadeMinima: number | null }
}
const cfg = json as unknown as ConfigPublica
export const CONFIG = cfg
export const SITE_URL = (cfg.site.url ?? 'https://manual-zomboid-site.mundomix.workers.dev').replace(/\/$/, '')

export const youtube = {
  ativo: Boolean(cfg.youtube.canalId),
  canalUrl: cfg.youtube.handle ? `https://www.youtube.com/@${cfg.youtube.handle.replace(/^@/, '')}` : cfg.youtube.canalId ? `https://www.youtube.com/channel/${cfg.youtube.canalId}` : null,
  shortsUrl: cfg.youtube.canalId ? `https://www.youtube.com/channel/${cfg.youtube.canalId}/shorts` : null,
  rss: cfg.youtube.canalId ? `https://www.youtube.com/feeds/videos.xml?channel_id=${cfg.youtube.canalId}` : null,
}
/** Perfis nas redes (só URL completa; null = não aparece em /links nem no rodapé). */
export const redes = {
  instagram: cfg.redes?.instagram ?? null,
  tiktok: cfg.redes?.tiktok ?? null,
  threads: cfg.redes?.threads ?? null,
  facebook: cfg.redes?.facebook ?? null,
}
export const discord = {
  ativo: Boolean(cfg.discord.convite),
  convite: cfg.discord.convite,
  widget: cfg.discord.servidorId ? `https://discord.com/api/guilds/${cfg.discord.servidorId}/widget.json` : null,
  /** link direto para um canal (abre no app do Discord; quem ainda não entrou no servidor vê o convite primeiro) */
  canal: (c: 'jogarJunto' | 'dicas' | 'bases' | 'regras') => (cfg.discord.servidorId && cfg.discord.canais?.[c] ? `https://discord.com/channels/${cfg.discord.servidorId}/${cfg.discord.canais[c]}` : null),
}
/** Comunidade "de verdade" só com o projeto Supabase ligado E aberta (logins configurados: configuracao.md §8).
 *  Até lá: modo prévia (dados de exemplo, nada salvo no servidor). Para testar o modo real no PC, antes do `npm run dev`:
 *  NEXT_PUBLIC_COMUNIDADE_REAL=1 (só funciona com URL e chave preenchidas). */
export const comunidadeAtiva = Boolean(cfg.comunidade.supabaseUrl && cfg.comunidade.supabaseChavePublica && (cfg.comunidade.aberta || process.env.NEXT_PUBLIC_COMUNIDADE_REAL === '1'))
/** Login social já configurado no Supabase (configuracao.md §8). Os que não estão aqui aparecem como "Em desenvolvimento". */
export const PROVEDORES_PRONTOS = cfg.comunidade.provedores ?? []
/** Imagens: R2 (img.<domínio>) quando configurado; senão o Storage do próprio Supabase da Comunidade. */
export const imagensNoR2 = Boolean(cfg.site.dominioImagens)
/** Perfil do canal (autor dos tópicos automáticos de cada Short). */
export const USUARIO_CANAL = 'manualzomboid'
