import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { api } from './api';
import Layout from './components/Layout';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Hero from './components/Hero';
import { ShieldCheck, Lock, Building2 } from 'lucide-react';

function FeatureCard({ icon: Icon, title, children }) {
  return (
    <div className="card p-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="rounded-2xl bg-white/5 p-3">
          <Icon className="w-5 h-5 text-brand-400" />
        </div>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <p className="muted">{children}</p>
    </div>
  );
}

function Landing({ authed }) {
  return (
    <div className="grid gap-8">
      <Hero authed={authed} />
      <div className="grid md:grid-cols-3 gap-4">
        <FeatureCard icon={ShieldCheck} title="Hardened by default">
          Frame-ancestors, X-Frame-Options, CSP, SameSite cookies, session binding, and allow-list
          validators block common web attacks.
        </FeatureCard>
        <FeatureCard icon={Lock} title="Passwords done right">
          Argon2id with per-user salt and an application pepper, stored only as hashes—no plaintext ever.
        </FeatureCard>
        <FeatureCard icon={Building2} title="Ready for Ops">
          MongoDB Atlas over TLS, structured logs, rate limits, and a CI workflow to keep dependencies in check.
        </FeatureCard>
      </div>
    </div>
  );
}

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/auth/me')
      .then(() => setAuthed(true))
      .catch(() => setAuthed(false))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    try { await api.post('/auth/logout'); } catch {}
    setAuthed(false);
    navigate('/login');
  };

  if (loading) return <p className="section py-8">Loading…</p>;

  return (
    <Layout authed={authed} onLogout={handleLogout}>
      <Routes>
        <Route path="/" element={<Landing authed={authed} />} />
        <Route path="/register" element={!authed ? <Register /> : <Navigate to="/dashboard" replace />} />
        <Route path="/login" element={!authed ? <Login onLogin={() => { setAuthed(true); navigate('/dashboard'); }} /> : <Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={authed ? <Dashboard /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
