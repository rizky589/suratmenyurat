import { forwardRef } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 hover:shadow-primary/35',
  accent: 'bg-accent text-accent-foreground shadow-lg shadow-accent/25 hover:bg-accent/90',
  outline:
    'border border-border bg-transparent text-foreground hover:bg-muted/60',
  glass: 'glass text-foreground hover:bg-white/10 dark:hover:bg-white/5',
  ghost: 'bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted/60',
  danger: 'bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-lg shadow-destructive/25',
}

const sizes = {
  sm: 'h-9 px-3.5 text-sm gap-1.5 rounded-lg',
  md: 'h-11 px-5 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-7 text-base gap-2 rounded-xl sm:h-[3.25rem] sm:px-8',
  icon: 'h-10 w-10 rounded-xl justify-center',
}

const Button = forwardRef(function Button(
  { className = '', variant = 'primary', size = 'md', asChild = false, type, ...props },
  ref,
) {
  const Comp = asChild ? Slot : motion.button
  const base =
    'inline-flex select-none items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 cursor-pointer'
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  if (asChild) {
    return (
      <Slot ref={ref} className={cls} type={type} {...props} />
    )
  }
  return (
    <Comp
      ref={ref}
      className={cls}
      type={type ?? 'button'}
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.02 }}
      {...props}
    />
  )
})

export default Button
