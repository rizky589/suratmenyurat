import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = 'http://localhost:5173'
const OUT = 'shots'
mkdirSync(OUT, { recursive: true })

const WIDTHS = [320, 360, 375, 390, 414, 430, 768, 1024, 1920]
const PAGES = [
  { path: '/', name: 'landing' },
  { path: '/login', name: 'login' },
]

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})

const errors = []

for (const p of PAGES) {
  for (const w of WIDTHS) {
    const page = await browser.newPage()
    await page.setViewport({ width: w, height: Math.round(w * 2.1) })
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`[${p.name} ${w}px] console.error: ${msg.text().slice(0, 200)}`)
    })
    page.on('pageerror', (err) => errors.push(`[${p.name} ${w}px] pageerror: ${String(err).slice(0, 200)}`))
    await page.goto(BASE + p.path, { waitUntil: 'networkidle0', timeout: 45000 })
    await new Promise((r) => setTimeout(r, 1400))
    await page.screenshot({ path: `${OUT}/${p.name}-${w}.png`, fullPage: true })

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    if (overflow > 1) errors.push(`[${p.name} ${w}px] HORIZONTAL OVERFLOW: ${overflow}px`)

    await page.close()
  }
}

await browser.close()
console.log(errors.length ? errors.join('\n') : 'ALL CLEAN — no console errors, no horizontal overflow')
