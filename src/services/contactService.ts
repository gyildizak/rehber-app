import { supabase } from '@/lib/supabase'
import type {
  Contact,
  CreateContactInput,
  UpdateContactInput,
  ContactFilters,
  ContactSortOptions,
  ContactListResponse,
} from '@/types/contact'

export const contactService = {
  // Fetch contacts with filters, sorting, and pagination
  async getContacts(
    filters: ContactFilters = {},
    sort: ContactSortOptions = { field: 'full_name', direction: 'asc' },
    page: number = 1,
    pageSize: number = 50
  ): Promise<ContactListResponse> {
    try {
      let query = supabase
        .from('contacts')
        .select('*, contact_tag_relations(tag:contact_tags(*))', { count: 'exact' })

      // Apply search filter
      if (filters.searchTerm && filters.searchTerm.trim()) {
        query = query.textSearch('search_vector', filters.searchTerm, {
          type: 'websearch',
          config: 'turkish',
        })
      }

      // Apply favorite filter
      if (filters.isFavorite !== undefined) {
        query = query.eq('is_favorite', filters.isFavorite)
      }

      // Apply email filter
      if (filters.hasEmail) {
        query = query.not('email', 'is', null)
      }

      // Apply phone filter
      if (filters.hasPhone) {
        query = query.not('phone', 'is', null)
      }

      // Apply tag filters
      if (filters.tags && filters.tags.length > 0) {
        query = query.in('contact_tag_relations.tag_id', filters.tags)
      }

      // Apply sorting
      const orderField = sort.field === 'company' ? 'company' : sort.field
      const isAscending = sort.direction === 'asc'
      query = query.order(orderField, { ascending: isAscending })

      // Apply pagination
      const from = (page - 1) * pageSize
      const to = from + pageSize - 1
      query = query.range(from, to)

      const { data, error, count } = await query

      if (error) {
        throw new Error(`Failed to fetch contacts: ${error.message}`)
      }

      // Transform data to include tags
      const contacts = data?.map((contact) => ({
        ...contact,
        tags: contact.contact_tag_relations?.map((rel: any) => rel.tag) || [],
      })) as Contact[]

      return {
        contacts,
        total: count || 0,
      }
    } catch (error) {
      console.error('Error fetching contacts:', error)
      throw error
    }
  },

  // Get single contact by ID
  async getContact(id: string): Promise<Contact> {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*, contact_tag_relations(tag:contact_tags(*))')
        .eq('id', id)
        .single()

      if (error) {
        throw new Error(`Failed to fetch contact: ${error.message}`)
      }

      return {
        ...data,
        tags: data.contact_tag_relations?.map((rel: any) => rel.tag) || [],
      } as Contact
    } catch (error) {
      console.error('Error fetching contact:', error)
      throw error
    }
  },

  // Create new contact
  async createContact(input: CreateContactInput): Promise<Contact> {
    try {
      const { tag_ids, ...contactData } = input

      const { data: contact, error: contactError } = await supabase
        .from('contacts')
        .insert([contactData])
        .select()
        .single()

      if (contactError) {
        throw new Error(`Failed to create contact: ${contactError.message}`)
      }

      // Add tags if provided
      if (tag_ids && tag_ids.length > 0) {
        const tagRelations = tag_ids.map((tag_id) => ({
          contact_id: contact.id,
          tag_id,
        }))

        const { error: tagError } = await supabase
          .from('contact_tag_relations')
          .insert(tagRelations)

        if (tagError) {
          console.error('Error adding tags:', tagError)
        }
      }

      return {
        ...contact,
        tags: [],
      } as Contact
    } catch (error) {
      console.error('Error creating contact:', error)
      throw error
    }
  },

  // Update existing contact
  async updateContact({ id, tag_ids, ...updates }: UpdateContactInput): Promise<Contact> {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) {
        throw new Error(`Failed to update contact: ${error.message}`)
      }

      // Update tags if provided
      if (tag_ids !== undefined) {
        // Delete existing tags
        await supabase.from('contact_tag_relations').delete().eq('contact_id', id)

        // Add new tags
        if (tag_ids.length > 0) {
          const tagRelations = tag_ids.map((tag_id) => ({
            contact_id: id,
            tag_id,
          }))

          const { error: tagError } = await supabase
            .from('contact_tag_relations')
            .insert(tagRelations)

          if (tagError) {
            console.error('Error updating tags:', tagError)
          }
        }
      }

      return {
        ...data,
        tags: [],
      } as Contact
    } catch (error) {
      console.error('Error updating contact:', error)
      throw error
    }
  },

  // Delete contact
  async deleteContact(id: string): Promise<void> {
    try {
      const { error } = await supabase.from('contacts').delete().eq('id', id)

      if (error) {
        throw new Error(`Failed to delete contact: ${error.message}`)
      }
    } catch (error) {
      console.error('Error deleting contact:', error)
      throw error
    }
  },

  // Toggle favorite status
  async toggleFavorite(id: string, isFavorite: boolean): Promise<Contact> {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .update({ is_favorite: isFavorite })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        throw new Error(`Failed to update favorite: ${error.message}`)
      }

      return {
        ...data,
        tags: [],
      } as Contact
    } catch (error) {
      console.error('Error toggling favorite:', error)
      throw error
    }
  },

  // Get all tags
  async getTags() {
    try {
      const { data, error } = await supabase.from('contact_tags').select()

      if (error) {
        throw new Error(`Failed to fetch tags: ${error.message}`)
      }

      return data || []
    } catch (error) {
      console.error('Error fetching tags:', error)
      throw error
    }
  },

  // Create new tag
  async createTag(name: string, color: string) {
    try {
      const { data, error } = await supabase
        .from('contact_tags')
        .insert([{ name, color }])
        .select()
        .single()

      if (error) {
        throw new Error(`Failed to create tag: ${error.message}`)
      }

      return data
    } catch (error) {
      console.error('Error creating tag:', error)
      throw error
    }
  },

  // Delete tag
  async deleteTag(id: string) {
    try {
      const { error } = await supabase.from('contact_tags').delete().eq('id', id)

      if (error) {
        throw new Error(`Failed to delete tag: ${error.message}`)
      }
    } catch (error) {
      console.error('Error deleting tag:', error)
      throw error
    }
  },
}
