import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export default function HeroSection() {
  const bgRef = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 })

  useEffect(() => {
    const el = bgRef.current
    if (!el) return
    const onScroll = () => {
      el.style.transform = `translateY(${window.scrollY * 0.2}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section className="relative h-screen overflow-hidden">

      {/* ── Background image layer ── */}
      <div ref={bgRef} className="absolute inset-0 scale-110 will-change-transform">
        {/*
          👇 REPLACE THIS with your actual venue photo:
          <img src="/images/hero.jpg" className="w-full h-full object-cover object-center" />
          
          Using a placeholder gradient that mimics a warm venue photo until then.
          Pick a photo with people, neon lights, the bar — something with life in it.
        */}
        <div
          className="w-full h-full"
          style={{
            background: `
              radial-gradient(ellipse at 30% 60%, rgba(180, 60, 0, 0.9) 0%, transparent 55%),
              radial-gradient(ellipse at 80% 30%, rgba(100, 20, 0, 0.8) 0%, transparent 50%),
              radial-gradient(ellipse at 60% 80%, rgba(255, 106, 16, 0.3) 0%, transparent 40%),
              #0f0a08
            `,
          }}
        />

        {/* Gradient overlays — darken top for nav, bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30" />

        {/* Mouse spotlight */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(500px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,106,16,0.08) 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* ── Diagonal texture ── */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.03] z-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="diag" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="40" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#diag)" />
      </svg>

      {/* ── Content — uses full height with padding to clear the navbar ── */}
      <div className="relative z-20 h-full flex flex-col justify-between pt-32 pb-10 px-8 md:px-14">

        {/* Top descriptor row */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-white/40 text-[10px] tracking-[0.35em] uppercase">
            Café & Bar
          </span>
          <span className="w-8 h-px bg-white/20" />
          <span className="font-mono text-white/40 text-[10px] tracking-[0.35em] uppercase">
            Live Music
          </span>
          <span className="w-8 h-px bg-white/20" />
          <span className="font-mono text-white/40 text-[10px] tracking-[0.35em] uppercase">
            Craft Drinks
          </span>
        </div>

        {/* Middle — the big wordmark, vertically centered in remaining space */}
        <div className="flex-1 flex items-center">
          <div>
            {/*
              Key fix: each word on its own line but with tight leading,
              left-aligned, NOT overlapping the navbar.
              The trick is using a smaller clamp so it fits within the viewport height.
            */}
            <div className="relative">
              {/* "THE" — white, smaller to create hierarchy */}
              <p
                className="font-display font-black text-white leading-none"
                style={{ fontSize: 'clamp(52px, 10vw, 140px)' }}
              >
                THE
              </p>

              {/* "WAREHOUSE" split across two lines in orange/white alternating */}
              <p
                className="font-display font-black text-[#ff6a10] leading-none"
                style={{ fontSize: 'clamp(72px, 14vw, 200px)', lineHeight: 0.88 }}
              >
                WARE
              </p>
              <p
                className="font-display font-black text-white leading-none"
                style={{ fontSize: 'clamp(72px, 14vw, 200px)', lineHeight: 0.88 }}
              >
                HOUSE
              </p>

              {/* Floating label tag — gives it a club/event poster feel */}
              <div className="absolute top-2 right-0 md:-right-24 flex flex-col items-center gap-1 hidden md:flex">
                <div className="w-px h-12 bg-white/15" />
                <p
                  className="font-mono text-white/30 text-[9px] tracking-[0.3em] uppercase"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  Colombo 02
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row — CTAs + a short tagline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">

          {/* Tagline */}
          <p className="font-mono text-white/35 text-[11px] tracking-[0.25em] uppercase max-w-xs leading-relaxed">
            A converted warehouse. <br />Rustic luxury on Vauxhall Street.
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-4">
            <Link
              to="/gallery"
              className="px-7 py-3 bg-[#ff6a10] text-white font-mono text-[10px] tracking-[0.25em] uppercase hover:bg-[#e8510a] transition-colors duration-300"
            >
              See the Vibe
            </Link>
            <a
              href="tel:0112341342"
              className="px-7 py-3 border border-white/20 text-white/60 font-mono text-[10px] tracking-[0.25em] uppercase hover:border-[#ff6a10] hover:text-[#ff6a10] transition-all duration-300"
            >
              Reserve
            </a>
          </div>
        </div>
      </div>

      {/* ── Right edge vertical label ── */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-3">
        <div className="w-px h-14 bg-white/15" />
        <p
          className="font-mono text-white/20 text-[9px] tracking-[0.4em] uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          Scroll to explore
        </p>
        <div className="w-px h-14 bg-gradient-to-b from-white/15 to-transparent" />
      </div>

      {/* ── Bottom ember glow ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to top, rgba(255,106,16,0.06) 0%, transparent 100%)',
        }}
      />
    </section>
  )
}