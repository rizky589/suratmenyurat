import * as RadixDialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'

export const Root = RadixDialog.Root

export function Content({ title, children, className = '' }) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out" />
      <RadixDialog.Content
        className={`glass-strong fixed left-1/2 top-1/2 z-[65] w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl p-6 shadow-glass-lg focus:outline-none sm:p-7 ${className}`}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <RadixDialog.Title className="text-lg font-extrabold tracking-tight text-foreground">
            {title}
          </RadixDialog.Title>
          <RadixDialog.Close
            aria-label="Tutup dialog"
            className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
          >
            <X size={17} aria-hidden="true" />
          </RadixDialog.Close>
        </div>
        {children}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  )
}
