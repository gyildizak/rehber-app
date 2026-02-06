import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

interface EmptyStateProps {
  title: string
  description?: string
  action?: {
    label: string
    href: string
  }
  icon?: React.ReactNode
}

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="mb-4 text-gray-400 dark:text-gray-600">
        {icon || <MessageCircle className="h-12 w-12" />}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
      {description && <p className="mb-6 text-center text-gray-600 dark:text-gray-400">{description}</p>}
      {action && (
        <Link
          to={action.href}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          {action.label}
        </Link>
      )}
    </div>
  )
}
