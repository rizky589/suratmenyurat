import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import ProtectedRoute from './components/dashboard/ProtectedRoute'

const LandingPage = lazy(() => import('./pages/LandingPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const RegisterPage = lazy(() => import('./pages/RegisterPage'))
const DashboardLayout = lazy(() => import('./pages/app/DashboardLayout'))
const DashboardHome = lazy(() => import('./pages/app/DashboardHome'))
const SuratList = lazy(() => import('./pages/app/SuratList'))
const SuratForm = lazy(() => import('./pages/app/SuratForm'))
const SuratDetail = lazy(() => import('./pages/app/SuratDetail'))
const TemplateSurat = lazy(() => import('./pages/app/TemplateSurat'))
const DaftarDesa = lazy(() => import('./pages/app/DaftarDesa'))
const Pengaturan = lazy(() => import('./pages/app/Pengaturan'))

function RouteFallback() {
  return (
    <div className="grid min-h-[60vh] place-items-center bg-background" role="status" aria-label="Memuat halaman">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-primary/25 border-t-primary" aria-hidden="true" />
    </div>
  )
}

function page(element) {
  return <Suspense fallback={<RouteFallback />}>{element}</Suspense>
}

export default function App() {
  const location = useLocation()
  return (
    <Routes location={location}>
      <Route path="/" element={page(<LandingPage />)} />
      <Route path="/login" element={page(<LoginPage />)} />
      <Route path="/register" element={page(<RegisterPage />)} />
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            {page(<DashboardLayout />)}
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} />
        <Route path="surat-masuk" element={<SuratList mode="masuk" />} />
        <Route path="surat-keluar" element={<SuratList mode="keluar" />} />
        <Route path="arsip" element={<SuratList mode="semua" />} />
        <Route path="surat" element={<Navigate to="/app/arsip" replace />} />
        <Route path="surat/baru" element={<SuratForm />} />
        <Route path="surat/:id" element={<SuratDetail />} />
        <Route path="template" element={<TemplateSurat />} />
        <Route path="desa" element={<DaftarDesa />} />
        <Route path="pengaturan" element={<Pengaturan />} />
        <Route path="profil" element={<Navigate to="/app/pengaturan" replace />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
