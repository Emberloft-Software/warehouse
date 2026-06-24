import { useRef, useState, useEffect } from 'react'
import { useScrollAnimation } from '../useScrollAnimation'

const events = [
  {
    year: '2012',
    label: 'The Beginning',
    desc: 'A disused warehouse on Vauxhall Street catches the eye of a group of Colombo creatives.',
    energy: 1,
    tag: '11PM · QUIET',
    color: '#ff6a10',
  },
  {
    year: '2013',
    label: 'Doors Open',
    desc: 'The Warehouse opens its doors for the first time. Word spreads fast through Colombo 02.',
    energy: 2,
    tag: '11:30PM · WARMING UP',
    color: '#ff6a10',
  },
  {
    year: '2015',
    label: 'Live Music',
    desc: 'The stage is built. Local bands make The Warehouse their home every weekend.',
    energy: 3,
    tag: 'MIDNIGHT · IT\'S HAPPENING',
    color: '#ff4500',
  },
  {
    year: '2017',
    label: 'The Courtyard',
    desc: 'The outdoor barefoot courtyard is unveiled — fairy lights, open sky, and good vibes.',
    energy: 4,
    tag: '1AM · PEAK HOUR',
    color: '#ff3366',
  },
  {
    year: '2019',
    label: 'City Icon',
    desc: 'Recognised as one of Colombo\'s top dining and nightlife destinations. 500+ Google reviews.',
    energy: 5,
    tag: '2AM · LEGENDARY',
    color: '#cc00ff',
  },
  {
    year: '2024',
    label: 'Still Here.',
    desc: 'Still the same soul. Still the same bricks. Still the best night in Colombo 02.',
    energy: 6,
    tag: '3AM · NEVER STOPPING',
    color: '#ffffff',
  },
]

// Energy level drives visual chaos
const energyStyles = {
  1: { rotate: '0deg',   scale: 1,    skew: '0deg'  },
  2: { rotate: '-1deg',  scale: 1.01, skew: '0.5deg' },
  3: { rotate: '1.5deg', scale: 1.03, skew: '-1deg'  },
  4: { rotate: '-2deg',  scale: 1.05, skew: '1.5deg' },
  5: { rotate: '2.5deg', scale: 1.08, skew: '-2deg'  },
  6: { rotate: '-1deg',  scale: 1.1,  skew: '1deg'   },
}

function EnergyBars({ level }) {
  return (
    <div className="flex items-end gap-0.5 h-8">
      {Array.from({ length: 8 }).map((_, i) => {
        const active = i < level + 1
        const height = 4 + i * 3
        return (
          <div
            key={i}
            className="w-1.5 rounded-sm transition-all duration-300"
            style={{
              height,
              background: active
                ? `hsl(${20 - i * 8}, 100%, ${60 - i * 3}%)`
                : 'rgba(255,255,255,0.08)',
              boxShadow: active ? `0 0 6px hsl(${20 - i * 8}, 100%, 60%)` : 'none',
            }}
          />
        )
      })}
    </div>
  )
}

function GlitchText({ text, active, color }) {
  const [glitching, setGlitching] = useState(false)

  useEffect(() => {
    if (!active) return
    const interval = setInterval(() => {
      setGlitching(true)
      setTimeout(() => setGlitching(false), 120)
    }, 2000 + Math.random() * 2000)
    return () => clearInterval(interval)
  }, [active])

  return (
    <p
      className="font-display font-black leading-none relative"
      style={{
        fontSize: 'clamp(28px, 3vw, 42px)',
        color,
        textShadow: glitching
          ? `3px 0 #ff0066, -3px 0 #00ffff, 0 0 20px ${color}`
          : `0 0 30px ${color}40`,
        transform: glitching ? `translateX(${Math.random() * 4 - 2}px)` : 'none',
        transition: glitching ? 'none' : 'text-shadow 0.3s',
      }}
    >
      {text}
    </p>
  )
}

