import { useCallback } from 'react';
import { useAuth } from './useAuth';

export const useFacebookLogin = () => {
  const { login } = useAuth();

  const signInWithFacebook = useCallback(async () => {
    // TODO: Tích hợp Facebook OAuth thực
    await login('facebook.user@example.com', 'facebook-oauth');
  }, [login]);

  return { signInWithFacebook };
};