import { Link } from 'react-router-dom'
import { Instagram, ArrowUpRight } from 'lucide-react'
export default function Footer() {
  return <footer className="border-t border-white/10 bg-[#070707] py-12">
    <div className="container-wide flex flex-col justify-between gap-8 md:flex-row md:items-end">
      <div><div className="serif text-4xl italic">ITOK.</div><p className="mt-3 text-xs text-white/45">Good hair. Good energy. Your own style.</p></div>
      <div className="flex flex-wrap gap-7 text-[10px] uppercase tracking-[.18em] text-white/60"><Link to="/">Home</Link><Link to="/hairstylists">Hairstylists</Link><Link to="/register">Join our team</Link><a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-2">Instagram <ArrowUpRight size={12}/></a></div>
      <p className="text-[10px] text-white/35">© {new Date().getFullYear()} ITOK Barber & Salon</p>
    </div>
  </footer>
}