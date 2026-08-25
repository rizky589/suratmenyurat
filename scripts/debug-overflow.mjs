import puppeteer from 'puppeteer-core'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
await page.setViewport({ width: 320, height: 700 })
await page.goto('http://localhost:5173/login', { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 1200))

const wide = await page.evaluate(() => {
  const vw = document.documentElement.clientWidth
  const bad = []
  document.querySelectorAll('*').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.width > vw || r.right > vw + 1 || r.left < -1) {
      bad.push(`${el.tagName}.${String(el.className).slice(0, 80)} w=${Math.round(r.width)} left=${Math.round(r.left)} right=${Math.round(r.right)}`)
    }
  })
  return { vw, scrollW: document.documentElement.scrollWidth, bad: bad.slice(0, 12) }
})

console.log(JSON.stringify(wide, null, 2))
await browser.close()
