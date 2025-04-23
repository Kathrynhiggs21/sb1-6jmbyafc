import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../services/supabaseClient';
import { Lock, Shield, Eye, EyeOff, AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';
import { AnxietyCenterLogo } from './logos/LogoSystem';

export function SignIn() {
  const { session, signIn, isAuthorized } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const location = useLocation();

  // Extract invite code from URL if present
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const code = params.get('code');
    if (code) {
      setInviteCode(code);
    }
  }, [location]);

  // Redirect if already authenticated
  if (isAuthorized && !loading) {
    const from = ((location.state as any)?.from?.pathname) || '/';
    return <Navigate to={from} replace />;
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || !inviteCode) {
      setError('Please fill in all fields');
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      
      const { error: signInError } = await signIn(email, password, inviteCode);
      
      if (signInError) {
        throw signInError;
      }
      
      setSuccess('Sign in successful! Redirecting...');
      
      // The auth context will handle the redirect after successful sign-in
    } catch (error: any) {
      console.error('Sign in error:', error);
      setError(error.message || 'An error occurred during sign in');
    } finally {
      setLoading(false);
    }
  };

  // Password validation
  const isPasswordValid = (password: string): boolean => {
    // HIPAA-compliant password: 8+ chars, uppercase, lowercase, number, special char
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    const isLongEnough = password.length >= 8;
    
    return hasUppercase && hasLowercase && hasNumber && hasSpecial && isLongEnough;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
        <div className="text-center">
          <div className="flex justify-center">
            <AnxietyCenterLogo size="medium" variant="color" type="full" />
          </div>
          <p className="mt-2 text-gray-600">
            Secure, HIPAA-compliant sign in
          </p>
        </div>
        
        {/* HIPAA Compliance Badge */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center">
          <Shield className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0" />
          <p className="text-sm text-blue-800">
            Your information is protected in accordance with HIPAA regulations. This is an invite-only platform for authorized users.
          </p>
        </div>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 flex items-center">
            <AlertTriangle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}
        
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 flex items-center">
            <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
            <p className="text-sm">{success}</p>
          </div>
        )}
        
        <form className="mt-8 space-y-6" onSubmit={handleSignIn}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="email-address" className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative rounded-md shadow-sm">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm pr-10"
                  placeholder="Password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              
              {/* Password requirements */}
              {password && !isPasswordValid(password) && (
                <div className="mt-2 text-xs text-gray-600">
                  <p className="font-medium mb-1">Password must include:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li className={password.length >= 8 ? "text-green-600" : ""}>At least 8 characters</li>
                    <li className={/[A-Z]/.test(password) ? "text-green-600" : ""}>Uppercase letter</li>
                    <li className={/[a-z]/.test(password) ? "text-green-600" : ""}>Lowercase letter</li>
                    <li className={/[0-9]/.test(password) ? "text-green-600" : ""}>Number</li>
                    <li className={/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) ? "text-green-600" : ""}>Special character</li>
                  </ul>
                </div>
              )}
            </div>
            
            <div>
              <label htmlFor="invite-code" className="block text-sm font-medium text-gray-700 mb-1">
                Invitation Code
              </label>
              <input
                id="invite-code"
                name="inviteCode"
                type="text"
                required
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Enter your invitation code"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading || !isPasswordValid(password)}
              className={`group relative w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                (loading || !isPasswordValid(password)) ? 'opacity-60 cursor-not-allowed' : ''
              }`}
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                <Lock className="h-5 w-5 text-blue-500 group-hover:text-blue-400" />
              </span>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>
        
        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Need help?</span>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              If you don't have an invitation code, please contact your healthcare provider.
            </p>
            <p className="mt-2 text-sm">
              <a href="mailto:support@anxietycenter.com" className="font-medium text-blue-600 hover:text-blue-500">
                support@anxietycenter.com
              </a>
            </p>
          </div>
        </div>
        
        {/* Session Timeout Info */}
        <div className="mt-4 text-center text-xs text-gray-500">
          <AlertCircle className="h-3 w-3 inline mr-1" />
          <span>For your security, sessions automatically timeout after 15 minutes of inactivity</span>
        </div>
      </div>
    </div>
  );
}