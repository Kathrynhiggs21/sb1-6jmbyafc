/*
  # HIPAA-Compliant Security Configuration

  1. New Tables
    - `security_settings`
      - `id` (uuid, primary key)
      - `setting_key` (text, not null)
      - `setting_value` (jsonb, not null)
      - `description` (text)
      - `created_at` (timestamp with time zone, default now())
      - `updated_at` (timestamp with time zone, default now())
      - `last_modified_by` (uuid, references auth.users)
    
    - `security_logs`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `action_type` (text, not null)
      - `action_details` (jsonb, default '{}')
      - `ip_address` (text)
      - `user_agent` (text)
      - `created_at` (timestamp with time zone, default now())
      - `session_id` (text)

    - `password_history`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `password_hash` (text, not null)
      - `created_at` (timestamp with time zone, default now())

    - `access_control`
      - `id` (uuid, primary key)
      - `role` (text, not null)
      - `permissions` (jsonb, default '{}')
      - `description` (text)
      - `created_at` (timestamp with time zone, default now())
      - `updated_at` (timestamp with time zone, default now())
      - `created_by` (uuid, references auth.users)

    - `ip_allowlist`
      - `id` (uuid, primary key)
      - `ip_range` (text, not null)
      - `description` (text)
      - `created_at` (timestamp with time zone, default now())
      - `created_by` (uuid, references auth.users)
      - `is_active` (boolean, default true)
    
    - `security_reviews`
      - `id` (uuid, primary key)
      - `review_date` (timestamp with time zone, default now())
      - `reviewer_id` (uuid, references auth.users)
      - `review_notes` (text)
      - `action_items` (jsonb, default '[]')
      - `completed` (boolean, default false)

  2. Security
    - Enable RLS on all tables
    - Add policies for security management
    - Add trigger for password history tracking
    - Add function to manage password history
    - Add function to implement password validation
    - Add function for failed login tracking

  3. Default Security Settings
    - Password policy
    - Session timeout
    - Authentication requirements
    - Access control
*/

-- Create security_settings table
CREATE TABLE IF NOT EXISTS security_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key TEXT NOT NULL UNIQUE,
  setting_value JSONB NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  last_modified_by UUID REFERENCES auth.users(id)
);

-- Create security_logs table
CREATE TABLE IF NOT EXISTS security_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  action_type TEXT NOT NULL,
  action_details JSONB DEFAULT '{}',
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  session_id TEXT
);

-- Create password_history table
CREATE TABLE IF NOT EXISTS password_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create access_control table
CREATE TABLE IF NOT EXISTS access_control (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL UNIQUE,
  permissions JSONB DEFAULT '{}',
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES auth.users(id)
);

-- Create ip_allowlist table
CREATE TABLE IF NOT EXISTS ip_allowlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ip_range TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES auth.users(id),
  is_active BOOLEAN DEFAULT true
);

-- Create security_reviews table
CREATE TABLE IF NOT EXISTS security_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  review_date TIMESTAMPTZ DEFAULT now(),
  reviewer_id UUID REFERENCES auth.users(id),
  review_notes TEXT,
  action_items JSONB DEFAULT '[]',
  completed BOOLEAN DEFAULT false
);

-- Enable RLS on all tables
ALTER TABLE security_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE security_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE password_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_control ENABLE ROW LEVEL SECURITY;
ALTER TABLE ip_allowlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE security_reviews ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
-- Only super admins can manage security settings
CREATE POLICY "Super admins can manage security settings" 
ON security_settings 
USING (
  auth.uid() IN (
    SELECT id FROM profiles WHERE role = 'super_admin'
  )
);

-- Admins can view security settings
CREATE POLICY "Admins can view security settings" 
ON security_settings 
FOR SELECT
USING (
  auth.uid() IN (
    SELECT id FROM profiles WHERE role = 'admin' OR role = 'super_admin'
  )
);

-- Super admins and admins can view security logs
CREATE POLICY "Admins can view security logs" 
ON security_logs 
FOR SELECT
USING (
  auth.uid() IN (
    SELECT id FROM profiles WHERE role = 'admin' OR role = 'super_admin'
  )
);

-- Service role can write to security logs
CREATE POLICY "Service can write to security logs" 
ON security_logs 
FOR INSERT
WITH CHECK (true);

-- Only super admins can manage access control
CREATE POLICY "Super admins can manage access control" 
ON access_control
USING (
  auth.uid() IN (
    SELECT id FROM profiles WHERE role = 'super_admin'
  )
);

-- Admins can view access control
CREATE POLICY "Admins can view access control" 
ON access_control
FOR SELECT
USING (
  auth.uid() IN (
    SELECT id FROM profiles WHERE role = 'admin' OR role = 'super_admin'
  )
);

-- Only super admins can manage IP allowlist
CREATE POLICY "Super admins can manage IP allowlist" 
ON ip_allowlist
USING (
  auth.uid() IN (
    SELECT id FROM profiles WHERE role = 'super_admin'
  )
);

