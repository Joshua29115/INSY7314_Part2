import { useState } from 'react';
import { api } from '../api';

export default function Register() {
  const [form, setForm] = useState({
    fullName: '', username: '', idNumber: '', accountNumber: '', password: ''
  });
  const [msg, setMsg] = useState('');

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setMsg('Submitting…');
    try {
      await api.post('/auth/register', form);
      setMsg('Registered. You can login now.');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 420, margin: '2rem auto', display:'grid', gap:8 }}>
      <h2>Create Account</h2>
      <input name="fullName" placeholder="Full name" value={form.fullName} onChange={onChange} required />
      <input name="username" placeholder="Username" value={form.username} onChange={onChange} required />
      <input name="idNumber" placeholder="ID number" value={form.idNumber} onChange={onChange} required />
      <input name="accountNumber" placeholder="Account number" value={form.accountNumber} onChange={onChange} required />
      <input name="password" placeholder="Password" type="password" value={form.password} onChange={onChange} required />
      <button>Register</button>
      <p>{msg}</p>
    </form>
  );
}
