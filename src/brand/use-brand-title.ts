import { useEffect } from 'react'

import { APP_CONFIG } from '#shared/config/app'

export function useBrandTitle(page: string) {
  useEffect(() => {
    document.title = `${APP_CONFIG.title} · ${page}`
    return () => {
      document.title = APP_CONFIG.title
    }
  }, [page])
}
