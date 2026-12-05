import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { dashboardPath } from './RequireRole'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, checking, logout } = useAuth()
  const signOut = () => logout().then(() => toast.success('Signed out.')).catch(err => toast.error(err.message))
  const dashboard = user && ['admin', 'capster'].includes(user.role)
    ? <Link to={dashboardPath(user.role)} onClick={() => setOpen(false)} className="text-[10px] uppercase tracking-[.18em] text-white hover:text-white/70">Dashboard</Link>
    : null
  const account = checking ? null : user
    ? <>{dashboard}<button onClick={signOut} className="text-left text-[10px] uppercase tracking-[.18em] text-white/75 hover:text-white">Sign out ({(user.nama || user.email).split(' ')[0]})</button></>
    : <Link to="/login" onClick={() => setOpen(false)} className="text-[10px] uppercase tracking-[.18em] text-white/75 hover:text-white">Sign in</Link>
  const links = [{ to: '/', label: 'Home' }, { to: '/#services', label: 'Services' }, { to: '/hairstylists', label: 'Hairstylists' }, { to: '/#location', label: 'Location' }]
  return (
    <header className="absolute top-0 left-0 z-40 w-full border-b border-white/10">
      <div className="container-wide flex h-[82px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="serif text-3xl italic tracking-tight">ITOK<span className="text-white/50">.</span></span>
          <span className="hidden border-l border-white/30 pl-3 text-[9px] uppercase leading-4 tracking-[.2em] text-white/60 sm:block">Barber<br/> & Salon</span>
        </Link>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map(l => <NavLink key={l.label} to={l.to} className="text-[10px] uppercase tracking-[.18em] text-white/75 transition hover:text-white">{l.label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-6 md:flex">{account}<Link to="/hairstylists" className="btn-outline !px-5 !py-3">Book an appointment <ArrowUpRight size={13}/></Link></div>
        <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="md:hidden">{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <div className="border-t border-white/10 bg-[#101010] px-6 py-6 md:hidden">
        <nav className="flex flex-col gap-5">{links.map(l => <Link onClick={() => setOpen(false)} key={l.label} to={l.to} className="text-xs uppercase tracking-widest text-white/80">{l.label}</Link>)}
        {account}
        <Link onClick={() => setOpen(false)} to="/hairstylists" className="btn-primary mt-2">Book an appointment</Link></nav>
      </div>}
    </header>
  )
}