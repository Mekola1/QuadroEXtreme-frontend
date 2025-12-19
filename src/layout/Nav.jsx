export default function Nav({ active, onChange }) {
  const items = [
    { id: 'tours', label: 'Tours' },
    { id: 'bookings', label: 'My bookings' },
    { id: 'chat', label: 'Chat' }
  ];

  return (
    <nav className="nav">
      {items.map((it) => (
        <button
          key={it.id}
          className={`nav-item ${active === it.id ? 'nav-active' : ''}`}
          onClick={() => onChange(it.id)}
          type="button"
        >
          {it.label}
        </button>
      ))}
    </nav>
  );
}
