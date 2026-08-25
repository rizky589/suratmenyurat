import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, Moon, Sun, User } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { SidebarContent } from './Sidebar'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'

export default function Header({ title }) {
  const [mobileNav, setMobileNav] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const { profile } = useAuth()
  const navigate = useNavigate()

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setMobileNav(true)}
            aria-label="Buka menu navigasi"
            className="grid h-10 w-10 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground cursor-pointer lg:hidden"
          >
            <Menu size={20} aria-hidden="true" />
          </button>

          <h1 className="min-w-0 flex-1 truncate text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
            {title}
          </h1>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="grid h-10 w-10 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground cursor-pointer"
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                aria-label="Menu pengguna"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm font-extrabold text-white shadow-md shadow-primary/25 transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {(profile?.nama_lengkap || 'U')
                  .split(' ')
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase()}
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="z-[70] min-w-[13rem] rounded-2xl glass-strong p-2 shadow-glass-lg"
              >
                <div className="border-b border-border px-3 pb-2.5 pt-1.5">
                  <p className="truncate text-sm font-bold text-foreground">{profile?.nama_lengkap ?? 'Pengguna'}</p>
                  <p className="truncate text-xs text-muted-foreground">{profile?.email ?? profile?.jabatan}</p>
                </div>
                <DropdownMenu.Item
                  className="mt-1 flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground outline-none transition-colors focus:bg-primary/10 data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                  onSelect={() => navigate('/app/pengaturan')}
                >
                  <User size={15} aria-hidden="true" /> Pengaturan
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </header>

      <AnimatePresence>
        {mobileNav && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNav(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] border-r border-border bg-card shadow-glass-lg lg:hidden"
              aria-label="Navigasi samping"
            >
              <SidebarContent onNavigate={() => setMobileNav(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
