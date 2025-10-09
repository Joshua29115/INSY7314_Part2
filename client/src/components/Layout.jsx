import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ authed, onLogout, children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar authed={authed} onLogout={onLogout} />
      <main className="flex-1 section py-8">
        {children}
      </main>
      <Footer />
    </div>
  )
}
