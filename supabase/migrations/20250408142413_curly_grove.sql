/*
  # HIPAA Compliant Authentication Setup

  1. New Tables
    - `invites`
      - `id` (uuid, primary key)
      - `email` (text, not null)
      - `code` (text, not null)
      - `created_at` (timestamp with time zone, default now())
      - `is_used` (boolean, default false)
      - `used_at` (timestamp with time zone, nullable)
      - `created_by` (uuid, references auth.users)
      - `expires_at` (timestamp with time zone, not null)

    - `auth_logs`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `event_type` (text, not null)
      - `details` (jsonb, default '{}')
      - `created_at` (timestamp with time zone, default now())
      - `ip_address` (text, nullable)
      - `user_agent` (text, nullable)

  2. Schema Changes
    - Add role to profiles
    - Add last_sign_in to profiles
    - Add invite_code to profiles

  3. Security
    - Enable RLS on invites and auth_logs tables
    - Add policies for invite management
*/

-- Add fields to profiles table
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'patient',
ADD COLUMN IF NOT EXISTS last_sign_in TIMESTAMPTZ,
ADD COLUMN IF NOT EXISTS invite_code TEXT;

-- Create invites table
CREATE TABLE IF NOT EXISTS invites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  code TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  is_used BOOLEAN DEFAULT false,
  used_at TIMESTAMPTZ,
  created_by UUID NOT NULL REFERENCES auth.users(id),
  expires_at TIMESTAMPTZ NOT NULL
);

-- Create auth_logs table for HIPAA compliance
CREATE TABLE IF NOT EXISTS auth_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  event_type TEXT NOT NULL,
  details JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  ip_address TEXT,
  user_agent TEXT
);

-- Enable RLS
ALTER TABLE invites ENABLE ROW LEVEL SECURITY;
ALTER TABLE auth_logs ENABLE ROW LEVEL SECURITY;

-- Create invite management policies
CREATE POLICY "Admins can create invites"
ON invites
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() IN (
  SELECT id FROM profiles WHERE role = 'admin'
));

CREATE POLICY "Admins can view all invites"
ON invites
FOR SELECT
TO authenticated
USING (auth.uid() IN (
  SELECT id FROM profiles WHERE role = 'admin'
));

-- Create auth log policies
CREATE POLICY "Admins can view all auth logs"
ON auth_logs
FOR SELECT
TO authenticated
USING (auth.uid() IN (
  SELECT id FROM profiles WHERE role = 'admin'
));

CREATE POLICY "Users can insert their own auth logs"
ON auth_logs
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Create function to create admin user on initial setup
CREATE OR REPLACE FUNCTION create_initial_admin()
RETURNS TRIGGER AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM profiles WHERE role = 'admin') THEN
    UPDATE profiles
    SET role = 'admin'
    WHERE id = NEW.id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to make first user an admin
CREATE TRIGGER make_first_user_admin
AFTER INSERT ON profiles
FOR EACH ROW
EXECUTE FUNCTION create_initial_admin();

-- Indexes for performance
CREATE INDEX IF NOT EXISTS invites_email_idx ON invites(email);
CREATE INDEX IF NOT EXISTS invites_code_idx ON invites(code);
CREATE INDEX IF NOT EXISTS auth_logs_user_id_idx ON auth_logs(user_id);
CREATE INDEX IF NOT EXISTS auth_logs_event_type_idx ON auth_logs(event_type);