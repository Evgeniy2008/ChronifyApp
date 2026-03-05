import { useEffect, useState } from 'react';
import { authApi, setAuthToken } from '../api';
import { AuthResponse, LoginDto, RegisterDto, User } from '../types';

const TOKEN_KEY = 'chronify-token';

export const useAuth = () => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    setAuthToken(token);

    if (!token) {
      setUser(null);
      setIsInitializing(false);
      return;
    }

    authApi
      .me()
      .then(setUser)
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        setAuthToken(null);
        setToken(null);
        setUser(null);
      })
      .finally(() => setIsInitializing(false));
  }, [token]);

  const applyAuth = (payload: AuthResponse) => {
    localStorage.setItem(TOKEN_KEY, payload.token);
    setAuthToken(payload.token);
    setToken(payload.token);
    setUser(payload.user);
  };

  const login = async (dto: LoginDto) => {
    const payload = await authApi.login(dto);
    applyAuth(payload);
  };

  const register = async (dto: RegisterDto) => {
    const payload = await authApi.register(dto);
    applyAuth(payload);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setAuthToken(null);
    setToken(null);
    setUser(null);
  };

  return {
    user,
    isAuthenticated: Boolean(user),
    isInitializing,
    login,
    register,
    logout
  };
};
