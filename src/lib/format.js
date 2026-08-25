export const MONTH_ROMAWI = [
  'I', 'II', 'III', 'IV', 'V', 'VI',
  'VII', 'VIII', 'IX', 'X', 'XI', 'XII',
]

export const BULAN_INDONESIA = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

export function formatTanggal(iso) {
  if (!iso) return '-'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '-'
  return `${d.getDate()} ${BULAN_INDONESIA[d.getMonth()]} ${d.getFullYear()}`
}

export function formatTanggalWaktu(iso) {
  if (!iso) return '-'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '-'
  const jam = String(d.getHours()).padStart(2, '0')
  const menit = String(d.getMinutes()).padStart(2, '0')
  return `${formatTanggal(iso)} • ${jam}.${menit}`
}

export function generateNomorSurat({ kodeKlasifikasi = 'UM', tahun, urut }) {
  const y = tahun ?? new Date().getFullYear()
  const n = String(urut).padStart(3, '0')
  return `${n}/${kodeKlasifikasi}-SM/${y}`
}

export function nextUrutFromList(suratList) {
  const year = new Date().getFullYear()
  const maxUrut = suratList.reduce((max, s) => {
    if (!s.nomor_surat) return max
    const m = s.nomor_surat.match(/^(\d+)\//)
    if (!m) return max
    if (!s.nomor_surat.includes(`/${year}`)) return max
    return Math.max(max, parseInt(m[1], 10))
  }, 0)
  return maxUrut + 1
}

export const STATUS_META = {
  draft: { label: 'Draft', tone: 'muted' },
  dikirim: { label: 'Dikirim', tone: 'info' },
  diterima: { label: 'Diterima', tone: 'success' },
  diproses: { label: 'Diproses', tone: 'warning' },
  selesai: { label: 'Selesai', tone: 'success' },
}

export const JENIS_SURAT = [
  'Undangan',
  'Permohonan',
  'Pemberitahuan',
  'Edaran',
  'Laporan',
  'Balasan',
  'Umum',
]

export const KLASIFIKASI_KODE = {
  Undangan: 'UN',
  Permohonan: 'PM',
  Pemberitahuan: 'PB',
  Edaran: 'ED',
  Laporan: 'LP',
  Balasan: 'BL',
  Umum: 'UM',
}
