const LS_KEY_USERS = 'sm_mock_users'
const LS_KEY_SESSION = 'sm_mock_session'
const LS_KEY_DESA = 'sm_mock_desa'
const LS_KEY_SURAT = 'sm_mock_surat'

export const DEMO_CREDENTIALS = {
  email: 'demo@desa.id',
  password: 'demo12345',
}

const delay = (ms = 50) => new Promise((r) => setTimeout(r, 50))

const seedDesa = [
  {
    id: 'd1',
    nama_desa: 'Desa Sukamaju',
    kecamatan: 'Cisarua',
    kabupaten: 'Kabupaten Bandung Barat',
    provinsi: 'Jawa Barat',
    alamat_lengkap: 'Jl. Raya Cipanas No. 12, Sukamaju',
    kode_pos: '40551',
    telepon: '(022) 2781234',
    email: 'sukamaju@desa.id',
  },
  {
    id: 'd2',
    nama_desa: 'Desa Mekarsari',
    kecamatan: 'Cisarua',
    kabupaten: 'Kabupaten Bandung Barat',
    provinsi: 'Jawa Barat',
    alamat_lengkap: 'Jl. Puncak Raya No. 45, Mekarsari',
    kode_pos: '40552',
    telepon: '(022) 2785678',
    email: 'mekarsari@desa.id',
  },
  {
    id: 'd3',
    nama_desa: 'Desa Harapan Jaya',
    kecamatan: 'Lembang',
    kabupaten: 'Kabupaten Bandung Barat',
    provinsi: 'Jawa Barat',
    alamat_lengkap: 'Jl. Tangkuban Perahu No. 7, Harapan Jaya',
    kode_pos: '40391',
    telepon: '(022) 2789012',
    email: 'harapanjaya@desa.id',
  },
]

const seedUser = {
  id: 'u-demo',
  email: DEMO_CREDENTIALS.email,
  password_hash: `mock:${DEMO_CREDENTIALS.password}`,
  nama_lengkap: 'Budi Santoso',
  jabatan: 'Kepala Desa',
  nip: '19820312 200905 1 003',
  desa_id: 'd1',
  role: 'admin',
}

