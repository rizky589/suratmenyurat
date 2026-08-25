# Tech Stack — SuratMenyurat

## Frontend

| Teknologi | Versi | Peran |
|-----------|-------|-------|
| React | 18.3 | Library UI |
| Vite | 5.4 | Build tool & dev server (ESM, HMR) |
| React Router DOM | 6.26 | Routing SPA (`/`, `/login`, `/register`, `/app/*`) |
| Tailwind CSS | 3.4 | Styling utility-first + design tokens CSS variables |
| Framer Motion | 11.3 | Animasi: `whileInView`, `AnimatePresence`, `staggerChildren`, `whileHover/whileTap` |
| Three.js | 0.167 | Background partikel interaktif di hero landing (lazy-loaded) |
| Lucide React | 0.427 | Seluruh ikon (SVG, tanpa emoji) |
| Radix UI | Dialog, Dropdown Menu, Select, Switch, Tabs, Toast, Label, Slot | Primitif aksesibel |
| Lottie React | 2.4 | Animasi loading (JSON custom) |

## PDF Engine

| Paket | Peran |
|-------|-------|
| `html2canvas-pro` | Render node dokumen surat A4 → canvas (dukungan warna modern) |
| `jspdf` | Canvas → file PDF A4 multi-halaman |
| iframe print | Cetak langsung via `window.print()` pada iframe terisolasi |

## Backend (BaaS)

| Layanan | Peran |
|---------|-------|
| Supabase Database (PostgreSQL) | Tabel `desa`, `profiles`, `surat` + enum `surat_status` |
| Supabase Auth (GoTrue) | Email+password, hashing bcrypt server-side |
| Row Level Security | Isolasi data antar desa (lihat `supabase/schema.sql`) |

## Mode Demo

Tanpa file `.env`, aplikasi berjalan **otomatis dalam mode demo**:
- Data disimpan di `localStorage` (mock API dengan interface identik).
- Akun demo bawaan: `demo@desa.id` / `demo12345`.
- Kode aplikasi tidak berubah — cukup isi `.env` untuk aktifkan Supabase.

## Tooling

- ESLint (config Vite React) — `npm run lint`
- Puppeteer Core + Chrome sistem — skrip uji:
  - `scripts/responsive-test.mjs` — screenshot + deteksi overflow 9 ukuran layar
  - `scripts/dashboard-test.mjs` — uji semua halaman dashboard
  - `scripts/pdf-generate-test.mjs` — uji end-to-end unduh PDF

## Struktur Proyek

```
suratmenyurat/
├── index.html                  # Entry HTML + font Plus Jakarta Sans
├── supabase/schema.sql         # DDL lengkap + RLS + trigger
├── scripts/                    # Skrip pengujian otomatis
├── design-system/suratmenyurat/# MASTER.md design system (ui-ux-pro-max)
└── src/
    ├── main.jsx                # Bootstrap + providers
    ├── App.jsx                 # Routing lazy-loaded per halaman
    ├── index.css               # Token tema light/dark + utilitas .glass
    ├── assets/lottie/
    ├── components/
    │   ├── auth/AuthLayout.jsx
    │   ├── dashboard/          # Sidebar, Header, ProtectedRoute
    │   ├── landing/            # Navbar, Hero, ThreeBackground, Features, HowItWorks, FaqSection, CTASection, Footer
    │   ├── letter/LetterDocument.jsx  # Template dokumen A4 resmi
    │   └── ui/                 # Button, GlassCard, Form, Select, Badge, Dialog, Reveal
    ├── context/                # ThemeContext, AuthContext, ToastContext
    ├── lib/                    # supabase.js, api.js (facade), mockApi.js, pdfGenerator.js, format.js
    └── pages/
        ├── LandingPage / LoginPage / RegisterPage
        └── app/                # DashboardLayout, DashboardHome, SuratList, SuratForm, SuratDetail, ProfilDesa
```

## Desain Token Utama

| Token | Light | Dark |
|-------|-------|------|
| Primary | `#2563EB` | `#2563EB` |
| Accent/CTA | `#EA580C` | `#EA580C` |
| Background | `#F8FAFC` | `#0B1220` |
| Card | `#FFFFFF` | `#111B2E` |
| Font | Plus Jakarta Sans (400–800) | sama |

Glassmorphism: `backdrop-blur(16–24px) saturate(160–180%)`, border `rgba(255,255,255,.12)` (dark) / putih 0.65 alpha (light), inner-glow atas.
