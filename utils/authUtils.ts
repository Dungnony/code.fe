import { getToken } from './tokenManager';

export const isAuthenticated = (): boolean => !!getToken();