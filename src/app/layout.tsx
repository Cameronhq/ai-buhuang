import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/shared/Nav'
import { Footer } from '@/components/shared/Footer'
import { PostHogProvider } from '@/components/shared/PostHogProvider'

export const metadata: Metadata = {
  title: 'AI不慌 — 别学 AI 了，直接用起来',
  description:
    '不用学 AI，直接用起来。AI不慌帮你诊断工作流，一键生成可运行的 AI 方案。',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">
        <PostHogProvider>
          <Nav />
          <main className="pt-14">{children}</main>
          <Footer />
        </PostHogProvider>
      </body>
    </html>
  )
}
