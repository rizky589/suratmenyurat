import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { LoaderCircle, Save, Wand2 } from 'lucide-react'
import Button from '../../components/ui/Button'
import { Field, Input, Textarea } from '../../components/ui/Form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/Select'
import GlassCard from '../../components/ui/GlassCard'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { JENIS_SURAT, KLASIFIKASI_KODE, generateNomorSurat, nextUrutFromList } from '../../lib/format'
import { TEMPLATES } from '../../lib/templates'

export default function SuratForm() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { profile } = useAuth()
  const toast = useToast()
  const [desaList, setDesaList] = useState([])
  const [suratList, setSuratList] = useState([])
  const [saving, setSaving] = useState(false)

  const initialJenis = JENIS_SURAT.includes(searchParams.get('jenis'))
    ? searchParams.get('jenis')
    : 'Undangan'

  const today = new Date().toISOString().slice(0, 10)
  const templateAwal = TEMPLATES[initialJenis]
  const [form, setForm] = useState({
    jenis_surat: initialJenis,
    penerima_desa_id: '',
    penerima_nama: '',
    penerima_jabatan: 'Kepala Desa',
    perihal: '',
    isi: templateAwal?.pembuka ?? '',
    lampiran: 0,
    tembusan: '',
    tanggal_surat: today,
    penanda_tangan_nama: profile?.nama_lengkap ?? '',
    penanda_tangan_jabatan: profile?.jabatan ?? 'Kepala Desa',
    penanda_tangan_nip: profile?.nip ?? '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!templateAwal) return
    setForm((f) => ({
      ...f,
      isi: f.isi || templateAwal.pembuka,
      perihal: f.perihal || (initialJenis ? TEMPLATES[f.jenis_surat]?.contohPerihal ?? '' : ''),
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    api.listDesa().then(setDesaList).catch(() => {})
    api.listSurat().then(setSuratList).catch(() => {})
  }, [])

  useEffect(() => {
    if (!profile?.nama_lengkap) return
    setForm((f) => ({
      ...f,
      penanda_tangan_nama: f.penanda_tangan_nama || profile.nama_lengkap,
      penanda_tangan_jabatan: f.penanda_tangan_jabatan || profile.jabatan || 'Kepala Desa',
      penanda_tangan_nip: f.penanda_tangan_nip || profile.nip || '',
    }))
  }, [profile])

  const desaPengirim = useMemo(
    () => desaList.find((d) => d.id === profile?.desa_id) ?? desaList[0] ?? null,
    [desaList, profile],
  )

  const nomorPreview = useMemo(
    () => generateNomorSurat({
      kodeKlasifikasi: KLASIFIKASI_KODE[form.jenis_surat] ?? 'UM',
      urut: nextUrutFromList(suratList),
      tahun: new Date(form.tanggal_surat).getFullYear(),
    }),
    [form.jenis_surat, form.tanggal_surat, suratList],
  )

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  function handleJenisChange(jenis) {
    setForm((f) => {
      const pakaiTemplate = !f.isi.trim() || f.isi === TEMPLATES[f.jenis_surat]?.pembuka
      return {
        ...f,
        jenis_surat: jenis,
        isi: pakaiTemplate ? TEMPLATES[jenis]?.pembuka ?? f.isi : f.isi,
        perihal: !f.perihal.trim() ? TEMPLATES[jenis]?.contohPerihal ?? '' : f.perihal,
      }
    })
  }

  function handleDesaChange(desaId) {
    const desa = desaList.find((d) => d.id === desaId)
    setForm((f) => ({
      ...f,
      penerima_desa_id: desaId,
      penerima_nama: desa ? `Pemerintah ${desa.nama_desa}` : '',
    }))
  }

  function validate() {
    const errs = {}
    if (!form.penerima_desa_id) errs.penerima_desa_id = 'Pilih desa tujuan.'
    if (!form.perihal.trim()) errs.perihal = 'Perihal wajib diisi.'
    if (form.isi.trim().length < 20) errs.isi = 'Isi surat minimal 20 karakter.'
    if (!form.penanda_tangan_nama.trim()) errs.penanda_tangan_nama = 'Nama pejabat penanda tangan wajib diisi.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  async function persist(status) {
    if (!validate()) {
      toast({ tone: 'error', title: 'Periksa kembali isian formulir' })
      return
    }
    setSaving(true)
    try {
      const urut = nextUrutFromList(suratList)
      const payload = {
        nomor_surat: generateNomorSurat({
          kodeKlasifikasi: KLASIFIKASI_KODE[form.jenis_surat] ?? 'UM',
          urut,
          tahun: new Date(form.tanggal_surat).getFullYear(),
        }),
        klasifikasi: form.jenis_surat,
        jenis_surat: form.jenis_surat,
        perihal: form.perihal.trim(),
        isi: form.isi.trim(),
        penerima_desa_id: form.penerima_desa_id || null,
        penerima_nama: form.penerima_nama.trim() || 'Desa Tujuan',
        penerima_jabatan: form.penerima_jabatan,
        pengirim_desa_id: profile?.desa_id ?? desaPengirim?.id ?? null,
        penanda_tangan_nama: form.penanda_tangan_nama.trim(),
        penanda_tangan_jabatan: form.penanda_tangan_jabatan,
        penanda_tangan_nip: form.penanda_tangan_nip.trim(),
        tembusan: form.tembusan.split(',').map((t) => t.trim()).filter(Boolean),
        lampiran: Number(form.lampiran) || 0,
        status,
        arah: 'keluar',
        tanggal_surat: form.tanggal_surat,
      }
      const created = await api.createSurat(payload)
      toast({
        tone: 'success',
        title: status === 'draft' ? 'Draft tersimpan' : 'Surat berhasil digenerate',
        description: status === 'dikirim' ? 'PDF & QR verifikasi siap di halaman detail.' : undefined,
      })
      navigate(`/app/surat/${created.id}`)
    } catch (err) {
      toast({ tone: 'error', title: 'Gagal menyimpan surat', description: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <GlassCard className="p-5 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">Informasi Surat</h2>
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground" aria-label={`Nomor surat akan menjadi ${nomorPreview}`}>
            No: <span className="font-mono text-primary">{nomorPreview}</span>
          </span>
        </div>

        <form noValidate className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <Field label="Desa Pengirim" htmlFor="pengirim" hint="Sesuai profil desa Anda — ubah di Pengaturan">
            <Input id="pengirim" value={desaPengirim?.nama_desa ?? 'Memuat…'} readOnly disabled />
          </Field>

          <Field label="Tanggal Surat" htmlFor="tanggal">
            <Input id="tanggal" type="date" value={form.tanggal_surat} onChange={set('tanggal_surat')} />
          </Field>

          <Field label="Jenis Surat" htmlFor="jenis">
            <Select value={form.jenis_surat} onValueChange={handleJenisChange}>
              <SelectTrigger id="jenis"><SelectValue /></SelectTrigger>
              <SelectContent>
                {JENIS_SURAT.map((j) => (
                  <SelectItem key={j} value={j}>{j}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <div>
            <Field label="Desa Tujuan" htmlFor="desa-tujuan" error={errors.penerima_desa_id}>
              <Select value={form.penerima_desa_id} onValueChange={handleDesaChange}>
                <SelectTrigger id="desa-tujuan">
                  <SelectValue placeholder="Pilih desa…" />
                </SelectTrigger>
                <SelectContent>
                  {desaList.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.nama_desa}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <Field label="Ditujukan Kepada" htmlFor="penerima-nama" hint="Terisi otomatis, dapat diubah">
            <Input id="penerima-nama" placeholder="cth. Pemerintah Desa Mekarsari" value={form.penerima_nama} onChange={set('penerima_nama')} />
          </Field>

          <Field label="Jabatan Penerima" htmlFor="penerima-jabatan">
            <Input id="penerima-jabatan" placeholder="cth. Kepala Desa" value={form.penerima_jabatan} onChange={set('penerima_jabatan')} />
          </Field>

          <div className="sm:col-span-2">
            <Field label="Perihal" htmlFor="perihal" error={errors.perihal}>
              <Input id="perihal" placeholder="cth. Undangan Musyawarah Antar Desa" value={form.perihal} onChange={set('perihal')} />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field label="Isi Surat" htmlFor="isi" error={errors.isi} hint="Pisahkan paragraf dengan enter">
              <Textarea
                id="isi"
                rows={7}
                placeholder={'Dengan hormat,\n\nSehubungan dengan rencana kegiatan…'}
                value={form.isi}
                onChange={set('isi')}
              />
            </Field>
          </div>

          <Field label="Lampiran (berkas)" htmlFor="lampiran">
            <Input id="lampiran" type="number" min="0" max="99" value={form.lampiran} onChange={set('lampiran')} />
          </Field>

          <Field label="Tembusan (pisahkan koma)" htmlFor="tembusan">
            <Input id="tembusan" placeholder="cth. Camat Cisarua, Arsip" value={form.tembusan} onChange={set('tembusan')} />
          </Field>

          <div className="sm:col-span-2">
            <fieldset className="rounded-2xl border border-border bg-muted/40 p-4 sm:p-5">
              <legend className="px-2 text-sm font-bold text-foreground">Pejabat Penanda Tangan</legend>
              <div className="mt-2 grid gap-4 sm:grid-cols-3">
                <Field label="Nama Lengkap" htmlFor="ttd-nama" error={errors.penanda_tangan_nama}>
                  <Input id="ttd-nama" value={form.penanda_tangan_nama} onChange={set('penanda_tangan_nama')} />
                </Field>
                <Field label="Jabatan" htmlFor="ttd-jabatan">
                  <Input id="ttd-jabatan" value={form.penanda_tangan_jabatan} onChange={set('penanda_tangan_jabatan')} />
                </Field>
                <Field label="NIP / NIK" htmlFor="ttd-nip">
                  <Input id="ttd-nip" inputMode="numeric" placeholder="cth. 19820312 200905 1 003" value={form.penanda_tangan_nip} onChange={set('penanda_tangan_nip')} />
                </Field>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Tanda tangan/stempel yang diunggah di menu Pengaturan akan otomatis terpasang pada dokumen, beserta QR Code verifikasi.
              </p>
            </fieldset>
          </div>
        </form>
      </GlassCard>

      <div className="glass sticky bottom-4 z-20 flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:justify-end">
        <Button variant="outline" size="md" onClick={() => persist('draft')} disabled={saving}>
          <Save size={17} aria-hidden="true" /> Simpan Draft
        </Button>
        <Button variant="accent" size="md" onClick={() => persist('dikirim')} disabled={saving}>
          {saving ? (
            <>
              <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> Memproses…
            </>
          ) : (
            <>
              <Wand2 size={17} aria-hidden="true" /> Generate Surat
            </>
          )}
        </Button>
      </div>

      <p className="pb-2 text-center text-xs text-muted-foreground">
        Template resmi otomatis • Nomor surat otomatis • QR Code verifikasi • PDF A4 siap cetak
      </p>
    </div>
  )
}
