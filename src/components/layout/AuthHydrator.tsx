'use client';

import { useEffect } from 'react';

import { useHydrateUser } from '@/src/hooks/users/useAuth';
import { useAuthStore } from '@/src/store/authStore';

/**
 * Hydrates the auth store on page load and refreshes.
 * Place this component once near the root (e.g. in layout.tsx).
 */
export default function AuthHydrator() {
  const setUser = useAuthStore((state) => state.setUser);
  const { data, isSuccess, isError } = useHydrateUser({
    enabled: true,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  useEffect(() => {
    if (isSuccess && data) {
      setUser(data);
    } else if (isError) {
      setUser(null);
    }
  }, [data, isError, isSuccess, setUser]);

  return null;
}

