import { useState } from 'react'
import { CreateContactInput, UpdateContactInput } from '@/types/contact'
import { Contact } from '@/types/contact'

interface ContactFormProps {
  initialData?: Contact
  onSubmit: (data: CreateContactInput | UpdateContactInput) => void
  isLoading?: boolean
}

interface FormFieldProps {
  label: string
  name: keyof CreateContactInput
  type?: string
  placeholder?: string
  required?: boolean
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
}

function FormField({
  label,
  name,
  type = 'text',
  placeholder,
  required = false,
  value,
  onChange,
  error,
}: FormFieldProps) {
  return (
    <div className="mb-4">
      <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded border px-3 py-2 text-gray-900 placeholder-gray-500 focus:outline-none dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 ${
          error
            ? 'border-red-500 focus:border-red-500'
            : 'border-gray-300 focus:border-blue-500 dark:border-gray-600'
        }`}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  )
}

export function ContactForm({ initialData, onSubmit, isLoading = false }: ContactFormProps) {
  const [formData, setFormData] = useState<CreateContactInput>(
    initialData
      ? {
          first_name: initialData.first_name,
          last_name: initialData.last_name || '',
          phone: initialData.phone || '',
          email: initialData.email || '',
          secondary_phone: initialData.secondary_phone || '',
          secondary_email: initialData.secondary_email || '',
          company: initialData.company || '',
          job_title: initialData.job_title || '',
          address: initialData.address || '',
          city: initialData.city || '',
          country: initialData.country || '',
          postal_code: initialData.postal_code || '',
          birthday: initialData.birthday || '',
          notes: initialData.notes || '',
          website: initialData.website || '',
          avatar_url: initialData.avatar_url || '',
        }
      : {
          first_name: '',
          last_name: '',
          phone: '',
          email: '',
          secondary_phone: '',
          secondary_email: '',
          company: '',
          job_title: '',
          address: '',
          city: '',
          country: '',
          postal_code: '',
          birthday: '',
          notes: '',
          website: '',
          avatar_url: '',
        }
  )

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    // Required fields
    if (!formData.first_name?.trim()) {
      newErrors.first_name = 'Ad zorunludur'
    }

    // Email validation
    if (formData.email?.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Geçerli bir e-posta adresi giriniz'
      }
    }

    if (formData.secondary_email?.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.secondary_email)) {
        newErrors.secondary_email = 'Geçerli bir e-posta adresi giriniz'
      }
    }

    // Phone validation
    if (formData.phone?.trim() && formData.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Geçerli bir telefon numarası giriniz'
    }

    if (formData.secondary_phone?.trim() && formData.secondary_phone.replace(/\D/g, '').length < 10) {
      newErrors.secondary_phone = 'Geçerli bir telefon numarası giriniz'
    }

    // Website validation
    if (formData.website?.trim()) {
      const urlRegex = /^https?:\/\/.+/i
      if (!urlRegex.test(formData.website)) {
        newErrors.website = 'Geçerli bir URL giriniz (http:// veya https:// ile başlamalı)'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    // Clean empty fields
    const cleanData = Object.entries(formData).reduce(
      (acc, [key, value]) => {
        if (value && String(value).trim()) {
          acc[key as keyof CreateContactInput] = value
        }
        return acc
      },
      {} as Partial<CreateContactInput>
    ) as CreateContactInput

    if (initialData) {
      onSubmit({ ...cleanData, id: initialData.id } as UpdateContactInput)
    } else {
      onSubmit(cleanData)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Temel Bilgiler */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Temel Bilgiler</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            label="Ad"
            name="first_name"
            placeholder="Ahmet"
            required
            value={String(formData.first_name || '')}
            onChange={handleChange}
            error={errors.first_name}
          />
          <FormField
            label="Soyad"
            name="last_name"
            placeholder="Yılmaz"
            value={String(formData.last_name || '')}
            onChange={handleChange}
            error={errors.last_name}
          />
        </div>
        <FormField
          label="Avatar URL"
          name="avatar_url"
          type="url"
          placeholder="https://example.com/avatar.jpg"
          value={String(formData.avatar_url || '')}
          onChange={handleChange}
          error={errors.avatar_url}
        />
      </div>

      {/* İletişim Bilgileri */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">İletişim Bilgileri</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            label="Telefon"
            name="phone"
            placeholder="0532 123 4567"
            value={String(formData.phone || '')}
            onChange={handleChange}
            error={errors.phone}
          />
          <FormField
            label="E-posta"
            name="email"
            type="email"
            placeholder="ahmet@example.com"
            value={String(formData.email || '')}
            onChange={handleChange}
            error={errors.email}
          />
          <FormField
            label="İkincil Telefon"
            name="secondary_phone"
            placeholder="0532 987 6543"
            value={String(formData.secondary_phone || '')}
            onChange={handleChange}
            error={errors.secondary_phone}
          />
          <FormField
            label="İkincil E-posta"
            name="secondary_email"
            type="email"
            placeholder="ahmet2@example.com"
            value={String(formData.secondary_email || '')}
            onChange={handleChange}
            error={errors.secondary_email}
          />
        </div>
      </div>

      {/* İş Bilgileri */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">İş Bilgileri</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            label="Şirket"
            name="company"
            placeholder="Acme Ltd."
            value={String(formData.company || '')}
            onChange={handleChange}
            error={errors.company}
          />
          <FormField
            label="Ünvan"
            name="job_title"
            placeholder="Yazılım Geliştirici"
            value={String(formData.job_title || '')}
            onChange={handleChange}
            error={errors.job_title}
          />
          <FormField
            label="Web Sitesi"
            name="website"
            type="url"
            placeholder="https://example.com"
            value={String(formData.website || '')}
            onChange={handleChange}
            error={errors.website}
          />
        </div>
      </div>

      {/* Adres */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Adres</h3>
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Adres</label>
          <textarea
            name="address"
            value={String(formData.address || '')}
            onChange={handleChange}
            placeholder="Sokak adı, bina No."
            className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
            rows={3}
          />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <FormField
            label="Şehir"
            name="city"
            placeholder="İstanbul"
            value={String(formData.city || '')}
            onChange={handleChange}
            error={errors.city}
          />
          <FormField
            label="Ülke"
            name="country"
            placeholder="Türkiye"
            value={String(formData.country || '')}
            onChange={handleChange}
            error={errors.country}
          />
          <FormField
            label="Posta Kodu"
            name="postal_code"
            placeholder="34000"
            value={String(formData.postal_code || '')}
            onChange={handleChange}
            error={errors.postal_code}
          />
        </div>
      </div>

      {/* Ek Bilgiler */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Ek Bilgiler</h3>
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Doğum Tarihi</label>
          <input
            type="date"
            name="birthday"
            value={String(formData.birthday || '')}
            onChange={handleChange}
            className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />
        </div>
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Notlar</label>
          <textarea
            name="notes"
            value={String(formData.notes || '')}
            onChange={handleChange}
            placeholder="Ek notlar..."
            className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
            rows={3}
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Kaydediliyor...' : initialData ? 'Güncelle' : 'Ekle'}
        </button>
        <button
          type="button"
          onClick={() => window.history.back()}
          className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          İptal
        </button>
      </div>
    </form>
  )
}
