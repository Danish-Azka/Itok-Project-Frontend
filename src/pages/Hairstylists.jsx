import StylistDirectory from '../components/stylists/StylistDirectory'
export default function Hairstylists() {
  return <main className="min-h-screen bg-[#090909]">
    <section className="relative overflow-hidden border-b border-white/10 pb-16 pt-40 md:pb-20">
      <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-white/5 blur-[100px]"/>
      <div className="container-wide relative"><p className="eyebrow">The people behind the craft</p><h1 className="serif mt-5 text-6xl leading-none sm:text-7xl md:text-8xl">Meet your<br/><em className="text-white/55">hairstylist.</em></h1><p className="mt-7 max-w-md text-sm leading-7 text-white/50">Skilled hands. Individual perspectives. One shared passion for helping you look and feel your best.</p></div>
    </section>
    <section className="section-pad"><div className="container-wide"><StylistDirectory/></div></section>
  </main>
}