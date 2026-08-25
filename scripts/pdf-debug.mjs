import puppeteer from 'puppeteer-core'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
page.on('console', (m) => console.log('CONSOLE', m.type(), m.text().slice(0, 300)))
page.on('pageerror', (e) => console.log('PAGEERROR', String(e).slice(0, 300)))

await page.setViewport({ width: 1280, height: 900 })
await page.goto('http://localhost:5173/login', { waitUntil: 'networkidle0' })

const lsBefore = await page.evaluate(() => ({
  desa: localStorage.getItem('sm_mock_desa')?.slice(0, 60),
  surat: localStorage.getItem('sm_mock_surat')?.slice(0, 60),
  users: localStorage.getItem('sm_mock_users')?.slice(0, 60),
  session: localStorage.getItem('sm_mock_session'),
}))
console.log('LS BEFORE:', JSON.stringify(lsBefore))

await page.evaluate(() => {
  const users = JSON.parse(localStorage.getItem('sm_mock_users') ?? '[]')
  if (!users.some((u) => u.email === 'demo@desa.id')) {
    users.push({ id: 'u-demo', email: 'demo@desa.id', password_hash: 'mock:demo12345', nama_lengkap: 'Budi Santoso', jabatan: 'Kepala Desa', desa_id: 'd1', role: 'admin' })
    localStorage.setItem('sm_mock_users', JSON.stringify(users))
  }
  localStorage.setItem('sm_mock_session', JSON.stringify({ userId: 'u-demo', email: 'demo@desa.id' }))
})

await page.goto('http://localhost:5173/app/surat/s-demo-1', { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 2500))

console.log('URL:', page.url())
const info = await page.evaluate(() => ({
  hasLetterDoc: !!document.querySelector('#letter-document'),
  bodyText: document.body.innerText.slice(0, 400),
}))
console.log(JSON.stringify(info, null, 2))
await page.screenshot({ path: 'shots/pdf-debug.png', fullPage: true })
await browser.close()
