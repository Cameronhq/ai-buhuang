'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { CreditDisplay } from '@/components/shared/CreditDisplay'

const navItems = [
  { label: '诊断', href: '/diagnosis' },
  { label: '工作台', href: '/workspace' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 h-14 transition-colors duration-200 ${
        scrolled
          ? 'bg-brand-bg/80 backdrop-blur-md border-b border-brand-border'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-display font-black text-xl tracking-tight"
        >
          AI不慌
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-brand-text-secondary transition-colors hover:text-brand-text"
            >
              {item.label}
            </Link>
          ))}
          <CreditDisplay />
          <Link
            href="/auth/login"
            className="rounded-xl bg-brand-inverted px-4 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            登录
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-brand-text"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 top-14 z-40 bg-brand-bg md:hidden">
          <div className="flex flex-col gap-2 px-6 pt-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-lg font-medium text-brand-text transition-colors hover:bg-brand-elevated"
              >
                {item.label}
              </Link>
            ))}
            <div className="my-2 border-t border-brand-border-subtle" />
            <div className="px-4 py-3">
              <CreditDisplay />
            </div>
            <Link
              href="/auth/login"
              onClick={() => setMobileOpen(false)}
              className="mx-4 mt-2 rounded-xl bg-brand-inverted py-3 text-center text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              登录
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
