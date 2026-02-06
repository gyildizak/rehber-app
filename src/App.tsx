import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { ContactsPage } from '@/pages/ContactsPage'
import { AddContactPage } from '@/pages/AddContactPage'
import { EditContactPage } from '@/pages/EditContactPage'
import { ContactDetailsPage } from '@/pages/ContactDetailsPage'
import { csvService } from '@/services/csvService'
import { useContacts, useCreateContact } from '@/hooks/useContacts'
import { useCallback } from 'react'

export default function App() {
  const { data } = useContacts()
  const contacts = data?.contacts || []
  const createMutation = useCreateContact()

  const handleExportCSV = useCallback(() => {
    csvService.exportToCSV(contacts)
  }, [contacts])

  const handleImportCSV = useCallback(() => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.csv'
    input.onchange = async (e: any) => {
      const file = e.target.files[0]
      if (!file) return

      try {
        const { contacts: importedContacts, errors } = await csvService.importFromCSV(file)

        if (errors.length > 0) {
          const errorMessage = errors.map((e) => `Satır ${e.row}: ${e.error}`).join('\n')
          alert(`⚠️ Bazı satırlarda hata var:\n\n${errorMessage}`)
        }

        if (importedContacts.length === 0) {
          alert('❌ İçe aktar için geçerli kişi bulunamadı!')
          return
        }

        // Bulk import
        let successCount = 0
        for (const contact of importedContacts) {
          try {
            await createMutation.mutateAsync(contact)
            successCount++
          } catch (err: any) {
            console.error(`Failed to create contact: ${contact.first_name}`, err)
          }
        }

        alert(`✅ ${successCount} kişi başarıyla eklendi!`)
      } catch (error: any) {
        alert(`❌ CSV yükleme hatası: ${error.message}`)
        console.error('Import error:', error)
      }
    }
    input.click()
  }, [createMutation])

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={<AppLayout onExportCSV={handleExportCSV} onImportCSV={handleImportCSV} />}
            >
              <Route index element={<ContactsPage />} />
              <Route path="add" element={<AddContactPage />} />
              <Route path="edit/:id" element={<EditContactPage />} />
              <Route path="contact/:id" element={<ContactDetailsPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
