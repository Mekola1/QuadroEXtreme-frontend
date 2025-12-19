const API_BASE =
  (import.meta.env.VITE_API_BASE && String(import.meta.env.VITE_API_BASE).trim()) ||
  'http://localhost:4000/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `API error (${res.status})`);
  }

  const ct = res.headers.get('content-type') || '';
  if (ct.includes('application/json')) return res.json();

  const txt = await res.text();
  return txt ? JSON.parse(txt) : null;
}
export function getGuideBookings() {
  return request('/bookings/guide');
}


export const api = {
  login(email, password) {
    return request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
  },
  register(data) {
    return request('/auth/register', { method: 'POST', body: JSON.stringify(data) });
  },

  getTours() {
    return request('/tours');
  },

  getMyBookings() {
    return request('/bookings/me');
  },
  createBooking(data) {
    return request('/bookings', { method: 'POST', body: JSON.stringify(data) });
  },

  getMessagesByBooking(bookingId) {
    return request(`/chat/booking/${bookingId}`);
  },
  sendMessage(data) {
    return request('/chat', { method: 'POST', body: JSON.stringify(data) });
  }
};
