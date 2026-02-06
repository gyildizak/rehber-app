import { Link } from 'react-router-dom'
import { Star, Mail, Phone, Edit2, Trash2 } from 'lucide-react'
import { Contact } from '@/types/contact'
import { getInitials } from '@/lib/utils'

interface ContactCardProps {
  contact: Contact
  onFavoriteClick: (id: string, isFavorite: boolean) => void
  onDeleteClick: (id: string) => void
}

export function ContactCard({ contact, onFavoriteClick, onDeleteClick }: ContactCardProps) {
  const initials = getInitials(contact.first_name, contact.last_name || undefined)

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow transition hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
      {/* Card Header with Avatar and Actions */}
      <div className="flex items-start justify-between border-b border-gray-100 p-4 dark:border-gray-800">
        <Link to={`/contact/${contact.id}`} className="flex items-center gap-3 flex-1">
          {/* Avatar */}
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600 dark:bg-blue-900 dark:text-blue-300">
            {contact.avatar_url ? (
              <img
                src={contact.avatar_url}
                alt={contact.full_name}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              initials
            )}
          </div>

          {/* Name */}
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-white">{contact.full_name}</h3>
            {contact.company && <p className="text-sm text-gray-600 dark:text-gray-400">{contact.company}</p>}
          </div>
        </Link>

        {/* Favorite button */}
        <button
          onClick={(e) => {
            e.preventDefault()
            onFavoriteClick(contact.id, !contact.is_favorite)
          }}
          className="rounded p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          title={contact.is_favorite ? 'Favoriden Çıkar' : 'Favorilere Ekle'}
        >
          <Star
            className={`h-5 w-5 ${
              contact.is_favorite
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-400 dark:text-gray-600'
            }`}
          />
        </button>
      </div>

      {/* Contact Info */}
      <div className="space-y-2 px-4 py-3">
        {contact.phone && (
          <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <Phone className="h-4 w-4 text-gray-400 dark:text-gray-600" />
            <a href={`tel:${contact.phone}`} className="hover:text-blue-600">
              {contact.phone}
            </a>
          </div>
        )}

        {contact.email && (
          <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <Mail className="h-4 w-4 text-gray-400 dark:text-gray-600" />
            <a href={`mailto:${contact.email}`} className="hover:text-blue-600">
              {contact.email}
            </a>
          </div>
        )}
      </div>

      {/* Tags */}
      {contact.tags && contact.tags.length > 0 && (
        <div className="border-t border-gray-100 px-4 py-2 dark:border-gray-800">
          <div className="flex flex-wrap gap-1">
            {contact.tags.map((tag) => (
              <span
                key={tag.id}
                className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium text-white"
                style={{ backgroundColor: tag.color }}
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Card Footer with Actions */}
      <div className="flex items-center justify-end gap-2 border-t border-gray-100 p-3 dark:border-gray-800">
        <Link
          to={`/edit/${contact.id}`}
          className="rounded p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
          title="Düzenle"
        >
          <Edit2 className="h-4 w-4" />
        </Link>

        <button
          onClick={(e) => {
            e.preventDefault()
            onDeleteClick(contact.id)
          }}
          className="rounded p-2 text-gray-600 hover:bg-red-50 hover:text-red-600 dark:text-gray-400 dark:hover:bg-red-900/20 dark:hover:text-red-400"
          title="Sil"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
