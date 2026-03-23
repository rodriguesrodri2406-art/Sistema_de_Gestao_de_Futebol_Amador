import React, { createContext, useContext, useState, useEffect } from 'react';
import { storageService } from '../services/storage';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    storageService.init();
    const userId = localStorage.getItem('userId');
    if (userId) {
      loadUser(parseInt(userId));
    } else {
      setLoading(false);
    }
  }, []);

  const loadUser = (userId) => {
    try {
      const usuarios = storageService.getUsuarios();
      const foundUser = usuarios.find((u) => u.id === userId);
      if (foundUser) {
        setUser(foundUser);
      } else {
        localStorage.removeItem('userId');
      }
    } catch (error) {
      console.error('Erro ao carregar usuário:', error);
      localStorage.removeItem('userId');
    } finally {
      setLoading(false);
    }
  };

  const login = (email, password) => {
    const usuarios = storageService.getUsuarios();
    const foundUser = usuarios.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      localStorage.setItem('userId', foundUser.id);
      setUser(foundUser);
      return foundUser;
    }

    throw new Error('Email ou senha inválidos');
  };

  const signup = (email, password, nome) => {
    const usuarios = storageService.getUsuarios();
    const exists = usuarios.some((u) => u.email === email);

    if (exists) {
      throw new Error('Email já cadastrado');
    }

    const newUser = storageService.addUsuario({
      email,
      password,
      nome,
    });

    localStorage.setItem('userId', newUser.id);
    setUser(newUser);
    return newUser;
  };

  const logout = () => {
    localStorage.removeItem('userId');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
};
