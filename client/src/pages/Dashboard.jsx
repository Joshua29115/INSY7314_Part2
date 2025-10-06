import { useEffect, useState } from 'react';
import { api } from '../api';

export default function Dashboard() {
  const [tx, setTx] = useState([]);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({
    amount: '', currency: 'ZAR', provider: 'SWIFT', payeeAccount: '', payeeSwiftCode: ''
  });

  const load = async () => {
    try {
      const r = await api.get('/payments/mine');
      setTx(r.data);
    } catch (e) {
      setMsg('Failed to load payments');
    }
  };

  useEffect(() => { load(); }, []);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setMsg('Submitting…');
    try {
      await api.post('/payments', form);
      setMsg('Payment captured (pending)');
      setForm({ amount: '', currency: 'ZAR', provider: 'SWIFT', payeeAccount: '', payeeSwiftCode: '' });
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Submit failed');
    }
  };

  const logout = async () => {
    try { await api.post('/auth/logout'); window.location.reload(); } catch {}
  };

  return (
    <div style={{ maxWidth: 720, margin: '2rem auto' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h2>International Payment</h2>
        <button onClick={logout}>Logout</button>
      </div>

      <form onSubmit={submit} style={{ display:'grid', gap:8, marginBottom:24 }}>
        <input name="amount" placeholder="Amount (e.g. 123.45)" value={form.amount} onChange={onChange} required />
        <select name="currency" value={form.currency} onChange={onChange}>
          <option>ZAR</option><option>USD</option><option>EUR</option><option>GBP</option><option>AUD</option>
        </select>
        <input name="provider" value="SWIFT" readOnly />
        <input name="payeeAccount" placeholder="Payee account" value={form.payeeAccount} onChange={onChange} required />
        <input name="payeeSwiftCode" placeholder="SWIFT code" value={form.payeeSwiftCode} onChange={onChange} required />
        <button>Pay Now</button>
      </form>

      <p>{msg}</p>

      <h3>Your Payments</h3>
      <ul>
        {tx.map(t => (
          <li key={t._id}>
            {t.currency} {Number(t.amount).toFixed(2)} → {t.payeeAccount} ({t.payeeSwiftCode}) — {t.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
