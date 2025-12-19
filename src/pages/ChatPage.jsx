import { useEffect, useState } from 'react';
import { api } from '../api';
import Chat from './Chat';
import Spinner from '../ui/Spinner';

export default function ChatPage({ toast }) {
  const [bookings, setBookings] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError('');
        const data = await api.getMyBookings();
        setBookings(Array.isArray(data) ? data : []);
        if (Array.isArray(data) && data.length > 0) setActiveId(data[0].id);
      } catch (err) {
        setError(err?.message || 'Failed to load bookings');
        toast?.('danger', err?.message || 'Failed to load bookings');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2 className="h2">Chat</h2>
          <p className="muted">Select a booking to chat.</p>
        </div>
      </div>

      {loading && <Spinner label="Loading..." />}
      {!loading && error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && bookings.length === 0 && (
        <div className="empty">
          <div className="empty-ic">💬</div>
          <div className="empty-h">No bookings yet</div>
          <div className="empty-p">Create a booking first, then chat will appear here.</div>
        </div>
      )}

      {!loading && !error && bookings.length > 0 && (
        <div className="chat-page">
          <aside className="chat-sidebar">
            {bookings.map((b) => (
              <button
                key={b.id}
                className={`chat-side-item ${activeId === b.id ? 'active' : ''}`}
                onClick={() => setActiveId(b.id)}
                type="button"
              >
                <div className="chat-side-title">{b.Tour?.title || 'Tour'}</div>
                <div className="tiny muted">{b.date || '—'}</div>
              </button>
            ))}
          </aside>

          <section className="chat-panel">
            {activeId ? <Chat bookingId={activeId} toast={toast} /> : null}
          </section>
        </div>
      )}
    </div>
  );
}
