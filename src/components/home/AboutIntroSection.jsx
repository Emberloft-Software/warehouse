import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../useScrollAnimation'

const stats = [
  { num: '511+', label: 'Google Reviews' },
  { num: '4.3★', label: 'Rating' },
  { num: '12+',  label: 'Years of Soul' },
  { num: '11PM', label: 'Last Orders' },
]

export default function AboutIntro() {
  const ref = useScrollAnimation()

  return (
    <section className="py-28 px-8 md:px-14 max-w-[1600px] mx-auto">
      <div ref={ref} className="animate-on-scroll">

        {/* Top label row */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[#ff6a10] text-[10px] tracking-[0.4em] uppercase">The Concept</span>
          <div className="flex-1 h-px bg-white/8" />
          <span className="font-mono text-white/20 text-[10px] tracking-[0.3em] uppercase">Colombo 02</span>
        </div>

        {/* Main grid */}
        <div className="grid md:grid-cols-2 gap-16 items-end">

          {/* Left — big statement heading */}
          <div>
            <h2
              className="font-display font-black text-white leading-none mb-10"
              style={{ fontSize: 'clamp(52px, 8vw, 110px)', lineHeight: 0.9 }}
            >
              A WARE<span className="text-[#ff6a10]">—</span><br />
              HOUSE<br />
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}
              >
                REBORN.
              </span>
            </h2>

            <p className="font-mono text-white/40 text-[11px] tracking-[0.3em] uppercase leading-relaxed max-w-sm mb-10">
              A converted industrial space on Vauxhall Street — rustic luxury that honours yesterday's architecture with a barefoot soul.
            </p>

            <Link
              to="/about"
              className="group inline-flex items-center gap-4"
            >
              <span className="w-10 h-10 border border-[#ff6a10] flex items-center justify-center group-hover:bg-[#ff6a10] transition-colors duration-300">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" className="text-[#ff6a10] group-hover:text-white transition-colors" />
                </svg>
              </span>
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/50 group-hover:text-white transition-colors duration-300">
                Our Story
              </span>
            </Link>
          </div>

          {/* Right — stats + pull quote */}
          <div className="flex flex-col gap-8">

            {/* Pull quote */}
            <div className="border-l-2 border-[#ff6a10] pl-6 py-2">
              <p className="font-display italic text-white/60 text-xl leading-relaxed">
                "Whether you're here for a long lunch, a late dinner, or a night with live music — The Warehouse welcomes you to stay a while."
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-px bg-white/5">
              {stats.map(({ num, label }) => (
                <div
                  key={label}
                  className="bg-[#0a0a0a] p-8 group hover:bg-[#111] transition-colors duration-300 relative overflow-hidden"
                >
                  {/* Ember corner accent */}
                  <div className="absolute top-0 left-0 w-0 h-0.5 bg-[#ff6a10] group-hover:w-full transition-all duration-500" />
                  <p
                    className="font-display font-black text-[#ff6a10] mb-1"
                    style={{ fontSize: 'clamp(36px, 4vw, 52px)' }}
                  >
                    {num}
                  </p>
                  <p className="font-mono text-white/30 text-[9px] tracking-[0.3em] uppercase">{label}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}