import { useState } from 'react'
import { fileUrl, formatRupiah } from '../../lib/api'

// ---------- format helper ----------
export const todayISO = () => new Date().toLocaleDateString('en-CA') // YYYY-MM-DD (zona lokal)
export const formatDate = iso => new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
export const formatShortDate = iso => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
export const formatTime = time => (time || '').slice(0, 5) // "09:30:00" -> "09:30"
export const relativeDay = iso => {
  const diff = Math.round((new Date(`${iso}T00:00:00`) - new Date(`${todayISO()}T00:00:00`)) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  if (diff === -1) return 'Yesterday'
  return null
}
export const initials = (name = '') => name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('')

// kelompokkan transaksi per tanggal -> [[tanggal, [transaksi...]], ...]
export const groupByDate = (rows, desc = false) => {
  const map = new Map()
  rows.forEach(t => map.set(t.tanggal_booking, [...(map.get(t.tanggal_booking) || []), t]))
  const groups = [...map.entries()].sort(([a], [b]) => desc ? b.localeCompare(a) : a.localeCompare(b))
  groups.forEach(([, list]) => list.sort((a, b) => a.jam_mulai.localeCompare(b.jam_mulai)))
  return groups
}

// ---------- komponen kecil ----------
const STATUS_STYLE = {
  pending: 'border-amber-300/40 bg-amber-300/10 text-amber-200',
  confirmed: 'border-sky-300/40 bg-sky-300/10 text-sky-200',
  done: 'border-emerald-300/40 bg-emerald-300/10 text-emerald-200',
  cancelled: 'border-white/15 bg-white/5 text-white/45',
  approved: 'border-emerald-300/40 bg-emerald-300/10 text-emerald-200',
  rejected: 'border-rose-300/40 bg-rose-300/10 text-rose-200'
}
const STATUS_LABEL = { pending: 'Pending', confirmed: 'Approved', done: 'Completed', cancelled: 'Cancelled', approved: 'Approved', rejected: 'Rejected' }

export function StatusBadge({ status, label }) {
  return <span className={`inline-flex items-center border px-2.5 py-1 text-[9px] uppercase tracking-widest ${STATUS_STYLE[status] || STATUS_STYLE.cancelled}`}>{label || STATUS_LABEL[status] || status}</span>
}

export function StatCard({ label, value, hint, icon: Icon }) {
  return <div className="card-line bg-white/[.03] p-5">
    <div className="flex items-start justify-between gap-3">
      <p className="text-[10px] uppercase tracking-widest text-white/45">{label}</p>
      {Icon && <Icon size={16} className="text-white/30" />}
    </div>
    <p className="serif mt-4 text-3xl leading-none sm:text-4xl">{value}</p>
    {hint && <p className="mt-3 text-xs text-white/40">{hint}</p>}
  </div>
}

export function Avatar({ name, foto, size = 'h-10 w-10' }) {
  const [broken, setBroken] = useState(false)
  const src = fileUrl(foto)
  return <div className={`${size} shrink-0 overflow-hidden rounded-full bg-[#1d1d1d]`}>
    {src && !broken
      ? <img src={src} alt="" onError={() => setBroken(true)} className="h-full w-full object-cover" />
      : <div className="grid h-full w-full place-items-center text-[11px] font-semibold text-white/50">{initials(name)}</div>}
  </div>
}

export function Tabs({ tabs, value, onChange }) {
  return <div className="flex gap-1 overflow-x-auto border border-white/15 p-1" role="tablist">
    {tabs.map(t => <button key={t.value} role="tab" aria-selected={value === t.value} onClick={() => onChange(t.value)}
      className={`flex shrink-0 items-center gap-2 px-4 py-2.5 text-[10px] uppercase tracking-widest transition ${value === t.value ? 'bg-white text-black' : 'text-white/55 hover:text-white'}`}>
      {t.label}
      {t.count > 0 && <span className={`min-w-5 rounded-full px-1.5 py-0.5 text-[9px] ${value === t.value ? 'bg-black text-white' : 'bg-white/15 text-white'}`}>{t.count}</span>}
    </button>)}
  </div>
}

export function DateHeading({ iso, count }) {
  const rel = relativeDay(iso)
  return <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
    <h3 className="serif text-xl">{rel && <span className="mr-2 text-white">{rel} ·</span>}<span className={rel ? 'text-white/55' : ''}>{formatDate(iso)}</span></h3>
    <span className="shrink-0 text-[10px] uppercase tracking-widest text-white/40">{count} booking{count > 1 ? 's' : ''}</span>
  </div>
}

// Satu baris booking. showStylist untuk admin, actions untuk tombol di kanan
export function BookingRow({ t, showStylist = false, actions }) {
  const services = t.detail?.map(d => d.service?.nama_layanan).filter(Boolean) || []
  return <div className="grid gap-4 py-4 sm:grid-cols-[72px_1fr_auto] sm:items-center">
    <p className="serif text-2xl">{formatTime(t.jam_mulai)}</p>
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="font-medium">{t.customer?.nama || 'Customer'}</p>
        <StatusBadge status={t.status} />
      </div>
      <p className="mt-1 text-xs text-white/45">
        {t.customer?.no_telp}{showStylist && t.capster && <> · with <span className="text-white/75">{t.capster.nama}</span></>}
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {services.map((s, i) => <span key={i} className="border border-white/15 px-2 py-1 text-[10px] text-white/60">{s}</span>)}
        <span className="px-1 py-1 text-[11px] text-white/70">{formatRupiah(t.total_harga)}</span>
      </div>
    </div>
    {actions && <div className="flex flex-wrap gap-2 sm:justify-end">{actions}</div>}
  </div>
}

export function ActionButton({ children, onClick, variant = 'primary', disabled }) {
  const styles = {
    primary: 'bg-white text-black hover:bg-[#c9c5bc]',
    outline: 'border border-white/30 text-white hover:bg-white hover:text-black',
    danger: 'border border-rose-300/40 text-rose-200 hover:bg-rose-300/15'
  }
  return <button onClick={onClick} disabled={disabled} className={`inline-flex items-center gap-2 px-4 py-2.5 text-[10px] uppercase tracking-widest transition disabled:cursor-not-allowed disabled:opacity-40 ${styles[variant]}`}>{children}</button>
}

export function EmptyState({ icon: Icon, title, text }) {
  return <div className="card-line grid place-items-center px-6 py-16 text-center">
    {Icon && <Icon size={28} className="text-white/25" />}
    <p className="serif mt-4 text-2xl">{title}</p>
    {text && <p className="mt-2 max-w-sm text-sm text-white/45">{text}</p>}
  </div>
}
