// Pagination
export const DEFAULT_PAGE_SIZE = 50

// Sort options
export const SORT_OPTIONS = [
  { value: 'full_name-asc', label: 'İsim (A-Z)', field: 'full_name' as const, direction: 'asc' as const },
  { value: 'full_name-desc', label: 'İsim (Z-A)', field: 'full_name' as const, direction: 'desc' as const },
  { value: 'created_at-desc', label: 'En Yeni', field: 'created_at' as const, direction: 'desc' as const },
  { value: 'created_at-asc', label: 'En Eski', field: 'created_at' as const, direction: 'asc' as const },
  { value: 'company-asc', label: 'Şirket (A-Z)', field: 'company' as const, direction: 'asc' as const },
]

// UI Messages
export const MESSAGES = {
  // Success
  CONTACT_ADDED: 'Kişi başarıyla eklendi',
  CONTACT_UPDATED: 'Kişi güncellendi',
  CONTACT_DELETED: 'Kişi silindi',
  CSV_EXPORTED: 'Kişiler CSV olarak indirildi',
  CSV_IMPORTED: '{count} kişi başarıyla eklendi',
  CSV_IMPORT_PARTIAL: '{successful} kişi eklendi, {failed} hata',

  // Empty states
  NO_CONTACTS: 'Henüz kişi eklenmemiş',
  NO_SEARCH_RESULTS: 'Arama sonucu bulunamadı',

  // Errors
  ERROR_LOADING: 'Kişiler yüklenirken hata oluştu',
  ERROR_DELETING: 'Kişi silinirken hata oluştu',
  ERROR_SAVING: 'Kişi kaydedilirken hata oluştu',
  ERROR_NETWORK: 'Bağlantı hatası',

  // Confirmations
  CONFIRM_DELETE: 'Bu kişiyi silmek istediğinize emin misiniz?',
  CONFIRM_DELETE_WARNING: 'Bu işlem geri alınamaz',

  // Forms
  FIELD_REQUIRED: '{field} zorunludur',
  INVALID_EMAIL: 'Geçerli bir e-posta adresi giriniz',
  INVALID_PHONE: 'Geçerli bir telefon numarası giriniz',
  INVALID_URL: 'Geçerli bir URL giriniz',
}

// Validation patterns
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[\d\s\-\(\)\+]+$/, // Allows digits, spaces, dash, parentheses, plus
  PHONE_MIN_LENGTH: 10,
  URL_REGEX: /^https?:\/\/.+/i,
}

// Default colors for tags
export const TAG_COLORS = [
  '#3B82F6', // Blue
  '#EF4444', // Red
  '#10B981', // Green
  '#F59E0B', // Amber
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#06B6D4', // Cyan
  '#6366F1', // Indigo
]
