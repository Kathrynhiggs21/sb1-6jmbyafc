import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// Custom types for user profiles
export type Profile = {
  id: string;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: string | null;
  updated_at: string | null;
  email: string;
  invite_code: string | null;
  role: 'patient' | 'provider' | 'admin';
  last_sign_in: string | null;
};

// Auth context types
export type AuthSession = {
  user: {
    id: string;
    email: string;
    role?: string;
  } | null;
  profile: Profile | null;
  isLoading: boolean;
};

// Log authentication events (HIPAA audit log)
export const logAuthEvent = async (userId: string, eventType: string, details: any) => {
  try {
    const { error } = await supabase
      .from('auth_logs')
      .insert({
        user_id: userId,
        event_type: eventType,
        details: details,
        ip_address: 'client-side', // In a production app, you'd use a server to capture real IP
        user_agent: navigator.userAgent
      });
    
    if (error) throw error;
  } catch (error) {
    console.error('Error logging auth event:', error);
  }
};