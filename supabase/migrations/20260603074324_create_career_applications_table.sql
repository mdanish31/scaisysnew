/*
  # Create Career Applications Table

  1. New Tables
    - `career_applications`
      - `id` (uuid, primary key)
      - `full_name` (text, not null)
      - `email` (text, not null)
      - `phone` (text)
      - `position` (text)
      - `resume_url` (text) — URL or filename of uploaded resume
      - `cover_message` (text)
      - `status` (text, default 'new')
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Security
    - Enable RLS
    - Anyone can insert (public job applications)
    - Only admins can read/update/delete
*/

CREATE TABLE IF NOT EXISTS career_applications (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name      text NOT NULL,
  email          text NOT NULL,
  phone          text DEFAULT '',
  position       text DEFAULT '',
  resume_url     text DEFAULT '',
  cover_message  text DEFAULT '',
  status         text DEFAULT 'new',
  created_at     timestamptz DEFAULT now(),
  updated_at     timestamptz DEFAULT now()
);

ALTER TABLE career_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a career application"
  ON career_applications FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can read career applications"
  ON career_applications FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can update career applications"
  ON career_applications FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );
