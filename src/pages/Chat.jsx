import { useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../api';
import { getUser } from '../storage';
import Spinner from '../ui/Spinner';

export default function Chat({ bookingId, toast }) {
  const user = getUser();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const boxRef = useRef(null);

  useEffect(() => {
    if (!bookingId) return;
    loadMessages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookingId]);

  useEffect(() => {
    if (!boxRef.current) return;
    boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [messages]);

  async function loadMessages() {
    try {
      setLoading(true);
      setError('');
      const data = await api.getMessagesByBooking(bookingId);
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.message || 'Failed to load messages');
      toast?.('danger', err?.message || 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  }

  const list = useMemo(() => messages, [messages]);

  async function handleSend(e) {
    e.preventDefault();
    const msg = text.trim();
    if (!msg) return;

    try {
      await api.sendMessage({
        booking_id: bookingId,
        text
      });
      setText('');
      await loadMessages();
    } catch (err) {
      setError(err?.message || 'Failed to send message');
      toast?.('danger', err?.message || 'Failed to send message');
    }
  }

  return (
    <div className="chat">
      <div className="chat-head">
        <div>
          <div className="chat-title">Chat</div>
          <div className="tiny muted">Booking: <span className="mono">{String(bookingId).slice(0, 8)}</span></div>
        </div>

        <button className="btn" type="button" onClick={loadMessages} disabled={loading}>
          Refresh
        </button>
      </div>

      {loading ? (
        <Spinner label="Loading messages..." />
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <>
          <div className="chat-box" ref={boxRef}>
            {list.length === 0 && (
              <div className="chat-empty muted">No messages yet. Say hi 👋</div>
            )}

            {list.map((m) => {
              const mine = m.from_user_id && user?.id && m.from_user_id === user.id;
              return (
                <div key={m.id} className={`bubble-row ${mine ? 'right' : 'left'}`}>
                  <div className={`bubble ${mine ? 'mine' : 'theirs'}`}>
                    <div className="bubble-text">{m.text}</div>
                    <div className="bubble-meta tiny muted">
                      {m.createdAt ? new Date(m.createdAt).toLocaleString() : ''}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <form className="chat-form" onSubmit={handleSend}>
            <input
              className="input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type message..."
            />
            <button className="btn btn-primary" type="submit">Send</button>
          </form>
        </>
      )}
    </div>
  );
}
