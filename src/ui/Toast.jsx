import { useEffect } from 'react';

export default function Toast({ kind = 'info', message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => onClose?.(), 2600);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="toast-wrap">
      <div className={`toast toast-${kind}`} role="status">
        <span className="toast-dot" />
        <span className="toast-msg">{message}</span>
        <button className="toast-x" onClick={onClose} aria-label="Close">×</button>
      </div>
    </div>
  );
}
