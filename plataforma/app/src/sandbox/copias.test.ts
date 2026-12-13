// As cópias da Central seguem a fonte do vídeo: projeto/ceu.js (céu 360°) e projeto/cinema/looks.json (filtros de cinema).
// Falhou: copie de novo (cp projeto/ceu.js plataforma/app/src/sandbox/ceu.js; idem looks.json).
/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const raiz = fileURLToPath(new URL('../../../../', import.meta.url))
const ler = (p: string) => readFileSync(resolve(raiz, p), 'utf8').replace(/\r\n/g, '\n')

describe('cópias da fonte do vídeo', () => {
  it('ceu.js igual a projeto/ceu.js', () => expect(ler('plataforma/app/src/sandbox/ceu.js')).toBe(ler('projeto/ceu.js')))
  it('looks.json igual a projeto/cinema/looks.json', () => expect(ler('plataforma/app/src/sandbox/looks.json')).toBe(ler('projeto/cinema/looks.json')))
})
