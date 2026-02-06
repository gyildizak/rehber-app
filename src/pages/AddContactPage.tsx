import { useNavigate } from 'react-router-dom'
import { ContactForm } from '@/components/contacts/ContactForm'
import { useCreateContact } from '@/hooks/useContacts'
import { CreateContactInput, UpdateContactInput } from '@/types/contact'

export function AddContactPage() {
  const navigate = useNavigate()
  const createMutation = useCreateContact()

  const handleSubmit = async (data: CreateContactInput | UpdateContactInput) => {
    try {
      await createMutation.mutateAsync(data as CreateContactInput)
      navigate('/')
    } catch (error) {
      console.error('Failed to create contact:', error)
    }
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Yeni Kişi Ekle</h1>
          </div>

          <ContactForm
            onSubmit={handleSubmit}
            isLoading={createMutation.isPending}
          />
        </div>
      </div>
    </div>
  )
}
