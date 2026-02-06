import { Outlet } from 'react-router-dom'
import { Header } from './Header'

interface AppLayoutProps {
  onExportCSV?: () => void
  onImportCSV?: () => void
}

export function AppLayout({ onExportCSV, onImportCSV }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-gray-950">
      <Header onExportCSV={onExportCSV} onImportCSV={onImportCSV} />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
