/**
 * Authentication Module
 * Mock auth system with localStorage persistence
 */

const AUTH_KEY = 'melodia_user';

const mockUsers = [
  {
    email: 'admin',
    password: 'admin',
    user: { id: '1', email: 'admin@melodia.ru', name: 'Администратор', role: 'admin' },
  },
  {
    email: 'student@melodia.ru',
    password: 'student123',
    user: { id: '2', email: 'student@melodia.ru', name: 'Иван Петров', role: 'student' },
  },
  {
    email: 'teacher@melodia.ru',
    password: 'teacher123',
    user: { id: '3', email: 'teacher@melodia.ru', name: 'Мария Соколова', role: 'teacher' },
  },
];

function getCurrentUser() {
  try {
    const saved = localStorage.getItem(AUTH_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function isAuthenticated() {
  return getCurrentUser() !== null;
}

function isAdmin() {
  const user = getCurrentUser();
  return user && user.role === 'admin';
}

async function login(email, password) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const found = mockUsers.find(u => u.email === email && u.password === password);
  if (found) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(found.user));
    return { success: true, user: found.user };
  }
  return { success: false, error: 'Неверный email или пароль' };
}

async function register(email, password, name) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const exists = mockUsers.find(u => u.email === email);
  if (exists) {
    return { success: false, error: 'Пользователь с таким email уже существует' };
  }

  const newUser = {
    id: String(mockUsers.length + 1),
    email,
    name,
    role: 'student',
  };

  mockUsers.push({ email, password, user: newUser });
  localStorage.setItem(AUTH_KEY, JSON.stringify(newUser));
  return { success: true, user: newUser };
}

function logout() {
  localStorage.removeItem(AUTH_KEY);
}

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('');
}

// Export for use in other scripts
window.Auth = { getCurrentUser, isAuthenticated, isAdmin, login, register, logout, getInitials };
