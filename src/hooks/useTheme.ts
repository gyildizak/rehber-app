import { create } from 'zustand'
import { useEffect } from 'react'

export type Theme = 'light' | 'dark' | 'system'

interface ThemeStore {
  theme: Theme
  setTheme: (theme: Theme) => void
  isDark: boolean
}

const useThemeStore = create<ThemeStore>((set) => {
  // Get initial theme from localStorage
  const getInitialTheme = (): Theme => {
    const stored = localStorage.getItem('theme') as Theme | null
    if (stored) return stored

    // Check system preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'system'
    }
    return 'light'
  }

  const initialTheme = getInitialTheme()

  return {
    theme: initialTheme,
    isDark: false,
    setTheme: (theme: Theme) => {
      localStorage.setItem('theme', theme)
      set({ theme })
      applyTheme(theme)
    },
  }
})

// Apply theme to document
function applyTheme(theme: Theme) {
  const html = document.documentElement
  const isDark =
    theme === 'dark' ||
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)

  if (isDark) {
    html.classList.add('dark')
  } else {
    html.classList.remove('dark')
  }

  useThemeStore.setState({ isDark })
}

// Hook to use theme
export function useTheme() {
  const { theme, setTheme, isDark } = useThemeStore()

  useEffect(() => {
    // Apply theme on mount
    applyTheme(theme)

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      if (theme === 'system') {
        applyTheme('system')
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme])

  return {
    theme,
    setTheme,
    isDark,
    toggleTheme: () => {
      const newTheme: Theme = theme === 'light' ? 'dark' : 'light'
      setTheme(newTheme)
    },
  }
}
