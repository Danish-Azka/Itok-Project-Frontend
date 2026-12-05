import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function Hero() {
  return <section className="relative flex min-h-[760px] h-screen max-h-[980px] items-end overflow-hidden">
    <img className="absolute inset-0 h-full w-full object-cover object-center" src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=2200&q=90" onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=2200&q=90' }} alt="Moody barbershop interior"/>
    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/25"/>
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30"/>
    <div className="container-wide relative z-10 pb-20 pt-36 md:pb-28">
      <p className="eyebrow mb-7 flex items-center gap-3"><span className="h-px w-8 bg-white/60"/> Tangerang Selatan · Barber & Salon</p>
      <h1 className="serif max-w-4xl text-6xl leading-[.98] tracking-tight sm:text-7xl md:text-[100px]">Your style.<br/><em className="font-medium text-white/65">Your statement.</em></h1>
      <div className="mt-9 flex flex-col gap-7 sm:flex-row sm:items-center">
        <Link to="/hairstylists" className="btn-primary w-fit">Book your experience <ArrowUpRight size={15}/></Link>
        <p className="max-w-xs text-xs leading-6 text-white/55">A considered cut, a confident look, and a little time made just for you.</p>
      </div>
      <div className="mt-20 flex items-center gap-3 text-[9px] uppercase tracking-[.22em] text-white/45"><ArrowDown size={14}/> Scroll to explore</div>
    </div>
    <div className="absolute bottom-10 right-8 hidden text-right text-[9px] uppercase leading-5 tracking-[.2em] text-white/45 md:block">Crafted with intention<br/>Est. for your everyday</div>
  </section>
}