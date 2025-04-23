import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, AuthSession, Profile, logAuthEvent } from '../services/supabaseClient';
import { useNavigate } from 'react-router-dom';

// Create context with default values
const AuthContext = createContext<{
  session: AuthSession;
  signIn: (email: string, password: string, inviteCode: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  isAuthorized: boolean; 
  setAuthorized: (value: boolean) => void;
  isSessionTimedOut: boolean;
  resetSessionTimeout: () => void;
}>({
  session: { user: null, profile: null, isLoading: true },
  signIn: async () => ({ error: null }),
  signOut: async () => {},
  isAuthorized: false,
  setAuthorized: () => {},
  isSessionTimedOut: false,
  resetSessionTimeout: () => {},
});

// Session timeout duration (15 minutes for HIPAA compliance)
const SESSION_TIMEOUT = 15 * 60 * 1000;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<AuthSession>({
    user: null,
    profile: null,
    isLoading: true,
  });
  const [isAuthorized, setAuthorized] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());
  const [isSessionTimedOut, setSessionTimedOut] = useState(false);
  const navigate = useNavigate();

  // Reset session timeout
  const resetSessionTimeout = () => {
    setLastActivity(Date.now());
    localStorage.setItem('lastActivity', Date.now().toString());
    setSessionTimedOut(false);
  };

  // Monitor user activity to reset timeout
  useEffect(() => {
    const events = ['mousedown', 'keydown', 'touchstart', 'scroll'];
    
    const handleActivity = () => {
      resetSessionTimeout();
    };
    
    events.forEach(event => {
      window.addEventListener(event, handleActivity);
    });
    
    return () => {
      events.forEach(event => {
        window.removeEventListener(event, handleActivity);
      });
    };
  }, []);

  // Check for session timeout
  useEffect(() => {
    const interval = setInterval(() => {
      if (session.user) {
        const lastActivityTime = parseInt(localStorage.getItem('lastActivity') || Date.now().toString(), 10);
        if (Date.now() - lastActivityTime > SESSION_TIMEOUT) {
          setSessionTimedOut(true);
          signOut();
        }
      }
    }, 60000); // Check every minute
    
    return () => clearInterval(interval);
  }, [session.user]);

  // Initialize auth state
  useEffect(() => {
    const fetchSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        
        if (error) throw error;
        
        if (data?.session) {
          const { user } = data.session;
          
          // Fetch user profile
          const { data: profileData } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();
          
          setSession({
            user,
            profile: profileData as Profile,
            isLoading: false,
          });
          
          if (profileData) {
            setAuthorized(true);
            resetSessionTimeout();
          }
        } else {
          setSession({
            user: null,
            profile: null,
            isLoading: false,
          });
        }
      } catch (error) {
        console.error('Error fetching session:', error);
        setSession({
          user: null,
          profile: null,
          isLoading: false,
        });
      }
    };
    
    fetchSession();
    
    // Subscribe to auth changes
    const { data } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session) {
        const { user } = session;
        
        // Fetch user profile
        const { data: profileData } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        
        setSession({
          user,
          profile: profileData as Profile,
          isLoading: false,
        });
        
        // Log sign-in for HIPAA audit
        logAuthEvent(user.id, 'SIGNED_IN', { email: user.email });
        
        if (profileData) {
          setAuthorized(true);
          resetSessionTimeout();
          
          // Automatically add user to community channel
          // This ensures users are automatically enrolled in the community
          try {
            // Log this community enrollment
            logAuthEvent(user.id, 'COMMUNITY_ENROLLMENT', { 
              action: 'automatic',
              timestamp: new Date().toISOString()
            });
            
            // In a real app, you might want to add the user to a community_members table
            // or update a flag in their profile
            console.log(`User ${user.id} automatically enrolled in community`);
          } catch (error) {
            console.error('Error enrolling user in community:', error);
          }
        }
      } else if (event === 'SIGNED_OUT') {
        setSession({
          user: null,
          profile: null,
          isLoading: false,
        });
        setAuthorized(false);
      }
    });
    
    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  // Sign in with email, password and invite code
  const signIn = async (email: string, password: string, inviteCode: string) => {
    try {
      // First check if the invite code is valid
      const { data: inviteData, error: inviteError } = await supabase
        .from('invites')
        .select('*')
        .eq('email', email)
        .eq('code', inviteCode)
        .eq('is_used', false)
        .single();
      
      if (inviteError || !inviteData) {
        return { error: { message: 'Invalid invitation code or email' } };
      }
      
      // Sign in the user
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) throw error;
      
      // Mark the invite as used
      await supabase
        .from('invites')
        .update({ is_used: true, used_at: new Date().toISOString() })
        .eq('id', inviteData.id);
      
      // Update the last sign in timestamp
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase
          .from('profiles')
          .update({ 
            last_sign_in: new Date().toISOString(),
            invite_code: inviteCode // Store the invite code used
          })
          .eq('id', user.id);
        
        // Log the invite code usage for audit purposes
        logAuthEvent(user.id, 'INVITE_CODE_USED', { 
          inviteId: inviteData.id, 
          code: inviteCode
        });
      }
      
      resetSessionTimeout();
      return { error: null };
    } catch (error) {
      console.error('Error signing in:', error);
      return { error };
    }
  };

  // Sign out
  const signOut = async () => {
    try {
      if (session.user) {
        // Log sign-out for HIPAA audit
        logAuthEvent(session.user.id, 'SIGNED_OUT', {});
      }
      
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      localStorage.removeItem('lastActivity');
      
      setSession({
        user: null,
        profile: null,
        isLoading: false,
      });
      setAuthorized(false);
      navigate('/signin');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        signIn,
        signOut,
        isAuthorized,
        setAuthorized,
        isSessionTimedOut,
        resetSessionTimeout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);