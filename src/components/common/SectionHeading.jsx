export default function SectionHeading({ eyebrow, title, description, light = false }) {
  return <div className="max-w-2xl">
    {eyebrow && <p className={`eyebrow mb-4 ${light ? 'text-black/50' : ''}`}>{eyebrow}</p>}
    <h2 className={`serif text-4xl leading-[1.12] tracking-tight sm:text-5xl md:text-6xl ${light ? 'text-black' : 'text-white'}`}>{title}</h2>
    {description && <p className={`mt-5 max-w-lg text-sm leading-7 ${light ? 'text-black/60' : 'text-white/50'}`}>{description}</p>}
  </div>
}