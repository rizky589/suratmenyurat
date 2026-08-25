const tones = {
  muted: 'bg-muted text-muted-foreground border-border',
  info: 'bg-primary/10 text-primary border-primary/25',
  success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
  warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25',
  danger: 'bg-destructive/10 text-destructive border-destructive/25',
  accent: 'bg-accent/10 text-accent border-accent/25',
}

const dotTones = {
  muted: 'bg-slate-400',
  info: 'bg-primary',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-destructive',
  accent: 'bg-accent',
}

export default function Badge({ tone = 'muted', dot = false, className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tones[tone] ?? tones.muted} ${className}`}
    >
      {dot && <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dotTones[tone] ?? dotTones.muted}`} />}
      {children}
    </span>
  )
}
