import { useEffect, useRef, useState } from 'react'
import { Mail, MapPin, Phone, LoaderCircle, Save, PenLine, Trash2, Moon, Sun, ShieldCheck } from 'lucide-react'
import GlassCard from '../../components/ui/GlassCard'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { Field, Input } from '../../components/ui/Form'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { useToast } from '../../context/ToastContext'
import { api, DEMO_MODE } from '../../lib/api'

const MAX_IMAGE_BYTES = 512 * 1024

export default function Pengaturan() {
  const { profile } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const toast = useToast()
  const fileRef = useRef(null)
  const [desa, setDesa] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    let alive = true
    api
      .listDesa()
      .then((list) => {
        if (!alive) return
        setDesa(list.find((d) => d.id === profile?.desa_id) ?? list[0] ?? null)
      })
      .catch(() => {})
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [profile])

  const set = (key) => (e) => setDesa((d) => ({ ...d, [key]: e.target.value }))

  async function handleSave(e) {
    e.preventDefault()
    if (!desa) return
    if (!desa.nama_desa.trim()) {
      toast({ tone: 'error', title: 'Nama desa wajib diisi' })
      return
    }
    setSaving(true)
    try {
      const updated = await api.updateDesa(desa.id, {
        nama_desa: desa.nama_desa,
        kecamatan: desa.kecamatan,
        kabupaten: desa.kabupaten,
        provinsi: desa.provinsi,
        alamat_lengkap: desa.alamat_lengkap,
        kode_pos: desa.kode_pos,
        telepon: desa.telepon,
        email: desa.email,
      })
      setDesa(updated)
      toast({ tone: 'success', title: 'Profil desa tersimpan', description: 'Kop surat berikutnya memakai data ini.' })
    } catch (err) {
      toast({ tone: 'error', title: 'Gagal menyimpan profil', description: err.message })
    } finally {
      setSaving(false)
    }
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file || !desa) return
    if (!file.type.startsWith('image/')) {
      toast({ tone: 'error', title: 'File harus berupa gambar (PNG/JPG)' })
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast({ tone: 'error', title: 'Ukuran gambar maksimal 512 KB' })
      return
    }
    setUploading(true)
    const reader = new FileReader()
    reader.onload = async () => {
      try {
        const updated = await api.updateDesa(desa.id, { ttd_image: reader.result })
        setDesa(updated)
        toast({ tone: 'success', title: 'Tanda tangan/stempel terpasang', description: 'Otomatis muncul pada surat berikutnya.' })
      } catch (err) {
        toast({ tone: 'error', title: 'Gagal mengunggah', description: err.message })
      } finally {
        setUploading(false)
      }
    }
    reader.onerror = () => {
      toast({ tone: 'error', title: 'Gagal membaca file' })
      setUploading(false)
    }
    reader.readAsDataURL(file)
  }

  async function handleRemoveTtd() {
    if (!desa) return
    try {
      const updated = await api.updateDesa(desa.id, { ttd_image: null })
      setDesa(updated)
      toast({ tone: 'success', title: 'Tanda tangan/stempel dihapus' })
    } catch (err) {
      toast({ tone: 'error', title: 'Gagal menghapus', description: err.message })
    }
  }

  if (loading) {
    return (
      <div className="grid place-items-center py-24" role="status" aria-label="Memuat pengaturan">
        <LoaderCircle size={32} className="animate-spin text-primary" aria-hidden="true" />
      </div>
    )
  }

  if (!desa) {
    return (
      <GlassCard className="mx-auto max-w-md p-10 text-center">
        <MapPin size={36} className="mx-auto mb-4 text-muted-foreground" aria-hidden="true" />
        <p className="font-bold text-foreground">Profil desa belum tersedia</p>
        <p className="mt-2 text-sm text-muted-foreground">Daftarkan desa Anda melalui halaman pendaftaran akun.</p>
      </GlassCard>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {DEMO_MODE && (
        <p className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-medium text-primary">
          Mode demo: perubahan tersimpan di perangkat ini saja.
        </p>
      )}

      <GlassCard className="relative overflow-hidden p-5 sm:p-8">
        <div aria-hidden="true" className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative flex items-center gap-4 sm:gap-5">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-xl font-extrabold text-white shadow-lg shadow-primary/30 sm:h-20 sm:w-20 sm:text-2xl">
            {desa.nama_desa.replace(/^Desa\s*/i, '').slice(0, 2).toUpperCase()}
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-lg font-extrabold tracking-tight text-foreground sm:text-2xl">{desa.nama_desa}</h2>
            <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-muted-foreground">
              <MapPin size={14} className="shrink-0" aria-hidden="true" />
              Kec. {desa.kecamatan}, {desa.kabupaten}
            </p>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="grid gap-5 p-5 sm:grid-cols-2 sm:p-8">
        <div className="sm:col-span-2">
          <h3 className="text-base font-extrabold tracking-tight text-foreground">Identitas Desa</h3>
          <p className="mt-1 text-sm text-muted-foreground">Data ini digunakan pada kop surat resmi Anda.</p>
        </div>

        <Field label="Nama Desa" htmlFor="pf-nama">
          <Input id="pf-nama" value={desa.nama_desa} onChange={set('nama_desa')} />
        </Field>
        <Field label="Kecamatan" htmlFor="pf-kec">
          <Input id="pf-kec" value={desa.kecamatan} onChange={set('kecamatan')} />
        </Field>
        <Field label="Kabupaten" htmlFor="pf-kab">
          <Input id="pf-kab" value={desa.kabupaten} onChange={set('kabupaten')} />
        </Field>
        <Field label="Provinsi" htmlFor="pf-prov">
          <Input id="pf-prov" value={desa.provinsi} onChange={set('provinsi')} />
        </Field>

        <div className="sm:col-span-2">
          <Field label="Alamat Lengkap Kantor Desa" htmlFor="pf-alamat">
            <Input id="pf-alamat" value={desa.alamat_lengkap ?? ''} onChange={set('alamat_lengkap')} />
          </Field>
        </div>

        <Field label="Kode Pos" htmlFor="pf-pos">
          <Input id="pf-pos" inputMode="numeric" value={desa.kode_pos ?? ''} onChange={set('kode_pos')} />
        </Field>
        <Field label="Telepon" htmlFor="pf-telp">
          <div className="relative">
            <Phone size={15} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input id="pf-telp" className="pl-10" placeholder="(022) 2781234" value={desa.telepon ?? ''} onChange={set('telepon')} />
          </div>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Email Resmi Desa" htmlFor="pf-email">
            <div className="relative">
              <Mail size={15} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input id="pf-email" type="email" className="pl-10" placeholder="desa@kelurahan.id" value={desa.email ?? ''} onChange={set('email')} />
            </div>
          </Field>
        </div>
      </GlassCard>

      <GlassCard className="p-5 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-base font-extrabold tracking-tight text-foreground">
              <PenLine size={18} className="text-primary" aria-hidden="true" />
              Tanda Tangan / Stempel
            </h3>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-muted-foreground">
              Unggah gambar tanda tangan atau stempel (PNG/JPG, maks 512 KB). Gambar otomatis terpasang
              di atas nama penanda tangan pada setiap surat yang digenerate.
            </p>
          </div>
          {desa.ttd_image && <Badge tone="success" dot>Terpasang</Badge>}
        </div>

        <div className="mt-5 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div className="grid h-28 w-56 shrink-0 place-items-center rounded-xl border-2 border-dashed border-border bg-muted/40 p-2">
            {desa.ttd_image ? (
              <img src={desa.ttd_image} alt="Pratinjau tanda tangan/stempel" className="max-h-full max-w-full object-contain" />
            ) : (
              <p className="px-4 text-center text-xs text-muted-foreground">Belum ada gambar</p>
            )}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={handleFileChange}
              aria-hidden="true"
              tabIndex={-1}
            />
            <Button variant="primary" size="sm" onClick={() => fileRef.current?.click()} disabled={uploading}>
              {uploading ? (
                <>
                  <LoaderCircle size={15} className="animate-spin" aria-hidden="true" /> Mengunggah…
                </>
              ) : (
                <>
                  <PenLine size={15} aria-hidden="true" /> {desa.ttd_image ? 'Ganti Gambar' : 'Unggah Gambar'}
                </>
              )}
            </Button>
            {desa.ttd_image && (
              <Button variant="ghost" size="sm" onClick={handleRemoveTtd}>
                <Trash2 size={15} aria-hidden="true" /> Hapus
              </Button>
            )}
          </div>
        </div>
      </GlassCard>

      <GlassCard className="p-5 sm:p-8">
        <h3 className="text-base font-extrabold tracking-tight text-foreground">Akun &amp; Preferensi</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-muted/40 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nama</p>
            <p className="mt-1 text-sm font-bold text-foreground">{profile?.nama_lengkap ?? '—'}</p>
          </div>
          <div className="rounded-xl border border-border bg-muted/40 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</p>
            <p className="mt-1 truncate text-sm font-bold text-foreground">{profile?.email ?? '—'}</p>
          </div>
          <div className="rounded-xl border border-border bg-muted/40 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Jabatan</p>
            <p className="mt-1 text-sm font-bold text-foreground">{profile?.jabatan ?? '—'}</p>
          </div>
          <div className="rounded-xl border border-border bg-muted/40 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">NIP / NIK</p>
            <p className="mt-1 font-mono text-sm font-bold text-foreground">{profile?.nip || 'Belum diatur'}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl border border-border bg-muted/40 p-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/12 text-primary">
              <ShieldCheck size={19} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">Tema Gelap</p>
              <p className="text-xs text-muted-foreground">Preferensi tersimpan di perangkat ini</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={toggleTheme} aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}>
            {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
            {isDark ? 'Terang' : 'Gelap'}
          </Button>
        </div>
      </GlassCard>

      <div className="glass sticky bottom-4 z-20 flex justify-end rounded-2xl p-4">
        <Button type="submit" variant="accent" size="md" onClick={handleSave} disabled={saving}>
          {saving ? (
            <>
              <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> Menyimpan…
            </>
          ) : (
            <>
              <Save size={17} aria-hidden="true" /> Simpan Perubahan
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
