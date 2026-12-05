import { Link, useNavigate } from 'react-router-dom'
import { LogOut, ArrowUpRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { initials } from './ui'

// Kerangka halaman dashboard (admin & hairstylist)
export default function DashboardLayout({ roleLabel, title, subtitle, children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const signOut = () => logout()
    .then(() => { toast.success('Signed out.'); navigate('/login') })
    .catch(err => toast.error(err.message))

  return <div className="min-h-screen bg-ink">
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/90 backdrop-blur">
      <div className="container-wide flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="serif text-2xl italic tracking-tight">ITOK<span className="text-white/50">.</span></Link>
          <span className="border-l border-white/30 pl-3 text-[9px] uppercase leading-4 tracking-[.2em] text-white/60">{roleLabel}<br />Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/" className="hidden items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/50 hover:text-white sm:inline-flex">View site <ArrowUpRight size={12} /></Link>
          <div className="hidden text-right sm:block">
            <p className="text-sm leading-4">{user?.nama || 'Admin'}</p>
            <p className="text-[11px] text-white/40">{user?.email}</p>
          </div>
          <div className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-[11px] font-semibold">{initials(user?.nama || user?.email || 'A')}</div>
          <button onClick={signOut} aria-label="Sign out" title="Sign out" className="grid h-9 w-9 place-items-center border border-white/20 text-white/70 hover:bg-white hover:text-black"><LogOut size={15} /></button>
        </div>
      </div>
    </header>
    <main className="container-wide py-10 sm:py-14">
      <p className="eyebrow">{roleLabel} dashboard</p>
      <h1 className="serif mt-3 text-4xl sm:text-5xl">{title}</h1>
      {subtitle && <p className="mt-3 max-w-xl text-sm text-white/45">{subtitle}</p>}
      <div className="mt-10">{children}</div>
    </main>
  </div>
}
