import { useState } from 'react'
import { ContactList } from '@/components/contacts/ContactList'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { useContacts, useToggleFavorite, useDeleteContact } from '@/hooks/useContacts'
import { useDebounce } from '@/hooks/useDebounce'
import type { ContactFilters, ContactSortOptions } from '@/types/contact'

export function ContactsPage() {
  // State for search and filters
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)
  const [hasEmailFilter, setHasEmailFilter] = useState(false)
  const [hasPhoneFilter, setHasPhoneFilter] = useState(false)
  const [sortOption, setSortOption] = useState<ContactSortOptions>({ field: 'full_name', direction: 'asc' })
  const [currentPage, setCurrentPage] = useState(1)

  // Debounce search term
  const debouncedSearchTerm = useDebounce(searchTerm, 500)

  // Build filters object
  const filters: ContactFilters = {
    searchTerm: debouncedSearchTerm,
    tags: selectedTags.length > 0 ? selectedTags : undefined,
    isFavorite: showFavoritesOnly || undefined,
    hasEmail: hasEmailFilter || undefined,
    hasPhone: hasPhoneFilter || undefined,
  }

  // Fetch contacts
  const { data, isLoading, error } = useContacts(filters, sortOption, currentPage)
  const contacts = data?.contacts || []
  const total = data?.total || 0

  // Mutations
  const toggleFavoriteMutation = useToggleFavorite()
  const deleteContactMutation = useDeleteContact()

  const handleFavoriteClick = (id: string, isFavorite: boolean) => {
    toggleFavoriteMutation.mutate({ id, isFavorite })
  }

  const handleDeleteClick = (id: string) => {
    if (window.confirm('Bu kişiyi silmek istediğinize emin misiniz?')) {
      deleteContactMutation.mutate(id)
    }
  }

  const handleClearFilters = () => {
    setSearchTerm('')
    setSelectedTags([])
    setShowFavoritesOnly(false)
    setHasEmailFilter(false)
    setHasPhoneFilter(false)
    setSortOption({ field: 'full_name', direction: 'asc' })
    setCurrentPage(1)
  }

  if (error) {
    return (
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
          <p className="text-red-700 dark:text-red-400">
            Kişiler yüklenirken hata oluştu. Lütfen daha sonra tekrar deneyin.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900">
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Page Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Kişiler</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Toplam {total} kişi
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Ada, telefona, e-postaya göre ara..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setCurrentPage(1)
              }}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
            />
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-wrap gap-2">
            {searchTerm && (
              <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                Arama: {searchTerm}
                <button
                  onClick={() => setSearchTerm('')}
                  className="ml-2 text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-200"
                >
                  ✕
                </button>
              </span>
            )}

            {showFavoritesOnly && (
              <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-sm text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                Sadece Favoriler
                <button
                  onClick={() => setShowFavoritesOnly(false)}
                  className="ml-2 text-yellow-600 hover:text-yellow-900 dark:text-yellow-400 dark:hover:text-yellow-200"
                >
                  ✕
                </button>
              </span>
            )}

            {(searchTerm || showFavoritesOnly || hasEmailFilter || hasPhoneFilter || selectedTags.length > 0) && (
              <button
                onClick={handleClearFilters}
                className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 underline"
              >
                Tüm Filtreleri Temizle
              </button>
            )}
          </div>

          {/* Filter Options Row */}
          <div className="mb-6 flex flex-wrap gap-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showFavoritesOnly}
                onChange={(e) => {
                  setShowFavoritesOnly(e.target.checked)
                  setCurrentPage(1)
                }}
                className="rounded border-gray-300 text-blue-600"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">Sadece Favoriler</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={hasEmailFilter}
                onChange={(e) => {
                  setHasEmailFilter(e.target.checked)
                  setCurrentPage(1)
                }}
                className="rounded border-gray-300 text-blue-600"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">E-posta Olanlar</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={hasPhoneFilter}
                onChange={(e) => {
                  setHasPhoneFilter(e.target.checked)
                  setCurrentPage(1)
                }}
                className="rounded border-gray-300 text-blue-600"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">Telefon Olanlar</span>
            </label>

            {/* Sort Dropdown */}
            <select
              value={`${sortOption.field}-${sortOption.direction}`}
              onChange={(e) => {
                const [field, direction] = e.target.value.split('-')
                setSortOption({
                  field: field as 'full_name' | 'created_at' | 'updated_at' | 'company',
                  direction: direction as 'asc' | 'desc',
                })
              }}
              className="rounded border border-gray-300 bg-white px-3 py-1 text-sm text-gray-700 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300"
            >
              <option value="full_name-asc">İsim (A-Z)</option>
              <option value="full_name-desc">İsim (Z-A)</option>
              <option value="created_at-desc">En Yeni</option>
              <option value="created_at-asc">En Eski</option>
              <option value="company-asc">Şirket (A-Z)</option>
            </select>
          </div>

          {/* Contact List */}
          {isLoading ? (
            <LoadingSpinner message="Kişiler yükleniyor..." />
          ) : (
            <ContactList
              contacts={contacts}
              isLoading={isLoading}
              isEmpty={contacts.length === 0}
              onFavoriteClick={handleFavoriteClick}
              onDeleteClick={handleDeleteClick}
            />
          )}

          {/* Pagination */}
          {total > 50 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Önceki
              </button>
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Sayfa {currentPage} / {Math.ceil(total / 50)}
              </span>
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage * 50 >= total}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Sonraki
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
