import { useNavigate, useParams, Link } from 'react-router-dom'
import { useContact, useDeleteContact } from '@/hooks/useContacts'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { Mail, Phone, Building2, MapPin, Cake, Globe, Edit2, Trash2 } from 'lucide-react'
import { formatPhoneNumber, formatDate, getInitials } from '@/lib/utils'
import { useState } from 'react'

export function ContactDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  if (!id) {
    return <div>Kişi bulunamadı</div>
  }

  const { data: contact, isLoading } = useContact(id)
  const deleteMutation = useDeleteContact()

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(id)
      navigate('/')
    } catch (error) {
      console.error('Failed to delete contact:', error)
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

  const initials = getInitials(contact.first_name, contact.last_name || undefined)

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900">
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 mb-6"
          >
            ← Geri
          </button>

          {/* Header Card */}
          <div className="mb-6 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-2xl font-semibold text-blue-600 dark:bg-blue-900 dark:text-blue-300">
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
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{contact.full_name}</h1>
                  {contact.job_title && (
                    <p className="text-lg text-gray-600 dark:text-gray-400">{contact.job_title}</p>
                  )}
                  {contact.company && (
                    <p className="text-gray-500 dark:text-gray-500">{contact.company}</p>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Link
                  to={`/edit/${id}`}
                  className="rounded-lg bg-blue-600 p-3 text-white hover:bg-blue-700"
                  title="Düzenle"
                >
                  <Edit2 className="h-5 w-5" />
                </Link>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="rounded-lg bg-red-600 p-3 text-white hover:bg-red-700"
                  title="Sil"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Tags */}
            {contact.tags && contact.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {contact.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-white"
                    style={{ backgroundColor: tag.color }}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Details Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* İletişim Bilgileri */}
            <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">İletişim Bilgileri</h2>
              <div className="space-y-3">
                {contact.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Telefon</p>
                      <a href={`tel:${contact.phone}`} className="text-blue-600 hover:underline dark:text-blue-400">
                        {formatPhoneNumber(contact.phone)}
                      </a>
                    </div>
                  </div>
                )}

                {contact.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">E-posta</p>
                      <a href={`mailto:${contact.email}`} className="text-blue-600 hover:underline dark:text-blue-400">
                        {contact.email}
                      </a>
                    </div>
                  </div>
                )}

                {contact.secondary_phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">İkincil Telefon</p>
                      <a href={`tel:${contact.secondary_phone}`} className="text-blue-600 hover:underline dark:text-blue-400">
                        {formatPhoneNumber(contact.secondary_phone)}
                      </a>
                    </div>
                  </div>
                )}

                {contact.secondary_email && (
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">İkincil E-posta</p>
                      <a href={`mailto:${contact.secondary_email}`} className="text-blue-600 hover:underline dark:text-blue-400">
                        {contact.secondary_email}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* İş ve Adres */}
            <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Diğer Bilgiler</h2>
              <div className="space-y-3">
                {contact.company && (
                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Şirket</p>
                      <p className="text-gray-900 dark:text-white">{contact.company}</p>
                    </div>
                  </div>
                )}

                {contact.address && (
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Adres</p>
                      <p className="text-gray-900 dark:text-white">{contact.address}</p>
                      {contact.city && (
                        <p className="text-gray-700 dark:text-gray-300">
                          {contact.city}
                          {contact.country && `, ${contact.country}`}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {contact.website && (
                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Web Sitesi</p>
                      <a href={contact.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">
                        {contact.website}
                      </a>
                    </div>
                  </div>
                )}

                {contact.birthday && (
                  <div className="flex items-start gap-3">
                    <Cake className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Doğum Tarihi</p>
                      <p className="text-gray-900 dark:text-white">{formatDate(contact.birthday)}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Notes */}
          {contact.notes && (
            <div className="mt-6 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Notlar</h2>
              <p className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">{contact.notes}</p>
            </div>
          )}

          {/* Delete Confirmation Modal */}
          {showDeleteConfirm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
              <div className="rounded-lg bg-white p-6 dark:bg-gray-900 max-w-sm">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Kişiyi Sil
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  {contact.full_name} kişisini silmek istediğinize emin misiniz? Bu işlem geri alınamaz.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                  >
                    İptal
                  </button>
                  <button
                    onClick={handleDelete}
                    disabled={deleteMutation.isPending}
                    className="flex-1 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {deleteMutation.isPending ? 'Siliniyor...' : 'Sil'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
