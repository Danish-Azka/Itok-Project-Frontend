import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { CalendarCheck, CalendarDays, Check, CheckCheck, History, Inbox, Wallet, X } from 'lucide-react'
import DashboardLayout from '../components/dashboard/DashboardLayout'
import DataState from '../components/common/DataState'
import useFetch from '../lib/useFetch'
import { api, formatRupiah } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { ActionButton, BookingRow, DateHeading, EmptyState, StatCard, Tabs, groupByDate, todayISO } from '../components/dashboard/ui'

export default function StylistDashboard() {
  const { user } = useAuth()
  const transaksi = useFetch('/capster/transaksi/get')
  const [tab, setTab] = useState('requests')
  const [busy, setBusy] = useState(null)
  const today = todayISO()

  const all = transaksi.data || []
  const { requests, schedule, history, expired } = useMemo(() => ({
    // booking baru dari customer yang belum diputuskan
    requests: all.filter(t => t.status === 'pending' && t.tanggal_booking >= today),
    // jadwal yang sudah di-approve
    schedule: all.filter(t => t.status === 'confirmed'),
    history: all.filter(t => ['done', 'cancelled'].includes(t.status)),
    // pending yang tanggalnya sudah lewat
    expired: all.filter(t => t.status === 'pending' && t.tanggal_booking < today)
  }), [all, today])

  const setStatus = async (t, status) => {
    const ask = { cancelled: `Decline / cancel ${t.customer?.nama || 'this customer'}'s booking?` }[status]
    if (ask && !window.confirm(ask)) return
    setBusy(t.id)
    try {
      await api.put(`/capster/transaksi/status/${t.id}`, { status })
      toast.success({ confirmed: 'Booking approved — added to your schedule.', done: 'Marked as completed.', cancelled: 'Booking cancelled.' }[status])
      transaksi.reload()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setBusy(null)
    }
  }

  const firstName = (user?.nama || '').split(' ')[0]
  const todayCount = schedule.filter(t => t.tanggal_booking === today).length
  const earned = history.filter(t => t.status === 'done').reduce((sum, t) => sum + t.total_harga, 0)

  return <DashboardLayout roleLabel="Hairstylist" title={`Hello, ${firstName || 'there'}.`} subtitle="Approve booking requests from customers and keep track of your upcoming appointments.">
    {transaksi.loading || transaksi.error
      ? <DataState loading={transaksi.loading} error={transaksi.error} onRetry={transaksi.reload} />
      : <>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard icon={Inbox} label="New requests" value={requests.length} hint="Waiting for your approval" />
          <StatCard icon={CalendarDays} label="Today" value={todayCount} hint={`appointment${todayCount === 1 ? '' : 's'} on your schedule`} />
          <StatCard icon={CalendarCheck} label="Approved" value={schedule.length} hint="Appointments on your schedule" />
          <StatCard icon={Wallet} label="Completed" value={formatRupiah(earned)} hint={`${history.filter(t => t.status === 'done').length} finished services`} />
        </div>

        <div className="mt-12">
          <Tabs value={tab} onChange={setTab} tabs={[
            { value: 'requests', label: 'Booking requests', count: requests.length },
            { value: 'schedule', label: 'My schedule', count: schedule.length },
            { value: 'history', label: 'History' }
          ]} />
        </div>

        <div className="mt-8">
          {tab === 'requests' && <BookingGroups rows={requests}
            empty={<EmptyState icon={Inbox} title="No new requests" text="When a customer books you, the request will show up here for your approval." />}
            actions={t => <>
              <ActionButton variant="danger" disabled={busy === t.id} onClick={() => setStatus(t, 'cancelled')}><X size={13} /> Decline</ActionButton>
              <ActionButton disabled={busy === t.id} onClick={() => setStatus(t, 'confirmed')}><Check size={13} /> Approve</ActionButton>
            </>} />}

          {tab === 'schedule' && <BookingGroups rows={schedule}
            empty={<EmptyState icon={CalendarCheck} title="Your schedule is clear" text="Approved bookings will appear here." />}
            actions={t => <>
              <ActionButton variant="danger" disabled={busy === t.id} onClick={() => setStatus(t, 'cancelled')}><X size={13} /> Cancel</ActionButton>
              <ActionButton variant="outline" disabled={busy === t.id || t.tanggal_booking > today} onClick={() => setStatus(t, 'done')}><CheckCheck size={13} /> Mark done</ActionButton>
            </>} />}

          {tab === 'history' && <BookingGroups rows={[...history, ...expired]} desc
            empty={<EmptyState icon={History} title="No history yet" text="Completed and cancelled bookings will be listed here." />} />}
        </div>
      </>}
  </DashboardLayout>
}

function BookingGroups({ rows, actions, empty, desc = false }) {
  if (rows.length === 0) return empty
  return <div className="space-y-10">{groupByDate(rows, desc).map(([iso, list]) =>
    <section key={iso}>
      <DateHeading iso={iso} count={list.length} />
      <div className="divide-y divide-white/10">{list.map(t => <BookingRow key={t.id} t={t} actions={actions?.(t)} />)}</div>
    </section>)}
  </div>
}