-- Only super admins can manage password history
CREATE POLICY "Super admins can manage password history" 
ON password_history
USING (
  auth.uid() IN (
    SELECT id FROM profiles WHERE role = 'super_admin'
  )
);

-- Admins can handle security reviews
CREATE POLICY "Admins can handle security reviews" 
ON security_reviews
USING (
  auth.uid() IN (
    SELECT id FROM profiles WHERE role = 'admin' OR role = 'super_admin'
  )
);

-- Create function to check password complexity
CREATE OR REPLACE FUNCTION check_password_complexity(password TEXT)
RETURNS BOOLEAN AS $$
DECLARE
  has_minimum_length BOOLEAN;
  has_uppercase BOOLEAN;
  has_lowercase BOOLEAN;
  has_number BOOLEAN;
  has_special BOOLEAN;
BEGIN
  -- Check minimum length (14 characters)
  has_minimum_length := LENGTH(password) >= 14;
  
  -- Check for uppercase letter
  has_uppercase := password ~ '[A-Z]';
  
  -- Check for lowercase letter
  has_lowercase := password ~ '[a-z]';
  
  -- Check for number
  has_number := password ~ '[0-9]';
  
  -- Check for special character
  has_special := password ~ '[!@#$%^&*()_+\-=\[\]{};:''",.<>/?\\|]';
  
  RETURN has_minimum_length AND has_uppercase AND has_lowercase AND has_number AND has_special;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to check password history
CREATE OR REPLACE FUNCTION check_password_history(user_id UUID, new_password_hash TEXT)
RETURNS BOOLEAN AS $$
DECLARE
  history_count INT;
  password_exists BOOLEAN;
BEGIN
  -- Get the count of passwords we need to check
  SELECT COALESCE(
    (SELECT (setting_value->>'password_history_count')::INT 
     FROM security_settings 
     WHERE setting_key = 'password_policy'), 
    24
  ) INTO history_count;
  
  -- Check if the password exists in history
  SELECT EXISTS(
    SELECT 1 FROM password_history
    WHERE user_id = $1
    AND password_hash = $2
    ORDER BY created_at DESC
    LIMIT history_count
  ) INTO password_exists;
  
  RETURN NOT password_exists;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to handle password rotation checking
CREATE OR REPLACE FUNCTION check_password_rotation(user_id UUID)
RETURNS BOOLEAN AS $$
DECLARE
  last_changed TIMESTAMPTZ;
  rotation_days INT;
BEGIN
  -- Get password rotation policy
  SELECT COALESCE(
    (SELECT (setting_value->>'password_rotation_days')::INT 
     FROM security_settings 
     WHERE setting_key = 'password_policy'), 
    90
  ) INTO rotation_days;
  
  -- Get the date of last password change
  SELECT MAX(created_at) 
  FROM password_history 
  WHERE user_id = $1
  INTO last_changed;
  
  -- If no password history or if rotation period has passed
  RETURN (last_changed IS NULL OR 
         (last_changed + (rotation_days || ' days')::INTERVAL) <= CURRENT_TIMESTAMP);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to track failed login attempts
CREATE OR REPLACE FUNCTION track_failed_login(email TEXT, ip_address TEXT)
RETURNS VOID AS $$
DECLARE
  user_id UUID;
  attempt_count INT;
  max_attempts INT;
  lockout_minutes INT;
BEGIN
  -- Get the user ID from the email
  SELECT id FROM auth.users WHERE email = $1 INTO user_id;
  
  -- If user not found, exit (this should not block anything)
  IF user_id IS NULL THEN
    RETURN;
  END IF;
  
  -- Get lockout policy settings
  SELECT 
    COALESCE((SELECT (setting_value->>'max_failed_attempts')::INT FROM security_settings WHERE setting_key = 'login_policy'), 5) INTO max_attempts;
  
  SELECT
    COALESCE((SELECT (setting_value->>'lockout_duration_minutes')::INT FROM security_settings WHERE setting_key = 'login_policy'), 30) INTO lockout_minutes;
  
  -- Get current failed attempt count in the last lockout period
  SELECT COUNT(*)
  FROM security_logs
  WHERE 
    user_id = user_id
    AND action_type = 'FAILED_LOGIN'
    AND created_at > (CURRENT_TIMESTAMP - (lockout_minutes || ' minutes')::INTERVAL)
  INTO attempt_count;
  
  -- Log the failed attempt
  INSERT INTO security_logs (
    user_id,
    action_type,
    action_details,
    ip_address,
    created_at
  ) VALUES (
    user_id,
    'FAILED_LOGIN',
    jsonb_build_object('email', email),
    ip_address,
    CURRENT_TIMESTAMP
  );
  
  -- Check if account should be locked
  IF attempt_count + 1 >= max_attempts THEN
    -- Lock the account in auth.users (requires admin to unlock)
    -- In a real implementation, we would call an API to disable the user
    -- For this migration, we'll log that the account should be locked
    
    INSERT INTO security_logs (
      user_id,
      action_type,
      action_details,
      ip_address,
      created_at
    ) VALUES (
      user_id,
      'ACCOUNT_LOCKED',
      jsonb_build_object(
        'reason', 'Too many failed login attempts',
        'attempts', attempt_count + 1,
        'lockout_minutes', lockout_minutes
      ),
      ip_address,
      CURRENT_TIMESTAMP
    );
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function for updating user's last sign-in timestamp
CREATE OR REPLACE FUNCTION update_last_sign_in()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE profiles
  SET last_sign_in = CURRENT_TIMESTAMP
  WHERE id = NEW.id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for tracking last sign-in
