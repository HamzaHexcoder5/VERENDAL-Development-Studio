-- Design studio database.
-- Content tables hold the template's own copy (position keeps the display order);
-- contacts and subscribers hold what visitors send through the two forms.

-- ---------------------------------------------------------------- content
CREATE TABLE IF NOT EXISTS work (
  id         SERIAL PRIMARY KEY,
  position   INTEGER NOT NULL,
  tag        TEXT NOT NULL,
  name       TEXT NOT NULL,
  line       TEXT NOT NULL,
  img_src    TEXT NOT NULL,
  img_width  TEXT,
  img_height TEXT,
  img_alt    TEXT
);

CREATE TABLE IF NOT EXISTS industries (
  id         SERIAL PRIMARY KEY,
  position   INTEGER NOT NULL,
  year       TEXT NOT NULL,
  name       TEXT NOT NULL,
  line       TEXT NOT NULL,
  img_src    TEXT NOT NULL,
  img_width  TEXT,
  img_height TEXT,
  img_alt    TEXT
);

CREATE TABLE IF NOT EXISTS tech_layers (
  id         SERIAL PRIMARY KEY,
  position   INTEGER NOT NULL,
  year       TEXT NOT NULL,
  name       TEXT NOT NULL,
  line       TEXT NOT NULL,
  img_src    TEXT NOT NULL,
  img_width  TEXT,
  img_height TEXT,
  img_alt    TEXT
);

CREATE TABLE IF NOT EXISTS services (
  id         SERIAL PRIMARY KEY,
  position   INTEGER NOT NULL,
  slug       TEXT,
  title      TEXT NOT NULL,
  line       TEXT NOT NULL,
  img_src    TEXT NOT NULL,
  img_width  TEXT,
  img_height TEXT,
  img_alt    TEXT
);

ALTER TABLE services ADD COLUMN IF NOT EXISTS slug TEXT;

CREATE TABLE IF NOT EXISTS service_tags (
  id         SERIAL PRIMARY KEY,
  service_id INTEGER NOT NULL REFERENCES services (id) ON DELETE CASCADE,
  position   INTEGER NOT NULL,
  label      TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS steps (
  id       SERIAL PRIMARY KEY,
  position INTEGER NOT NULL,
  title    TEXT NOT NULL,
  body     TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS expectations (
  id       SERIAL PRIMARY KEY,
  position INTEGER NOT NULL,
  title    TEXT NOT NULL,
  place    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS studio_shots (
  id         SERIAL PRIMARY KEY,
  position   INTEGER NOT NULL,
  class_name TEXT NOT NULL,
  img_src    TEXT NOT NULL,
  img_width  TEXT,
  img_height TEXT,
  img_alt    TEXT
);

CREATE TABLE IF NOT EXISTS journal_shots (
  id         SERIAL PRIMARY KEY,
  position   INTEGER NOT NULL,
  img_src    TEXT NOT NULL,
  img_width  TEXT,
  img_height TEXT,
  img_alt    TEXT
);

CREATE TABLE IF NOT EXISTS journal (
  id              SERIAL PRIMARY KEY,
  position        INTEGER NOT NULL,
  kind            TEXT NOT NULL,
  published_at    DATE NOT NULL,
  published_label TEXT NOT NULL,
  read_time       TEXT NOT NULL,
  title           TEXT NOT NULL,
  body            TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS faqs (
  id       SERIAL PRIMARY KEY,
  position INTEGER NOT NULL,
  question TEXT NOT NULL,
  answer   TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS service_tags_service_idx ON service_tags (service_id, position);
CREATE UNIQUE INDEX IF NOT EXISTS services_slug_idx ON services (slug);

-- ---------------------------------------------------------------- form submissions
CREATE TABLE IF NOT EXISTS contacts (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  company    TEXT,
  topic      TEXT,
  budget     TEXT,
  message    TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE contacts ADD COLUMN IF NOT EXISTS budget TEXT;

CREATE TABLE IF NOT EXISTS subscribers (
  id         SERIAL PRIMARY KEY,
  email      TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE contacts ADD COLUMN IF NOT EXISTS phone TEXT,
  ADD COLUMN IF NOT EXISTS request_id UUID,
  ADD COLUMN IF NOT EXISTS consent_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS notification_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS contacts_request_idx ON contacts(request_id);
