import { useState } from 'react'
import StylistCard from './StylistCard'
import BookingModal from './BookingModal'
import DataState from '../common/DataState'
import useFetch from '../../lib/useFetch'

export default function StylistDirectory() {
  const { data, loading, error, reload } = useFetch('/consume/get/capster')
  const [active, setActive] = useState(null)
  const [query, setQuery] = useState('')
  const filtered = (data || []).filter(s => `${s.nama} ${s.description || ''} ${s.services.map(x => x.nama_layanan).join(' ')}`.toLowerCase().includes(query.toLowerCase()))
  return <>
    <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><p className="max-w-md text-sm leading-7 text-white/50">Find the right hands for your next look. Every stylist brings a different point of view and a commitment to the details.</p><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search stylist or service..." className="input-dark max-w-sm"/></div>
    <DataState loading={loading} error={error} empty={data && !filtered.length} emptyText="No hairstylists found." onRetry={reload}/>
    {filtered.length > 0 && <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{filtered.map(s => <div key={s.id}><StylistCard stylist={s} onBook={setActive}/><p className="mt-4 whitespace-pre-line text-xs leading-6 text-white/45">{s.description}</p><button onClick={() => setActive(s)} className="mt-4 text-[10px] uppercase tracking-widest text-white underline underline-offset-4">Book with {s.nama}</button></div>)}</div>}
    {active && <BookingModal key={active.id} stylist={active} onClose={() => setActive(null)}/>}
  </>
}