const seedSurat = [
  {
    id: 's-demo-1',
    nomor_surat: '001/UN-SM/2026',
    klasifikasi: 'Undangan',
    jenis_surat: 'Undangan',
    perihal: 'Undangan Musyawarah Antar Desa',
    isi: 'Dengan hormat,\n\nSehubungan dengan rencana pembangunan jalur wisata antar desa, kami mengundang Pemerintah Desa Mekarsari untuk menghadiri musyawarah yang akan diselenggarakan pada:\n\nHari : Sabtu\nTanggal : 29 Agustus 2026\nWaktu : 09.00 WIB s.d. selesai\nTempat : Balai Desa Sukamaju\n\nDemikian undangan ini kami sampaikan. Atas perhatian dan kehadiran Bapak/Ibu, kami ucapkan terima kasih.',
    penerima_nama: 'Pemerintah Desa Mekarsari',
    penerima_desa_id: 'd2',
    penerima_jabatan: 'Kepala Desa',
    pengirim_desa_id: 'd1',
    penanda_tangan_nama: 'Budi Santoso',
    penanda_tangan_jabatan: 'Kepala Desa',
    penanda_tangan_nip: '19820312 200905 1 003',
    tembusan: ['Camat Cisarua', 'Arsip Desa'],
    lampiran: 1,
    status: 'dikirim',
    arah: 'keluar',
    tanggal_surat: new Date().toISOString().slice(0, 10),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 's-demo-2',
    nomor_surat: '002/PM-SM/2026',
    klasifikasi: 'Permohonan',
    jenis_surat: 'Permohonan',
    perihal: 'Permohonan Data Potensi Wisata Desa',
    isi: 'Dengan hormat,\n\nDalam rangka penyusunan profil wisata kecamatan, kami memohon kesediaan Pemerintah Desa Harapan Jaya untuk memberikan data potensi wisata yang terdapat di wilayah desa tersebut.\n\nAdapun data yang kami butuhkan meliputi jumlah objek wisata, fasilitas pendukung, serta estimasi kunjungan wisatawan tahun berjalan.\n\nAtas perhatian dan kerja samanya, kami ucapkan terima kasih.',
    penerima_nama: 'Pemerintah Desa Harapan Jaya',
    penerima_desa_id: 'd3',
    penerima_jabatan: 'Sekretaris Desa',
    pengirim_desa_id: 'd1',
    penanda_tangan_nama: 'Budi Santoso',
    penanda_tangan_jabatan: 'Kepala Desa',
    penanda_tangan_nip: '19820312 200905 1 003',
    tembusan: [],
    lampiran: 0,
    status: 'draft',
    arah: 'keluar',
    tanggal_surat: new Date().toISOString().slice(0, 10),
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
]

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function ensureSeed() {
  if (!read(LS_KEY_DESA, null)) write(LS_KEY_DESA, seedDesa)
  if (!read(LS_KEY_SURAT, null)) write(LS_KEY_SURAT, seedSurat)
  const users = read(LS_KEY_USERS, null)
  if (!users) {
    write(LS_KEY_USERS, [seedUser])
  } else if (!users.some((u) => u.email === DEMO_CREDENTIALS.email)) {
    users.push(seedUser)
    write(LS_KEY_USERS, users)
  }
}

ensureSeed()

export const mockAuth = {
  async getSession() {
    await delay(120)
    return read(LS_KEY_SESSION, null)
  },

  async getUserProfile(session) {
    if (!session) return null
    const users = read(LS_KEY_USERS, [])
    const user = users.find((u) => u.id === session.userId)
    if (!user) return null
    const { password_hash, ...profile } = user
    return profile
  },

  async signIn({ email, password }) {
    await delay()
    const users = read(LS_KEY_USERS, [])
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (!user || user.password_hash !== `mock:${password}`) {
      throw new Error('Email atau kata sandi salah.')
    }
    const session = { userId: user.id, email: user.email }
    write(LS_KEY_SESSION, session)
    const { password_hash, ...profile } = user
    return profile
  },

  async signUp({ email, password, nama_lengkap, jabatan, desa_id }) {
    await delay()
    const users = read(LS_KEY_USERS, [])
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('Email sudah terdaftar. Gunakan email lain.')
    }
    const user = {
      id: crypto.randomUUID(),
      email,
      password_hash: `mock:${password}`,
      nama_lengkap,
      jabatan,
      desa_id,
      role: 'admin',
    }
    users.push(user)
    write(LS_KEY_USERS, users)
    const session = { userId: user.id, email }
    write(LS_KEY_SESSION, session)
    const { password_hash, ...profile } = user
    return profile
  },

  async signOut() {
    await delay(150)
    localStorage.removeItem(LS_KEY_SESSION)
  },
}

export const mockDb = {
  async listDesa() {
    await delay(200)
    return read(LS_KEY_DESA, seedDesa)
  },

  async createDesa(payload) {
    await delay()
    const list = read(LS_KEY_DESA, [])
    const desa = { id: crypto.randomUUID(), ...payload }
    list.push(desa)
    write(LS_KEY_DESA, list)
    return desa
  },

  async updateDesa(id, patch) {
    await delay(220)
    const list = read(LS_KEY_DESA, [])
    const idx = list.findIndex((d) => d.id === id)
    if (idx === -1) throw new Error('Desa tidak ditemukan.')
    list[idx] = { ...list[idx], ...patch }
    write(LS_KEY_DESA, list)
    return list[idx]
  },

  async listSurat() {
    await delay(250)
    return read(LS_KEY_SURAT, [])
  },

  async getSurat(id) {
    await delay(180)
    return read(LS_KEY_SURAT, []).find((s) => s.id === id) ?? null
  },

  async createSurat(payload) {
    await delay()
    const list = read(LS_KEY_SURAT, [])
    const surat = {
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ...payload,
    }
    list.unshift(surat)
    write(LS_KEY_SURAT, list)
    return surat
  },

  async updateSurat(id, patch) {
    await delay(220)
    const list = read(LS_KEY_SURAT, [])
    const idx = list.findIndex((s) => s.id === id)
    if (idx === -1) throw new Error('Surat tidak ditemukan.')
    list[idx] = { ...list[idx], ...patch, updated_at: new Date().toISOString() }
    write(LS_KEY_SURAT, list)
    return list[idx]
  },

  async deleteSurat(id) {
    await delay(220)
    write(
      LS_KEY_SURAT,
      read(LS_KEY_SURAT, []).filter((s) => s.id !== id),
    )
  },
}
