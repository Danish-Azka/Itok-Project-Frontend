import { Link, useLocation, useNavigate } from 'react-router-dom'
import { dashboardPath } from '../components/common/RequireRole'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
const roles = [['customer','Customer'],['capster','Hairstylist'],['admin','Admin']]
export default function Login() {
  const [email,setEmail] = useState(''); const [password,setPassword] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()
  // dialihkan dari halaman dashboard -> langsung pilih role yang sesuai
  const { state } = useLocation()
  const [role,setRole] = useState(state?.role || 'customer'); const [sending,setSending] = useState(false)
  const submit = async e => {
    e.preventDefault()
    if(!email || !password) return toast.error('Please complete all fields.')
    setSending(true)
    try {
      await login(role, email, password)
      toast.success('Signed in.')
      navigate(dashboardPath(role))
    } catch (err) {
      toast.error(err.message)
    } finally {
      setSending(false)
    }
  }
  return <main className="grid min-h-screen lg:grid-cols-2">
    <div className="relative hidden overflow-hidden lg:block"><img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1400&q=85" className="absolute inset-0 h-full w-full object-cover grayscale" alt="Barbershop"/><div className="absolute inset-0 bg-black/60"/><Link to="/" className="absolute left-10 top-9 serif text-3xl italic">ITOK.</Link><div className="absolute bottom-14 left-12 right-12"><p className="eyebrow">Your time. Your style.</p><p className="serif mt-4 text-5xl">A better look<br/><em>starts here.</em></p></div></div>
    <div className="flex items-center justify-center px-6 py-16"><div className="w-full max-w-md">
      <Link to="/" className="mb-14 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/50 hover:text-white"><ArrowLeft size={14}/> Back to home</Link>
      <p className="eyebrow">Welcome back</p><h1 className="serif mt-3 text-5xl">Sign in.</h1><p className="mt-4 text-sm text-white/45">Good to see you again. Let’s get you booked.</p>
      <div className="mt-8 grid grid-cols-3 border border-white/15 p-1">{roles.map(([value,label]) => <button type="button" key={value} onClick={()=>setRole(value)} className={`py-3 text-[10px] uppercase tracking-widest ${role===value?'bg-white text-black':'text-white/55'}`}>{label}</button>)}</div>
      <form onSubmit={submit} className="mt-6 space-y-5"><label className="block text-[10px] uppercase tracking-widest text-white/55">Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="input-dark mt-2"/></label><label className="block text-[10px] uppercase tracking-widest text-white/55">Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" className="input-dark mt-2"/></label><button disabled={sending} className="btn-primary w-full disabled:opacity-50">{sending ? 'Signing in...' : 'Sign in'} <ArrowUpRight size={14}/></button></form>
      <p className="mt-8 text-center text-xs text-white/45">Don’t have an account? <Link to="/register" className="text-white underline underline-offset-4">Create one</Link></p>
      <button onClick={()=>navigate('/register?type=stylist')} className="mt-12 w-full border-t border-white/10 pt-6 text-center text-[10px] uppercase tracking-widest text-white/40 hover:text-white">Want to join as a hairstylist? Apply here</button>
    </div></div>
  </main>
}