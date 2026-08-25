# PRD — SuratMenyurat

## 1. Ringkasan

**Produk:** SuratMenyurat — aplikasi administrasi surat-menyurat antar desa berbasis web.
**Masalah:** Perangkat desa masih membuat surat manual (Word/WhatsApp), menyebabkan nomor surat kacau, format tidak konsisten, arsip sulit dilacak, dan surat antar desa lambat.
**Solusi:** Platform satu tempat untuk membuat surat resmi, menomori otomatis, mengirim antar desa, dan mengekspor PDF siap cetak A4.

## 2. Tujuan & Metrik Keberhasilan

| Tujuan | Metrik |
|--------|--------|
| Mempercepat pembuatan surat | < 5 menit dari draf ke PDF siap cetak |
| Penomoran konsisten | 0 duplikasi nomor surat per tahun |
| Adopsi lintas desa | Desa tujuan menerima surat di dashboard tanpa media lain |

## 3. Persona

1. **Kepala Desa / Sekretaris** — penulis & penanda tangan surat keluar; butuh cepat dan sesuai tata naskah.
2. **Staf Administrasi** — operator harian; butuh pencarian arsip cepat dan pengelolaan status.

## 4. Ruang Lingkup

### In-Scope (MVP — telah dibangun)
- Landing page (glassmorphism, dark mode, animasi Framer Motion, background Three.js).
- Autentikasi: register/login dengan Supabase Auth (bcrypt server-side) + fallback demo lokal.
- Registrasi desa saat pendaftaran akun.
- Dashboard: statistik, daftar surat terbaru.
- Arsip surat: tab Surat Keluar/Masuk, pencarian, aksi lihat/hapus.
- Buat surat: jenis surat, desa tujuan, perihal, isi multi-paragraf, lampiran, tembusan, penanda tangan, tanggal.
- Nomor surat otomatis format `001/JENIS-KODE/TAHUN`.
- Detail surat: pratinjau dokumen A4, **unduh PDF**, **cetak langsung**, ubah status (draft → dikirim → diterima → diproses → selesai).
- Profil desa sebagai sumber data kop surat.
- Mode gelap/terang dengan preferensi tersimpan.

### Out-of-Scope (masa depan)
- Unggah tanda tangan digital/stempel gambar.
- Notifikasi email/realtime.
- Logbook disposisi internal.
- Multi-level persetujuan surat.

## 5. Persyaratan Fungsional

| ID | Persyaratan | Status |
|----|-------------|--------|
| F-01 | Pengguna dapat mendaftar akun + desa | ✅ |
| F-02 | Login/logout dengan sesi aman | ✅ |
| F-03 | Membuat surat keluar lengkap | ✅ |
| F-04 | Nomor surat otomatis unik per tahun | ✅ |
| F-05 | Pratinjau dokumen A4 sebelum cetak | ✅ |
| F-06 | Ekspor PDF siap cetak (jsPDF) | ✅ |
| F-07 | Cetak langsung dari browser | ✅ |
| F-08 | Arsip surat masuk & keluar + pencarian | ✅ |
| F-09 | Pelacakan status surat | ✅ |
| F-10 | Kop surat dari profil desa | ✅ |
| F-11 | Dark/light mode | ✅ |

## 6. Persyaratan Non-Fungsional

- **Responsif:** wajib rapi pada 320 / 360 / 375 / 390 / 414 / 430 / 768 / 1024 / 1920 px — terverifikasi otomatis tanpa overflow horizontal.
- **Aksesibilitas:** kontras ≥ 4.5:1, focus-visible, label form, `prefers-reduced-motion` dihormati, ikon dekoratif `aria-hidden`.
- **Performa:** code-splitting per route; Three.js & PDF engine dimuat lazy.
- **Keamanan:** RLS Supabase per desa; password hashing bcrypt (GoTrue).

## 7. Kriteria Penerimaan MVP

1. Register → login → dashboard tampil tanpa error konsol.
2. Buat surat → nomor tergenerate otomatis → muncul di arsip.
3. Buka detail → unduh PDF → file A4 valid dengan kop surat lengkap.
4. Semua halaman lolos tes responsive 9 ukuran layar.
