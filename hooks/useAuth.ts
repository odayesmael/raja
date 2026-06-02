import { useState } from 'react';

const AUTH_KEY = 'literary_sanctuary_auth';
const ADMIN_USERNAME = 'RajaChaabani';
const ADMIN_PASSWORD = 'Rj@Sanctuary#2026!';

export interface AuthState {
  isAuthenticated: boolean;
  username: string | null;
  loginTime: number | null;
}

function loadSession(): AuthState {
  try {
    const savedAuth = localStorage.getItem(AUTH_KEY);
    if (savedAuth) {
      const parsed = JSON.parse(savedAuth);
      if (parsed.loginTime && (Date.now() - parsed.loginTime) < 24 * 60 * 60 * 1000) {
        return parsed;
      }
      localStorage.removeItem(AUTH_KEY);
    }
  } catch {
    localStorage.removeItem(AUTH_KEY);
  }
  return { isAuthenticated: false, username: null, loginTime: null };
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>(loadSession);
  const loading = false;

  // تسجيل الدخول
  const login = (password: string, username: string): boolean => {
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      const newAuthState: AuthState = {
        isAuthenticated: true,
        username,
        loginTime: Date.now()
      };
      setAuthState(newAuthState);
      localStorage.setItem(AUTH_KEY, JSON.stringify(newAuthState));
      return true;
    }
    return false;
  };

  // تسجيل الخروج
  const logout = (): void => {
    setAuthState({
      isAuthenticated: false,
      username: null,
      loginTime: null
    });
    localStorage.removeItem(AUTH_KEY);
  };

  // التحقق من المصادقة
  const isAuthenticated = (): boolean => {
    return authState.isAuthenticated;
  };

  // الحصول على اسم المستخدم
  const getUsername = (): string => {
    return authState.username || 'المستخدم';
  };

  return {
    authState,
    loading,
    login,
    logout,
    isAuthenticated,
    getUsername
  };
};
