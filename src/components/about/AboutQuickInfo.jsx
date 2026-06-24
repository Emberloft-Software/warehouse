import { useScrollAnimation } from '../useScrollAnimation'
import { MapPin, Clock, Phone, Mail } from 'lucide-react'

const info = [
  { icon: MapPin, label: 'Location',     val: '279 Vauxhall St, Colombo 00200' },
  { icon: Clock,  label: 'Hours',        val: 'Daily · 11:00 AM – 11:00 PM' },
  { icon: Phone,  label: 'Reservations', val: '0112 341 342' },
  { icon: Mail,   label: 'Email',        val: 'thewarehousecolombo@gmail.com' },
]

export default function AboutQuickInfo() {
  const ref = useScrollAnimation()

  return (
    <section className="relative overflow-hidden">
      {/* Ember bg */}
      <div className="absolute inset-0 bg-[#ff6a10]" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(255,150,50,0.4) 0%, transparent 60%)' }} />
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.05]">
        <defs>
          <pattern id="diag-info" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="40" stroke="black" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#diag-info)" />
      </svg>

      <div ref={ref} className="animate-on-scroll relative z-10 max-w-[1600px] mx-auto px-8 md:px-14 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-black/10">
          {info.map(({ icon: Icon, label, val }) => (
            <div key={label} className="bg-[#ff6a10] p-8 group">
              <Icon size={18} className="text-white/50 mb-4" />
              <p className="font-mono text-white/60 text-[9px] tracking-[0.4em] uppercase mb-2">{label}</p>
              <p className="font-mono text-white text-[11px] tracking-[0.15em] leading-relaxed">{val}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}