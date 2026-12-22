import fs from 'node:fs'
import path from 'node:path'

const rootDir = process.cwd()
const outDir = path.join(rootDir, 'dist')

function copyDir(src, dest) {
  if (!fs.existsSync(src)) {
    throw new Error(`[assemble-dist] Missing build directory: ${src}`)
  }
  fs.mkdirSync(dest, { recursive: true })
  fs.cpSync(src, dest, { recursive: true, force: true })
}

fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(outDir, { recursive: true })

copyDir(path.join(rootDir, 'portal', 'dist'), outDir)
copyDir(path.join(rootDir, 'decks', 'slidev', 'dist'), path.join(outDir, 'slidev'))
copyDir(path.join(rootDir, 'decks', 'animotion', 'dist'), path.join(outDir, 'animotion'))
copyDir(path.join(rootDir, 'decks', 'react-mdx', 'dist'), path.join(outDir, 'react-mdx'))
copyDir(path.join(rootDir, 'decks', 'marp', 'dist'), path.join(outDir, 'marp'))

console.log('[assemble-dist] Assembled unified dist/: /, /slidev/, /animotion/, /react-mdx/, /marp/')
