import { useState } from 'react';
import { api } from '../api';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: '', accountNumber: '', password: '' });
  const [msg, setMsg] = useState('');

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setMsg('Signing in…');
    try {
      await api.post('/auth/login', form);
      setMsg('Logged in ✅');
      onLogin?.();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 420, margin: '2rem auto', display:'grid', gap:8 }}>
      <h2>Login</h2>
      <input name="username" placeholder="Username" value={form.username} onChange={onChange} required />
      <input name="accountNumber" placeholder="Account number" value={form.accountNumber} onChange={onChange} required />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} required />
      <button>Login</button>
      <p>{msg}</p>
    </form>
  );
}
