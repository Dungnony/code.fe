import { useCallback, useEffect, useState } from 'react';
import type { IUser } from '../types/auth';
import { setToken, clearToken, getToken } from '../utils/tokenManager';

export const useAuth = () => {
  const [user, setUser] = useState<IUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on mount
  useEffect(() => {
    const token = getToken();
    if (token) {
      // TODO: Validate token with backend
      // For now, simulate logged-in state from localStorage
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
        setIsAuthenticated(true);
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email: string, _password: string) => {
    setLoading(true);
    try {
      // TODO: Call actual API endpoint
      // Simulated login
      const mockUser: IUser = {
        id: '1',
        email,
        name: email.split('@')[0],
        role: 'user',
      };
      const mockToken = `token_${Date.now()}`;
      
      setToken(mockToken);
      setUser(mockUser);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      return mockUser;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  }, []);

  const register = useCallback(async (email: string, _password: string, name: string) => {
    setLoading(true);
    try {
      // TODO: Call actual API endpoint
      // Simulated registration
      const mockUser: IUser = {
        id: '1',
        email,
        name,
        role: 'user',
      };
      const mockToken = `token_${Date.now()}`;
      
      setToken(mockToken);
      setUser(mockUser);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      return mockUser;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    register,
  };
};
