'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useAuth } from '@/firebase/provider';

interface UseUserResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

/**
 * React hook to get the current authenticated user from Firebase.
 *
 * @returns {UseUserResult} An object containing the user, loading state, and error.
 */
export function useUser(): UseUserResult {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [isUserLoading, setIsUserLoading] = useState(true);
  const [userError, setUserError] = useState<Error | null>(null);

  useEffect(() => {
    // If there's no auth instance, we can't determine the user.
    if (!auth) {
      setUser(null);
      setIsUserLoading(false);
      setUserError(new Error("Firebase Auth instance is not available."));
      return;
    }

    // Subscribe to auth state changes.
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        setUser(user);
        setIsUserLoading(false);
      },
      (error) => {
        console.error("useUser - Auth state error:", error);
        setUserError(error);
        setIsUserLoading(false);
      }
    );

    // Unsubscribe on cleanup.
    return () => unsubscribe();
  }, [auth]); // Re-run effect if the auth instance changes.

  return { user, isUserLoading, userError };
}
