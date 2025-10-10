import { Link, NavLink } from 'react-router-dom'
import { CreditCard, LogOut, LogIn, UserPlus } from 'lucide-react'

export default function Navbar({ authed, onLogout }) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/60 backdrop-blur">
      <nav className="section py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-white font-semibold">
          <CreditCard className="w-6 h-6 text-brand-400" />
          <span>SwiftPay Portal</span>
        </Link>

        <div className="flex items-center gap-2">
          {!authed ? (
            <>
              <NavLink to="/register" className="btn-ghost">
                <UserPlus className="w-4 h-4" /> Register
              </NavLink>
              <NavLink to="/login" className="btn-primary">
                <LogIn className="w-4 h-4" /> Login
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/dashboard" className="btn-ghost">Dashboard</NavLink>
              <button onClick={onLogout} className="btn-primary">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
