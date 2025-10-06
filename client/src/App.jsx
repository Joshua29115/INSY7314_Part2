import { useEffect, useState } from 'react';
import { api } from './api';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/auth/me')
      .then(() => setAuthed(true))
      .catch(() => setAuthed(false))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p style={{ padding: 20 }}>Loading…</p>;

  return (
    <>
      {!authed ? (
        <>
          <Register />
          <Login onLogin={() => setAuthed(true)} />
        </>
      ) : (
        <Dashboard />
      )}
    </>
  );
}
