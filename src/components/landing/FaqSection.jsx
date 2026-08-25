import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { StaggerContainer, StaggerItem } from '../ui/Reveal'

const faqs = [
  {
    q: 'Apakah surat yang dibuat sesuai format resmi pemerintah?',
    a: 'Ya. Template surat mengikuti tata naskah dinas umum: kop desa lengkap, nomor dan klasifikasi surat, hal, isi, penutup, serta area nama dan jabatan penanda tangan. Hasil PDF berukuran A4 siap cetak.',
  },
  {
    q: 'Bagaimana cara nomor surat otomatis bekerja?',
    a: 'Sistem menghitung urutan surat per tahun secara otomatis dan membentuk nomor dengan format 001/JENIS-KODE/TAHUN. Nomor tidak akan duplikat karena dibuat saat surat disimpan.',
  },
  {
    q: 'Apakah desa lain bisa langsung menerima surat saya?',
    a: 'Bisa. Pilih desa tujuan saat membuat surat, maka surat langsung muncul di menu "Surat Masuk" dashboard desa tersebut lengkap dengan status terkirim, diterima, diproses, hingga selesai.',
  },
  {
    q: 'Apakah data desa aman?',
    a: 'Aplikasi menggunakan Supabase Auth dengan hashing bcrypt dan Row Level Security (RLS) sehingga setiap desa hanya dapat mengakses data miliknya sendiri.',
  },
  {
    q: 'Apakah bisa digunakan tanpa koneksi internet?',
    a: 'Aplikasi membutuhkan internet untuk sinkronisasi antar desa. Namun surat yang sudah tersimpan tetap dapat dilihat dan dicetak dari riwayat arsip.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section-pad scroll-mt-24">
      <div className="container-page">
        <StaggerContainer className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <StaggerItem>
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary sm:text-sm">
              FAQ
            </span>
          </StaggerItem>
          <StaggerItem>
            <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Pertanyaan yang Sering Diajukan
            </h2>
          </StaggerItem>
        </StaggerContainer>

        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div key={faq.q} className={`glass overflow-hidden rounded-2xl transition-shadow duration-300 ${isOpen ? 'shadow-glass' : ''}`}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="text-sm font-bold text-foreground sm:text-base">{faq.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground"
                  >
                    <ChevronDown size={16} aria-hidden="true" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:text-[15px]">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
