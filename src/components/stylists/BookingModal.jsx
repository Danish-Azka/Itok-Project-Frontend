import { useEffect, useState } from 'react'
import { X, Check, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { api, formatRupiah } from '../../lib/api'

// tanggal hari ini menurut waktu lokal (bukan UTC)
const today = () => new Date().toLocaleDateString('en-CA')

export default function BookingModal({ stylist, onClose }) {
  const { user, checking } = useAuth()
  const navigate = useNavigate()
  const [selected, setSelected] = useState([])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [booked, setBooked] = useState([])
  const [sending, setSending] = useState(false)
  const [version, setVersion] = useState(0)

  // jam yang sudah terisi pada tanggal terpilih
  useEffect(() => {
    setBooked([])
    if (!date) return
    let ignore = false
    api.get(`/consume/get/capster/${stylist.id}/jadwal?tanggal=${date}`)
      .then(data => !ignore && setBooked(data.jam_terisi))
      .catch(err => !ignore && toast.error(err.message))
    return () => { ignore = true }
  }, [stylist.id, date, version])

  const toggle = id => setSelected(v => v.includes(id) ? v.filter(x => x !== id) : [...v, id])
  const total = stylist.services.filter(s => selected.includes(s.id)).reduce((sum, s) => sum + s.harga, 0)
  const taken = booked.includes(time)

  const submit = async () => {
    if (!user) { toast('Please sign in as a customer to book.'); return navigate('/login') }
    if (user.role !== 'customer') return toast.error('Only customer accounts can make a booking.')
    if (!selected.length || !date || !time) return toast.error('Choose at least one service, date, and time.')
    if (taken) return toast.error('That time is already booked.')
    setSending(true)
    try {
      await api.post('/transaksi/post', { id_capster: stylist.id, tanggal_booking: date, jam_mulai: time, service_ids: selected })
      toast.success('Reservation sent. Waiting for confirmation.')
      onClose()
    } catch (err) {
      toast.error(err.message)
      setVersion(v => v + 1)
    } finally {
      setSending(false)
    }
  }

  return <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <div className="relative my-6 w-full max-w-xl border border-white/15 bg-[#111] p-6 shadow-2xl sm:p-9">
      <button onClick={onClose} className="absolute right-5 top-5 text-white/60 hover:text-white" aria-label="Close"><X/></button>
      <p className="eyebrow">Book an appointment</p><h2 className="serif mt-3 text-4xl">Make it yours.</h2>
      <p className="serif mt-6 border-y border-white/10 py-5 text-xl">{stylist.nama}</p>
      <div className="mt-6"><p className="mb-3 text-[10px] uppercase tracking-widest text-white/55">Choose your service(s)</p>
        {stylist.services.length ? <div className="grid grid-cols-2 gap-2">{stylist.services.map(s => <button type="button" key={s.id} onClick={() => toggle(s.id)} className={`flex items-center justify-between gap-2 border px-3 py-3 text-left text-xs transition ${selected.includes(s.id) ? 'border-white bg-white text-black' : 'border-white/15 text-white/65 hover:border-white/50'}`}><span>{s.nama_layanan}<span className="mt-1 block opacity-60">{formatRupiah(s.harga)}</span></span>{selected.includes(s.id) && <Check size={14}/>}</button>)}</div>
          : <p className="text-xs text-white/45">This hairstylist has not listed any services yet.</p>}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3"><label className="text-[10px] uppercase tracking-widest text-white/55">Preferred date<input type="date" min={today()} value={date} onChange={e => setDate(e.target.value)} className="input-dark mt-2 [color-scheme:dark]"/></label><label className="text-[10px] uppercase tracking-widest text-white/55">Preferred time<input type="time" value={time} onChange={e => setTime(e.target.value)} className="input-dark mt-2 [color-scheme:dark]"/></label></div>
      {booked.length > 0 && <p className={`mt-3 text-[11px] ${taken ? 'text-red-400' : 'text-white/45'}`}>Already booked: {booked.join(', ')}</p>}
      {total > 0 && <p className="mt-4 text-sm">Total: {formatRupiah(total)}</p>}
      <button onClick={submit} disabled={sending || checking} className="btn-primary mt-7 w-full disabled:opacity-50">{sending ? 'Sending...' : user ? 'Confirm booking' : 'Continue to login'} <ArrowRight size={14}/></button>
    </div>
  </div>
}
