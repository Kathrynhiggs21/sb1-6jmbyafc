import React from 'react';
import { Lock, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function SessionExpired() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg text-center">
        <div className="mx-auto h-16 w-16 rounded-full bg-red-100 flex items-center justify-center">
          <Lock className="h-10 w-10 text-red-600" />
        </div>
        
        <h2 className="mt-6 text-3xl font-bold text-gray-900">Session Expired</h2>
        
        <p className="mt-2 text-gray-600">
          Your session has expired due to inactivity. This is done to protect your data in accordance with HIPAA regulations.
        </p>
        
        <div className="mt-6">
          <button
            onClick={() => navigate('/signin')}
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <LogIn className="h-5 w-5 mr-2" />
            Sign in again
          </button>
        </div>
      </div>
    </div>
  );
}