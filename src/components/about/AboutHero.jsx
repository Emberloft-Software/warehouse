import { useEffect, useRef } from 'react'

export default function AboutHero() {
  const bgRef = useRef(null)

  useEffect(() => {
    const el = bgRef.current
    if (!el) return
    const onScroll = () => {
      el.style.transform = `translateY(${window.scrollY * 0.2}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="relative h-[100vh] overflow-hidden flex flex-col justify-end pb-16 px-8 md:px-14">
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 scale-110 will-change-transform">
        {/* 👇 Replace with: <img src="/images/about-hero.jpg" className="w-full h-full object-cover" /> */}
        <div
          className="w-full h-full"
          style={{
            background: `
              radial-gradient(ellipse at 30% 50%, rgba(180,60,0,0.6) 0%, transparent 55%),
              radial-gradient(ellipse at 80% 30%, rgba(80,20,0,0.8) 0%, transparent 50%),
              #0d0806
            `,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/80" />
      </div>

      {/* Diagonal texture */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.03] z-10">
        <defs>
          <pattern id="diag-about" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="40" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#diag-about)" />
      </svg>

      {/* Content */}
      <div className="relative z-20">
        <p className="font-mono text-[#ff6a10] text-[10px] tracking-[0.5em] uppercase mb-4">
          Our Story
        </p>
        <h1
          className="font-display font-black text-white leading-none"
          style={{ fontSize: 'clamp(60px, 12vw, 160px)', lineHeight: 0.88 }}
        >
          ABOUT<br />
          <span
            style={{
              WebkitTextStroke: '1px rgba(255,255,255,0.2)',
              color: 'transparent',
            }}
          >
            THE WARE
          </span>
          <span className="text-white">HOUSE</span>
        </h1>
      </div>

      {/* Right vertical label */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-3">
        <div className="w-px h-14 bg-white/15" />
        <p
          className="font-mono text-white/20 text-[9px] tracking-[0.4em] uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          Colombo 02
        </p>
        <div className="w-px h-14 bg-gradient-to-b from-white/15 to-transparent" />
      </div>
    </section>
  )
}