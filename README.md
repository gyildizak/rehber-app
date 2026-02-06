# Rehber - Kişi Yönetim Uygulaması

Sıfırdan geliştirilen modern, web tabanlı kişi rehberi uygulaması. React, Vite, Supabase ve Tailwind CSS ile oluşturulmuş.

## 🌟 Özellikler

- ✨ **Tam CRUD İşlemleri** - Kişi ekleme, düzenleme, silme, görüntüleme
- 🔍 **Gelişmiş Arama** - Türkçe full-text search desteği ile ad, telefon, e-posta, şirket gibi alanlarda arama
- 🏷️ **Etiketleme Sistemi** - Kişileri kategorize etmek için özel etiketler ve renkler
- ❤️ **Favori Yönetimi** - Önemli kişileri favorilere ekle
- 📊 **Filtreleme ve Sıralama** - Favoriler, e-posta, telefon filtresi; isim, tarih, şirket sıralaması
- 📄 **CSV İşlemleri** - Kişileri CSV formatında dışa aktar ve içe aktar
- 🌓 **Koyu Tema Desteği** - Light/Dark mode toggle ile kullanıcı tercihine göre tema
- 📱 **Responsive Tasarım** - Mobil, tablet ve masaüstü cihazlara uyumlu
- ♿ **Erişilebilirlik** - Türkçe etiketler ve keyboard navigasyonu

## 🛠️ Teknoloji Stack

### Frontend
- **React 18** - UI kütüphanesi
- **Vite** - Hızlı geliştirme sunucusu ve build tool
- **TypeScript** - Tip güvenliği
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Açık kaynak ikonlar

### State Management & Data
- **TanStack Query (React Query)** - Server state management
- **Zustand** - Tema state management
- **React Router** - Sayfa navigasyonu

### Backend & Database
- **Supabase** - PostgreSQL database, REST API
- **Supabase Auth** - Kullanıcı kimlik doğrulama
- **Full-text Search** - PostgreSQL Türkçe full-text search

### Utilities
- **Papaparse** - CSV işlemleri
- **date-fns** - Tarih formatlama

## 🚀 Hızlı Başlangıç

### Gereksinimler
- Node.js 18+ ve npm
- Supabase hesabı (supabase.com)

### 1. Projeyi Klonla
```bash
git clone <repo-url>
cd testapp
```

### 2. Bağımlılıkları Yükle
```bash
npm install
```

