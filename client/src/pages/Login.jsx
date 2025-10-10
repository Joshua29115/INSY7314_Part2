import { useState } from 'react';
import { api } from '../api';
import { LogIn, User, CreditCard, Lock } from 'lucide-react';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: '', accountNumber: '', password: '' });
  const [state, setState] = useState({ msg: '', kind: '' });
  const [busy, setBusy] = useState(false);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const Alert = ({ kind, children }) => {
    const cls = kind === 'success'
      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
      : kind === 'error'
      ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
      : 'bg-white/5 border-white/10 text-slate-200';
    return <div className={`border rounded-2xl px-4 py-3 ${cls}`}>{children}</div>;
  };

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    setState({ msg: 'Signing in…', kind: 'info' });
    try {
      await api.post('/auth/login', form);
      setState({ msg: 'Logged in ✅', kind: 'success' });
      onLogin?.();
    } catch (err) {
      setState({ msg: err.response?.data?.message || 'Login failed', kind: 'error' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card p-8">
        <h2 className="text-2xl font-bold mb-1 flex items-center gap-2">
          <LogIn className="w-6 h-6 text-brand-400" /> Sign in
        </h2>
        <p className="muted mb-6">Use your username, account number and password.</p>

        <form onSubmit={submit} className="grid gap-4">
          <label className="block">
            <span className="label flex items-center gap-2"><User className="w-4 h-4" /> Username</span>
            <input className="input" name="username" placeholder="jane.d"
                   value={form.username} onChange={onChange} required />
          </label>

          <label className="block">
            <span className="label flex items-center gap-2"><CreditCard className="w-4 h-4" /> Account number</span>
            <input className="input" name="accountNumber" placeholder="8–16 digits"
                   value={form.accountNumber} onChange={onChange} required />
          </label>

          <label className="block">
            <span className="label flex items-center gap-2"><Lock className="w-4 h-4" /> Password</span>
            <input className="input" name="password" type="password" placeholder="Password"
                   value={form.password} onChange={onChange} required />
          </label>

          {state.msg ? <Alert kind={state.kind}>{state.msg}</Alert> : null}

          <div className="flex gap-3 pt-2">
            <button className="btn-primary" disabled={busy}>{busy ? 'Please wait…' : 'Login'}</button>
            <a href="/register" className="btn-ghost">Create account</a>
          </div>
        </form>
      </div>
    </div>
  );
}
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
