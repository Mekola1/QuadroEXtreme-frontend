import { useEffect, useState } from 'react';
import { api } from '../api';
import Chat from './Chat';
import Spinner from '../ui/Spinner';

export default function MyBookings({ toast }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeBookingId, setActiveBookingId] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const data = await api.getMyBookings();
      setBookings(data || []);
    } catch {
      toast?.('danger', 'Не вдалося завантажити бронювання');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <h2 className="h2">Мої бронювання</h2>
      <p className="muted">Ваші бронювання та чат із гідом</p>

      {loading && <Spinner label="Завантаження..." />}

      {bookings.map((b) => (
        <div key={b.id} className="card">
          <div className="card-title">{b.Tour?.title}</div>
          <div className="card-desc">Дата: {b.date}</div>

          <button
            className="btn btn-primary"
            onClick={() =>
              setActiveBookingId(activeBookingId === b.id ? null : b.id)
            }
          >
            {activeBookingId === b.id ? 'Закрити чат' : 'Відкрити чат'}
          </button>

          {activeBookingId === b.id && <Chat bookingId={b.id} toast={toast} />}
        </div>
      ))}
    </div>
  );
}

