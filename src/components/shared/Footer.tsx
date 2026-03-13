import Link from 'next/link'

const footerLinks = [
  { label: '关于', href: '/about' },
  { label: '隐私', href: '/privacy' },
  { label: '联系', href: '/contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-brand-border-subtle">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
        <p className="text-sm text-brand-text-secondary">© 2025 AI不慌</p>
        <div className="flex items-center gap-4">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-brand-text-placeholder transition-colors hover:text-brand-text-secondary"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
