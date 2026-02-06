import Papa from 'papaparse'
import type { Contact, CreateContactInput, CSVContact } from '@/types/contact'

export const csvService = {
  // Export contacts to CSV
  exportToCSV(contacts: Contact[]): void {
    const csvData = contacts.map((contact) => ({
      first_name: contact.first_name,
      last_name: contact.last_name || '',
      phone: contact.phone || '',
      email: contact.email || '',
      secondary_phone: contact.secondary_phone || '',
      secondary_email: contact.secondary_email || '',
      company: contact.company || '',
      job_title: contact.job_title || '',
      address: contact.address || '',
      city: contact.city || '',
      country: contact.country || '',
      postal_code: contact.postal_code || '',
      birthday: contact.birthday || '',
      notes: contact.notes || '',
      website: contact.website || '',
      avatar_url: contact.avatar_url || '',
    }))

    const csv = Papa.unparse(csvData)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)

    const fileName = `contacts_${new Date().toISOString().split('T')[0]}.csv`
    link.setAttribute('href', url)
    link.setAttribute('download', fileName)
    link.style.visibility = 'hidden'

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  },

  // Import contacts from CSV file
  async importFromCSV(file: File): Promise<{
    contacts: CreateContactInput[]
    errors: Array<{ row: number; error: string }>
  }> {
    return new Promise((resolve) => {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const contacts: CreateContactInput[] = []
          const errors: Array<{ row: number; error: string }> = []

          results.data.forEach((row: any, index: number) => {
            try {
              const csvContact = row as CSVContact

              // Validate required field
              if (!csvContact.first_name || !csvContact.first_name.trim()) {
                errors.push({
                  row: index + 2, // +2 because of header row and 0-indexing
                  error: 'Ad alanı boş olamaz',
                })
                return
              }

              // Validate email if provided
              if (csvContact.email && csvContact.email.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                if (!emailRegex.test(csvContact.email)) {
                  errors.push({
                    row: index + 2,
                    error: `Geçersiz e-posta: ${csvContact.email}`,
                  })
                  return
                }
              }

              const contact: CreateContactInput = {
                first_name: csvContact.first_name.trim(),
                last_name: csvContact.last_name?.trim() || undefined,
                phone: csvContact.phone?.trim() || undefined,
                email: csvContact.email?.trim() || undefined,
                secondary_phone: csvContact.secondary_phone?.trim() || undefined,
                secondary_email: csvContact.secondary_email?.trim() || undefined,
                company: csvContact.company?.trim() || undefined,
                job_title: csvContact.job_title?.trim() || undefined,
                address: csvContact.address?.trim() || undefined,
                city: csvContact.city?.trim() || undefined,
                country: csvContact.country?.trim() || undefined,
                postal_code: csvContact.postal_code?.trim() || undefined,
                birthday: csvContact.birthday?.trim() || undefined,
                notes: csvContact.notes?.trim() || undefined,
                website: csvContact.website?.trim() || undefined,
                avatar_url: csvContact.avatar_url?.trim() || undefined,
              }

              contacts.push(contact)
            } catch (error) {
              errors.push({
                row: index + 2,
                error: `Satır işlenirken hata oluştu: ${error instanceof Error ? error.message : 'Bilinmeyen hata'}`,
              })
            }
          })

          resolve({ contacts, errors })
        },
        error: (error) => {
          console.error('CSV parsing error:', error)
          resolve({
            contacts: [],
            errors: [
              {
                row: 0,
                error: `CSV dosyası işlenirken hata: ${error.message}`,
              },
            ],
          })
        },
      })
    })
  },

  // Generate CSV template
  downloadTemplate(): void {
    const template = [
      {
        first_name: 'Ahmet',
        last_name: 'Yılmaz',
        phone: '0532 123 4567',
        email: 'ahmet@example.com',
        secondary_phone: '',
        secondary_email: '',
        company: 'Acme Ltd.',
        job_title: 'Yazılım Geliştirici',
        address: 'Örnek Sokak 123',
        city: 'İstanbul',
        country: 'Türkiye',
        postal_code: '34000',
        birthday: '1990-01-15',
        notes: 'Örnek bir kişi',
        website: 'https://example.com',
        avatar_url: '',
      },
    ]

    const csv = Papa.unparse(template)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)

    link.setAttribute('href', url)
    link.setAttribute('download', 'contacts_template.csv')
    link.style.visibility = 'hidden'

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  },
}
