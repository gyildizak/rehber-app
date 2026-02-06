import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getInitials(firstName: string, lastName?: string): string {
  const first = firstName.charAt(0).toUpperCase()
  const last = lastName ? lastName.charAt(0).toUpperCase() : ''
  return (first + last).substring(0, 2)
}

export function formatPhoneNumber(phone: string | null | undefined): string {
  if (!phone) return ''

  // Remove non-digits
  const digitsOnly = phone.replace(/\D/g, '')

  // Turkish phone format: +90 (5XX) XXX XXXX
  if (digitsOnly.length === 10) {
    return `(${digitsOnly.substring(0, 3)}) ${digitsOnly.substring(3, 6)} ${digitsOnly.substring(6)}`
  }
  if (digitsOnly.length === 12 && digitsOnly.startsWith('90')) {
    return `+90 (${digitsOnly.substring(2, 5)}) ${digitsOnly.substring(5, 8)} ${digitsOnly.substring(8)}`
  }

  return phone
}

export function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return ''

  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return dateString
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .replace(/-+/g, '-')
    .trim()
}
