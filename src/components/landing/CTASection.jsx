import { Link } from 'react-router-dom'
import { ArrowRight, MailOpen } from 'lucide-react'
import Button from '../ui/Button'
import { Reveal } from '../ui/Reveal'

export default function CTASection() {
  return (
    <section className="section-pad pb-20 sm:pb-28">
      <div className="container-page">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-16 lg:py-24">
            <div
              aria-hidden="true"
              className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/40 animate-float">
                <MailOpen size={26} aria-hidden="true" />
              </span>
              <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Siap Merapikan Administrasi Desa Anda?
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Bergabung dengan ratusan desa yang sudah beralih dari Word manual ke SuratMenyurat.
                Gratis untuk memulai.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" variant="accent" className="w-full sm:w-auto">
                  <Link to="/register">
                    Daftar Sekarang, Gratis
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="glass" className="w-full sm:w-auto">
                  <Link to="/login">Masuk ke Akun</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
