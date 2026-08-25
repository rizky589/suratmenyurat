import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, FileText } from 'lucide-react'
import { StaggerContainer, StaggerItem } from '../../components/ui/Reveal'
import GlassCard from '../../components/ui/GlassCard'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { TEMPLATES } from '../../lib/templates'

const jenisList = Object.entries(TEMPLATES)

export default function TemplateSurat() {
  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <h2 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
          Pilih template, isi datanya, selesai
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Setiap template sudah mengikuti kaidah surat dinas — struktur pembuka, isi, dan penutup.
          Nomor surat tetap dibuat otomatis saat Anda menekan Generate Surat.
        </p>
      </div>

      <StaggerContainer stagger={0.07} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {jenisList.map(([jenis, t]) => (
          <StaggerItem key={jenis}>
            <GlassCard interactive className="flex h-full flex-col p-5 sm:p-6">
              <div className="mb-4 flex items-start justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/12 text-primary">
                  <FileText size={20} aria-hidden="true" />
                </span>
                <Badge tone="info">Kode {t.kode}</Badge>
              </div>
              <h3 className="text-lg font-bold text-foreground">{jenis}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{t.ringkasan}</p>
              <p className="mt-3 line-clamp-3 whitespace-pre-line rounded-lg bg-muted/60 px-3 py-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
                {t.pembuka.split('\n').slice(0, 3).join('\n')}
              </p>
              <Button asChild variant="outline" size="sm" className="mt-4 w-full">
                <Link to={`/app/surat/baru?jenis=${encodeURIComponent(jenis)}`}>
                  Gunakan Template <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </Button>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="pb-4 text-center text-xs text-muted-foreground"
      >
        Tips: teks di dalam kurung siku [seperti ini] tinggal Anda ganti di form Buat Surat.
      </motion.p>
    </div>
  )
}
