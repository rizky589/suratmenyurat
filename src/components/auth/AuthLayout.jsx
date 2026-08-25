import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, ArrowLeft } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background">
      <div aria-hidden="true" className="absolute inset-0 bg-mesh opacity-60 dark:opacity-40" />
      <img
        src="/bg.png"
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20 mix-blend-overlay dark:opacity-10"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />

      <header className="relative z-10 px-4 pt-5 sm:px-8">
        <div className="mx-auto flex max-w-md items-center justify-between sm:max-w-lg">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary cursor-pointer"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Beranda
          </Link>
          <Link to="/" className="flex items-center gap-2 font-extrabold tracking-tight text-foreground">
            <img src="/logolabura.png" alt="Logo SuratMenyurat" className="h-8 w-8 object-contain" />
            Surat<span className="-ml-2 text-primary">Menyurat</span>
          </Link>
        </div>
      </header>

      <motion.section
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-10 sm:max-w-lg"
      >
        <div className="glass-strong glass-sheen relative rounded-3xl p-6 shadow-glass-lg sm:p-9">
          <h1 className="text-balance text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>
      </motion.section>
    </main>
  )
}
