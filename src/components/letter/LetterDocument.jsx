import { useEffect, useState } from 'react'
import QRCode from 'qrcode'

function QRBlock({ surat, pengirimDesa }) {
  const [dataUrl, setDataUrl] = useState(null)

  useEffect(() => {
    let alive = true
    const payload = [
      `SURAT RESMI ${pengirimDesa?.nama_desa ?? '-'}`,
      `Nomor: ${surat.nomor_surat ?? '-'}`,
      `Perihal: ${surat.perihal ?? '-'}`,
      `Tanggal: ${surat.tanggal_surat ?? '-'}`,
      `Tujuan: ${surat.penerima_nama ?? '-'}`,
      `Penanda tangan: ${surat.penanda_tangan_nama ?? '-'}`,
    ].join('\n')
    QRCode.toDataURL(payload, { margin: 1, width: 240, errorCorrectionLevel: 'M' })
      .then((url) => alive && setDataUrl(url))
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [surat, pengirimDesa])

  if (!dataUrl) {
    return <div style={{ width: 88, height: 88 }} aria-hidden="true" />
  }

  return (
    <div style={{ textAlign: 'left' }}>
      <img src={dataUrl} alt={`Kode QR verifikasi surat ${surat.nomor_surat}`} style={{ width: 88, height: 88, display: 'block' }} />
      <p style={{ margin: '4px 0 0', fontSize: 9, lineHeight: 1.35, color: '#6b7280', maxWidth: 110 }}>
        Pindai untuk verifikasi keaslian surat
      </p>
    </div>
  )
}

function formatTanggalID(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const bulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ]
  return `${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}`
}

export default function LetterDocument({ surat, pengirimDesa }) {
  const desa = pengirimDesa ?? {}
  const paragraf = (surat.isi || '').split(/\n{2,}|\n/).filter(Boolean)

  return (
    <div
      id="letter-document"
      className="mx-auto w-full max-w-[794px] bg-white text-[#111827]"
      style={{
        minHeight: '1123px',
        padding: '56px 64px',
        fontFamily: '"Plus Jakarta Sans", Arial, sans-serif',
        fontSize: 14,
        lineHeight: 1.65,
        boxSizing: 'border-box',
      }}
    >
      <header style={{ textAlign: 'center', borderBottom: '4px double #111827', paddingBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          {desa.logo_image ? (
            <img src={desa.logo_image} alt={`Logo ${desa.nama_desa}`} style={{ width: 52, height: 52, objectFit: 'contain', borderRadius: '50%' }} />
          ) : (
            <span
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: '#2563eb',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                letterSpacing: -1,
              }}
            >
              {(desa.nama_desa ?? 'SD').replace(/^Desa\s*/i, '').slice(0, 2).toUpperCase()}
            </span>
          )}
          <div>
            <h1 style={{ margin: 0, fontSize: 21, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Pemerintah {desa.nama_desa ?? '—'}
            </h1>
            <p style={{ margin: '2px 0 0', fontSize: 11.5, color: '#374151' }}>
              Kecamatan {desa.kecamatan ?? '-'} • {desa.kabupaten ?? '-'} • {desa.provinsi ?? '-'}
            </p>
            <p style={{ margin: 0, fontSize: 10.5, color: '#6b7280' }}>
              {desa.alamat_lengkap ?? ''}
              {desa.kode_pos ? ` ${desa.kode_pos}` : ''}
              {desa.telepon ? ` • Telp. ${desa.telepon}` : ''}
              {desa.email ? ` • ${desa.email}` : ''}
            </p>
          </div>
        </div>
      </header>

      <section style={{ marginTop: 28 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <tbody>
            <tr>
              <td style={{ verticalAlign: 'top', paddingRight: 24 }}>
                <table style={{ borderCollapse: 'collapse' }}>
                  <tbody>
                    <tr>
                      <td style={{ whiteSpace: 'nowrap', paddingRight: 8, paddingBottom: 3 }}>Nomor</td>
                      <td style={{ paddingRight: 8, paddingBottom: 3 }}>:</td>
                      <td style={{ fontWeight: 700, paddingBottom: 3 }}>{surat.nomor_surat}</td>
                    </tr>
                    <tr>
                      <td style={{ paddingRight: 8, paddingBottom: 3 }}>Lampiran</td>
                      <td style={{ paddingRight: 8, paddingBottom: 3 }}>:</td>
                      <td style={{ paddingBottom: 3 }}>{surat.lampiran > 0 ? `${surat.lampiran} berkas` : '-'}</td>
                    </tr>
                    <tr>
                      <td style={{ paddingRight: 8 }}>Hal</td>
                      <td style={{ paddingRight: 8 }}>:</td>
                      <td style={{ fontWeight: 700 }}>{surat.perihal}</td>
                    </tr>
                  </tbody>
                </table>
              </td>
              <td style={{ verticalAlign: 'top', textAlign: 'right', whiteSpace: 'nowrap' }}>
                <p style={{ margin: 0 }}>
                  {desa.nama_desa ?? ''}, {formatTanggalID(surat.tanggal_surat)}
                </p>
                <p style={{ margin: 0, fontSize: 12, color: '#6b7280' }}>Klasifikasi: {surat.klasifikasi}</p>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: 22 }}>
        <p style={{ margin: 0 }}>Kepada:</p>
        <p style={{ margin: '2px 0 0', fontWeight: 700 }}>
          {surat.penerima_jabatan ? `${surat.penerima_jabatan} ` : ''}
          {surat.penerima_nama}
        </p>
        <p style={{ margin: '2px 0 0' }}>di Tempat</p>
      </section>

      <main style={{ marginTop: 26 }}>
        {paragraf.map((p, i) => (
          <p key={i} style={{ margin: '10px 0 0', textAlign: 'justify', textIndent: i === 0 && paragraf.length > 1 ? 34 : 0 }}>
            {p}
          </p>
        ))}
      </main>

      <footer style={{ marginTop: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ maxWidth: '42%', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <QRBlock surat={surat} pengirimDesa={desa} />
          {Array.isArray(surat.tembusan) && surat.tembusan.length > 0 && (
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>Tembusan:</p>
              <ol style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: 12.5, color: '#374151' }}>
                {surat.tembusan.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </div>
          )}
        </div>
        <div style={{ textAlign: 'center', minWidth: 230 }}>
          <p style={{ margin: 0 }}>{surat.penanda_tangan_jabatan},</p>
          {desa.ttd_image ? (
            <img
              src={desa.ttd_image}
              alt={`Tanda tangan ${surat.penanda_tangan_nama}`}
              style={{ height: 68, margin: '6px auto', objectFit: 'contain', maxWidth: 200 }}
            />
          ) : (
            <div style={{ height: 72 }} aria-hidden="true" />
          )}
          <p style={{ margin: 0, fontWeight: 700, textDecoration: 'underline' }}>
            {surat.penanda_tangan_nama}
          </p>
          {surat.penanda_tangan_nip && (
            <p style={{ margin: '2px 0 0', fontSize: 12.5 }}>
              NIP/NIK. {surat.penanda_tangan_nip}
            </p>
          )}
        </div>
      </footer>
    </div>
  )
}
