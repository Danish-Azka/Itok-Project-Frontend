import SectionHeading from '../common/SectionHeading'
import { ArrowUpRight, MapPin, Clock, Phone } from 'lucide-react'
export default function Location() {
  return <section id="location" className="section-pad scroll-mt-10 bg-paper text-black"><div className="container-wide">
    <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
      <div><SectionHeading light eyebrow="Find your way to us" title={<>Come as you<br/><em>are.</em></>} description="Your next good hair day is closer than you think. Visit us in Tangerang Selatan."/>
        <div className="mt-10 space-y-5 border-t border-black/15 pt-7">
          <div className="flex gap-4"><MapPin size={17}/><div><p className="text-xs font-semibold">ITOK Barber & Salon</p><p className="mt-1 text-xs text-black/55">Tangerang Selatan, Banten, Indonesia</p></div></div>
          <div className="flex gap-4"><Clock size={17}/><div><p className="text-xs font-semibold">Opening hours</p><p className="mt-1 text-xs text-black/55">Daily · 10.00 – 21.00 WIB (dummy)</p></div></div>
          <div className="flex gap-4"><Phone size={17}/><div><p className="text-xs font-semibold">Get in touch</p><p className="mt-1 text-xs text-black/55">Contact details will be updated soon</p></div></div>
        </div>
      </div>
      <div className="relative min-h-[360px] overflow-hidden bg-[#ddd]"><iframe title="Map showing Tangerang Selatan" className="absolute inset-0 h-full w-full border-0 grayscale" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Tangerang%20Selatan%2C%20Banten&output=embed"/><a className="absolute bottom-4 right-4 flex items-center gap-2 bg-black px-4 py-3 text-[10px] uppercase tracking-widest text-white" href="https://www.google.com/maps/search/?api=1&query=Tangerang+Selatan" target="_blank" rel="noreferrer">Open map <ArrowUpRight size={13}/></a></div>
    </div>
  </div></section>
}