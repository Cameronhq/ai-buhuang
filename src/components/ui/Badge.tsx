import { type ReactNode } from 'react'

type BadgeVariant = 'high' | 'medium' | 'low' | 'accent'

interface BadgeProps {
  variant: BadgeVariant
  children: ReactNode
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  high: 'bg-brand-danger-bg text-brand-danger',
  medium: 'bg-brand-elevated text-brand-text-secondary',
  low: 'bg-brand-success-bg text-brand-success',
  accent: 'bg-brand-accent/10 text-brand-accent',
}

export function Badge({ variant, children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
