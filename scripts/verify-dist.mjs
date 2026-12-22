import http from 'node:http'
import { createStaticServer } from './serve-dist.mjs'

function request(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      const chunks = []
      res.on('data', (c) => chunks.push(c))
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }))
    }).on('error', reject)
  })
}

function assert(cond, msg) {
  if (!cond) {
    throw new Error(`[verify:dist] FAIL: ${msg}`)
  }
}

const server = createStaticServer()
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const addr = server.address()
const base = `http://127.0.0.1:${addr.port}`

try {
  const htmlRoutes = [
    { path: '/', label: 'Portal', expectedPrefix: '/assets/' },
    { path: '/slidev/', label: 'Slidev', expectedPrefix: '/slidev/' },
    { path: '/animotion/', label: 'Animotion', expectedPrefix: '/animotion/' },
    { path: '/react-mdx/', label: 'React+MDX', expectedPrefix: '/react-mdx/' },
    { path: '/marp/', label: 'Marp', expectedPrefix: null },
  ]

  for (const r of htmlRoutes) {
    const res = await request(base + r.path)
    assert(res.status === 200, `${r.label} (${r.path}) returned HTTP ${res.status}`)
    const html = res.body.toString('utf8')
    assert(html.length > 250, `${r.label} HTML suspiciously small (${html.length} bytes)`)
    if (r.expectedPrefix) {
      assert(html.includes(r.expectedPrefix), `${r.label} HTML missing expected asset prefix "${r.expectedPrefix}"`)
    }

    const assetRegex = /(?:src|href)="(\/[^"#?]+\.(?:js|css|mjs))"/g
    const matches = [...html.matchAll(assetRegex)]
    for (const m of matches.slice(0, 6)) {
      const assetPath = m[1]
      const aRes = await request(base + assetPath)
      assert(aRes.status === 200, `${r.label} asset ${assetPath} returned HTTP ${aRes.status}`)
      assert(aRes.body.length > 0, `${r.label} asset ${assetPath} is empty`)
    }
    console.log(`[verify:dist] OK ${r.label} (${r.path}) -> ${html.length} bytes, ${matches.length} assets referenced`)
  }

  const pptxRes = await request(base + '/marp/intelligent-ui.pptx')
  assert(pptxRes.status === 200, `Marp PPTX returned HTTP ${pptxRes.status}`)
  assert(pptxRes.body.length > 10_000, `Marp PPTX too small: ${pptxRes.body.length} bytes`)
  assert(
    pptxRes.body[0] === 0x50 && pptxRes.body[1] === 0x4b && pptxRes.body[2] === 0x03 && pptxRes.body[3] === 0x04,
    'Marp PPTX missing PK ZIP header (50 4B 03 04)'
  )
  console.log(`[verify:dist] OK Marp PPTX -> ${pptxRes.body.length} bytes (valid OOXML/ZIP)`)

  const spaRes = await request(base + '/slidev/12')
  assert(spaRes.status === 200, `Slidev SPA fallback (/slidev/12) returned HTTP ${spaRes.status}`)
  assert(spaRes.body.toString('utf8').includes('/slidev/'), 'Slidev SPA fallback did not serve Slidev index.html')
  console.log(`[verify:dist] OK Slidev SPA fallback (/slidev/12) -> HTTP 200`)

  const travRes = await request(base + '/../../etc/passwd')
  assert(travRes.status === 403 || travRes.status === 404, `Path traversal returned unexpected HTTP ${travRes.status}`)
  console.log(`[verify:dist] OK Path traversal blocked (HTTP ${travRes.status})`)
  console.log('[verify:dist] ALL CHECKS PASSED')
} finally {
  server.close()
}
