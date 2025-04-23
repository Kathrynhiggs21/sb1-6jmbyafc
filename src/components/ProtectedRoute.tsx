import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { session, isAuthorized } = useAuth();
  const location = useLocation();

  // During initial load
  if (session.isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // If not authorized, redirect to sign in
  if (!isAuthorized) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // If authorized, render the children
  return <>{children}</>;
}