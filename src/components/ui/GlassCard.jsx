import { motion } from 'framer-motion'

export default function GlassCard({
  className = '',
  interactive = false,
  children,
  ...props
}) {
  return (
    <motion.div
      className={`glass relative overflow-hidden rounded-2xl ${interactive ? 'cursor-pointer transition-shadow duration-300 hover:shadow-card-hover' : ''} ${className}`}
      {...(interactive
        ? {
            whileHover: { y: -4 },
            transition: { type: 'spring', stiffness: 300, damping: 24 },
          }
        : {})}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 via-transparent to-transparent"
      />
      {children}
    </motion.div>
  )
}
