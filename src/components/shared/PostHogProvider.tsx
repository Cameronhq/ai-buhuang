'use client'

import posthog from 'posthog-js'
import { useEffect, type ReactNode } from 'react'

export function PostHogProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_POSTHOG_KEY) {
      posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
        api_host:
          process.env.NEXT_PUBLIC_POSTHOG_HOST ??
          'https://us.i.posthog.com',
        capture_pageview: false,
      })
    }
  }, [])

  return <>{children}</>
}
