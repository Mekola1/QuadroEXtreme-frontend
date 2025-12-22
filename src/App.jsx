import React, { useState } from 'react';
// Використовуємо 'as clearUser', бо у вашому storage.js функція називається clearSession
import { getUser, clearSession as clearUser } from './storage';
import Login from './pages/Login';
import Tours from './pages/Tours';
import MyBookings from './pages/MyBookings';
import GuideBookings from './pages/GuideBookings';

export default function App() {
  const [user, setUser] = useState(getUser());
  const [page, setPage] = useState('tours');

  // Функції для авторизації
  const auth = {
    login: () => {
      // Отримуємо актуального юзера після запиту в Login.jsx
      const loggedUser = getUser();
      setUser(loggedUser);
      setPage('tours');
    },
    logout: () => {
      clearUser(); // Викликає clearSession зі storage.js
      setUser(null);
      setPage('tours');
    }
  };

  // Якщо користувач не залогінений — показуємо сторінку входу
  if (!user) {
    return <Login auth={auth} />;
  }

  const isGuide = user.role === 'guide';

  return (
    <div className="app-shell">
      <header className="page-head">
        <div className="brand" onClick={() => setPage('tours')} style={{ cursor: 'pointer' }}>
          <div className="brand-badge">QX</div>
          <div>
            <div className="brand-title">QuadroEXtreme</div>
            <div className="brand-sub">Tour Management</div>
          </div>
        </div>

        <nav style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button
            className={`btn ${page === 'tours' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setPage('tours')}
          >
            Тури
          </button>

          <button
            className={`btn ${page === 'bookings' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setPage('bookings')}
          >
            {isGuide ? 'Бронювання гіда' : 'Мої бронювання'}
          </button>

          <div style={{ marginLeft: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span className="tiny muted" style={{ color: 'white' }}>{user.email}</span>
            <button className="btn btn-danger" style={{ padding: '6px 12px' }} onClick={auth.logout}>
              Вийти
            </button>
          </div>
        </nav>
      </header>

      <main className="page-content">
        {page === 'tours' && <Tours />}
        {page === 'bookings' && (
          isGuide ? <GuideBookings /> : <MyBookings />
        )}
      </main>
    </div>
  );
}
