'use client'

import { useState, useRef, useEffect } from 'react'
import { MoreHorizontal, Plus, ChevronDown } from 'lucide-react'

const DOT_COLORS = [
  'bg-brand-accent',
  'bg-brand-success',
  'bg-brand-info',
  'bg-brand-danger',
  'bg-[#A78BFA]',
  'bg-[#F472B6]',
]

export interface SidebarWorkflow {
  id: string
  name: string
}

interface WorkflowSidebarProps {
  workflows: SidebarWorkflow[]
  selectedId: string | null
  onSelect: (id: string) => void
  onAdd: () => void
  onRename: (id: string) => void
  onDeactivate: (id: string) => void
}

function ContextMenu({
  onRename,
  onDeactivate,
  onClose,
}: {
  onRename: () => void
  onDeactivate: () => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [onClose])

  return (
    <div
      ref={ref}
      className="absolute right-0 top-full z-20 mt-1 w-28 rounded-xl border border-brand-border bg-brand-surface py-1 shadow-lg"
    >
      <button
        onClick={() => { onRename(); onClose() }}
        className="w-full px-3 py-1.5 text-left text-sm hover:bg-brand-elevated"
      >
        重命名
      </button>
      <button
        onClick={() => { onDeactivate(); onClose() }}
        className="w-full px-3 py-1.5 text-left text-sm text-brand-danger hover:bg-brand-elevated"
      >
        停用
      </button>
    </div>
  )
}

export function WorkflowSidebar({
  workflows,
  selectedId,
  onSelect,
  onAdd,
  onRename,
  onDeactivate,
}: WorkflowSidebarProps) {
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)

  const VISIBLE_LIMIT = 8
  const hasMore = workflows.length > VISIBLE_LIMIT
  const visible = showAll ? workflows : workflows.slice(0, VISIBLE_LIMIT)

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-60 md:shrink-0 md:flex-col md:border-r md:border-brand-border md:bg-brand-surface">
        <div className="px-4 pt-5 pb-3">
          <h2 className="text-sm font-semibold text-brand-text-tertiary">我的 Workflow</h2>
        </div>

        <nav className="flex-1 overflow-y-auto px-2">
          {visible.map((wf, i) => {
            const active = wf.id === selectedId
            return (
              <div key={wf.id} className="group relative">
                <button
                  onClick={() => onSelect(wf.id)}
                  className={[
                    'flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors',
                    active
                      ? 'bg-brand-elevated font-semibold'
                      : 'hover:bg-brand-elevated/60',
                  ].join(' ')}
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${DOT_COLORS[i % DOT_COLORS.length]}`} />
                  <span className="truncate">{wf.name}</span>
                </button>

                <div className="absolute right-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setMenuOpenId(menuOpenId === wf.id ? null : wf.id)
                    }}
                    className="rounded-md p-1 hover:bg-brand-border"
                  >
                    <MoreHorizontal className="h-4 w-4 text-brand-text-tertiary" />
                  </button>
                  {menuOpenId === wf.id && (
                    <ContextMenu
                      onRename={() => onRename(wf.id)}
                      onDeactivate={() => onDeactivate(wf.id)}
                      onClose={() => setMenuOpenId(null)}
                    />
                  )}
                </div>
              </div>
            )
          })}

          {hasMore && !showAll && (
            <button
              onClick={() => setShowAll(true)}
              className="flex w-full items-center gap-1.5 px-3 py-2 text-sm text-brand-text-tertiary hover:text-brand-text transition-colors"
            >
              <ChevronDown className="h-3.5 w-3.5" />
              查看全部（{workflows.length}）
            </button>
          )}
        </nav>

        <div className="border-t border-brand-border p-3">
          <button
            onClick={onAdd}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-brand-text-secondary transition-colors hover:bg-brand-elevated"
          >
            <Plus className="h-4 w-4" />
            添加更多 Workflow
          </button>
        </div>
      </aside>

      {/* Mobile bottom tabs */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-1 overflow-x-auto border-t border-brand-border bg-brand-surface px-2 py-2 md:hidden">
        {workflows.map((wf, i) => {
          const active = wf.id === selectedId
          return (
            <button
              key={wf.id}
              onClick={() => onSelect(wf.id)}
              className={[
                'flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs transition-colors',
                active ? 'bg-brand-elevated font-semibold' : 'text-brand-text-secondary',
              ].join(' ')}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${DOT_COLORS[i % DOT_COLORS.length]}`} />
              {wf.name}
            </button>
          )
        })}
        <button
          onClick={onAdd}
          className="flex shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-brand-text-tertiary"
        >
          <Plus className="h-3.5 w-3.5" />
          添加
        </button>
      </nav>
    </>
  )
}
