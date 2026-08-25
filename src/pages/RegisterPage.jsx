import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LoaderCircle, Plus } from 'lucide-react'
import Button from '../components/ui/Button'
import { Field, Input } from '../components/ui/Form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/Select'
import AuthLayout from '../components/auth/AuthLayout'
import { useAuth } from '../context/AuthContext'
import { api, DEMO_MODE } from '../lib/api'

const JABATAN_OPTIONS = [
  'Kepala Desa',
  'Sekretaris Desa',
  'Kaur Pemerintahan',
  'Kaur Umum',
  'Staf Administrasi',
]

export default function RegisterPage() {
  const navigate = useNavigate()
  const { signUp } = useAuth()
  const [desaList, setDesaList] = useState([])
  const [form, setForm] = useState({
    nama_lengkap: '',
    email: '',
    jabatan: 'Sekretaris Desa',
    desa_id: '',
    password: '',
    confirm: '',
  })
  const [newDesaMode, setNewDesaMode] = useState(false)
  const [newDesa, setNewDesa] = useState({ nama_desa: '', kecamatan: '', kabupaten: '', provinsi: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    api.listDesa().then(setDesaList).catch(() => {})
  }, [])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const setDesaField = (key) => (e) => setNewDesa((d) => ({ ...d, [key]: e.target.value }))

  async function handleCreateDesa() {
    if (!newDesa.nama_desa.trim() || !newDesa.kecamatan.trim() || !newDesa.kabupaten.trim()) {
      setError('Nama desa, kecamatan, dan kabupaten wajib diisi.')
      return
    }
    const desa = await api.createDesa({ ...newDesa, provinsi: newDesa.provinsi || '-', alamat_lengkap: `Desa ${newDesa.nama_desa}, Kec. ${newDesa.kecamatan}` })
    setDesaList((l) => [...l, desa])
    setForm((f) => ({ ...f, desa_id: desa.id }))
    setNewDesaMode(false)
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!form.nama_lengkap.trim()) return setError('Nama lengkap wajib diisi.')
    if (!form.email.trim()) return setError('Email wajib diisi.')
    if (!form.desa_id) return setError('Pilih atau daftarkan desa Anda.')
    if (form.password.length < 8) return setError('Kata sandi minimal 8 karakter.')
    if (form.password !== form.confirm) return setError('Konfirmasi kata sandi tidak cocok.')

    setLoading(true)
    try {
      await signUp({
        email: form.email.trim(),
        password: form.password,
        nama_lengkap: form.nama_lengkap.trim(),
        jabatan: form.jabatan,
        desa_id: form.desa_id,
      })
      navigate('/app', { replace: true })
    } catch (err) {
      setError(err.message || 'Gagal mendaftar. Coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Daftar Akun Baru"
      subtitle={`Buat akun desa Anda dalam satu langkah.${DEMO_MODE ? ' Mode demo aktif — data tersimpan lokal.' : ''}`}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Field label="Nama Lengkap" htmlFor="nama">
          <Input id="nama" autoComplete="name" placeholder="cth. Budi Santoso" value={form.nama_lengkap} onChange={set('nama_lengkap')} />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Email" htmlFor="reg-email">
            <Input id="reg-email" type="email" inputMode="email" autoComplete="email" placeholder="nama@desa.id" value={form.email} onChange={set('email')} />
          </Field>
          <Field label="Jabatan" htmlFor="jabatan">
            <Select value={form.jabatan} onValueChange={(v) => setForm((f) => ({ ...f, jabatan: v }))}>
              <SelectTrigger id="jabatan" aria-label="Jabatan">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {JABATAN_OPTIONS.map((j) => (
                  <SelectItem key={j} value={j}>{j}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>

        {!newDesaMode ? (
          <Field label="Desa" htmlFor="desa" hint={desaList.length === 0 ? 'Belum ada desa terdaftar — silakan daftarkan desa baru.' : undefined}>
            {desaList.length > 0 ? (
              <Select value={form.desa_id} onValueChange={(v) => setForm((f) => ({ ...f, desa_id: v }))}>
                <SelectTrigger id="desa" aria-label="Pilih desa">
                  <SelectValue placeholder="Pilih desa Anda…" />
                </SelectTrigger>
                <SelectContent>
                  {desaList.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.nama_desa} — Kec. {d.kecamatan}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : null}
            <button
              type="button"
              onClick={() => setNewDesaMode(true)}
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline cursor-pointer"
            >
              <Plus size={15} aria-hidden="true" />
              Desa belum terdaftar? Daftarkan desa baru
            </button>
          </Field>
        ) : (
          <fieldset className="space-y-4 rounded-2xl border border-border bg-muted/40 p-4 sm:p-5">
            <legend className="px-2 text-sm font-bold text-foreground">Registrasi Desa Baru</legend>
            <Field label="Nama Desa" htmlFor="nd-nama">
              <Input id="nd-nama" placeholder="cth. Desa Sukamaju" value={newDesa.nama_desa} onChange={setDesaField('nama_desa')} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Kecamatan" htmlFor="nd-kec">
                <Input id="nd-kec" value={newDesa.kecamatan} onChange={setDesaField('kecamatan')} />
              </Field>
              <Field label="Kabupaten" htmlFor="nd-kab">
                <Input id="nd-kab" value={newDesa.kabupaten} onChange={setDesaField('kabupaten')} />
              </Field>
              <Field label="Provinsi" htmlFor="nd-prov">
                <Input id="nd-prov" value={newDesa.provinsi} onChange={setDesaField('provinsi')} />
              </Field>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="button" size="sm" variant="primary" onClick={handleCreateDesa}>
                Simpan Desa
              </Button>
              <Button type="button" size="sm" variant="ghost" onClick={() => setNewDesaMode(false)}>
                Batal
              </Button>
            </div>
          </fieldset>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Kata Sandi" htmlFor="reg-pass" hint="Minimal 8 karakter">
            <div className="relative">
              <Input
                id="reg-pass"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                className="pr-11"
                value={form.password}
                onChange={set('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                className="absolute right-3 top-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center rounded-md text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
              >
                {showPassword ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
              </button>
            </div>
          </Field>
          <Field label="Ulangi Kata Sandi" htmlFor="reg-confirm">
            <Input
              id="reg-confirm"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={form.confirm}
              onChange={set('confirm')}
            />
          </Field>
        </div>

        {error && (
          <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" variant="accent" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
              Mendaftarkan…
            </>
          ) : (
            'Buat Akun Gratis'
          )}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Sudah punya akun?{' '}
          <Link to="/login" className="font-semibold text-primary hover:underline cursor-pointer">
            Masuk di sini
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
