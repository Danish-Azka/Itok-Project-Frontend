import SectionHeading from '../common/SectionHeading'
import { Award, Scissors, Sparkles, HeartHandshake } from 'lucide-react'
const benefits = [
  { n:'01', icon:Award, title:'Professional hands', text:'Our team brings experience, precision, and care to every appointment.' },
  { n:'02', icon:Scissors, title:'Made for your style', text:'A personal consultation helps us find the cut that feels like you.' },
  { n:'03', icon:Sparkles, title:'Quality products', text:'Thoughtful products and techniques for a clean, lasting finish.' },
  { n:'04', icon:HeartHandshake, title:'A better experience', text:'A welcoming space, transparent services, and time that is yours.' }
]
export default function WhyItok() {
  return <section className="section-pad bg-paper text-black"><div className="container-wide">
    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><SectionHeading light eyebrow="The ITOK standard" title={<>More than a<br/><em>haircut.</em></>} description="The little details make the difference. From the first consultation to the final touch, we make every visit count."/></div>
    <div className="mt-16 grid grid-cols-1 gap-px border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
      {benefits.map(({n,icon:Icon,title,text}) => <article key={n} className="group bg-paper p-7 transition hover:bg-white md:p-8">
        <div className="flex items-center justify-between"><Icon size={22} strokeWidth={1.3}/><span className="text-[10px] text-black/35">{n}</span></div>
        <h3 className="serif mt-14 text-2xl">{title}</h3><p className="mt-3 text-xs leading-6 text-black/55">{text}</p>
      </article>)}
    </div>
  </div></section>
}