// Logo: house with solar roof and sun, plus stacked wordmark.
export function LogoMark({ size = 48 }) {
  const rays = Array.from({ length: 9 }, (_, i) => {
    const a = ((-170 + i * 20) * Math.PI) / 180
    return [30 + Math.cos(a) * 12.5, 24 + Math.sin(a) * 12.5, 30 + Math.cos(a) * 17.5, 24 + Math.sin(a) * 17.5]
  })
  return (
    <svg width={size} height={size * 0.86} viewBox="0 0 72 62" fill="none" aria-hidden="true">
      <circle cx="30" cy="24" r="9" fill="#FFC928" />
      <g stroke="#FFC928" strokeWidth="2.6" strokeLinecap="round">{rays.map((r, i) => <line key={i} x1={r[0]} y1={r[1]} x2={r[2]} y2={r[3]} />)}</g>
      <rect x="13" y="36" width="52" height="22" rx="2" fill="#0B1736" />
      {[19, 31, 43].map((x) => <rect key={x} x={x} y="42" width="8" height="9" rx="1" fill="#FFC928" />)}
      <polygon points="6,37 39,13 70,37" fill="#1677FF" stroke="#0B1736" strokeWidth="3" strokeLinejoin="round" />
      <path d="M20 29 L56 29 M28 22 L50 22 M39 14 L39 37 M26 37 L30 22 M52 37 L48 22" stroke="#fff" strokeOpacity=".65" strokeWidth="1.2" />
    </svg>
  )
}
export default function Logo({ light = false, compact = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={compact ? 40 : 54} />
      <span className="leading-none">
        <span className={`block font-display ${compact ? 'text-[23px]' : 'text-[30px]'} font-extrabold tracking-tight ${light ? 'text-white' : 'text-electric'}`}>FIZZA</span>
        <span className={`mt-0.5 block ${compact ? 'text-[9.5px]' : 'text-[11.5px]'} font-bold leading-[1.15] ${light ? 'text-white/80' : 'text-navy'}`}>BATTERY AND<br />SOLAR SOLUTIONS</span>
      </span>
    </span>
  )
}
