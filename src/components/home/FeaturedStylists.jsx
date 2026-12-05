import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import DataState from '../common/DataState'
import StylistCard from '../stylists/StylistCard'
import useFetch from '../../lib/useFetch'

export default function FeaturedStylists() {
  const { data, loading, error, reload } = useFetch('/consume/get/capster')
  const navigate = useNavigate()
  return <section className="section-pad bg-[#111]"><div className="container-wide">
    <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end"><SectionHeading eyebrow="Meet the hands behind the craft" title={<>People who<br/><em>get your style.</em></>} description="Good results start with good people. Meet the artists who make every visit personal."/><Link to="/hairstylists" className="btn-outline w-fit">Meet all hairstylists <ArrowUpRight size={14}/></Link></div>
    <DataState loading={loading} error={error} empty={data?.length === 0} emptyText="Our hairstylists will be listed here soon." onRetry={reload}/>
    {data?.length > 0 && <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{data.slice(0, 4).map(s => <StylistCard key={s.id} stylist={s} onBook={() => navigate('/hairstylists')}/>)}</div>}
  </div></section>
}
