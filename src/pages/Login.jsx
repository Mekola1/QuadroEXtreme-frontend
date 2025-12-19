import { useMemo, useState } from 'react';
import { Field } from '../ui/Field';

export default function Login({ auth, toast }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('test@test.com');
  const [password, setPassword] = useState('123456');
  const [fullName, setFullName] = useState('Test User');

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const title = useMemo(
    () => (mode === 'login' ? 'Вхід до системи' : 'Реєстрація'),
    [mode]
  );

  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'register') {
        await auth.register({ email, password, full_name: fullName });
        toast?.('ok', 'Акаунт створено. Тепер увійдіть.');
        setMode('login');
      }
      await auth.login(email, password);
      toast?.('ok', 'Вхід виконано');
    } catch (err) {
      setError(err?.message || 'Помилка запиту');
      toast?.('danger', err?.message || 'Помилка запиту');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="brand">
          <div className="brand-badge">QX</div>
          <div>
            <div className="brand-title">QuadroEXtreme</div>
            <div className="brand-sub">Квадро-тури та бронювання</div>
          </div>
        </div>

        <h1 className="h1">{title}</h1>
        <p className="muted" style={{ marginTop: 6 }}>
          {mode === 'login'
            ? 'Увійдіть, щоб переглянути тури, бронювання та чат.'
            : 'Створіть акаунт для бронювання турів.'}
        </p>

        <form onSubmit={submit} style={{ marginTop: 16 }}>
          {mode === 'register' && (
            <Field label="Повне імʼя">
              <input
                className="input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ваше імʼя"
              />
            </Field>
          )}

          <Field label="Email">
            <input
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
            />
          </Field>

          <Field label="Пароль" hint="Демо: test@test.com / 123456">
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
            />
          </Field>

          {error && <div className="alert alert-danger">{error}</div>}

          <button className="btn btn-primary" disabled={busy} type="submit">
            {busy ? 'Зачекайте…' : mode === 'login' ? 'Увійти' : 'Зареєструватися'}
          </button>

          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => {
              setError('');
              setMode((m) => (m === 'login' ? 'register' : 'login'));
            }}
            disabled={busy}
          >
            {mode === 'login'
              ? 'Немає акаунту? Реєстрація'
              : 'Вже є акаунт? Увійти'}
          </button>
        </form>
      </div>
    </div>
  );
}

