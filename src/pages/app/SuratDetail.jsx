import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Download, Printer, LoaderCircle, FileText,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import GlassCard from '../../components/ui/GlassCard'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/Select'
import LetterDocument from '../../components/letter/LetterDocument'
import { api } from '../../lib/api'
import { useToast } from '../../context/ToastContext'
import { STATUS_META, formatTanggalWaktu } from '../../lib/format'

async function getPdfTools() {
  return import('../../lib/pdfGenerator')
}

export default function SuratDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const letterRef = useRef(null)
  const [surat, setSurat] = useState(null)
  const [desaList, setDesaList] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState('')

  useEffect(() => {
    let alive = true
    Promise.all([api.getSurat(id), api.listDesa()])
      .then(([s, d]) => {
        if (!alive) return
        setSurat(s)
        setDesaList(d)
      })
      .catch(() => toast({ tone: 'error', title: 'Surat tidak ditemukan' }))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  async function handleDownload() {
    if (!letterRef.current) return
    setBusy('pdf')
    try {
      const { downloadLetterPdf } = await getPdfTools()
      await downloadLetterPdf(letterRef.current, `${surat.nomor_surat.replace(/\//g, '-')}.pdf`)
      toast({ tone: 'success', title: 'PDF berhasil diunduh' })
    } catch (err) {
      toast({ tone: 'error', title: 'Gagal membuat PDF', description: err.message })
    } finally {
      setBusy('')
    }
  }

  async function handlePrint() {
    if (!letterRef.current) return
    setBusy('print')
    try {
      const { printLetterNode } = await getPdfTools()
      await printLetterNode(letterRef.current)
    } finally {
      setBusy('')
    }
  }

  async function handleStatusChange(status) {
    try {
      setBusy('status')
      const updated = await api.updateSurat(id, { status })
      setSurat(updated)
      toast({ tone: 'success', title: `Status diubah menjadi "${STATUS_META[status]?.label ?? status}"` })
    } catch (err) {
      toast({ tone: 'error', title: 'Gagal mengubah status', description: err.message })
    } finally {
      setBusy('')
    }
  }

  if (loading) {
    return (
      <div className="grid place-items-center py-24" role="status" aria-label="Memuat surat">
        <LoaderCircle size={32} className="animate-spin text-primary" aria-hidden="true" />
      </div>
    )
  }

  if (!surat) {
    return (
      <GlassCard className="mx-auto max-w-md p-10 text-center">
        <FileText size={36} className="mx-auto mb-4 text-muted-foreground" aria-hidden="true" />
        <p className="font-bold text-foreground">Surat tidak ditemukan</p>
        <Button asChild variant="primary" size="sm" className="mt-4">
          <Link to="/app/surat">Kembali ke Arsip</Link>
        </Button>
      </GlassCard>
    )
  }

  const meta = STATUS_META[surat.status] ?? STATUS_META.draft
  const pengirimDesa = desaList.find((d) => d.id === surat.pengirim_desa_id)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} aria-label="Kembali">
          <ArrowLeft size={18} aria-hidden="true" />
        </Button>
        <Badge tone={meta.tone} dot>{meta.label}</Badge>
        <span className="font-mono text-xs font-semibold text-muted-foreground sm:text-sm">{surat.nomor_surat}</span>
        <span className="ml-auto flex items-center gap-2">
          {surat.arah === 'keluar' && (
            <Select value={surat.status} onValueChange={handleStatusChange}>
              <SelectTrigger className="h-9 w-[8.5rem] rounded-lg text-xs sm:text-sm" aria-label="Ubah status surat">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(STATUS_META).map(([value, m]) => (
                  <SelectItem key={value} value={value}>{m.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <Button variant="outline" size="sm" onClick={handlePrint} disabled={!!busy}>
            {busy === 'print' ? (
              <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
            ) : (
              <Printer size={16} aria-hidden="true" />
            )}
            Cetak
          </Button>
          <Button variant="primary" size="sm" onClick={handleDownload} disabled={!!busy}>
            {busy === 'pdf' ? (
              <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
            ) : (
              <Download size={16} aria-hidden="true" />
            )}
            Unduh PDF
          </Button>
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="glass overflow-x-auto rounded-2xl p-3 sm:p-5"
      >
        <div className="origin-top scale-100 shadow-lg ring-1 ring-black/10">
          <div ref={letterRef} style={{ background: '#ffffff' }}>
            <LetterDocument surat={surat} pengirimDesa={pengirimDesa} />
          </div>
        </div>
      </motion.div>

      <p className="pb-4 text-center text-xs text-muted-foreground">
        Dibuat {formatTanggalWaktu(surat.created_at)} • Format A4 siap cetak
      </p>
    </div>
  )
}
