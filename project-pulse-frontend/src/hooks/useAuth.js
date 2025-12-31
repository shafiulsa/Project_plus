'use client';

import { useEffect, useState } from 'react';
import { getToken, getUser, isAuthenticated } from '../lib/auth';
// import { getToken, getUser, isAuthenticated } from '@/lib/auth';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const token = getToken();
      const userData = getUser();
      
      if (token && userData && isAuthenticated()) {
        setUser(userData);
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    checkAuth();
    
    // Listen for storage events (for logout from other tabs)
    const handleStorageChange = () => {
      checkAuth();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return { user, loading };
};