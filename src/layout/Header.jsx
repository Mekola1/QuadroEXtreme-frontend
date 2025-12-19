import { useNavigate } from 'react-router-dom';

export default function Header({ user }) {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  }

  return (
    <header
      style={{
   background: '#ffffff',
    borderBottom: '1px solid var(--border)',
    padding: '14px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 10px rgba(0,0,0,.03)'
      }}
    >
      <div style={{ fontWeight: 800 }}>
        QuadroEXtreme
      </div>

      <nav style={{ display: 'flex', gap: 12 }}>
        <button className="btn" onClick={() => navigate('/')}>
          Тури
        </button>

        {user.role === 'user' && (
          <button className="btn" onClick={() => navigate('/bookings')}>
            Мої бронювання
          </button>
        )}

        {user.role === 'guide' && (
          <button className="btn" onClick={() => navigate('/bookings')}>
            Бронювання гіда
          </button>
        )}
      </nav>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <span style={{ fontSize: 14, color: '#374151' }}>
          {user.email}
        </span>
        <button className="btn btn-danger" onClick={logout}>
          Вийти
        </button>
      </div>
    </header>
  );
}

