CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  locale TEXT NOT NULL CHECK (locale IN ('nl', 'en')),
  postcode TEXT NOT NULL,
  house_number TEXT NOT NULL,
  property_type TEXT NOT NULL,
  units INTEGER NOT NULL,
  rental_status TEXT NOT NULL,
  value_range TEXT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  role TEXT NOT NULL,
  contact_moment TEXT NOT NULL,
  message TEXT,
  consent_at TEXT NOT NULL,
  user_agent TEXT,
  verified INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS leads_created_at ON leads (created_at DESC);
