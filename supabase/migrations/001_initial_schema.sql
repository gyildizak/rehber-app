-- Create contacts table
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Temel Bilgiler
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100),
  full_name TEXT GENERATED ALWAYS AS (
    first_name || COALESCE(' ' || last_name, '')
  ) STORED,

  -- İletişim Bilgileri
  phone VARCHAR(20),
  email VARCHAR(255),
  secondary_phone VARCHAR(20),
  secondary_email VARCHAR(255),

  -- İş Bilgileri
  company VARCHAR(255),
  job_title VARCHAR(255),

  -- Adres
  address TEXT,
  city VARCHAR(100),
  country VARCHAR(100),
  postal_code VARCHAR(20),

  -- Ek Bilgiler
  birthday DATE,
  notes TEXT,
  website VARCHAR(255),
  avatar_url TEXT,

  -- Metadata
  is_favorite BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  -- Full-text search (Türkçe dil desteği)
  search_vector TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('turkish',
      coalesce(first_name, '') || ' ' ||
      coalesce(last_name, '') || ' ' ||
      coalesce(email, '') || ' ' ||
      coalesce(phone, '') || ' ' ||
      coalesce(company, '') || ' ' ||
      coalesce(job_title, '')
    )
  ) STORED
);

-- İndeksler
CREATE INDEX idx_contacts_full_name ON contacts(full_name);
CREATE INDEX idx_contacts_is_favorite ON contacts(is_favorite);
CREATE INDEX idx_contacts_search_vector ON contacts USING GIN(search_vector);
CREATE INDEX idx_contacts_created_at ON contacts(created_at DESC);

-- Auto-update updated_at function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update updated_at
CREATE TRIGGER update_contacts_updated_at
  BEFORE UPDATE ON contacts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create contact_tags table
CREATE TABLE contact_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL UNIQUE,
  color VARCHAR(7) DEFAULT '#3B82F6',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create contact_tag_relations table (many-to-many)
CREATE TABLE contact_tag_relations (
  contact_id UUID REFERENCES contacts(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES contact_tags(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (contact_id, tag_id)
);

CREATE INDEX idx_contact_tag_relations_contact ON contact_tag_relations(contact_id);
CREATE INDEX idx_contact_tag_relations_tag ON contact_tag_relations(tag_id);
