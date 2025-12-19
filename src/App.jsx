import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

import Login from './pages/Login';
import Tours from './pages/Tours';
import MyBookings from './pages/MyBookings';
import GuideBookings from './pages/GuideBookings';
import Header from './layout/Header';

export default function App() {
  const auth = useAuth(); // 🔥 ЄДИНЕ джерело стану

  // ❗ НЕ залогінений
  if (!auth.isAuth) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<Login auth={auth} />} />
        </Routes>
      </BrowserRouter>
    );
  }

  // ✅ Залогінений
  return (
    <BrowserRouter>
      <Header user={auth.user} onLogout={auth.logout} />

      <Routes>
        <Route path="/" element={<Tours />} />

        {auth.user.role === 'user' && (
          <Route path="/bookings" element={<MyBookings />} />
        )}

        {auth.user.role === 'guide' && (
          <Route path="/bookings" element={<GuideBookings />} />
        )}

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

