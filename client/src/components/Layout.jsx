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
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
