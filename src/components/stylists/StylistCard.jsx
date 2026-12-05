import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { fileUrl } from '../../lib/api'

const initials = name => name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('')

// Pakai foto dari backend; kalau tidak ada / gagal dimuat, tampilkan inisial nama
export default function StylistCard({ stylist, onBook }) {
  const [broken, setBroken] = useState(false)
  const foto = fileUrl(stylist.foto)

  return <article className="group">
    <div className="relative aspect-[4/5] overflow-hidden bg-[#191919]">
      {foto && !broken
        ? <img src={foto} alt={stylist.nama} onError={() => setBroken(true)} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/>
        : <div className="serif grid h-full w-full place-items-center text-7xl italic text-white/25 transition duration-700 group-hover:scale-105">{initials(stylist.nama)}</div>}
      <button onClick={() => onBook(stylist)} className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white text-black transition hover:scale-110" aria-label={`Book ${stylist.nama}`}><ArrowUpRight size={18}/></button>
    </div>
    <h3 className="serif pt-5 text-2xl">{stylist.nama}</h3>
    <div className="mt-4 flex flex-wrap gap-2">{stylist.services.slice(0, 3).map(s => <span key={s.id} className="border border-white/15 px-2.5 py-1.5 text-[9px] text-white/60">{s.nama_layanan}</span>)}</div>
  </article>
}
