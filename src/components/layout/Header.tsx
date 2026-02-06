import { Link } from 'react-router-dom'
import { useTheme } from '@/hooks/useTheme'
import { Sun, Moon, Plus, Download, Upload, BookOpen } from 'lucide-react'

interface HeaderProps {
  onExportCSV?: () => void
  onImportCSV?: () => void
}

export function Header({ onExportCSV, onImportCSV }: HeaderProps) {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo/Title */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 text-white font-semibold shadow-md group-hover:shadow-lg group-hover:from-blue-700 group-hover:to-blue-800 transition-all">
            <BookOpen className="h-6 w-6" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Kişi Yönetim Sistemi</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Tüm kişileriniz burada</p>
          </div>
        </Link>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* CSV Buttons */}
          {onExportCSV && (
            <button
              onClick={onExportCSV}
              className="inline-flex items-center gap-2 rounded-md bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              title="CSV İndir"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">İndir</span>
            </button>
          )}

          {onImportCSV && (
            <button
              onClick={onImportCSV}
              className="inline-flex items-center gap-2 rounded-md bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              title="CSV Yükle"
            >
              <Upload className="h-4 w-4" />
              <span className="hidden sm:inline">Yükle</span>
            </button>
          )}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-md bg-gray-100 p-2 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            aria-label="Tema Değiştir"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* New Contact Button */}
          <Link
            to="/add"
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            <span>Yeni</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
