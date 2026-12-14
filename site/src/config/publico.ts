// Configuração pública do site (config.publico.json). Nada aqui é segredo.
import json from '../../config.publico.json'

type T = string | null
export type Provedor = 'senha' | 'discord' | 'google' | 'email'
export interface ConfigPublica {
  site: { url: T; dominioImagens: T }
  youtube: { canalId: T; handle: T }
  discord: { servidorId: T; convite: T; appId?: T; canais?: Partial<Record<'jogarJunto' | 'dicas' | 'bases' | 'regras', string>> }
  redes: { instagram: T; tiktok: T; threads: T; facebook: T }
  comunidade: { supabaseUrl: T; supabaseChavePublica: T; turnstileSiteKey: T; provedores?: Provedor[] }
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
/** Comunidade ligada ao projeto Supabase (contas, posts, votos e tierlists). */
export const comunidadeAtiva = Boolean(cfg.comunidade.supabaseUrl && cfg.comunidade.supabaseChavePublica)
/** Formas de entrar já configuradas no Supabase (configuracao.md §8): 'senha' = nome de usuário + senha ("Confirm email" desligado),
 *  'email' = link por e-mail (só com SMTP próprio, Resend), 'discord'/'google' com o provedor ligado. As que não estão aqui aparecem "Em desenvolvimento" no modal de entrar. */
export const PROVEDORES_PRONTOS: Provedor[] = cfg.comunidade.provedores ?? []
/** Imagens: R2 (img.<domínio>) quando configurado; senão o Storage do próprio Supabase da Comunidade. */
export const imagensNoR2 = Boolean(cfg.site.dominioImagens)
/** Perfil do canal (autor dos tópicos automáticos de cada Short). */
export const USUARIO_CANAL = 'manualzomboid'