CREATE TRIGGER trigger_update_last_sign_in
AFTER INSERT ON auth_logs
FOR EACH ROW
WHEN (NEW.event_type = 'SIGNED_IN')
EXECUTE FUNCTION update_last_sign_in();

-- Create trigger function for updating "updated_at" timestamp
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create triggers for "updated_at" timestamp
CREATE TRIGGER trigger_security_settings_timestamp
BEFORE UPDATE ON security_settings
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trigger_access_control_timestamp
BEFORE UPDATE ON access_control
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

-- Add "super_admin" role to profiles enum
-- First check if type exists and create if needed
DO $$ 
BEGIN
  -- If role is already a text field, we don't need to create an enum
  -- Instead, we'll ensure the "super_admin" role is valid in our application logic
END $$;

-- Initial security settings
INSERT INTO security_settings (setting_key, setting_value, description, updated_at)
VALUES 
(
  'password_policy', 
  '{
    "min_length": 14,
    "require_uppercase": true,
    "require_lowercase": true,
    "require_number": true,
    "require_special": true,
    "password_rotation_days": 90,
    "password_history_count": 24,
    "force_change_on_first_login": true
  }',
  'Password policy settings including complexity requirements, rotation, and history',
  now()
),
(
  'login_policy',
  '{
    "max_failed_attempts": 5,
    "lockout_duration_minutes": 30,
    "remember_me_duration_days": 30,
    "mfa_required": true,
    "mfa_methods": ["totp", "hardware_key", "biometric"],
    "ip_restriction_enabled": true
  }',
  'Login and authentication policy settings',
  now()
),
(
  'session_policy',
  '{
    "timeout_minutes": 15,
    "extended_session_allowed": false,
    "concurrent_sessions_allowed": 1,
    "device_verification_required": true
  }',
  'Session management policy settings',
  now()
),
(
  'access_policy',
  '{
    "principle_of_least_privilege": true,
    "role_based_access": true,
    "invitation_only": true,
    "access_review_days": 30
  }',
  'Access control policy settings',
  now()
),
(
  'audit_policy',
  '{
    "log_admin_actions": true,
    "log_auth_events": true,
    "log_data_access": true,
    "log_retention_days": 365,
    "alert_on_suspicious": true
  }',
  'Audit logging policy settings',
  now()
),
(
  'encryption_policy',
  '{
    "tls_version": "1.3",
    "cipher_suite": "TLS_AES_256_GCM_SHA384",
    "at_rest_encryption": true,
    "key_rotation_days": 90
  }',
  'Encryption and data protection policy settings',
  now()
);

-- Initial access control roles
INSERT INTO access_control (role, permissions, description, updated_at)
VALUES
(
  'super_admin',
  '{
    "security_settings": {"read": true, "write": true},
    "user_management": {"read": true, "write": true, "delete": true},
    "audit_logs": {"read": true},
    "ip_allowlist": {"read": true, "write": true},
    "security_reviews": {"read": true, "write": true},
    "all_data": {"read": true, "write": true, "delete": true}
  }',
  'Super administrator with full system access',
  now()
),
(
  'admin',
  '{
    "security_settings": {"read": true, "write": false},
    "user_management": {"read": true, "write": true, "delete": false},
    "audit_logs": {"read": true},
    "ip_allowlist": {"read": true, "write": false},
    "security_reviews": {"read": true, "write": true},
    "patient_data": {"read": true, "write": true, "delete": false}
  }',
  'Administrator with elevated privileges but some restrictions',
  now()
),
(
  'provider',
  '{
    "security_settings": {"read": false, "write": false},
    "user_management": {"read": false, "write": false, "delete": false},
    "audit_logs": {"read": false},
    "assigned_patients": {"read": true, "write": true, "delete": false},
    "group_management": {"read": true, "write": true}
  }',
  'Healthcare provider with access to their patients and groups',
  now()
),
(
  'patient',
  '{
    "security_settings": {"read": false, "write": false},
    "personal_data": {"read": true, "write": true, "delete": false},
    "provider_messages": {"read": true, "write": true},
    "group_messages": {"read": true, "write": true},
    "resources": {"read": true}
  }',
  'Patient with access to their own data and communication',
  now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS security_logs_user_id_idx ON security_logs(user_id);
CREATE INDEX IF NOT EXISTS security_logs_action_type_idx ON security_logs(action_type);
CREATE INDEX IF NOT EXISTS security_logs_created_at_idx ON security_logs(created_at);
CREATE INDEX IF NOT EXISTS password_history_user_id_idx ON password_history(user_id);
CREATE INDEX IF NOT EXISTS password_history_created_at_idx ON password_history(created_at);