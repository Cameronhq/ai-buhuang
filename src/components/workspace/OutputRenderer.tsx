'use client'

import { useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import { Download, Loader2 } from 'lucide-react'
import type { OutputFormat } from '@/types'
import { Button } from '@/components/ui/Button'

interface OutputRendererProps {
  format: OutputFormat
  content: string
  isStreaming: boolean
  fileUrl?: string
}

function ShimmerPlaceholder() {
  return (
    <div className="space-y-3 py-4">
      {[100, 85, 92, 60].map((w, i) => (
        <div
          key={i}
          className="h-4 animate-pulse rounded bg-brand-elevated"
          style={{ width: `${w}%` }}
        />
      ))}
    </div>
  )
}

function MarkdownOutput({ content, isStreaming }: { content: string; isStreaming: boolean }) {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isStreaming) endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [content, isStreaming])

  return (
    <div className="prose prose-sm max-w-none text-brand-text">
      <ReactMarkdown>{content}</ReactMarkdown>
      {isStreaming && (
        <span className="inline-block h-4 w-0.5 animate-blink bg-brand-text" />
      )}
      <div ref={endRef} />
    </div>
  )
}

function TableOutput({ content, isStreaming }: { content: string; isStreaming: boolean }) {
  if (isStreaming) return <ShimmerPlaceholder />

  const lines = content.trim().split('\n').filter(Boolean)
  if (lines.length === 0) return null

  const headers = lines[0].split('|').map((h) => h.trim()).filter(Boolean)
  const rows = lines.slice(2).map((line) =>
    line.split('|').map((c) => c.trim()).filter(Boolean),
  )

  return (
    <div className="overflow-x-auto rounded-xl border border-brand-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-brand-border bg-brand-elevated">
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-2.5 text-left font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className="border-b border-brand-border-subtle last:border-0">
              {row.map((cell, ci) => (
                <td key={ci} className="px-4 py-2.5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function TextOutput({ content, isStreaming }: { content: string; isStreaming: boolean }) {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isStreaming) endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [content, isStreaming])

  return (
    <div className="whitespace-pre-wrap text-sm leading-relaxed">
      {content}
      {isStreaming && (
        <span className="inline-block h-4 w-0.5 animate-blink bg-brand-text" />
      )}
      <div ref={endRef} />
    </div>
  )
}

function FileOutput({ fileUrl }: { fileUrl?: string }) {
  if (!fileUrl) {
    return (
      <div className="flex items-center gap-3 py-8 justify-center text-brand-text-secondary">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span>正在生成文件…</span>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center py-8">
      <Button href={fileUrl} variant="secondary" size="md">
        <Download className="h-4 w-4" />
        下载文件
      </Button>
    </div>
  )
}

export function OutputRenderer({ format, content, isStreaming, fileUrl }: OutputRendererProps) {
  if (!content && !isStreaming && !fileUrl) return null

  if (!content && isStreaming) return <ShimmerPlaceholder />

  return (
    <div className="rounded-2xl border border-brand-border bg-brand-surface p-5">
      {format === 'markdown' && <MarkdownOutput content={content} isStreaming={isStreaming} />}
      {format === 'table' && <TableOutput content={content} isStreaming={isStreaming} />}
      {format === 'text' && <TextOutput content={content} isStreaming={isStreaming} />}
      {format === 'file' && <FileOutput fileUrl={fileUrl} />}
    </div>
  )
}
