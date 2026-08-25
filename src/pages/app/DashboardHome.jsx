import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FilePlus2, FileText, Inbox, CheckCircle2, ArrowRight, ArrowUpRight } from 'lucide-react'
import GlassCard from '../../components/ui/GlassCard'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { StaggerContainer, StaggerItem } from '../../components/ui/Reveal'
import { useAuth } from '../../context/AuthContext'
import { api, DEMO_MODE } from '../../lib/api'
import { STATUS_META } from '../../lib/format'

const stats = [
  { key: 'keluar', label: 'Surat Keluar', icon: FileText, tone: 'text-primary bg-primary/15' },
  { key: 'masuk', label: 'Surat Masuk', icon: Inbox, tone: 'text-accent bg-accent/15' },
  { key: 'draft', label: 'Draft', icon: FilePlus2, tone: 'text-amber-500 bg-amber-500/15' },
  { key: 'selesai', label: 'Selesai', icon: CheckCircle2, tone: 'text-emerald-500 bg-emerald-500/15' },
]

export default function DashboardHome() {
  const { profile } = useAuth()
  const [suratList, setSuratList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    api
      .listSurat()
      .then((data) => alive && setSuratList(data))
      .catch(() => {})
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [])

  const counts = {
    keluar: suratList.filter((s) => s.arah === 'keluar').length,
    masuk: suratList.filter((s) => s.arah === 'masuk').length,
    draft: suratList.filter((s) => s.status === 'draft').length,
    selesai: suratList.filter((s) => s.status === 'selesai').length,
  }

  const recent = suratList.slice(0, 5)

  return (
    <div className="space-y-6 sm:space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="glass-strong relative overflow-hidden rounded-2xl p-6 sm:p-8"
      >
        <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Selamat datang kembali{profile?.nama_lengkap ? `, ${profile.nama_lengkap.split(' ')[0]}` : ''}
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              Ada surat yang perlu ditindaklanjuti?
            </h2>
          </div>
          <Button asChild variant="accent" size="md" className="shrink-0">
            <Link to="/app/surat/baru">
              <FilePlus2 size={17} aria-hidden="true" /> Buat Surat Baru
            </Link>
          </Button>
        </div>
      </motion.div>

      {DEMO_MODE && (
        <p className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-medium text-primary">
          Mode demo aktif — data tersimpan di perangkat ini. Hubungkan Supabase lewat file .env untuk sinkronisasi antar desa.
        </p>
      )}

      <StaggerContainer stagger={0.08} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        {stats.map((s) => (
          <StaggerItem key={s.key}>
            <GlassCard className="p-4 sm:p-6">
              <div className={`mb-3 inline-grid h-10 w-10 place-items-center rounded-xl ${s.tone}`}>
                <s.icon size={19} aria-hidden="true" />
              </div>
              <p className="text-2xl font-extrabold tabular-nums text-foreground sm:text-3xl">
                {loading ? '—' : counts[s.key]}
              </p>
              <p className="mt-1 text-xs font-semibold text-muted-foreground sm:text-sm">{s.label}</p>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <GlassCard className="overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
          <h3 className="text-base font-bold text-foreground sm:text-lg">Surat Terbaru</h3>
          <Link
            to="/app/arsip"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline cursor-pointer"
          >
            Lihat Semua <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {loading ? (
          <div className="divide-y divide-border">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4 sm:px-6">
                <div className="h-10 w-10 animate-pulse rounded-xl bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
                  <div className="h-3 w-1/3 animate-pulse rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        ) : recent.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="mx-auto max-w-xs text-sm leading-relaxed text-muted-foreground">
              Belum ada surat. Mulai dengan membuat surat pertama desa Anda.
            </p>
            <Button asChild variant="primary" size="sm" className="mt-4">
              <Link to="/app/surat/baru">
                Buat Surat <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {recent.map((s, i) => {
              const meta = STATUS_META[s.status] ?? STATUS_META.draft
              return (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.35 }}
                >
                  <Link
                    to={`/app/surat/${s.id}`}
                    className="flex cursor-pointer items-center gap-3.5 px-5 py-4 transition-colors duration-150 hover:bg-muted/50 sm:px-6"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
                      <FileText size={18} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-foreground">{s.perihal}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {s.nomor_surat} • {s.arah === 'keluar' ? `ke ${s.penerima_nama}` : `dari ${s.penanda_tangan_nama}`}
                      </span>
                    </span>
                    <Badge tone={meta.tone} dot className="hidden xs:inline-flex sm:inline-flex">
                      {meta.label}
                    </Badge>
                  </Link>
                </motion.li>
              )
            })}
          </ul>
        )}
      </GlassCard>
    </div>
  )
}
