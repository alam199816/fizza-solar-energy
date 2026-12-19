export default function SectionHeading({ title, text, light = false, center = false }) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <h2 className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-navy'}`}>{title}</h2>
      {text && <p className={`mt-3 text-base leading-relaxed ${light ? 'text-white/70' : 'text-navy/65'}`}>{text}</p>}
    </div>
  )
}
