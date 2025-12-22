// src/storage.js

export function getToken() {
  return localStorage.getItem('token');
}

export function getUser() {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setSession({ token, user }) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

// Додаємо цю назву для сумісності з App.jsx
export function clearUser() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

// Залишаємо стару назву про всяк випадок
export function clearSession() {
  clearUser();
}
