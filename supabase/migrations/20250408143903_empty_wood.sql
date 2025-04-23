/*
  # Add SMS integration fields to profiles table
  
  1. New Columns
    - `phone` - User's phone number for SMS
    - `sms_enabled` - Whether SMS is enabled for the user
    - `sms_community_messages` - Whether to receive community messages via SMS
    - `sms_appointment_reminders` - Whether to receive appointment reminders via SMS
    - `sms_goal_reminders` - Whether to receive goal reminders via SMS
*/

-- Add SMS fields to profiles table
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS phone TEXT,
ADD COLUMN IF NOT EXISTS sms_enabled BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS sms_community_messages BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS sms_appointment_reminders BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS sms_goal_reminders BOOLEAN DEFAULT false;

-- Create index for phone number queries
CREATE INDEX IF NOT EXISTS profiles_phone_idx ON profiles(phone);