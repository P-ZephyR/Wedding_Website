-- Cloudflare D1 schema for RSVP submissions.
-- Apply with:
--   npx wrangler d1 execute <database-name> --remote --file=lib/rsvp-schema.sql
-- or paste this into the D1 console in the Cloudflare dashboard.
--
-- Each person's form is stored as its own row. Rows created in the same
-- submission share a submission_id so they can be grouped together.

CREATE TABLE IF NOT EXISTS rsvps (
  id TEXT PRIMARY KEY,
  submission_id TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  attending TEXT NOT NULL CHECK (attending IN ('yes', 'no')),
  dietary TEXT,
  song TEXT,
  message TEXT,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rsvps_created_at
  ON rsvps (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_rsvps_submission_id
  ON rsvps (submission_id);
