import { useEffect, useState } from 'react';
import { api } from '../api';
import { Banknote, Send, RefreshCw, ArrowRight, Building2, Clock, ShieldCheck, DollarSign, Clipboard } from 'lucide-react';
import Hint from '../components/Hint';

function Stat({ label, value, icon: Icon }) {
  return (
    <div className="card p-5 flex items-center gap-3">
      <div className="rounded-2xl bg-white/5 p-3"><Icon className="w-5 h-5 text-brand-400" /></div>
      <div>
        <div className="muted">{label}</div>
        <div className="text-lg font-semibold">{value}</div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [tx, setTx] = useState([]);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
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
    setBusy(true);
    setMsg('Submitting…');
    try {
      await api.post('/payments', form);
      setMsg('Payment captured (pending)');
      setForm({ amount: '', currency: 'ZAR', provider: 'SWIFT', payeeAccount: '', payeeSwiftCode: '' });
      await load();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Submit failed');
    } finally {
      setBusy(false);
    }
  };

  const totalPending = tx.reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); setMsg('Copied to clipboard'); setTimeout(()=>setMsg(''), 1500); } catch {}
  };

  return (
    <div className="grid gap-8">
      {/* Quick stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Stat label="Pending payments" value={tx.length} icon={ShieldCheck} />
        <Stat label="Total pending" value={`${totalPending.toFixed(2)} ${tx[0]?.currency || ''}`} icon={DollarSign} />
        <Stat label="Provider" value="SWIFT" icon={Building2} />
      </div>

      {/* Payment form */}
      <div className="card p-8">
        <h2 className="text-2xl font-bold mb-1 flex items-center gap-2">
          <Send className="w-6 h-6 text-brand-400" /> Capture an International Payment
        </h2>
        <p className="muted mb-6">Enter the recipient account and SWIFT code. All payments are created as <b>pending</b> for staff verification.</p>

        <form onSubmit={submit} className="grid gap-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="label flex items-center gap-2">Amount <Hint text="Use exactly 2 decimals: e.g. 123.45" /></span>
              <input className="input" name="amount" placeholder="123.45" value={form.amount} onChange={onChange} required />
            </label>

            <label className="block">
              <span className="label">Currency</span>
              <select className="select" name="currency" value={form.currency} onChange={onChange}>
                <option>ZAR</option><option>USD</option><option>EUR</option><option>GBP</option><option>AUD</option>
              </select>
            </label>

            <label className="block">
              <span className="label">Provider</span>
              <input className="input" name="provider" value="SWIFT" readOnly />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="label flex items-center gap-2">Payee account <Hint text="8–16 digits only" /></span>
              <input className="input" name="payeeAccount" placeholder="8–16 digits"
                     value={form.payeeAccount} onChange={onChange} required />
            </label>

            <label className="block">
              <span className="label flex items-center gap-2">SWIFT code <Hint text="8 or 11 uppercase letters/digits, e.g. ABSAZAJJ or ABSAZAJJXXX" /></span>
              <input className="input" name="payeeSwiftCode" placeholder="e.g. ABSAZAJJ"
                     value={form.payeeSwiftCode} onChange={onChange} required />
            </label>
          </div>

          <div className="flex gap-3 pt-1">
            <button className="btn-primary" disabled={busy}>
              {busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {busy ? 'Processing…' : 'Pay Now'}
            </button>
            <button type="button" onClick={load} className="btn-ghost">
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
          </div>

          {msg && <div className="mt-2 border border-white/10 bg-white/5 rounded-2xl px-4 py-3">{msg}</div>}
        </form>
      </div>

      {/* Payments list */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold mb-4">Your Payments</h3>
        <ul className="grid gap-3">
          {tx.map(t => (
            <li key={t._id} className="flex items-center justify-between bg-white/5 rounded-2xl px-4 py-3">
              <div className="flex items-center gap-3">
                <Banknote className="w-5 h-5 text-brand-400" />
                <div>
                  <div className="font-medium flex items-center gap-2">
                    {t.currency} {Number(t.amount).toFixed(2)}
                    <ArrowRight className="w-4 h-4" />
                    {t.payeeAccount}
                    <button onClick={() => copy(t.payeeAccount)} className="btn-ghost px-2 py-1 rounded-xl text-xs">
                      <Clipboard className="w-3.5 h-3.5" /> Copy
                    </button>
                  </div>
                  <div className="muted text-sm flex items-center gap-2">
                    SWIFT: {t.payeeSwiftCode}
                    <button onClick={() => copy(t.payeeSwiftCode)} className="btn-ghost px-2 py-1 rounded-xl text-xs">
                      <Clipboard className="w-3.5 h-3.5" /> Copy
                    </button>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="muted capitalize">{t.status}</div>
                <div className="muted flex items-center gap-1 justify-end">
                  <Clock className="w-4 h-4" />
                  {new Date(t.createdAt).toLocaleString()}
                </div>
              </div>
            </li>
          ))}
          {tx.length === 0 && <li className="muted">No payments yet.</li>}
        </ul>
      </div>
    </div>
  );
}
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
