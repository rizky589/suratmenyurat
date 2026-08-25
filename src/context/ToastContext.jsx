import { createContext, useContext, useState, useCallback, useMemo } from 'react'
import * as RadixToast from '@radix-ui/react-toast'
import { CheckCircle2, AlertCircle, Info } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'

const ToastContext = createContext(null)

const icons = {
  success: <CheckCircle2 size={18} className="text-emerald-500" aria-hidden="true" />,
  error: <AlertCircle size={18} className="text-destructive" aria-hidden="true" />,
  info: <Info size={18} className="text-primary" aria-hidden="true" />,
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const toast = useCallback(({ title, description, tone = 'info' }) => {
    const id = crypto.randomUUID()
    setToasts((t) => [...t.slice(-2), { id, title, description, tone }])
  }, [])

  const dismiss = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }, [])

  const value = useMemo(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      <RadixToast.Provider swipeDirection="right" duration={4000}>
        {children}
        <AnimatePresence>
          {toasts.map((t) => (
            <RadixToast.Root
              key={t.id}
              onOpenChange={(open) => {
                if (!open) dismiss(t.id)
              }}
              forceMount
              asChild
            >
              <li
                className="glass-strong flex items-start gap-3 rounded-2xl p-4 shadow-glass-lg"
                style={{ listStyle: 'none' }}
                data-tone={t.tone}
              >
                <span className="mt-0.5 shrink-0">{icons[t.tone] ?? icons.info}</span>
                <div className="min-w-0 flex-1">
                  <RadixToast.Title className="text-sm font-bold text-foreground">{t.title}</RadixToast.Title>
                  {t.description && (
                    <RadixToast.Description className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {t.description}
                    </RadixToast.Description>
                  )}
                </div>
                <RadixToast.Close
                  aria-label="Tutup notifikasi"
                  className="shrink-0 cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  ×
                </RadixToast.Close>
              </li>
            </RadixToast.Root>
          ))}
        </AnimatePresence>
        <RadixToast.Viewport className="fixed bottom-0 right-0 z-[80] m-3 flex w-[calc(100vw-1.5rem)] max-w-sm flex-col gap-2 outline-none sm:m-4 sm:w-[calc(100vw-2rem)]" />
      </RadixToast.Provider>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast harus dipakai di dalam ToastProvider')
  return ctx
}
