import { PenLine, Send, Printer } from 'lucide-react'
import { StaggerContainer, StaggerItem } from '../ui/Reveal'

const steps = [
  {
    no: '01',
    icon: PenLine,
    title: 'Buat Surat',
    desc: 'Isi form surat — pilih jenis, tujuan desa, tulis perihal dan isi. Nomor surat terisi otomatis.',
  },
  {
    no: '02',
    icon: Send,
    title: 'Kirim ke Desa Tujuan',
    desc: 'Surat terkirim langsung ke dashboard desa penerima beserta status pelacakannya.',
  },
  {
    no: '03',
    icon: Printer,
    title: 'Unduh PDF & Cetak',
    desc: 'Pratinjau dokumen A4 siap cetak dengan kop surat dan tanda tangan. Unduh atau cetak langsung.',
  },
]

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="section-pad relative scroll-mt-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 -z-10 h-[420px] -translate-y-1/2 bg-mesh opacity-70 blur-2xl"
      />
      <div className="container-page">
        <StaggerContainer className="mx-auto mb-14 max-w-2xl text-center sm:mb-20">
          <StaggerItem>
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
              Cara Kerja
            </span>
          </StaggerItem>
          <StaggerItem>
            <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Tiga Langkah, Surat Terkirim
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-4 text-pretty text-base text-muted-foreground sm:text-lg">
              Dari draf hingga dokumen resmi dalam waktu kurang dari lima menit.
            </p>
          </StaggerItem>
        </StaggerContainer>

        <StaggerContainer stagger={0.16} className="relative grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-14 hidden h-px w-2/3 -translate-x-1/2 border-t-2 border-dashed border-primary/30 md:block"
          />
          {steps.map((s) => (
            <StaggerItem key={s.no}>
              <div className="glass relative flex h-full flex-col items-center rounded-2xl p-6 text-center sm:p-8">
                <div className="relative z-10 mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/30">
                  <s.icon size={26} aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-accent text-xs font-extrabold text-white shadow-md shadow-accent/40">
                    {s.no}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground sm:text-xl">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">{s.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
