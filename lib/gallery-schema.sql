-- Cloudflare D1 schema for the live guest photo gallery.
-- Apply with:
--   npx wrangler d1 execute <database-name> --remote --file=lib/gallery-schema.sql
-- or paste this into the D1 console in the Cloudflare dashboard.

CREATE TABLE IF NOT EXISTS photos (
  id TEXT PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  uploader TEXT,
  content_type TEXT NOT NULL,
  size INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_photos_created_at
  ON photos (created_at DESC);
