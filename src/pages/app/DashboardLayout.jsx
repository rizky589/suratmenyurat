import { Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

const titles = {
  '/app': 'Beranda',
  '/app/surat-masuk': 'Surat Masuk',
  '/app/surat-keluar': 'Surat Keluar',
  '/app/arsip': 'Arsip Surat',
  '/app/surat/baru': 'Buat Surat Baru',
  '/app/template': 'Template Surat',
  '/app/desa': 'Direktori Desa',
  '/app/pengaturan': 'Pengaturan',
}

export default function DashboardLayout() {
  const { pathname } = useLocation()

  let title = 'Dashboard'
  if (titles[pathname]) title = titles[pathname]
  else if (pathname.startsWith('/app/surat/')) title = 'Detail Surat'

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:pl-64">
        <Header title={title} />
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  )
}
