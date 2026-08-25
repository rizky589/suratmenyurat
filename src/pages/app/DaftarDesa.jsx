import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Building2, Mail, MapPin, Phone, LoaderCircle } from 'lucide-react'
import GlassCard from '../../components/ui/GlassCard'
import Badge from '../../components/ui/Badge'
import { StaggerContainer, StaggerItem } from '../../components/ui/Reveal'
import { api } from '../../lib/api'

export default function DaftarDesa() {
  const [desaList, setDesaList] = useState([])
  const [suratList, setSuratList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    Promise.all([api.listDesa(), api.listSurat()])
      .then(([d, s]) => {
        if (!alive) return
        setDesaList(d)
        setSuratList(s)
      })
      .catch(() => {})
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [])

  const counts = useMemo(() => {
    const map = {}
    for (const s of suratList) {
      for (const id of [s.pengirim_desa_id, s.penerima_desa_id]) {
        if (id) map[id] = (map[id] ?? 0) + 1
      }
    }
    return map
  }, [suratList])

  if (loading) {
    return (
      <div className="grid place-items-center py-24" role="status" aria-label="Memuat daftar desa">
        <LoaderCircle size={32} className="animate-spin text-primary" aria-hidden="true" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <h2 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
          Direktori Desa Terdaftar
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Desa-desa yang terhubung dalam jaringan SuratMenyurat. Pilih desa tujuan saat membuat surat
          agar terkirim langsung ke dashboard mereka.
        </p>
      </div>

      {desaList.length === 0 ? (
        <GlassCard className="grid place-items-center px-6 py-16 text-center">
          <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-muted text-muted-foreground">
            <Building2 size={26} aria-hidden="true" />
          </span>
          <p className="text-base font-bold text-foreground">Belum ada desa terdaftar</p>
          <p className="mt-1 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Daftarkan desa melalui halaman pendaftaran akun.
          </p>
        </GlassCard>
      ) : (
        <StaggerContainer stagger={0.07} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {desaList.map((d) => (
            <StaggerItem key={d.id}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              >
                <GlassCard className="h-full p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-base font-extrabold text-white shadow-lg shadow-primary/30">
                      {d.nama_desa.replace(/^Desa\s*/i, '').slice(0, 2).toUpperCase()}
                    </span>
                    <Badge tone={(counts[d.id] ?? 0) > 0 ? 'success' : 'muted'} dot>
                      {counts[d.id] ?? 0} surat
                    </Badge>
                  </div>
                  <h3 className="mt-4 truncate text-base font-bold text-foreground">{d.nama_desa}</h3>
                  <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
                    <MapPin size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                    Kec. {d.kecamatan}, {d.kabupaten}
                  </p>
                  <div className="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-muted-foreground">
                    {d.telepon && (
                      <p className="flex items-center gap-1.5">
                        <Phone size={12} aria-hidden="true" /> {d.telepon}
                      </p>
                    )}
                    {d.email && (
                      <p className="flex items-center gap-1.5 truncate">
                        <Mail size={12} className="shrink-0" aria-hidden="true" /> {d.email}
                      </p>
                    )}
                    {!d.telepon && !d.email && <p className="italic">Kontak belum dilengkapi</p>}
                  </div>
                </GlassCard>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}
    </div>
  )
}
