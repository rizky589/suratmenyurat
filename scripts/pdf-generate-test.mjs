import puppeteer from 'puppeteer-core'
import { mkdirSync, statSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = 'http://localhost:5173'
const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'test-downloads')
mkdirSync(OUT_DIR, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})

const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 900 })
await page.goto(BASE + '/login', { waitUntil: 'networkidle0' })

await page.evaluate(() => {
  const users = JSON.parse(localStorage.getItem('sm_mock_users') ?? '[]')
  if (!users.some((u) => u.email === 'demo@desa.id')) {
    users.push({ id: 'u-demo', email: 'demo@desa.id', password_hash: 'mock:demo12345', nama_lengkap: 'Budi Santoso', jabatan: 'Kepala Desa', desa_id: 'd1', role: 'admin' })
    localStorage.setItem('sm_mock_users', JSON.stringify(users))
  }
  localStorage.setItem('sm_mock_session', JSON.stringify({ userId: 'u-demo', email: 'demo@desa.id' }))
})

const filesBefore = readdirSync(OUT_DIR)

const cdp = await page.createCDPSession()
await cdp.send('Browser.setDownloadBehavior', {
  behavior: 'allow',
  downloadPath: OUT_DIR,
  eventsEnabled: true,
})

await page.goto(BASE + '/app/surat/s-demo-1', { waitUntil: 'networkidle0' })
await page.waitForSelector('#letter-document', { timeout: 20000 })
await new Promise((r) => setTimeout(r, 1200))

console.log('Klik tombol Unduh PDF…')
await page.evaluate(() => {
  const btn = [...document.querySelectorAll('button')].find((b) => b.textContent.includes('Unduh PDF'))
  if (!btn) throw new Error('Tombol Unduh PDF tidak ditemukan')
  btn.click()
})

let ok = false
for (let i = 0; i < 40; i++) {
  await new Promise((r) => setTimeout(r, 1000))
  const files = readdirSync(OUT_DIR).filter((f) => !filesBefore.includes(f))
  if (files.length > 0 && files.every((f) => !f.endsWith('.crdownload'))) {
    const filePath = join(OUT_DIR, files[0])
    const size = statSync(filePath).size
    console.log(`PDF BERHASIL DIBUAT: ${files[0]} (${(size / 1024).toFixed(1)} KB)`)
    console.log(`Lokasi: ${filePath}`)
    ok = true
    break
  }
}

await browser.close()
console.log(ok ? 'TES GENERATE PDF: LULUS' : 'TES GENERATE PDF: GAGAL (timeout)')
process.exit(ok ? 0 : 1)
