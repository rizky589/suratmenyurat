import { FilePlus2, Hash, Printer, Send, Inbox, ShieldCheck } from 'lucide-react'
import { StaggerContainer, StaggerItem } from '../ui/Reveal'
import GlassCard from '../ui/GlassCard'

const features = [
  {
    icon: FilePlus2,
    title: 'Pembuatan Surat Instan',
    desc: 'Form terpandu dengan template surat resmi — undangan, permohonan, pemberitahuan, dan lainnya. Isi data, selesai.',
    tone: 'text-primary bg-primary/15',
  },
  {
    icon: Hash,
    title: 'Nomor Surat Otomatis',
    desc: 'Penomoran surat mengikuti format resmi (001/UN-SM/2026) tanpa duplikat. Tidak perlu mencatat manual lagi.',
    tone: 'text-accent bg-accent/15',
  },
  {
    icon: Printer,
    title: 'Ekspor PDF Siap Cetak',
    desc: 'Satu klik untuk menghasilkan PDF A4 lengkap dengan kop desa, nomor, isi, dan area tanda tangan resmi.',
    tone: 'text-emerald-500 bg-emerald-500/15',
  },
  {
    icon: Send,
    title: 'Kirim Antar Desa',
    desc: 'Surat langsung terkirim ke dashboard desa tujuan. Status pengiriman terpantau real-time.',
    tone: 'text-primary bg-primary/15',
  },
  {
    icon: Inbox,
    title: 'Arsip Surat Masuk & Keluar',
    desc: 'Semua riwayat korespondensi tersimpan rapi. Cari cepat berdasarkan nomor, perihal, atau tanggal.',
    tone: 'text-amber-500 bg-amber-500/15',
  },
  {
    icon: ShieldCheck,
    title: 'Aman & Terpercaya',
    desc: 'Autentikasi bcrypt via Supabase dan keamanan tingkat baris (RLS). Data desa Anda hanya milik Anda.',
    tone: 'text-emerald-500 bg-emerald-500/15',
  },
]

export default function Features() {
  return (
    <section id="fitur" className="section-pad !pt-4 sm:!pt-8 lg:!pt-12 relative scroll-mt-24">
      <div className="container-page">
        <StaggerContainer className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <StaggerItem>
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary sm:text-sm">
              Fitur Unggulan
            </span>
          </StaggerItem>
          <StaggerItem>
            <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Semua Kebutuhan Surat Desa, Satu Aplikasi
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Dirancang khusus untuk perangkat desa — sederhana dipakai, profesional hasilnya.
            </p>
          </StaggerItem>
        </StaggerContainer>

        <StaggerContainer
          stagger={0.09}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 lg:gap-6"
        >
          {features.map((f) => (
            <StaggerItem key={f.title}>
              <GlassCard interactive className="h-full p-6 sm:p-7">
                <div className={`mb-5 inline-grid h-12 w-12 place-items-center rounded-xl ${f.tone}`}>
                  <f.icon size={22} strokeWidth={2} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
