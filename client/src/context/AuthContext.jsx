import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const USER_KEY = 'ucab_user';
const ADMIN_KEY = 'ucab_admin';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const u = localStorage.getItem(USER_KEY);
    const a = localStorage.getItem(ADMIN_KEY);
    if (u) setUser(JSON.parse(u));
    if (a) setAdmin(JSON.parse(a));
  }, []);

  const loginUser = (data) => {
    setUser(data.user);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    localStorage.removeItem(ADMIN_KEY);
    setAdmin(null);
  };

  const loginAdmin = (data) => {
    setAdmin(data.admin);
    localStorage.setItem(ADMIN_KEY, JSON.stringify(data.admin));
    localStorage.removeItem(USER_KEY);
    setUser(null);
  };

  const logout = () => {
    setUser(null);
    setAdmin(null);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(ADMIN_KEY);
    localStorage.removeItem('ucab_user_token');
    localStorage.removeItem('ucab_admin_token');
  };

  const getToken = () => {
    if (user) return localStorage.getItem('ucab_user_token');
    if (admin) return localStorage.getItem('ucab_admin_token');
    return null;
  };

  const setUserToken = (token) => localStorage.setItem('ucab_user_token', token);
  const setAdminToken = (token) => localStorage.setItem('ucab_admin_token', token);

  return (
    <AuthContext.Provider value={{
      user, admin, loginUser, loginAdmin, logout,
      getToken, setUserToken, setAdminToken
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
