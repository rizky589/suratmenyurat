import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'

import { useAuth } from '../../context/AuthContext'



const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
}

const item = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
}

export default function Hero() {
  const { session } = useAuth()

  return (
    <section className="relative overflow-hidden pb-4 pt-24 sm:pb-8 sm:pt-32 lg:pb-12 lg:pt-32">
      {/* Background decorations */}
      <div
        aria-hidden="true"
        className="absolute -left-24 top-24 h-72 w-72 animate-blob rounded-full bg-primary/10 blur-3xl"
      />

      <div className="container-page relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left lg:-mt-8"
          >
            <motion.h1
              variants={item}
              className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Administrasi Surat Desa{' '}
              <span className="relative inline-block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Lebih Rapi
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  fill="none"
                  className="absolute -bottom-1 left-0 w-full text-accent/70 sm:-bottom-2"
                  preserveAspectRatio="none"
                >
                  <path d="M3 9c60-6 140-8 214-4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
              , Cepat &amp; Siap Cetak
            </motion.h1>

            <motion.p
              variants={item}
              className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0 lg:text-xl"
            >
              Buat surat resmi antar desa dalam hitungan menit — lengkap dengan kop surat,
              nomor otomatis, dan ekspor PDF siap cetak. Tanpa ribet, tanpa Microsoft Word.
            </motion.p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative mx-auto w-full max-w-lg lg:max-w-none lg:w-[115%] lg:-ml-[5%]"
          >
            <div className="absolute inset-0 -z-10 bg-primary/20 blur-[100px] rounded-full" aria-hidden="true" />
            <img 
              src="/bg.png" 
              alt="Ilustrasi Administrasi Desa" 
              className="w-full h-auto object-contain drop-shadow-2xl animate-float relative z-0"
            />
            
            <FloatingBubble text="Surat Undangan" bgColor="#007AFF" positionClasses="top-[20%] left-[10%]" delay={0} />
            <FloatingBubble text="Arsip Dokumen" bgColor="#FF5722" positionClasses="top-[15%] right-[20%]" delay={1.5} />
            <FloatingBubble text="Cetak PDF" bgColor="#E1306C" positionClasses="top-[45%] left-[5%]" delay={0.7} />
            <FloatingBubble text="Nomor Otomatis" bgColor="#00C853" positionClasses="bottom-[30%] right-[10%]" delay={2.2} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function FloatingBubble({ text, bgColor, positionClasses, delay = 0 }) {
  return (
    <div
      className={`absolute z-20 px-4 py-2 rounded-xl text-xs sm:text-[13px] font-semibold text-white shadow-lg pointer-events-none tracking-wide antialiased animate-pop-fade ${positionClasses}`}
      style={{ backgroundColor: bgColor, animationDelay: `${delay}s` }}
    >
      {text}
      {/* CSS Triangle Pointer (Cleaner than rotated div) */}
      <svg
        className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-3 h-3"
        viewBox="0 0 12 6"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0 0L6 6L12 0H0Z" fill={bgColor} />
      </svg>
    </div>
  )
}
