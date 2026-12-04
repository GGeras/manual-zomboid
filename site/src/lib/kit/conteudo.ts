// Conteúdo do kit "Fábrica de Shorts" (trilha do Abrigo + arquivos). O `id` da aula é o que fica salvo no progresso: não renomear.
export type Aula = { id: string; t: string; tipo: 'vídeo' | 'leitura' | 'prática'; min: number }
export type Dia = { n: number; nome: string; meta: string; aulas: Aula[] }
export type Arquivo = { nome: string; ext: string; peso: string; cor: string; caminho: string | null } // caminho no bucket 'kit'; null = ainda não subiu

export const DIAS: Dia[] = [
  { n: 1, nome: 'Montar o abrigo', meta: 'Ferramentas instaladas e projeto rodando.', aulas: [
    { id: 'boas-vindas', t: 'Boas-vindas: como o kit funciona', tipo: 'vídeo', min: 4 },
    { id: 'instalar', t: 'Instalar tudo com 1 clique', tipo: 'prática', min: 15 },
    { id: 'render-exemplo', t: 'Renderizar o episódio de exemplo', tipo: 'prática', min: 10 },
  ] },
  { n: 2, nome: 'Escolher o território', meta: 'Nicho, personagem e identidade definidos.', aulas: [
    { id: 'nicho', t: 'Nicho: jogo, tema ou hobby', tipo: 'leitura', min: 8 },
    { id: 'personagem', t: 'Personagem fixo e paleta do canal', tipo: 'prática', min: 20 },
    { id: 'lugar', t: 'Lugar de gravação travado', tipo: 'leitura', min: 6 },
  ] },
  { n: 3, nome: 'Juntar suprimentos', meta: 'Banco de fatos com fonte, pronto para roteiro.', aulas: [
    { id: 'validado-rascunho', t: 'Validado × rascunho', tipo: 'vídeo', min: 7 },
    { id: 'tabela-fatos', t: 'Tabela de fatos: preencher a primeira', tipo: 'prática', min: 25 },
  ] },
  { n: 4, nome: 'Escrever o plano', meta: 'Primeiro roteiro de 45–60 s aprovado.', aulas: [
    { id: 'gancho', t: 'Gancho nos 2 primeiros segundos', tipo: 'vídeo', min: 9 },
    { id: 'roteiro', t: 'Modelo de roteiro com cenas', tipo: 'prática', min: 30 },
    { id: 'prompts-revisao', t: 'Prompts de IA para revisar', tipo: 'leitura', min: 6 },
  ] },
  { n: 5, nome: 'Dar voz', meta: 'Narração gravada e no tempo.', aulas: [
    { id: 'voz-provisoria', t: 'Voz provisória grátis', tipo: 'prática', min: 10 },
    { id: 'voz-final', t: 'Voz de IA final: configurações', tipo: 'leitura', min: 5 },
  ] },
  { n: 6, nome: 'Construir a cena', meta: 'Prévia do vídeo pronta.', aulas: [
    { id: 'paineis', t: 'Painéis e textos animados', tipo: 'vídeo', min: 14 },
    { id: 'cena-3d', t: 'Cena 3D com o seu personagem', tipo: 'prática', min: 40 },
    { id: 'previa', t: 'Prévia leve antes do final', tipo: 'prática', min: 10 },
  ] },
  { n: 7, nome: 'Transmitir', meta: 'Vídeo publicado nas 3 redes.', aulas: [
    { id: 'render-final', t: 'Render final e capa', tipo: 'prática', min: 15 },
    { id: 'textos-redes', t: 'Título, texto e horário por rede', tipo: 'leitura', min: 8 },
    { id: 'planilha-status', t: 'Planilha de status e próxima semana', tipo: 'prática', min: 5 },
  ] },
]

export const INVENTARIO: Arquivo[] = [
  { nome: 'Método completo', ext: 'PDF', peso: '≈ 80 pág.', cor: 'text-sangue', caminho: null },
  { nome: 'Modelo de roteiro', ext: 'MD', peso: '1 arq.', cor: 'text-osso', caminho: null },
  { nome: 'Tabela de fatos', ext: 'XLSX', peso: '1 arq.', cor: 'text-vivo', caminho: null },
  { nome: 'Calendário de posts', ext: 'XLSX', peso: '1 arq.', cor: 'text-vivo', caminho: null },
  { nome: 'Padrão de capa', ext: 'PSD/HTML', peso: '2 arq.', cor: 'text-alerta', caminho: null },
  { nome: 'Pacote de prompts', ext: 'MD', peso: '12 prompts', cor: 'text-osso', caminho: null },
  { nome: 'Projeto inicial', ext: 'ZIP', peso: 'pipeline', cor: 'text-chama', caminho: null },
  { nome: 'Checklist do vídeo', ext: 'PDF', peso: '1 pág.', cor: 'text-sangue', caminho: null },
]

export const NOVIDADES = [
  { v: 'v1.0', t: 'Lançamento do kit.' },
]
