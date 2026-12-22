import fs from 'node:fs'
import path from 'node:path'

const rootDir = process.cwd()
const expDir = path.join(rootDir, 'experiments', 'codex-intelligent-ui')
const resultsPath = path.join(expDir, 'results.json')

function assert(cond, msg) {
  if (!cond) {
    console.error(`[verify:experiment] FAIL: ${msg}`)
    process.exit(1)
  }
}

assert(fs.existsSync(resultsPath), `Missing ${resultsPath}`)
const data = JSON.parse(fs.readFileSync(resultsPath, 'utf8'))

assert(data.meta && typeof data.meta.jobId === 'string' && data.meta.jobId.length > 0, 'meta.jobId must be non-empty')
assert(data.meta.tool === 'cospan -> codex', 'meta.tool must be "cospan -> codex"')
assert(data.formats && typeof data.formats === 'object', 'formats object missing')

const requiredKeys = ['markdown', 'raw_html', 'prebuilt_card_json', 'intelligent_ui']
for (const key of requiredKeys) {
  const entry = data.formats[key]
  assert(entry, `Missing format entry: ${key}`)
  const absRaw = path.join(rootDir, entry.rawPath)
  assert(fs.existsSync(absRaw), `Missing raw artifact for ${key}: ${entry.rawPath}`)
  const raw = fs.readFileSync(absRaw, 'utf8')
  assert(raw.trim().length > 50, `Raw artifact too short for ${key}`)

  const expectedChars = raw.length
  const expectedBytes = Buffer.byteLength(raw, 'utf8')
  const expectedLines = raw.split(/\r?\n/).length
  const expectedApproxTokens = Math.ceil(expectedChars / 4)

  assert(entry.metrics.chars === expectedChars, `${key} chars mismatch: ${entry.metrics.chars} !== ${expectedChars}`)
  assert(entry.metrics.bytes === expectedBytes, `${key} bytes mismatch: ${entry.metrics.bytes} !== ${expectedBytes}`)
  assert(entry.metrics.lines === expectedLines, `${key} lines mismatch: ${entry.metrics.lines} !== ${expectedLines}`)
  assert(entry.metrics.approxTokens === expectedApproxTokens, `${key} approxTokens mismatch`)
}

console.log('[verify:experiment] PASS:', requiredKeys.map((k) => `${k}=${data.formats[k].metrics.chars}c/~${data.formats[k].metrics.approxTokens}tok`).join(', '))
