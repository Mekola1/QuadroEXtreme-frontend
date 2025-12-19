export default function Spinner({ label = 'Loading…' }) {
  return (
    <div className="spinner-row" role="status" aria-live="polite">
      <span className="spinner" />
      <span className="muted">{label}</span>
    </div>
  );
}
