import { ShieldCheck, Lock, Globe, Zap } from 'lucide-react';

export default function Hero({ authed }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <div className="card p-10 md:p-14">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
          <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
            SwiftPay
          </span>{' '}
          — Secure International Payments
        </h1>
        <p className="muted mb-8 max-w-3xl">
          Capture cross-border payments via SWIFT with enterprise-grade security:
          TLS, CSP, session hardening, input allow-lists, and rate-limiting.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          <span className="inline-flex items-center gap-2 rounded-2xl px-3 py-1 bg-white/5 border border-white/10">
            <ShieldCheck className="w-4 h-4 text-emerald-300" /> TLS + HSTS
          </span>
          <span className="inline-flex items-center gap-2 rounded-2xl px-3 py-1 bg-white/5 border border-white/10">
            <Lock className="w-4 h-4 text-brand-300" /> Argon2id + pepper
          </span>
          <span className="inline-flex items-center gap-2 rounded-2xl px-3 py-1 bg-white/5 border border-white/10">
            <Globe className="w-4 h-4 text-sky-300" /> SWIFT transfers
          </span>
          <span className="inline-flex items-center gap-2 rounded-2xl px-3 py-1 bg-white/5 border border-white/10">
            <Zap className="w-4 h-4 text-yellow-300" /> Rate limiting
          </span>
        </div>

        {!authed ? (
          <div className="flex gap-3">
            <a href="/register" className="btn-primary">Create account</a>
            <a href="/login" className="btn-ghost">Sign in</a>
          </div>
        ) : (
          <div className="flex gap-3">
            <a href="/dashboard" className="btn-primary">Go to Dashboard</a>
            <a href="/login" className="btn-ghost">Switch account</a>
          </div>
        )}
      </div>
    </section>
  );
}
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].

