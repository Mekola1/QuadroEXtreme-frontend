import { useEffect, useState } from 'react';
import Spinner from '../ui/Spinner';
import Modal from '../ui/Modal';
import { Field } from '../ui/Field';
import { api } from '../api';

export default function Tours({ onBooked, toast }) {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [participants, setParticipants] = useState(1);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const data = await api.getTours();
        setTours(data || []);
      } catch {
        setError('Не вдалося завантажити тури');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function openBooking(tour) {
    setActive(tour);
    setOpen(true);
  }

  async function confirmBooking() {
    setBusy(true);
    try {
      await api.createBooking({
        tour_id: active.id,
        date,
        participants_count: participants
      });
      toast?.('ok', 'Бронювання створено');
      setOpen(false);
      onBooked?.();
    } catch {
      toast?.('danger', 'Помилка бронювання');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page">
      <h2 className="h2">Тури</h2>
      <p className="muted">Оберіть та забронюйте квадро-тур</p>

      {loading && <Spinner label="Завантаження..." />}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="grid">
        {tours.map((t) => (
          <div key={t.id} className="card">
            <div className="card-title">{t.title}</div>
            <div className="card-desc">{t.description}</div>

            <div className="card-meta">
              <div>Тривалість: <b>{t.duration_hours} год</b></div>
              <div>Ціна: <b>{t.price}</b></div>
            </div>

            <button className="btn btn-primary" onClick={() => openBooking(t)}>
              Забронювати
            </button>
          </div>
        ))}
      </div>

      <Modal
        open={open}
        title="Бронювання"
        onClose={() => setOpen(false)}
        footer={
          <button className="btn btn-primary" onClick={confirmBooking} disabled={busy}>
            Підтвердити
          </button>
        }
      >
        <Field label="Дата">
          <input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>

        <Field label="Кількість учасників">
          <input
            type="number"
            className="input"
            value={participants}
            min="1"
            onChange={(e) => setParticipants(e.target.value)}
          />
        </Field>
      </Modal>
    </div>
  );
}

