import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = 'http://localhost:5173'
const OUT = 'shots'
mkdirSync(OUT, { recursive: true })

const WIDTHS = [320, 360, 375, 390, 414, 430, 768, 1024, 1920]
const errors = []

const desaSeed = [
  { id: 'd1', nama_desa: 'Desa Sukamaju', kecamatan: 'Cisarua', kabupaten: 'Kabupaten Bandung Barat', provinsi: 'Jawa Barat', alamat_lengkap: 'Jl. Raya Cipanas No. 12, Sukamaju', kode_pos: '40551', telepon: '(022) 2781234', email: 'sukamaju@desa.id' },
  { id: 'd2', nama_desa: 'Desa Mekarsari', kecamatan: 'Cisarua', kabupaten: 'Kabupaten Bandung Barat', provinsi: 'Jawa Barat', alamat_lengkap: 'Jl. Puncak Raya No. 45, Mekarsari', kode_pos: '40552', telepon: '(022) 2785678', email: 'mekarsari@desa.id' },
]

const suratSeed = [
  {
    id: 's1', nomor_surat: '001/UN-SM/2026', klasifikasi: 'Undangan', jenis_surat: 'Undangan',
    perihal: 'Undangan Musyawarah Antar Desa',
    isi: 'Dengan hormat,\n\nSehubungan dengan rencana pembangunan jalur wisata antar desa, kami mengundang perangkat Desa Mekarsari untuk menghadiri musyawarah yang akan diselenggarakan pada hari Sabat tanggal 29 Agustus 2026 di Balai Desa Sukamaju.\n\nDemikian undangan ini kami sampaikan. Atas perhatian dan kehadiran Bapak/Ibu, kami ucapkan terima kasih.',
    penerima_nama: 'Pemerintah Desa Mekarsari', penerima_desa_id: 'd2', penerima_jabatan: 'Kepala Desa',
    pengirim_desa_id: 'd1', penanda_tangan_nama: 'Budi Santoso', penanda_tangan_jabatan: 'Kepala Desa',
    tembusan: ['Camat Cisarua'], lampiran: 1, status: 'dikirim', arah: 'keluar',
    tanggal_surat: '2026-08-20', created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
  },
]

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})

async function checkPage(page, name, path, w) {
  page.on('pageerror', (err) => errors.push(`[${name} ${w}px] pageerror: ${String(err).slice(0, 160)}`))
  await page.goto(BASE + path, { waitUntil: 'networkidle0', timeout: 45000 })
  await new Promise((r) => setTimeout(r, 1300))
  await page.screenshot({ path: `${OUT}/${name}-${w}.png`, fullPage: true })
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  if (overflow > 1) errors.push(`[${name} ${w}px] HORIZONTAL OVERFLOW: ${overflow}px`)
}

for (const w of WIDTHS) {
  const page = await browser.newPage()
  await page.setViewport({ width: w, height: Math.round(w * 2) })
  await page.goto(BASE + '/login', { waitUntil: 'networkidle0' })
  await page.evaluate(([desaSeed, suratSeed]) => {
    localStorage.clear()
    localStorage.setItem('sm_mock_desa', JSON.stringify(desaSeed))
    localStorage.setItem('sm_mock_surat', JSON.stringify(suratSeed))
    localStorage.setItem('sm_mock_users', JSON.stringify([
      { id: 'u1', email: 'demo@surat.id', password_hash: 'mock:demopass123', nama_lengkap: 'Budi Santoso', jabatan: 'Kepala Desa', desa_id: 'd1', role: 'admin' },
    ]))
    localStorage.setItem('sm_mock_session', JSON.stringify({ userId: 'u1', email: 'demo@surat.id' }))
  }, [desaSeed, suratSeed])

  await checkPage(page, 'dash-home', '/app', w)
  await checkPage(page, 'dash-keluar', '/app/surat-keluar', w)
  await checkPage(page, 'dash-masuk', '/app/surat-masuk', w)
  await checkPage(page, 'dash-form', '/app/surat/baru', w)
  await checkPage(page, 'dash-template', '/app/template', w)
  await checkPage(page, 'dash-desa', '/app/desa', w)
  await checkPage(page, 'dash-arsip', '/app/arsip', w)
  await checkPage(page, 'dash-detail', '/app/surat/s-demo-1', w)
  await checkPage(page, 'dash-pengaturan', '/app/pengaturan', w)
  await page.close()
}

await browser.close()
console.log(errors.length ? errors.join('\n') : 'DASHBOARD ALL CLEAN')
