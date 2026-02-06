import { useNavigate, useParams } from 'react-router-dom'
import { ContactForm } from '@/components/contacts/ContactForm'
import { useContact, useUpdateContact } from '@/hooks/useContacts'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { CreateContactInput, UpdateContactInput } from '@/types/contact'

export function EditContactPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  if (!id) {
    return <div>Kişi bulunamadı</div>
  }

  const { data: contact, isLoading } = useContact(id)
  const updateMutation = useUpdateContact()

  const handleSubmit = async (data: CreateContactInput | UpdateContactInput) => {
    try {
      await updateMutation.mutateAsync(data as UpdateContactInput)
      navigate(`/contact/${id}`)
    } catch (error) {
      console.error('Failed to update contact:', error)
    }
  }

  if (isLoading) {
    return <LoadingSpinner message="Kişi yükleniyor..." fullScreen />
  }

  if (!contact) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <p>Kişi bulunamadı</p>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900">
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6">
            <button
              onClick={() => navigate(-1)}
              className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 mb-4"
            >
              ← Geri
            </button>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {contact.full_name} - Düzenle
            </h1>
          </div>

          <ContactForm
            initialData={contact}
            onSubmit={handleSubmit}
            isLoading={updateMutation.isPending}
          />
        </div>
      </div>
    </div>
  )
}
