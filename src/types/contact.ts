export interface Contact {
  id: string
  first_name: string
  last_name: string | null
  full_name: string
  phone: string | null
  email: string | null
  secondary_phone: string | null
  secondary_email: string | null
  company: string | null
  job_title: string | null
  address: string | null
  city: string | null
  country: string | null
  postal_code: string | null
  birthday: string | null
  notes: string | null
  website: string | null
  avatar_url: string | null
  is_favorite: boolean
  created_at: string
  updated_at: string
  tags?: ContactTag[]
}

export interface ContactTag {
  id: string
  name: string
  color: string
  created_at: string
}

export interface CreateContactInput {
  first_name: string
  last_name?: string
  phone?: string
  email?: string
  secondary_phone?: string
  secondary_email?: string
  company?: string
  job_title?: string
  address?: string
  city?: string
  country?: string
  postal_code?: string
  birthday?: string
  notes?: string
  website?: string
  avatar_url?: string
  is_favorite?: boolean
  tag_ids?: string[]
}

export interface UpdateContactInput extends Partial<CreateContactInput> {
  id: string
}

export interface ContactFilters {
  searchTerm?: string
  tags?: string[]
  isFavorite?: boolean
  hasEmail?: boolean
  hasPhone?: boolean
}

export interface ContactSortOptions {
  field: 'full_name' | 'created_at' | 'updated_at' | 'company'
  direction: 'asc' | 'desc'
}

export interface ContactListResponse {
  contacts: Contact[]
  total: number
}

export interface CSVContact {
  [key: string]: string | undefined
  first_name: string
  last_name?: string
  phone?: string
  email?: string
  secondary_phone?: string
  secondary_email?: string
  company?: string
  job_title?: string
  address?: string
  city?: string
  country?: string
  postal_code?: string
  birthday?: string
  notes?: string
  website?: string
  avatar_url?: string
}
