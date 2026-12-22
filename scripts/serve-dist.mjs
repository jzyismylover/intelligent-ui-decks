import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const rootDir = process.cwd()
const distDir = path.resolve(rootDir, 'dist')
const port = Number(process.env.PORT || 4173)
const host = process.env.HOST || '127.0.0.1'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.pdf': 'application/pdf',
  '.map': 'application/json; charset=utf-8',
}

export function createStaticServer(baseDir = distDir) {
  const resolvedBase = path.resolve(baseDir)
  return http.createServer((req, res) => {
    try {
      const urlObj = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`)
      let reqPath = decodeURIComponent(urlObj.pathname)
      if (reqPath.includes('\0')) {
        res.writeHead(400)
        res.end('Bad Request')
        return
      }

      const candidate = path.resolve(resolvedBase, '.' + reqPath)
      if (candidate !== resolvedBase && !candidate.startsWith(resolvedBase + path.sep)) {
        res.writeHead(403)
        res.end('Forbidden')
        return
      }

      let filePath = candidate
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        if (!reqPath.endsWith('/')) {
          res.writeHead(302, { Location: reqPath + '/' + urlObj.search })
          res.end()
          return
        }
        filePath = path.join(filePath, 'index.html')
      }

      if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        const hasExt = path.extname(reqPath) !== ''
        if (!hasExt && reqPath.startsWith('/slidev/')) {
          const spaFallback = path.join(resolvedBase, 'slidev', 'index.html')
          if (fs.existsSync(spaFallback)) {
            res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-cache' })
            fs.createReadStream(spaFallback).pipe(res)
            return
          }
        }
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
        res.end('Not Found')
        return
      }

      const ext = path.extname(filePath).toLowerCase()
      const contentType = MIME[ext] || 'application/octet-stream'
      res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' })
      fs.createReadStream(filePath).pipe(res)
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end(String(err))
    }
  })
}

const isMain = import.meta.url === `file://${process.argv[1]}`
if (isMain) {
  if (!fs.existsSync(distDir)) {
    console.error(`[serve-dist] dist/ not found. Run "pnpm run build" first.`)
    process.exit(1)
  }
  const server = createStaticServer(distDir)
  server.listen(port, host, () => {
    const base = `http://${host}:${port}`
    console.log('\nIntelligent UI 技术分享多框架对比站已启动：')
    console.log(`  Portal (对比门户): ${base}/`)
    console.log(`  Slidev (Vue 暗黑): ${base}/slidev/`)
    console.log(`  Animotion (Svelte): ${base}/animotion/`)
    console.log(`  React + MDX (Swiss): ${base}/react-mdx/`)
    console.log(`  Marp (暖色杂志):    ${base}/marp/`)
    console.log(`  Marp PPTX 下载:     ${base}/marp/intelligent-ui.pptx\n`)
  })
}
