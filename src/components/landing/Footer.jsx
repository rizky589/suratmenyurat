import { Link } from 'react-router-dom'
import { Mail, Github, MapPin } from 'lucide-react'

const productLinks = [
  { label: 'Fitur', href: '#fitur' },
  { label: 'Cara Kerja', href: '#cara-kerja' },
  { label: 'FAQ', href: '#faq' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex w-fit items-center gap-2.5 font-extrabold tracking-tight text-foreground">
              <img src="/logolabura.png" alt="Logo SuratMenyurat" className="h-9 w-9 object-contain" />
              Surat<span className="text-primary">Menyurat</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Platform administrasi surat-menyurat antar desa. Rapi, cepat, dan siap cetak.
            </p>
            <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
              <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              Dibangun untuk memajukan pemerintahan desa di seluruh Indonesia
            </p>
          </div>

          <nav aria-label="Tautan produk">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Produk</h3>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary cursor-pointer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Tautan akun">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Akun</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/login" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                  Masuk
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                  Daftar Gratis
                </Link>
              </li>
              <li>
                <Link to="/app" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                  Dashboard
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} IPDS. Seluruh hak cipta dilindungi.
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary cursor-pointer"
          >
            <Github size={15} aria-hidden="true" /> Sumber Terbuka
          </a>
        </div>
      </div>
    </footer>
  )
}
