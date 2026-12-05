import SectionHeading from '../common/SectionHeading'
import DataState from '../common/DataState'
import useFetch from '../../lib/useFetch'
import { formatRupiah } from '../../lib/api'

export default function PriceList() {
  const { data, loading, error, reload } = useFetch('/consume/get/services')
  return <section id="services" className="section-pad scroll-mt-10 bg-[#0b0b0b]"><div className="container-wide">
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><SectionHeading eyebrow="Our menu · 2026" title={<>The service<br/><em>edit.</em></>} description="A little refresh or a whole new look. Find the service that works for you."/><p className="text-[10px] uppercase tracking-widest text-white/40">( Prices in IDR )</p></div>
    <div className="mt-16 border-t border-white/15 pt-10">
      <DataState loading={loading} error={error} empty={data?.length === 0} emptyText="No services available yet." onRetry={reload}/>
      {data?.length > 0 && <div className="grid gap-x-12 gap-y-5 md:grid-cols-2">{data.map(s => <div key={s.id} className="flex items-baseline justify-between gap-5 border-b border-white/10 pb-3">
        <span className="text-sm text-white/75">{s.nama_layanan}</span><span className="text-sm tabular-nums text-white">{formatRupiah(s.harga)}</span>
      </div>)}</div>}
    </div>
    <p className="mt-12 max-w-2xl text-[10px] leading-5 text-white/35">Prices are indicative and may change depending on hair length, condition, and service requirements. Please confirm the final price with our team before your appointment.</p>
  </div></section>
}
