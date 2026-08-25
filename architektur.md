# Arsitektur — SuratMenyurat

## Gambaran Umum

```
┌─────────────────────────────────────────────────────────────┐
│                        BROWSER (SPA)                         │
│                                                              │
│  ┌─────────────┐   ┌──────────────┐   ┌──────────────────┐  │
│  │  Landing /   │   │    Auth      │   │    Dashboard     │  │
│  │  Three.js BG │   │ Login/Reg    │   │ Surat CRUD + PDF │  │
│  └──────┬──────┘   └──────┬───────┘   └────────┬─────────┘  │
│         └────────────┬────┴────────────────────┘            │
│               React Router (lazy per route)                  │
│                      │                                       │
│              Context Providers                               │
│   ThemeContext │ AuthContext │ ToastContext                  │
│                      │                                       │
│              lib/api.js (facade)                             │
│           ┌──────────┴──────────┐                            │
│           ▼                     ▼                            │
│   lib/mockApi.js          lib/supabase.js                    │
│   (localStorage,          (@supabase/supabase-js             │
│    mode demo)              auth + postgrest)                 │
└──────────────────────────┬───────────────────────────────────┘
                           │ HTTPS (hanya jika .env diisi)
                           ▼
              ┌─────────────────────────┐
              │      SUPABASE CLOUD     │
              │  Auth (bcrypt GoTrue)   │
              │  PostgreSQL + RLS       │
              │  ├ desa                 │
              │  ├ profiles             │
              │  └ surat                │
              └─────────────────────────┘
```

## Pola Kunci

### 1. Facade API (`src/lib/api.js`)
Seluruh komponen hanya memanggil `api.*`. Di dalamnya ada percabangan `DEMO_MODE = !isSupabaseConfigured`:
- **Demo:** delegasi ke `mockApi.js` (localStorage) — memungkinkan app berjalan tanpa backend.
- **Produksi:** query Supabase. Tidak ada satu pun import Supabase langsung di komponen.

### 2. Dokumen Surat sebagai Komponen (`LetterDocument.jsx`)
- Render DOM dengan **inline styles + warna hex** (tanpa CSS variables) agar hasil capture html2canvas deterministik.
- Rasio `210/297` (A4). Dipakai dua konteks: pratinjau layar & sumber PDF.
- PDF: `html2canvas-pro` (scale 2) → `jsPDF` A4; otomatis multi-halaman bila isi panjang.
- Cetak: node dikloning ke iframe terisolasi + `@page A4`.

### 3. Nomor Surat Deterministik (`lib/format.js`)
`nextUrutFromList()` memindai nomor tahun berjalan → urut+1 → format `{NNN}/{KODE}-SM/{TAHUN}`. Kode klasifikasi dipetakan dari jenis surat (UN, PM, PB, ED, LP, BL, UM).

### 4. Keamanan Data (Supabase)
- Trigger `handle_new_user` membuat baris `profiles` otomatis saat signup.
- RLS: surat keluar terlihat oleh desa pengirim; surat masuk oleh desa penerima.
- Semua kredensial via env `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` (anon key aman untuk client karena RLS).

### 5. Tema (ThemeContext)
Token warna disimpan sebagai CSS variables RGB-triplet (`--color-primary: 37 99 235`) → Tailwind membaca via `rgb(var(--x) / <alpha-value>)`, sehingga seluruh palet mendukung opacity modifier dan pergantian tema instan tanpa reload.

## Alur Data Surat

```
Form SuratForm
  → validate()
  → generateNomorSurat(urut dari list)
  → api.createSurat({arah:'keluar', status:'draft'|'dikirim'})
  → navigate ke /app/surat/:id
SuratDetail
  → LetterDocument(surat, pengirimDesa)
  → [Unduh PDF] downloadLetterPdf(node)
  → [Cetak]     printLetterNode(node)
  → [Status]    api.updateSurat(id,{status})
Desa penerima melihat di tab "Surat Masuk" (arah='masuk')
```

## Strategi Performa

| Teknik | Implementasi |
|--------|--------------|
| Code splitting | `React.lazy` per halaman + `manualChunks` (three, pdf) |
| Lazy heavy deps | ThreeBackground & pdfGenerator di-import dinamis |
| Reduced motion | `prefers-reduced-motion`: animasi dimatikan, Three.js render statis |
| Pause render 3D | `visibilitychange` menghentikan rAF saat tab tersembunyi |
| DPR cap | `setPixelRatio(min(devicePixelRatio, 2))` |

## Keputusan Penting (ADR ringkas)

1. **Mock API lokal** — agar aplikasi dapat didemokan & diuji responsive tanpa akun Supabase; interface sama persis dengan produksi.
2. **Rasterisasi PDF (bukan teks-native)** — menjamin tata letak kop/tabel identik dengan pratinjau di semua printer; konsekuensi: teks tidak selectable.
3. **Radix UI untuk semua kontrol kompleks** — aksesibilitas (focus trap, keyboard nav) gratis, styling bebas dengan Tailwind.
4. **Nomor surat dihitung client-side** — cukup untuk MVP single-admin; untuk multi-staf konkuren, pindahkan ke RPC Postgres (`SELECT ... FOR UPDATE`) di fase berikutnya.
