import React, { createContext, useContext, useState, ReactNode } from 'react';
import { api, setAuthToken } from '../services/api';

interface AuthUser {
  id: string;
  nome: string;
  email: string;
  perfil: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);

  const isAuthenticated = user !== null;

  const login = async (email: string, senha: string): Promise<void> => {
    const res = await api.login(email, senha);
    const userData = res.user;
    setUser({
      id: userData.id ?? userData.id_usuario ?? '',
      nome: userData.nome ?? userData.name ?? email,
      email: userData.email ?? email,
      perfil: userData.perfil ?? userData.role ?? '',
    });
  };

  const logout = (): void => {
    setAuthToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser utilizado dentro de um AuthProvider.');
  }
  return context;
}
