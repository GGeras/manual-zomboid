// Trava do `npm run deploy`: só publica a Central da `main` igual à origin/main e sem mudança local.
// Motivo: um deploy de checkout antigo já sobrescreveu a versão no ar e trouxe de volta o corte em 1000 itens do catálogo.
// O caminho normal é o CI (.github/workflows/central.yml publica a cada push na main).
import { execSync } from 'node:child_process'

const git = (c) => execSync(`git ${c}`, { encoding: 'utf8' }).trim()
const erro = (m) => { console.error(`\n✖ deploy bloqueado: ${m}\n  O CI publica sozinho a cada merge na main.\n`); process.exit(1) }

git('fetch -q origin main')
const ramo = git('rev-parse --abbrev-ref HEAD')
if (ramo !== 'main') erro(`branch atual é "${ramo}", não "main".`)
if (git('rev-parse HEAD') !== git('rev-parse origin/main')) erro('a main local não está igual à origin/main (rode git pull).')
if (git('status --porcelain -- .')) erro('há mudança local em plataforma/app.')