export default function AboutTimeline() {
  const scrollRef = useRef(null)
  const ref = useScrollAnimation()
  const [activeCard, setActiveCard] = useState(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 360, behavior: 'smooth' })
  }

  // Track horizontal scroll progress for the progress bar
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth
      setScrollProgress(max > 0 ? el.scrollLeft / max : 0)
    }
    el.addEventListener('scroll', onScroll)
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="py-24 bg-[#04030a] overflow-hidden">
      <div ref={ref} className="animate-on-scroll">

        {/* ── Header ── */}
        <div className="px-8 md:px-14 flex items-end justify-between mb-6 gap-8">
          <div>
            <p className="font-mono text-[#ff6a10] text-[10px] tracking-[0.5em] uppercase mb-3">
              The Night Unfolds
            </p>
            <h2
              className="font-display font-black text-white leading-none"
              style={{ fontSize: 'clamp(40px, 7vw, 96px)', lineHeight: 0.88 }}
            >
              THE<br />
              <span
                style={{
                  WebkitTextStroke: '1px rgba(255,255,255,0.15)',
                  color: 'transparent',
                }}
              >
                JOURNEY.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-end gap-4">
            <p className="font-mono text-white/20 text-[9px] tracking-[0.3em] uppercase hidden md:block max-w-[180px] text-right leading-relaxed">
              Every great venue has a story. Ours gets louder every year.
            </p>
            <div className="flex gap-3">
              {['←', '→'].map((arrow, i) => (
                <button
                  key={arrow}
                  onClick={() => scroll(i === 0 ? -1 : 1)}
                  className="w-10 h-10 border border-white/10 text-white/30 hover:border-[#ff6a10] hover:text-[#ff6a10] transition-all duration-300 font-mono text-sm flex items-center justify-center"
                >
                  {arrow}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Scroll progress bar ── */}
        <div className="px-8 md:px-14 mb-8">
          <div className="w-full h-px bg-white/5 relative">
            <div
              className="absolute top-0 left-0 h-full bg-[#ff6a10] transition-all duration-100"
              style={{ width: `${scrollProgress * 100}%` }}
            />
            {/* Glow dot on progress */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#ff6a10] -translate-x-1/2 transition-all duration-100"
              style={{
                left: `${scrollProgress * 100}%`,
                boxShadow: '0 0 8px #ff6a10, 0 0 20px rgba(255,106,16,0.4)',
              }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="font-mono text-white/20 text-[8px] tracking-widest uppercase">2012</span>
            <span className="font-mono text-white/20 text-[8px] tracking-widest uppercase">2024</span>
          </div>
        </div>

        {/* ── Cards track ── */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto pl-8 md:pl-14 pr-24 pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', gap: '2px' }}
        >
          {events.map(({ year, label, desc, energy, tag, color }, i) => {
            const style = energyStyles[energy]
            const isActive = activeCard === i
            const isLast = i === events.length - 1

            return (
              <div
                key={year}
                className="flex-shrink-0 relative"
                style={{
                  width: isLast ? '340px' : '300px',
                  // Cards get more chaotic as energy rises
                  transform: isActive
                    ? `rotate(0deg) scale(1.04)`
                    : `rotate(${style.rotate}) skewY(${style.skew})`,
                  transformOrigin: 'bottom center',
                  transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  zIndex: isActive ? 10 : energy,
                }}
                onMouseEnter={() => setActiveCard(i)}
                onMouseLeave={() => setActiveCard(null)}
              >
                {/* Card */}
                <div
                  className="relative overflow-hidden p-8 h-full min-h-[360px] flex flex-col justify-between cursor-pointer"
                  style={{
                    background: isActive
                      ? `radial-gradient(ellipse at 30% 20%, ${color}18 0%, #0a0a0a 70%)`
                      : '#0a0a0a',
                    border: `1px solid ${isActive ? color + '40' : 'rgba(255,255,255,0.05)'}`,
                    transition: 'background 0.4s, border 0.4s',
                  }}
                >
                  {/* Energy level indicator — top right */}
                  <div className="absolute top-5 right-5">
                    <EnergyBars level={energy} />
                  </div>

                  {/* Ghost big year watermark */}
                  <p
                    className="absolute -bottom-4 -right-2 font-display font-black select-none pointer-events-none"
                    style={{
                      fontSize: '90px',
                      lineHeight: 1,
                      color: isActive ? `${color}15` : 'rgba(255,255,255,0.03)',
                      transition: 'color 0.4s',
                    }}
                  >
                    {year}
                  </p>

                  {/* Top section */}
                  <div>
                    {/* Time tag — party clock vibe */}
                    <div
                      className="inline-flex items-center gap-2 px-3 py-1 mb-6"
                      style={{
                        border: `1px solid ${color}30`,
                        background: `${color}08`,
                      }}
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                          background: color,
                          boxShadow: isActive ? `0 0 6px ${color}` : 'none',
                          animation: isActive && energy >= 4 ? 'pulse 0.8s infinite' : 'none',
                        }}
                      />
                      <span
                        className="font-mono text-[8px] tracking-[0.35em] uppercase"
                        style={{ color: `${color}90` }}
                      >
                        {tag}
                      </span>
                    </div>

                    {/* Year */}
                    <p
                      className="font-mono text-[10px] tracking-[0.4em] uppercase mb-3"
                      style={{ color: `${color}70` }}
                    >
                      {year}
                    </p>

                    {/* Title with glitch on high energy */}
                    <GlitchText text={label} active={isActive && energy >= 4} color={color} />
                  </div>

                  {/* Bottom section */}
                  <div>
                    <div
                      className="w-8 h-px mb-4 transition-all duration-500"
                      style={{
                        background: color,
                        width: isActive ? '48px' : '32px',
                        boxShadow: isActive ? `0 0 8px ${color}` : 'none',
                      }}
                    />
                    <p
                      className="font-mono text-[10px] tracking-[0.15em] leading-relaxed"
                      style={{ color: isActive ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.25)' }}
                    >
                      {desc}
                    </p>
                  </div>

                  {/* Bottom glow strip — gets brighter with energy */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 transition-opacity duration-400"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
                      opacity: isActive ? 1 : energy * 0.08,
                    }}
                  />
                </div>
              </div>
            )
          })}

          {/* End cap — "the night never ends" */}
          <div className="flex-shrink-0 w-48 flex flex-col items-center justify-center gap-4 opacity-20">
            <div className="w-px h-24 bg-gradient-to-b from-white/30 to-transparent" />
            <p
              className="font-display font-black text-white"
              style={{ fontSize: '48px', writingMode: 'vertical-rl' }}
            >
              TWH
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}