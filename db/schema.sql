-- مخطط قاعدة بيانات الموقع العلمي — الإحصاء القرآني والجذور الثنائية
-- Cloudflare D1 (SQLite)
-- قاعدة: لا يُنشر أي صف دون مرجع موثوق. status إما verified أو pending فقط.

CREATE TABLE IF NOT EXISTS "references" (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  kind TEXT NOT NULL,
  url TEXT,
  accessed_at TEXT,
  note TEXT
);

CREATE TABLE IF NOT EXISTS roots (
  id INTEGER PRIMARY KEY,
  root_letters TEXT NOT NULL,
  command TEXT NOT NULL,
  balance_1 TEXT,
  balance_2 TEXT,
  balance_3 TEXT,
  method_note TEXT,
  source_id INTEGER NOT NULL REFERENCES "references"(id),
  status TEXT NOT NULL CHECK (status IN ('verified','pending')) DEFAULT 'pending',
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT
);

CREATE TABLE IF NOT EXISTS words (
  id INTEGER PRIMARY KEY,
  word TEXT NOT NULL,
  root_id INTEGER NOT NULL REFERENCES roots(id),
  form TEXT,
  meaning_method TEXT,
  source_id INTEGER NOT NULL REFERENCES "references"(id),
  status TEXT NOT NULL CHECK (status IN ('verified','pending')) DEFAULT 'pending',
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT
);

CREATE TABLE IF NOT EXISTS verses (
  id INTEGER PRIMARY KEY,
  surah_number INTEGER NOT NULL,
  ayah_number INTEGER NOT NULL,
  surah_name TEXT NOT NULL,
  text TEXT NOT NULL,
  source_id INTEGER NOT NULL REFERENCES "references"(id),
  status TEXT NOT NULL CHECK (status IN ('verified','pending')) DEFAULT 'pending',
  UNIQUE(surah_number, ayah_number)
);

CREATE TABLE IF NOT EXISTS occurrences (
  id INTEGER PRIMARY KEY,
  word_id INTEGER REFERENCES words(id),
  root_id INTEGER NOT NULL REFERENCES roots(id),
  surah_number INTEGER NOT NULL,
  ayah_number INTEGER NOT NULL,
  source_id INTEGER NOT NULL REFERENCES "references"(id),
  status TEXT NOT NULL CHECK (status IN ('verified','pending')) DEFAULT 'pending',
  UNIQUE(word_id, surah_number, ayah_number)
);

CREATE TABLE IF NOT EXISTS researcher (
  id INTEGER PRIMARY KEY,
  full_name TEXT NOT NULL,
  bio TEXT NOT NULL,
  methodology TEXT NOT NULL,
  started_year INTEGER
);

CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'editor',
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_words_root ON words(root_id);
CREATE INDEX IF NOT EXISTS idx_words_status ON words(status);
CREATE INDEX IF NOT EXISTS idx_occ_root ON occurrences(root_id);
CREATE INDEX IF NOT EXISTS idx_occ_verse ON occurrences(surah_number, ayah_number);
CREATE INDEX IF NOT EXISTS idx_verses_ref ON verses(surah_number, ayah_number);
