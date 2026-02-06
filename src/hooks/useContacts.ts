import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { contactService } from '@/services/contactService'
import type { CreateContactInput, UpdateContactInput, ContactFilters, ContactSortOptions } from '@/types/contact'

// Query keys
export const contactKeys = {
  all: ['contacts'] as const,
  lists: () => [...contactKeys.all, 'list'] as const,
  list: (filters: ContactFilters, sort: ContactSortOptions, page: number) =>
    [...contactKeys.lists(), { filters, sort, page }] as const,
  details: () => [...contactKeys.all, 'detail'] as const,
  detail: (id: string) => [...contactKeys.details(), id] as const,
  tags: ['contact_tags'] as const,
  allTags: () => [...contactKeys.tags, 'all'] as const,
}

// Get contacts list with filters
export function useContacts(
  filters: ContactFilters = {},
  sort: ContactSortOptions = { field: 'full_name', direction: 'asc' },
  page: number = 1,
  pageSize: number = 50
) {
  return useQuery({
    queryKey: contactKeys.list(filters, sort, page),
    queryFn: () => contactService.getContacts(filters, sort, page, pageSize),
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

// Get single contact by ID
export function useContact(id: string | undefined) {
  return useQuery({
    queryKey: id ? contactKeys.detail(id) : ['contact', null],
    queryFn: () => (id ? contactService.getContact(id) : Promise.reject(new Error('No ID provided'))),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  })
}

// Create contact mutation
export function useCreateContact() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateContactInput) => contactService.createContact(input),
    onSuccess: () => {
      // Invalidate all contact lists
      queryClient.invalidateQueries({ queryKey: contactKeys.lists() })
    },
  })
}

// Update contact mutation
export function useUpdateContact() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: UpdateContactInput) => contactService.updateContact(input),
    onSuccess: (_, variables) => {
      // Invalidate both lists and specific contact
      queryClient.invalidateQueries({ queryKey: contactKeys.lists() })
      queryClient.invalidateQueries({ queryKey: contactKeys.detail(variables.id) })
    },
  })
}

// Delete contact mutation
export function useDeleteContact() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => contactService.deleteContact(id),
    onSuccess: () => {
      // Invalidate all contact lists
      queryClient.invalidateQueries({ queryKey: contactKeys.lists() })
    },
  })
}

// Toggle favorite mutation
export function useToggleFavorite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, isFavorite }: { id: string; isFavorite: boolean }) =>
      contactService.toggleFavorite(id, isFavorite),
    onSuccess: (_, variables) => {
      // Invalidate lists and specific contact
      queryClient.invalidateQueries({ queryKey: contactKeys.lists() })
      queryClient.invalidateQueries({ queryKey: contactKeys.detail(variables.id) })
    },
  })
}

// Get all tags
export function useContactTags() {
  return useQuery({
    queryKey: contactKeys.allTags(),
    queryFn: () => contactService.getTags(),
    staleTime: 1000 * 60 * 10, // 10 minutes
  })
}

// Create tag mutation
export function useCreateTag() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ name, color }: { name: string; color: string }) =>
      contactService.createTag(name, color),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contactKeys.allTags() })
    },
  })
}

// Delete tag mutation
export function useDeleteTag() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => contactService.deleteTag(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contactKeys.allTags() })
      queryClient.invalidateQueries({ queryKey: contactKeys.lists() })
    },
  })
}
