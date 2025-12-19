import { useEffect, useState } from 'react';
import { getGuideBookings } from '../api';
import Chat from './Chat';

export default function GuideBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    getGuideBookings().then(setBookings);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Bookings for my tours</h2>

      {bookings.length === 0 && <p>No bookings yet</p>}

      {bookings.map(b => (
        <div key={b.id} style={{ border: '1px solid #ccc', marginBottom: 10, padding: 10 }}>
          <p><b>Tour:</b> {b.Tour.title}</p>
          <p><b>Date:</b> {b.date}</p>
          <p><b>User:</b> {b.User?.email}</p>

          <Chat bookingId={b.id} />
        </div>
      ))}
    </div>
  );
}

