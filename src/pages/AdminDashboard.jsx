import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { CalendarDays, Check, Clock, Scissors, UserPlus, Users, Wallet, X } from 'lucide-react'
import DashboardLayout from '../components/dashboard/DashboardLayout'
import DataState from '../components/common/DataState'
import useFetch from '../lib/useFetch'
import { api, formatRupiah } from '../lib/api'
import {
  ActionButton, Avatar, BookingRow, DateHeading, EmptyState, StatCard, StatusBadge, Tabs,
  formatShortDate, groupByDate, todayISO
} from '../components/dashboard/ui'

export default function AdminDashboard() {
  const stats = useFetch('/admin/dashboard')
  const transaksi = useFetch('/admin/transaksi/get')
  const capster = useFetch('/admin/capster/get')
  const [tab, setTab] = useState('schedule')

  const pendingApplicants = capster.data?.filter(c => c.status === 'pending').length || 0
  const reloadAll = () => { stats.reload(); capster.reload() }

  return <DashboardLayout roleLabel="Admin" title="Overview." subtitle="Monitor every hairstylist's schedule and review new hairstylist applications.">
    <Stats stats={stats} />

    <div className="mt-12">
      <Tabs value={tab} onChange={setTab} tabs={[
        { value: 'schedule', label: 'Stylist schedules' },
        { value: 'applications', label: 'Applications', count: pendingApplicants }
      ]} />
    </div>

    <div className="mt-8">
      {tab === 'schedule'
        ? <ScheduleView transaksi={transaksi} capster={capster} />
        : <ApplicationsView capster={capster} onChanged={reloadAll} />}
    </div>
  </DashboardLayout>
}

// ================= RINGKASAN =================
function Stats({ stats }) {
  if (stats.loading || stats.error) return <DataState loading={stats.loading} error={stats.error} onRetry={stats.reload} />
  const s = stats.data
  return <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
    <StatCard icon={CalendarDays} label="Bookings to review" value={s.transaksi.pending} hint={`${s.transaksi.confirmed} approved, waiting to be served`} />
    <StatCard icon={Scissors} label="Active hairstylists" value={s.capster.approved} hint={`${s.capster.pending} application${s.capster.pending === 1 ? '' : 's'} pending`} />
    <StatCard icon={Users} label="Customers" value={s.totalCustomer} hint={`${s.transaksi.done} completed visits`} />
    <StatCard icon={Wallet} label="Revenue" value={formatRupiah(s.totalPendapatan)} hint="From completed bookings" />
  </div>
}

// ================= JADWAL SEMUA HAIRSTYLIST =================
function ScheduleView({ transaksi, capster }) {
  const [stylist, setStylist] = useState('all')
  const [status, setStatus] = useState('active')
  const [date, setDate] = useState('')
  const [range, setRange] = useState('upcoming')
  const today = todayISO()

  const stylists = useMemo(() => (capster.data || []).filter(c => c.status === 'approved'), [capster.data])

  // jumlah booking aktif (pending + approved) mendatang per hairstylist
  const load = useMemo(() => {
    const map = {}
    ;(transaksi.data || []).forEach(t => {
      if (t.tanggal_booking >= today && ['pending', 'confirmed'].includes(t.status)) {
        map[t.id_capster] = map[t.id_capster] || { today: 0, upcoming: 0 }
        map[t.id_capster].upcoming++
        if (t.tanggal_booking === today) map[t.id_capster].today++
      }
    })
    return map
  }, [transaksi.data, today])

  const rows = useMemo(() => (transaksi.data || []).filter(t => {
    if (stylist !== 'all' && String(t.id_capster) !== stylist) return false
    if (status === 'active' && !['pending', 'confirmed'].includes(t.status)) return false
    if (!['all', 'active'].includes(status) && t.status !== status) return false
    if (date) return t.tanggal_booking === date
    if (range === 'upcoming') return t.tanggal_booking >= today
    if (range === 'past') return t.tanggal_booking < today
    return true
  }), [transaksi.data, stylist, status, date, range, today])

  if (transaksi.loading || transaksi.error) return <DataState loading={transaksi.loading} error={transaksi.error} onRetry={transaksi.reload} />

  const groups = groupByDate(rows, range === 'past')

  return <div className="space-y-8">
    {/* kartu per hairstylist: klik untuk memfilter jadwalnya */}
    <div className="flex gap-3 overflow-x-auto pb-2">
      <StylistChip active={stylist === 'all'} onClick={() => setStylist('all')} name="All stylists" sub={`${stylists.length} active`} />
      {stylists.map(c => <StylistChip key={c.id} active={stylist === String(c.id)} onClick={() => setStylist(String(c.id))}
        name={c.nama} foto={c.foto} sub={`${load[c.id]?.today || 0} today · ${load[c.id]?.upcoming || 0} upcoming`} />)}
    </div>

    <div className="flex flex-wrap items-end gap-3">
      <Select label="Period" value={range} onChange={setRange} disabled={!!date} options={[['upcoming', 'Upcoming'], ['past', 'Past'], ['all', 'All dates']]} />
      <label className="text-[10px] uppercase tracking-widest text-white/45">Specific date
        <div className="mt-2 flex">
          <input type="date" value={date} onChange={e => setDate(e.target.value)} className="input-dark !py-2.5 [color-scheme:dark]" />
          {date && <button onClick={() => setDate('')} aria-label="Clear date" className="border border-l-0 border-[#333] px-3 text-white/60 hover:text-white"><X size={14} /></button>}
        </div>
      </label>
      <Select label="Status" value={status} onChange={setStatus} options={[['active', 'Pending + approved'], ['pending', 'Pending'], ['confirmed', 'Approved'], ['done', 'Completed'], ['cancelled', 'Cancelled'], ['all', 'All statuses']]} />
      <p className="ml-auto pb-3 text-xs text-white/40">{rows.length} booking{rows.length === 1 ? '' : 's'}</p>
    </div>

    {groups.length === 0
      ? <EmptyState icon={CalendarDays} title="No bookings found" text="Try a different hairstylist, date, or status filter." />
      : <div className="space-y-10">{groups.map(([iso, list]) =>
        <section key={iso}>
          <DateHeading iso={iso} count={list.length} />
          <div className="divide-y divide-white/10">{list.map(t => <BookingRow key={t.id} t={t} showStylist />)}</div>
        </section>)}
      </div>}
  </div>
}

