import { ReactNode, useEffect } from 'react'
import { useTheme } from '@/hooks/useTheme'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { theme } = useTheme()

  useEffect(() => {
    // Apply theme class to html element
    const html = document.documentElement
    if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
  }, [theme])

  return <>{children}</>
}
