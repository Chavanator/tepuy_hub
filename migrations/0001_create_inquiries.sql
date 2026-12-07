-- Tepuy Hub — Dynamic Inquiry Form
-- Cloudflare D1 schema for POST /api/inquiries

CREATE TABLE IF NOT EXISTS inquiries (
  id TEXT PRIMARY KEY,
  reference TEXT NOT NULL UNIQUE,
  service TEXT NOT NULL CHECK (service IN ('accommodation', 'camping', 'climbing', 'adventure')),
  details_json TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  country TEXT,
  comments TEXT,
  locale TEXT NOT NULL DEFAULT 'es',
  source_page TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  ip_hash TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_service ON inquiries(service);
CREATE INDEX IF NOT EXISTS idx_inquiries_ip_hash_created ON inquiries(ip_hash, created_at);
