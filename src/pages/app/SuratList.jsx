import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, FilePlus2, MoreVertical, Eye, Trash2, FileText,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { Input } from '../../components/ui/Form'
import { Root as DialogRoot, Content as DialogContent } from '../../components/ui/Dialog'
import Lottie from 'lottie-react'
import loadingAnim from '../../assets/lottie/loading.json'
import { api } from '../../lib/api'
import { useToast } from '../../context/ToastContext'
import { STATUS_META, formatTanggal } from '../../lib/format'

const emptyCopy = {
  keluar: {
    title: 'Belum ada surat keluar',
    desc: 'Buat surat pertama Anda sekarang.',
  },
  masuk: {
    title: 'Belum ada surat masuk',
    desc: 'Surat dari desa lain akan muncul di sini.',
  },
  semua: {
    title: 'Arsip masih kosong',
    desc: 'Semua surat masuk dan keluar akan terkumpul di sini.',
  },
}

export default function SuratList({ mode = 'semua' }) {
  const [suratList, setSuratList] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState(mode === 'masuk' ? 'masuk' : 'keluar')
  const [query, setQuery] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const toast = useToast()
  const navigate = useNavigate()

  const showTabs = mode === 'semua'
  const activeArah = showTabs ? tab : mode

  useEffect(() => {
    let alive = true
    api
      .listSurat()
      .then((data) => alive && setSuratList(data))
      .catch((err) => toast({ tone: 'error', title: 'Gagal memuat surat', description: err.message }))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return suratList.filter((s) => {
      if ((s.arah ?? 'keluar') !== activeArah && mode !== 'semua') return false
      if (mode === 'semua' && q === '') return true
      if (mode === 'semua' && (s.arah ?? 'keluar') !== activeArah) return false
      if (!q) return true
      return (
        s.perihal?.toLowerCase().includes(q) ||
        s.nomor_surat?.toLowerCase().includes(q) ||
        s.penerima_nama?.toLowerCase().includes(q)
      )
    })
  }, [suratList, activeArah, query, mode])

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await api.deleteSurat(deleteTarget.id)
      setSuratList((l) => l.filter((s) => s.id !== deleteTarget.id))
      toast({ tone: 'success', title: 'Surat dihapus' })
      setDeleteTarget(null)
    } catch (err) {
      toast({ tone: 'error', title: 'Gagal menghapus', description: err.message })
    } finally {
      setDeleting(false)
    }
  }

  const counts = {
    keluar: suratList.filter((s) => (s.arah ?? 'keluar') === 'keluar').length,
    masuk: suratList.filter((s) => s.arah === 'masuk').length,
  }

  const empty = emptyCopy[activeArah] ?? emptyCopy.semua

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Cari nomor, perihal, atau penerima…"
            aria-label="Cari surat"
            className="pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        {mode !== 'masuk' && (
          <Button asChild variant="accent" size="md" className="shrink-0">
            <Link to="/app/surat/baru">
              <FilePlus2 size={17} aria-hidden="true" /> Buat Surat
            </Link>
          </Button>
        )}
      </div>

      {showTabs && (
        <div role="tablist" aria-label="Filter arah surat" className="glass relative flex w-full rounded-xl p-1 sm:w-fit sm:rounded-full">
          {[
            { value: 'keluar', label: `Surat Keluar (${counts.keluar})` },
            { value: 'masuk', label: `Surat Masuk (${counts.masuk})` },
          ].map((t) => (
            <button
              key={t.value}
              type="button"
              role="tab"
              aria-selected={tab === t.value}
              onClick={() => setTab(t.value)}
              className="relative flex-1 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors duration-200 hover:text-foreground sm:flex-none data-[state=active]:text-primary"
            >
              {tab === t.value && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-primary/12 ring-1 ring-primary/25"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className={tab === t.value ? 'text-primary' : ''}>{t.label}</span>
            </button>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid place-items-center py-16">
            <Lottie animationData={loadingAnim} loop className="h-20 w-20" />
          </motion.div>
        ) : filtered.length === 0 ? (
          <motion.div key={`empty-${query}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="glass grid place-items-center rounded-2xl px-6 py-16 text-center">
            <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-muted text-muted-foreground">
              <FileText size={26} aria-hidden="true" />
            </span>
            <p className="text-base font-bold text-foreground">
              {query ? 'Tidak ada hasil ditemukan' : empty.title}
            </p>
            <p className="mt-1 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {query ? 'Coba kata kunci lain.' : empty.desc}
            </p>
          </motion.div>
        ) : (
          <motion.ul key={`list-${activeArah}-${query}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2.5" aria-label={`Daftar ${activeArah === 'masuk' ? 'surat masuk' : activeArah === 'keluar' ? 'surat keluar' : 'arsip surat'}`}>
            {filtered.map((s, i) => {
              const meta = STATUS_META[s.status] ?? STATUS_META.draft
              return (
                <motion.li
                  key={s.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ delay: Math.min(i * 0.04, 0.3), duration: 0.3 }}
                  whileHover={{ y: -2 }}
                  className="glass flex cursor-pointer items-center gap-3 rounded-xl p-3.5 sm:gap-4 sm:p-4"
                  onClick={() => navigate(`/app/surat/${s.id}`)}
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary sm:h-11 sm:w-11">
                    <FileText size={19} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <p className="truncate text-sm font-bold text-foreground">{s.perihal}</p>
                      <Badge tone={meta.tone} dot>{meta.label}</Badge>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {s.nomor_surat} •{' '}
                      {s.arah === 'masuk' ? `dari ${s.penanda_tangan_nama}` : `kepada ${s.penerima_nama}`} • {formatTanggal(s.tanggal_surat)}
                    </p>
                  </div>
                  <DropdownMenu.Root>
                    <DropdownMenu.Trigger asChild onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        aria-label={`Aksi untuk surat ${s.perihal}`}
                        className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <MoreVertical size={17} aria-hidden="true" />
                      </button>
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Portal>
                      <DropdownMenu.Content
                        align="end"
                        sideOffset={6}
                        className="z-[70] min-w-[10rem] rounded-xl glass-strong p-1.5 shadow-glass-lg"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <DropdownMenu.Item
                          className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground outline-none transition-colors focus:bg-primary/10"
                          onSelect={() => navigate(`/app/surat/${s.id}`)}
                        >
                          <Eye size={15} aria-hidden="true" /> Lihat Detail
                        </DropdownMenu.Item>
                        <DropdownMenu.Item
                          className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-destructive outline-none transition-colors focus:bg-destructive/10"
                          onSelect={() => setDeleteTarget(s)}
                        >
                          <Trash2 size={15} aria-hidden="true" /> Hapus
                        </DropdownMenu.Item>
                      </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Root>
                </motion.li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      <DialogRoot open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent title="Hapus Surat?">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Surat <strong className="text-foreground">{deleteTarget?.perihal}</strong> ({deleteTarget?.nomor_surat}) akan
            dihapus permanen. Tindakan ini tidak dapat dibatalkan.
          </p>
          <div className="mt-6 flex justify-end gap-2.5">
            <Button variant="ghost" size="md" onClick={() => setDeleteTarget(null)}>
              Batal
            </Button>
            <Button variant="danger" size="md" onClick={handleDelete} disabled={deleting}>
              {deleting ? 'Menghapus…' : 'Ya, Hapus'}
            </Button>
          </div>
        </DialogContent>
      </DialogRoot>
    </div>
  )
}