function StylistChip({ name, sub, foto, active, onClick }) {
  return <button onClick={onClick} className={`flex min-w-[200px] items-center gap-3 border p-3 text-left transition ${active ? 'border-white bg-white/10' : 'border-white/15 hover:border-white/40'}`}>
    <Avatar name={name} foto={foto} />
    <span className="min-w-0"><span className="block truncate text-sm">{name}</span><span className="block text-[11px] text-white/45">{sub}</span></span>
  </button>
}

function Select({ label, value, onChange, options, disabled }) {
  return <label className={`text-[10px] uppercase tracking-widest text-white/45 ${disabled ? 'opacity-40' : ''}`}>{label}
    <select value={value} disabled={disabled} onChange={e => onChange(e.target.value)} className="input-dark mt-2 block !py-2.5 normal-case tracking-normal">
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </select>
  </label>
}

// ================= LAMARAN HAIRSTYLIST =================
function ApplicationsView({ capster, onChanged }) {
  const [filter, setFilter] = useState('pending')
  const [busy, setBusy] = useState(null)

  if (capster.loading || capster.error) return <DataState loading={capster.loading} error={capster.error} onRetry={capster.reload} />

  const all = capster.data
  const count = s => all.filter(c => c.status === s).length
  const list = filter === 'all' ? all : all.filter(c => c.status === filter)

  const decide = async (c, action) => {
    if (action === 'reject' && !window.confirm(`Reject ${c.nama}'s application?`)) return
    setBusy(c.id)
    try {
      const data = await api.put(`/admin/capster/${action}/${c.id}`)
      toast.success(action === 'approve' ? `${c.nama} is now an ITOK hairstylist.` : data.message)
      onChanged()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusy(null)
    }
  }

  return <div className="space-y-6">
    <div className="flex flex-wrap gap-2">
      {[['pending', 'Waiting review'], ['approved', 'Approved'], ['rejected', 'Rejected'], ['all', 'All']].map(([v, l]) =>
        <button key={v} onClick={() => setFilter(v)} className={`border px-3 py-2 text-[10px] uppercase tracking-widest ${filter === v ? 'border-white bg-white text-black' : 'border-white/15 text-white/55 hover:text-white'}`}>
          {l} <span className="ml-1 opacity-60">{v === 'all' ? all.length : count(v)}</span>
        </button>)}
    </div>

    {list.length === 0
      ? <EmptyState icon={UserPlus} title={filter === 'pending' ? 'All caught up' : 'Nothing here'} text={filter === 'pending' ? 'There are no new hairstylist applications to review.' : 'No applications with this status.'} />
      : <div className="grid gap-4 lg:grid-cols-2">{list.map(c =>
        <article key={c.id} className="card-line flex flex-col bg-white/[.02] p-5">
          <div className="flex items-start gap-4">
            <Avatar name={c.nama} foto={c.foto} size="h-12 w-12" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="serif text-2xl">{c.nama}</h3>
                <StatusBadge status={c.status} />
              </div>
              <p className="truncate text-xs text-white/45">{c.email}</p>
            </div>
          </div>
          <p className="mt-4 flex-1 whitespace-pre-line text-sm leading-6 text-white/65">{c.description || <span className="italic text-white/35">No description provided.</span>}</p>
          {c.services?.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{c.services.map(s => <span key={s.id} className="border border-white/15 px-2 py-1 text-[10px] text-white/60">{s.nama_layanan}</span>)}</div>}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <p className="flex items-center gap-1.5 text-[11px] text-white/40"><Clock size={12} />
              Applied {formatShortDate(c.createdAt)}
              {c.approver && c.approved_at && <> · {c.status} by {c.approver.nama || c.approver.email}</>}
            </p>
            <div className="flex gap-2">
              {c.status !== 'rejected' && <ActionButton variant="danger" disabled={busy === c.id} onClick={() => decide(c, 'reject')}><X size={13} /> Reject</ActionButton>}
              {c.status !== 'approved' && <ActionButton disabled={busy === c.id} onClick={() => decide(c, 'approve')}><Check size={13} /> Approve</ActionButton>}
            </div>
          </div>
        </article>)}
      </div>}
  </div>
}