### 3. Supabase Projesi Oluştur
1. [supabase.com](https://supabase.com) adresine git
2. Yeni bir proje oluştur
3. SQL Editor'dan `supabase/migrations/001_initial_schema.sql` dosyasındaki SQL'i çalıştır
4. Project Settings > API Keys'den `URL` ve `anon key` kopyala

### 4. Environment Değişkenlerini Ayarla
`.env.local` dosyasını oluştur ve doldur:
```env
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 5. Dev Server'ı Başlat
```bash
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılacak.

## 📖 Kullanım

### Kişi Ekle
1. Sağ üstte "Yeni" butonuna tıkla
2. Formu doldur (sadece Ad alanı zorunlu)
3. "Ekle" butonuna tıkla

### Kişi Düzenle
1. Kişi kartında "Düzenle" ikonuna tıkla veya kişiye tıkla
2. Bilgileri güncelle
3. "Güncelle" butonuna tıkla

### Kişi Sil
1. Kişi kartında "Sil" ikonuna veya detay sayfasında "Sil" butonuna tıkla
2. Silmeyi onayla

### Arama ve Filtreleme
- **Arama** - Üst kısımda search inputuna yaz
- **Favoriler** - "Sadece Favoriler" checkbox'ını işaretle
- **Filtreler** - "E-posta Olanlar", "Telefon Olanlar" checkbox'larını kullan
- **Sıralama** - Dropdown'dan sıralama seçeneğini seç

### CSV İşlemleri
- **İndir** - Header'daki "İndir" butonuyla kişileri CSV olarak indir
- **Yükle** - Header'daki "Yükle" butonuyla CSV dosyasından kişileri içe aktar

### Tema Değiştir
- Header'daki sun/moon ikonuna tıkla

## 📂 Proje Yapısı

```
src/
├── components/
│   ├── common/           # Paylaşılan bileşenler
│   │   ├── EmptyState.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── LoadingSpinner.tsx
│   ├── contacts/         # İlgili bileşenler
│   │   ├── ContactCard.tsx
│   │   ├── ContactForm.tsx
│   │   ├── ContactList.tsx
│   │   └── ContactListSkeleton.tsx
│   └── layout/          # Layout bileşenleri
│       ├── AppLayout.tsx
│       ├── Header.tsx
│       └── ThemeProvider.tsx
├── hooks/
│   ├── useContacts.ts    # TanStack Query hooks
│   ├── useDebounce.ts
│   └── useTheme.ts
├── lib/
│   ├── supabase.ts       # Supabase client
│   ├── utils.ts          # Yardımcı fonksiyonlar
│   └── constants.ts
├── pages/
│   ├── ContactsPage.tsx
│   ├── AddContactPage.tsx
│   ├── EditContactPage.tsx
│   └── ContactDetailsPage.tsx
├── services/
│   ├── contactService.ts # Supabase operations
│   └── csvService.ts     # CSV işlemleri
├── types/
│   └── contact.ts        # Type definitions
└── App.tsx              # Router setup
```

## 🗄️ Database Schema

### contacts
Kişi bilgilerini içeren ana tablo
- Ad, soyad, telefon, e-posta, şirket, ünvan, adres vb.
- Full-text search desteği
- Otomatik updated_at

### contact_tags
Etiket kategorileri
- İsim ve renk

### contact_tag_relations
Many-to-many ilişki tablosu
- Kişiler ↔ Etiketler

## 🎨 Tema Sistemi

Zustand ile state management ve Tailwind'in `dark` class'ı ile implement edilmiş:
- **Light Mode** - Beyaz arka plan, siyah yazı
- **Dark Mode** - Koyu arka plan, beyaz yazı
- **System** - İşletim sisteminin tema ayarını takip et

Tercih localStorage'da kaydedilir.

## 🔍 Arama Nasıl Çalışır?

Supabase PostgreSQL'in `to_tsvector('turkish', ...)` fonksiyonunu kullanarak:
- Türkçe karakterleri (ç, ğ, ı, ş, ü, ö) doğru işler
- "Çağlar" ile "caglar" arama aynı sonuç döner
- Ad, soyad, e-posta, telefon, şirket, ünvan alanlarında arama yapılır

## 📱 Responsive Breakpoints

- **Mobile** (< 768px) - 1 kolonna
- **Tablet** (768px - 1024px) - 2 kolonna
- **Desktop** (> 1024px) - 3-4 kolonna

## 🔐 Güvenlik

- Supabase Row Level Security devre dışı (tek kullanıcılı sistem)
- Türkçe characterlere karşı input sanitization
- Form validasyonu (email, phone, URL)

## 🚀 Build ve Deploy

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

Build çıktısı `dist/` klasöründe oluşturulur.

### Deploy (Vercel örneği)
```bash
npm install -g vercel
vercel
```

## 📝 Notlar

- **Ilk Çalışma**: Supabase URL ve Key olmadan uygulamayı açabilirsiniz ama kişiler yüklenemez
- **Database Migrations**: Supabase SQL Editor'dan `supabase/migrations/001_initial_schema.sql` çalıştırmalısınız
- **CSV Format**: CSV dosyasında şu başlıklar olmalıdır: first_name, last_name, phone, email, vb.

## 🐛 Sorun Giderme

### "Kişiler yüklenirken hata"
- Supabase credentials'ın doğru olduğunu kontrol et
- Supabase SQL migrations'ı çalıştırdığını doğrula
- Browser console'da error mesajını kontrol et

### CSV yükleme başarısız
- CSV dosyasının UTF-8 encoding'de olduğunu kontrol et
- "first_name" kolonu zorunlu
- E-posta ve telefon formatını kontrol et

### Dark mode çalışmıyor
- Browser cache'ini temizle
- localStorage'ı kontrol et (`localStorage.getItem('theme')`)

## 🤝 Katkı

Katkılar için pull request açabilirsiniz.

## 📄 Lisans

MIT License

---

**Geliştirici Notu**: Bu uygulama sıfırdan oluşturulmuş, modern web geliştirme best practices'ini takip etmektedir. Herhangi bir sorunuz varsa GitHub Issues açabilirsiniz.
