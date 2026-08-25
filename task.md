# Task — SuratMenyurat

## Status: MVP SELESAI ✅

### Fase 1 — Fondasi
- [x] Scaffold React 18 + Vite 5
- [x] Install dependencies (Tailwind, Framer Motion, Three.js, Lucide, Radix UI, Lottie, jsPDF, html2canvas-pro, Supabase)
- [x] Design tokens light/dark + utilitas glassmorphism (`src/index.css`)
- [x] Routing lazy-loaded + code splitting vendor (three, pdf)
- [x] Skema database + RLS + trigger (`supabase/schema.sql`)
- [x] Facade API dengan fallback mode demo lokal (`src/lib/api.js`)

### Fase 2 — Landing Page
- [x] Navbar glass sticky + menu mobile animasi
- [x] Hero: gradient mesh, blob, background Three.js partikel interaktif
- [x] Pratinjau aplikasi 3D tilt di hero
- [x] Section Fitur (stagger reveal), Cara Kerja, FAQ accordion, CTA, Footer
- [x] Toggle dark/light mode global

### Fase 3 — Autentikasi
- [x] Register: nama, jabatan, desa terpilih / daftar desa baru
- [x] Login dengan show/hide password + akun demo cepat
- [x] ProtectedRoute + redirect sesuai sesi
- [x] Integrasi Supabase Auth (bcrypt server-side)

### Fase 4 — Dashboard & Surat
- [x] Layout: sidebar desktop + drawer mobile (spring animation)
- [x] Beranda: statistik, surat terbaru, banner mode demo
- [x] Arsip: tab Keluar/Masuk (pill indicator layoutId), pencarian, hapus (dialog konfirmasi)
- [x] Form buat surat: validasi, preview nomor otomatis, simpan draft / kirim
- [x] Detail surat: pratinjau A4, ubah status, unduh PDF ✅ **teruji** (`test-downloads/001-UN-SM-2026.pdf`, 255 KB)
- [x] Cetak langsung via iframe `@page A4`
- [x] Profil desa → sumber kop surat

### Fase 5 — Kualitas
- [x] Tes responsive otomatis 9 ukuran (320→1920): **ALL CLEAN**, nol overflow horizontal, nol error konsol (`shots/`)
- [x] Toast notifikasi (Radix), focus-visible ring, aria-label lengkap
- [x] `prefers-reduced-motion` dihormati; render 3D berhenti saat tab hidden
- [x] Build produksi sukses

---

## Backlog / Fase Berikutnya

### Fase 6 — Penyempurnaan Surat
- [ ] Unggah logo desa untuk kop surat (Supabase Storage)
- [ ] Gambar tanda tangan/stempel pada PDF
- [ ] Template isi surat per jenis (siap-edit, bukan blank)
- [ ] RPC Postgres untuk penomoran konkuren (anti-duplikat multi-staf)

### Fase 7 — Kolaborasi Antar Desa
- [ ] Penerimaan surat realtime (Supabase Realtime subscription)
- [ ] Notifikasi email saat surat diterima
- [ ] Riwayat status per surat (audit trail)

### Fase 8 — Operasional
- [ ] Deploy Vercel/Netlify + env produksi
- [ ] Eksekusi schema.sql di proyek Supabase
- [ ] Lighthouse audit (target ≥ 90 semua kategori)
- [ ] Error monitoring (Sentry) + analitik

## Cara Menjalankan

```bash
npm install
npm run dev        # http://localhost:5173 — mode demo aktif
npm run build      # build produksi ke dist/
```

Login demo: **demo@desa.id** / **demo12345**

Aktifkan Supabase:
```bash
copy .env.example .env    # isi URL & anon key
# jalankan supabase/schema.sql di SQL Editor Supabase
npm run dev
```
