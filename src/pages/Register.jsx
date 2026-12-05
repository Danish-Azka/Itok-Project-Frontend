import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { api } from '../lib/api'
export default function Register() {
  const [params] = useSearchParams()
  const [type,setType] = useState(params.get('type') === 'stylist' ? 'stylist' : 'customer')
  const [sending,setSending] = useState(false)
  const navigate = useNavigate()
  const submit = async e => {
    e.preventDefault()
    const form = Object.fromEntries(new FormData(e.currentTarget))
    setSending(true)
    try {
      const data = type === 'customer'
        ? await api.post('/customer/register', { nama: form.nama, no_telp: form.no_telp, email: form.email, password: form.password })
        : await api.post('/capster/register', {
            nama: form.nama, email: form.email, password: form.password,
            // backend hanya punya kolom description, jadi info pelamar digabung di sini
            description: `${form.intro}\nSpecialty: ${form.specialty}\nExperience: ${form.experience} year(s)`
          })
      toast.success(data.message)
      navigate('/login')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setSending(false)
    }
  }
  return <main className="min-h-screen bg-[#090909] px-5 py-10 sm:px-8">
    <div className="mx-auto max-w-2xl">
      <Link to="/" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/50 hover:text-white"><ArrowLeft size={14}/> Back to home</Link>
      <div className="mt-12"><p className="eyebrow">Be part of ITOK</p><h1 className="serif mt-3 text-5xl sm:text-6xl">{type === 'customer' ? 'Create account.' : 'Join our team.'}</h1><p className="mt-4 max-w-lg text-sm leading-6 text-white/45">{type === 'customer' ? 'Create an account to book your favourite hairstylist and keep your appointments in one place.' : 'Tell us a little about yourself. Our team will review your application.'}</p></div>
      <div className="mt-9 grid grid-cols-2 border border-white/15 p-1"><button onClick={()=>setType('customer')} className={`py-3 text-[10px] uppercase tracking-widest ${type==='customer'?'bg-white text-black':'text-white/55'}`}>Customer</button><button onClick={()=>setType('stylist')} className={`py-3 text-[10px] uppercase tracking-widest ${type==='stylist'?'bg-white text-black':'text-white/55'}`}>Hairstylist</button></div>
      <form onSubmit={submit} className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="text-[10px] uppercase tracking-widest text-white/55 sm:col-span-2">Full name<input name="nama" required className="input-dark mt-2" placeholder="Your full name"/></label>
        <label className={`text-[10px] uppercase tracking-widest text-white/55 ${type==='stylist'?'sm:col-span-2':''}`}>Email address<input name="email" required type="email" className="input-dark mt-2" placeholder="you@example.com"/></label>
        {type === 'customer' && <label className="text-[10px] uppercase tracking-widest text-white/55">Phone number<input name="no_telp" required type="tel" maxLength={20} pattern="\+?[0-9 \-]{8,20}" className="input-dark mt-2" placeholder="+62 8xx xxxx xxxx"/></label>}
        <label className="text-[10px] uppercase tracking-widest text-white/55 sm:col-span-2">Password<input name="password" required minLength={8} type="password" className="input-dark mt-2" placeholder="At least 8 characters"/></label>
        {type === 'stylist' && <>
          <label className="text-[10px] uppercase tracking-widest text-white/55">Main specialty<input name="specialty" required className="input-dark mt-2" placeholder="e.g. Skin fade, hair colouring"/></label>
          <label className="text-[10px] uppercase tracking-widest text-white/55">Years of experience<input name="experience" required type="number" min="0" className="input-dark mt-2" placeholder="e.g. 3"/></label>
          <label className="sm:col-span-2 text-[10px] uppercase tracking-widest text-white/55">Short introduction<textarea name="intro" required rows="3" className="input-dark mt-2" placeholder="Tell us about your experience and style..."/></label>
          <p className="sm:col-span-2 text-[10px] leading-5 text-white/35">Your application will remain pending until reviewed and approved by an ITOK administrator.</p>
        </>}
        <button disabled={sending} className="btn-primary sm:col-span-2 disabled:opacity-50">{sending ? 'Sending...' : type === 'customer' ? 'Create account' : 'Submit application'} <ArrowUpRight size={14}/></button>
      </form>
      <p className="mt-8 text-center text-xs text-white/45">Already have an account? <Link to="/login" className="text-white underline underline-offset-4">Sign in</Link></p>
      <p className="mt-12 text-center text-[9px] uppercase tracking-widest text-white/25">ITOK Barber & Salon · Tangerang Selatan</p>
    </div>
  </main>
}