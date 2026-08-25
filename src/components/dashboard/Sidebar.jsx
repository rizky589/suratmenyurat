import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, Inbox, Send, FilePlus2, LayoutTemplate,
  Building2, Archive, Settings, LogOut, Mail, Loader2,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { to: '/app', end: true, icon: LayoutDashboard, label: 'Beranda' },
  { to: '/app/surat-masuk', icon: Inbox, label: 'Surat Masuk' },
  { to: '/app/surat-keluar', icon: Send, label: 'Surat Keluar' },
  { to: '/app/surat/baru', icon: FilePlus2, label: 'Buat Surat' },
  { to: '/app/template', icon: LayoutTemplate, label: 'Template Surat' },
  { to: '/app/desa', icon: Building2, label: 'Desa' },
  { to: '/app/arsip', icon: Archive, label: 'Arsip' },
  { to: '/app/pengaturan', icon: Settings, label: 'Pengaturan' },
]

export function SignOutButton({ className = '', onDone }) {
  const navigate = useNavigate()
  const { signOut } = useAuth()
  const [loading, setLoading] = useState(false)

  async function handleSignOut() {
    if (loading) return
    try {
      setLoading(true)
      await signOut()
      if (onDone) onDone()
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={loading}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-muted-foreground transition-all duration-200 hover:bg-destructive/10 hover:text-destructive disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {loading ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <LogOut size={18} aria-hidden="true" />}
      {loading ? 'Keluar...' : 'Keluar'}
    </button>
  )
}

export function SidebarContent({ onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <NavLink
        to="/app"
        onClick={onNavigate}
        className="flex items-center gap-2.5 px-4 py-5 font-extrabold tracking-tight text-foreground"
      >
        <img src="/logolabura.png" alt="Logo SuratMenyurat" className="h-9 w-9 object-contain" />
        Surat<span className="-ml-2 text-primary">Menyurat</span>
      </NavLink>

      <nav aria-label="Menu dashboard" className="mt-2 flex-1 space-y-1 px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                isActive ? 'text-primary' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active"
                    className="absolute inset-0 -z-10 rounded-xl bg-primary/10 ring-1 ring-primary/25"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <item.icon size={18} strokeWidth={isActive ? 2.4 : 2} aria-hidden="true" />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <SignOutButton />
      </div>
    </div>
  )
}

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-border bg-card/60 backdrop-blur-xl lg:block">
      <SidebarContent />
    </aside>
  )
}
