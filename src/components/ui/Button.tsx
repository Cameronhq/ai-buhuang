'use client'

import { type ReactNode } from 'react'
import { Loader2 } from 'lucide-react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'accent'
type Size = 'sm' | 'md' | 'lg'

interface ButtonBaseProps {
  variant?: Variant
  size?: Size
  loading?: boolean
  disabled?: boolean
  children: ReactNode
  className?: string
}

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: never
  }

type ButtonAsAnchor = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string
  }

export type ButtonProps = ButtonAsButton | ButtonAsAnchor

const variantStyles: Record<Variant, string> = {
  primary: 'bg-brand-inverted text-white hover:opacity-90',
  secondary:
    'border border-brand-border bg-brand-surface hover:bg-brand-elevated',
  ghost: 'text-brand-text-secondary hover:bg-brand-elevated',
  accent: 'bg-brand-accent text-white hover:opacity-90',
}

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5',
  lg: 'px-6 py-3 text-lg',
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    children,
    className = '',
    ...rest
  } = props

  const base = [
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium',
    'transition-all duration-200',
    'disabled:opacity-50 disabled:pointer-events-none',
    variantStyles[variant],
    sizeStyles[size],
    className,
  ].join(' ')

  const content = (
    <>
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </>
  )

  if ('href' in rest && rest.href) {
    const { href, ...anchorProps } = rest as ButtonAsAnchor
    return (
      <a
        href={href}
        className={base}
        aria-disabled={disabled || loading}
        {...anchorProps}
      >
        {content}
      </a>
    )
  }

  const buttonProps = rest as Omit<ButtonAsButton, keyof ButtonBaseProps>
  return (
    <button
      className={base}
      disabled={disabled || loading}
      {...buttonProps}
    >
      {content}
    </button>
  )
}
