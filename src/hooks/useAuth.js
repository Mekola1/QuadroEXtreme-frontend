import { useMemo, useState } from 'react';
import { api } from '../api';
import { clearSession, getToken, getUser, setSession } from '../storage';

export function useAuth() {
  const [token, setToken] = useState(() => getToken());
  const [user, setUser] = useState(() => getUser());

  const isAuth = Boolean(token);

  async function login(email, password) {
    const data = await api.login(email, password);
    setSession({ token: data.token, user: data.user });
    setToken(data.token);
    setUser(data.user);
    return data;
  }

  async function register(data) {
    return api.register(data);
  }

  function logout() {
    clearSession();
    setToken(null);
    setUser(null);
  }

  return useMemo(() => ({
    isAuth,
    token,
    user,
    login,
    register,
    logout
  }), [isAuth, token, user]);
}
