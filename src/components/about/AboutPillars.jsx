import { useScrollAnimation } from '../useScrollAnimation'

const pillars = [
  {
    num: '01',
    title: 'Rustic Luxury',
    body: 'Industrial bones meet refined comfort. Exposed brick, warm lighting, and thoughtful touches create an atmosphere unlike any other venue in Colombo.',
  },
  {
    num: '02',
    title: 'Barefoot Concept',
    body: 'We believe the best experiences are relaxed ones. Our barefoot philosophy means you can truly unwind — no pretension, just genuine hospitality.',
  },
  {
    num: '03',
    title: "Yesterday's Architecture",
    body: "The original warehouse structure is honoured, not erased. Every beam, brick, and corner tells a story of Colombo's industrial heritage.",
  },
  {
    num: '04',
    title: 'Community First',
    body: 'From local bands to neighbourhood regulars — The Warehouse has always been a gathering place for the people of Colombo.',
  },
]

export default function AboutPillars() {
  const ref = useScrollAnimation()

  return (
    <section className="py-24 px-8 md:px-14 max-w-[1600px] mx-auto">
      <div ref={ref} className="animate-on-scroll">

        {/* Header */}
        <div className="flex items-end justify-between mb-16 gap-8">
          <div>
            <p className="font-mono text-[#ff6a10] text-[10px] tracking-[0.5em] uppercase mb-3">
              What We Stand For
            </p>
            <h2
              className="font-display font-black text-white leading-none"
              style={{ fontSize: 'clamp(40px, 7vw, 96px)', lineHeight: 0.9 }}
            >
              OUR<br />
              <span
                style={{
                  WebkitTextStroke: '1px rgba(255,255,255,0.2)',
                  color: 'transparent',
                }}
              >
                PILLARS.
              </span>
            </h2>
          </div>
          <p className="font-mono text-white/25 text-[10px] tracking-[0.2em] leading-relaxed max-w-xs hidden md:block">
            Four principles guide everything we do at The Warehouse.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-px bg-white/5">
          {pillars.map(({ num, title, body }, i) => (
            <div
              key={num}
              className="bg-[#0a0a0a] p-10 group hover:bg-[#0f0f0f] transition-colors duration-300 relative overflow-hidden"
            >
              {/* Top border reveal on hover */}
              <div className="absolute top-0 left-0 w-0 h-0.5 bg-[#ff6a10] group-hover:w-full transition-all duration-500" />

              {/* Large bg number */}
              <p
                className="absolute top-6 right-6 font-display font-black text-white/3 group-hover:text-white/5 transition-colors duration-300 select-none"
                style={{ fontSize: '100px', lineHeight: 1 }}
              >
                {num}
              </p>

              <p className="font-mono text-[#ff6a10] text-[11px] tracking-[0.3em] uppercase mb-6">
                {num}
              </p>
              <p className="font-display text-2xl font-bold text-white mb-4">{title}</p>
              <p className="font-mono text-white/35 text-[11px] tracking-[0.15em] leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}