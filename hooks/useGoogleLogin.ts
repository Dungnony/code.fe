mport { useCallback } from 'react';
import { useAuth } from './useAuth';

export const useGoogleLogin = () => {
  const { login } = useAuth();

  const signInWithGoogle = useCallback(async () => {
    // TODO: Tích hợp Google OAuth thực
    await login('google.user@example.com', 'google-oauth');
  }, [login]);

  return { signInWithGoogle };
};