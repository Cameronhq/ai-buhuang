import { type ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  hover?: boolean
  className?: string
}

export function Card({ children, hover = false, className = '' }: CardProps) {
  return (
    <div
      className={[
        'bg-brand-surface border border-brand-border rounded-2xl p-6',
        hover && 'transition-shadow duration-200 hover:shadow-md',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  )
}
