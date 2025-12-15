import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'teacher' | 'admin';
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database
const mockUsers: { email: string; password: string; user: User }[] = [
  {
    email: 'admin',
    password: 'admin',
    user: {
      id: '1',
      email: 'admin@melodia.ru',
      name: 'Администратор',
      role: 'admin',
    },
  },
  {
    email: 'student@melodia.ru',
    password: 'student123',
    user: {
      id: '2',
      email: 'student@melodia.ru',
      name: 'Иван Петров',
      role: 'student',
    },
  },
  {
    email: 'teacher@melodia.ru',
    password: 'teacher123',
    user: {
      id: '3',
      email: 'teacher@melodia.ru',
      name: 'Мария Соколова',
      role: 'teacher',
    },
  },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('melodia_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const found = mockUsers.find((u) => u.email === email && u.password === password);

    if (found) {
      setUser(found.user);
      localStorage.setItem('melodia_user', JSON.stringify(found.user));
      return { success: true };
    }

    return { success: false, error: 'Неверный email или пароль' };
  };

  const register = async (email: string, password: string, name: string): Promise<{ success: boolean; error?: string }> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const exists = mockUsers.find((u) => u.email === email);
    if (exists) {
      return { success: false, error: 'Пользователь с таким email уже существует' };
    }

    const newUser: User = {
      id: String(mockUsers.length + 1),
      email,
      name,
      role: 'student',
    };

    mockUsers.push({ email, password, user: newUser });
    setUser(newUser);
    localStorage.setItem('melodia_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('melodia_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
