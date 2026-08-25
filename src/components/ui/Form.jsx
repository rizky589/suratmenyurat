import { forwardRef } from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'

const fieldBase =
  'w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent disabled:cursor-not-allowed disabled:opacity-60'

export function Label({ className = '', ...props }) {
  return (
    <LabelPrimitive.Root
      className={`block text-sm font-semibold text-foreground ${className}`}
      {...props}
    />
  )
}

export const Input = forwardRef(function Input({ className = '', ...props }, ref) {
  return <input ref={ref} className={`${fieldBase} ${className}`} {...props} />
})

export const Textarea = forwardRef(function Textarea({ className = '', rows = 4, ...props }, ref) {
  return <textarea ref={ref} rows={rows} className={`${fieldBase} resize-y ${className}`} {...props} />
})

export function FieldError({ children }) {
  if (!children) return null
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-destructive">
      {children}
    </p>
  )
}

export function Field({ label, htmlFor, error, hint, children }) {
  return (
    <div className="space-y-1.5">
      {label && <Label htmlFor={htmlFor}>{label}</Label>}
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      <FieldError>{error}</FieldError>
    </div>
  )
}
