import { Contact } from '@/types/contact'
import { ContactCard } from './ContactCard'
import { ContactListSkeleton } from './ContactListSkeleton'
import { EmptyState } from '@/components/common/EmptyState'

interface ContactListProps {
  contacts: Contact[] | undefined
  isLoading: boolean
  isEmpty: boolean
  onFavoriteClick: (id: string, isFavorite: boolean) => void
  onDeleteClick: (id: string) => void
}

export function ContactList({
  contacts,
  isLoading,
  isEmpty,
  onFavoriteClick,
  onDeleteClick,
}: ContactListProps) {
  if (isLoading) {
    return <ContactListSkeleton />
  }

  if (isEmpty) {
    return (
      <EmptyState
        title="Henüz kişi eklenmemiş"
        description="Yeni kişi ekleyerek başlayın"
        action={{ label: 'Yeni Kişi Ekle', href: '/add' }}
      />
    )
  }

  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {contacts?.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onFavoriteClick={onFavoriteClick}
          onDeleteClick={onDeleteClick}
        />
      ))}
    </div>
  )
}
