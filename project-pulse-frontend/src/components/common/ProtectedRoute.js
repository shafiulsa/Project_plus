'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';
// import { checkRole } from '../../utils/roleUtils';
import LoadingSpinner from './LoadingSpinner';
import { checkRole } from '../../lib/auth';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }

    if (!loading && user && allowedRoles.length > 0) {
      const hasAccess = checkRole(allowedRoles);
      if (!hasAccess) {
        router.push('/');
      }
    }
  }, [user, loading, router, allowedRoles]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return null;
  }

  if (allowedRoles.length > 0 && !checkRole(allowedRoles)) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;