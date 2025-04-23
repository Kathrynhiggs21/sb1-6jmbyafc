import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Clock, AlertTriangle } from 'lucide-react';

export function SessionTimeout() {
  const { session, resetSessionTimeout, isSessionTimedOut, signOut } = useAuth();
  const [showWarning, setShowWarning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(5 * 60); // 5 minutes warning
  
  // Show timeout warning when 5 minutes of inactivity remains
  useEffect(() => {
    if (!session.user) return;
    
    const WARNING_THRESHOLD = 5 * 60 * 1000; // 5 minutes
    const checkInterval = setInterval(() => {
      const lastActivity = localStorage.getItem('lastActivity');
      if (lastActivity) {
        const elapsed = Date.now() - parseInt(lastActivity, 10);
        const timeoutAt = 15 * 60 * 1000; // 15 minutes
        
        if (elapsed > (timeoutAt - WARNING_THRESHOLD) && elapsed < timeoutAt) {
          setShowWarning(true);
          setTimeLeft(Math.floor((timeoutAt - elapsed) / 1000));
        } else {
          setShowWarning(false);
        }
      }
    }, 1000);
    
    return () => clearInterval(checkInterval);
  }, [session.user]);
  
  // Automatically handle session timeout
  useEffect(() => {
    if (isSessionTimedOut) {
      signOut();
    }
  }, [isSessionTimedOut, signOut]);
  
  // Format seconds to mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };
  
  if (!showWarning) return null;
  
  return (
    <div className="fixed inset-x-0 bottom-0 z-50">
      <div className="max-w-md mx-auto m-4 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg p-4 flex items-center shadow-lg">
        <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3 flex-shrink-0" />
        <div className="flex-1">
          <p className="font-medium">Your session is about to expire</p>
          <p className="text-sm mt-1">Due to inactivity, you'll be logged out in <span className="font-bold">{formatTime(timeLeft)}</span></p>
        </div>
        <button
          onClick={resetSessionTimeout}
          className="ml-4 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Stay Logged In
        </button>
      </div>
    </div>
  );
}