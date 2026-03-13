'use client'

import { useState, useRef, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { getInviteUrl } from '@/lib/referral'
import {
  LogOut,
  User,
  Coins,
  UserPlus,
  Settings,
  Check,
  Copy,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

interface UserMenuProps {
  user: {
    id: string
    email?: string | null
    user_metadata?: { full_name?: string; avatar_url?: string }
  }
}

export function UserMenu({ user }: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const [showInvite, setShowInvite] = useState(false)
  const [copied, setCopied] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
        setShowInvite(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const displayName =
    user.user_metadata?.full_name || user.email?.split('@')[0] || '用户'
  const avatarUrl = user.user_metadata?.avatar_url
  const inviteUrl = getInviteUrl(user.id)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const menuItems = [
    {
      label: '我的积分明细',
      icon: Coins,
      action: () => router.push('/workspace/credits'),
    },
    {
      label: '邀请好友',
      icon: UserPlus,
      action: () => setShowInvite(true),
    },
    {
      label: '设置',
      icon: Settings,
      action: () => router.push('/workspace/settings'),
    },
  ]

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => {
          setOpen((v) => !v)
          setShowInvite(false)
        }}
        className="flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface px-3 py-1.5 hover:bg-brand-elevated transition-colors"
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt=""
            className="h-6 w-6 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-elevated">
            <User className="h-3.5 w-3.5 text-brand-text-secondary" />
          </div>
        )}
        <span className="max-w-[100px] truncate text-sm text-brand-text">
          {displayName}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-brand-border bg-brand-surface shadow-lg animate-fadeIn z-50">
          {showInvite ? (
            <div className="p-4">
              <p className="mb-2 text-sm font-medium text-brand-text">
                邀请好友，双方各得 50 积分
              </p>
              <div className="flex items-center gap-2 rounded-lg border border-brand-border bg-brand-elevated px-3 py-2">
                <span className="flex-1 truncate text-xs text-brand-text-secondary">
                  {inviteUrl}
                </span>
                <button
                  onClick={handleCopy}
                  className="shrink-0 text-brand-text-tertiary hover:text-brand-text transition-colors"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-brand-success" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="py-1">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={item.action}
                  className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-brand-text hover:bg-brand-elevated transition-colors"
                >
                  <item.icon className="h-4 w-4 text-brand-text-tertiary" />
                  {item.label}
                </button>
              ))}

              <div className="mx-3 my-1 border-t border-brand-border" />

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-brand-danger hover:bg-brand-danger-bg transition-colors"
              >
                <LogOut className="h-4 w-4" />
                退出登录
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
