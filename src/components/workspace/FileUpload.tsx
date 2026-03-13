'use client'

import { useCallback, useRef, useState } from 'react'
import { Upload, File as FileIcon, X } from 'lucide-react'

const MAX_SIZE = 20 * 1024 * 1024

interface FileUploadProps {
  accept?: string
  onUpload: (path: string) => void
}

export function FileUpload({ accept, onUpload }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [fileName, setFileName] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleFile = useCallback(
    async (file: File) => {
      setError(null)
      if (file.size > MAX_SIZE) {
        setError('文件大小不能超过 20MB')
        return
      }

      setUploading(true)
      setFileName(file.name)
      setProgress(0)

      const interval = setInterval(() => {
        setProgress((p) => Math.min(p + 15, 90))
      }, 200)

      try {
        const form = new FormData()
        form.append('file', file)
        const res = await fetch('/api/workspace/upload', { method: 'POST', body: form })
        clearInterval(interval)

        if (!res.ok) throw new Error('上传失败')
        const { path } = await res.json()
        setProgress(100)
        onUpload(path)
      } catch {
        clearInterval(interval)
        setError('上传失败，请重试')
        setFileName(null)
        setProgress(0)
      } finally {
        setUploading(false)
      }
    },
    [onUpload],
  )

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) handleFile(file)
    },
    [handleFile],
  )

  const reset = () => {
    setFileName(null)
    setProgress(0)
    setError(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div>
      {!fileName ? (
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          className={[
            'flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed p-6 transition-colors',
            dragging
              ? 'border-brand-accent bg-brand-accent/5'
              : 'border-brand-border hover:border-brand-text-muted',
          ].join(' ')}
        >
          <Upload className="h-6 w-6 text-brand-text-tertiary" />
          <p className="text-sm text-brand-text-secondary">
            拖拽文件到此处，或<span className="text-brand-accent">点击上传</span>
          </p>
          <p className="text-xs text-brand-text-muted">最大 20MB</p>
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-xl border border-brand-border bg-brand-surface p-3">
          <FileIcon className="h-5 w-5 shrink-0 text-brand-text-tertiary" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm">{fileName}</p>
            {uploading && (
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-brand-elevated">
                <div
                  className="h-full rounded-full bg-brand-accent transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>
          {!uploading && (
            <button onClick={reset} className="text-brand-text-tertiary hover:text-brand-text">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) handleFile(file)
        }}
      />

      {error && <p className="mt-2 text-sm text-brand-danger">{error}</p>}
    </div>
  )
}
