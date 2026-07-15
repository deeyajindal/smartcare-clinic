import { createContext, useContext, useMemo, useState } from 'react';
import api from '../api/client';
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('smartcareUser') || 'null'));
  const save = data => { localStorage.setItem('smartcareToken', data.token); localStorage.setItem('smartcareUser', JSON.stringify(data.user)); setUser(data.user); };
  const login = async values => { const { data } = await api.post('/auth/login', values); save(data); return data.user; };
  const register = async values => { const { data } = await api.post('/auth/register', values); save(data); return data.user; };
  const logout = () => { localStorage.removeItem('smartcareToken'); localStorage.removeItem('smartcareUser'); setUser(null); };
  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
