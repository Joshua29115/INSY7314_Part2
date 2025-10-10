import { useState } from 'react';
import { api } from '../api';
import { User, IdCard, CreditCard, Lock } from 'lucide-react';
import Hint from '../components/Hint';

export default function Register() {
  const [form, setForm] = useState({
    fullName: '', username: '', idNumber: '', accountNumber: '', password: ''
  });
  const [state, setState] = useState({ msg: '', kind: '' });
  const [busy, setBusy] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setState({ msg: 'Submitting…', kind: 'info' });
    try {
      await api.post('/auth/register', form);
      setState({ msg: 'Registered successfully. You can log in now.', kind: 'success' });
      setForm({ fullName: '', username: '', idNumber: '', accountNumber: '', password: '' });
    } catch (err) {
      setState({ msg: err.response?.data?.message || 'Registration failed', kind: 'error' });
    } finally {
      setBusy(false);
    }
  };

  const Alert = ({ kind, children }) => {
    const cls = kind === 'success'
      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
      : kind === 'error'
      ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
      : 'bg-white/5 border-white/10 text-slate-200';
    return <div className={`border rounded-2xl px-4 py-3 ${cls}`}>{children}</div>;
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card p-8">
        <h2 className="text-2xl font-bold mb-1">Create your SwiftPay account</h2>
        <p className="muted mb-6">Register with your details to capture international payments.</p>

        <form onSubmit={submit} className="grid gap-4">
          <label className="block">
            <span className="label flex items-center gap-2"><User className="w-4 h-4" /> Full name</span>
            <input className="input" name="fullName" placeholder="Jane Doe"
                   value={form.fullName} onChange={onChange} required />
          </label>

          <label className="block">
            <span className="label flex items-center gap-2">
              <User className="w-4 h-4" /> Username <Hint text="3–20 chars: letters, numbers, . _ -" />
            </span>
            <input className="input" name="username" placeholder="jane.d"
                   value={form.username} onChange={onChange} required />
          </label>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="label flex items-center gap-2">
                <IdCard className="w-4 h-4" /> ID number <Hint text="10–13 digits (e.g., SA ID 13 digits)" />
              </span>
              <input className="input" name="idNumber" placeholder="13-digit SA ID"
                     value={form.idNumber} onChange={onChange} required />
            </label>

            <label className="block">
              <span className="label flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Account number <Hint text="8–16 digits only" />
              </span>
              <input className="input" name="accountNumber" placeholder="8–16 digits"
                     value={form.accountNumber} onChange={onChange} required />
            </label>
          </div>

          <label className="block">
            <span className="label flex items-center gap-2">
              <Lock className="w-4 h-4" /> Password <Hint text="Min 8, must include letters and a number. Allowed: !@#$%^&*()_-+=" />
            </span>
            <input className="input" name="password" type="password" placeholder="Min 8, letters & number"
                   value={form.password} onChange={onChange} required />
          </label>

          {state.msg ? <Alert kind={state.kind}>{state.msg}</Alert> : null}

          <div className="flex gap-3 pt-2">
            <button className="btn-primary" disabled={busy}>{busy ? 'Please wait…' : 'Register'}</button>
            <a href="/login" className="btn-ghost">Already have an account?</a>
          </div>
        </form>
      </div>
    </div>
  );
}
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
