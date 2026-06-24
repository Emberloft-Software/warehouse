import { useEffect, useRef, useState } from 'react'

/*
  Layered parallax scene — inspired by Paradiso Barcelona's depth effect.
  Instead of a floating island, we use The Warehouse's industrial identity:
  a "night at the warehouse" layered scene with depth.

  Each layer moves at a different rate on scroll creating a 3D parallax.

  HOW TO USE WITH REAL PHOTOS:
  Replace each layer's <div> background with an <img> that has a transparent PNG.
  Ideal layer stack:
    Layer 1 (slowest) — venue exterior / sky bg
    Layer 2           — neon signs / back wall elements (PNG cutout)
    Layer 3           — bar counter / middle elements (PNG cutout)
    Layer 4 (fastest) — foreground crowd / bottles (PNG cutout)
  
  The text sits between layers 2 and 3 for the "in-world" feel Paradiso uses.
*/

const layers = [
  { speed: 0.08, zIndex: 1,  content: 'bg' },
  { speed: 0.15, zIndex: 2,  content: 'back' },
  { speed: 0.25, zIndex: 4,  content: 'text' },  // text lives here
  { speed: 0.35, zIndex: 5,  content: 'mid' },
  { speed: 0.5,  zIndex: 6,  content: 'fore' },
]

export default function ParallaxScene() {
  const sectionRef = useRef(null)
  const [offsets, setOffsets] = useState(layers.map(() => 0))

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const progress = -rect.top // pixels scrolled past section top

      setOffsets(layers.map(l => progress * l.speed))
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ height: '100vh' }}
    >
      {/* ── LAYER 0: Background — sky/venue bg ── */}
      <div
        className="absolute inset-0 w-full"
        style={{
          zIndex: 1,
          transform: `translateY(${offsets[0]}px)`,
          willChange: 'transform',
        }}
      >
        {/*
          Replace with your venue exterior photo — night shot, warm lights.
          <img src="/images/scene-bg.jpg" className="w-full h-full object-cover" />
        */}
        <div
          className="w-full h-full"
          style={{
            background: `
              radial-gradient(ellipse at 50% 0%, rgba(255,106,16,0.15) 0%, transparent 60%),
              radial-gradient(ellipse at 20% 80%, rgba(150,40,0,0.4) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 60%, rgba(80,20,0,0.5) 0%, transparent 50%),
              #0d0806
            `,
            minHeight: '120vh',
          }}
        />
        {/* Subtle star-like particles for atmosphere */}
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              top: `${Math.random() * 60}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.3 + 0.1,
            }}
          />
        ))}
      </div>

      {/* ── LAYER 1: Back — neon arch / back wall ── */}
      <div
        className="absolute inset-x-0 bottom-0 flex items-end justify-center"
        style={{
          zIndex: 2,
          transform: `translateY(${offsets[1]}px)`,
          willChange: 'transform',
          height: '120%',
        }}
      >
        {/*
          Replace with a PNG cutout of neon signs / back wall of venue.
          <img src="/images/scene-back.png" className="w-full object-bottom object-cover" />
        */}

        {/* Placeholder: Neon arch shape */}
        <svg
          viewBox="0 0 1400 600"
          className="w-full"
          style={{ marginBottom: '-2px' }}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer glow arch */}
          <ellipse cx="700" cy="580" rx="580" ry="420" fill="none" stroke="rgba(255,106,16,0.08)" strokeWidth="80" />
          <ellipse cx="700" cy="580" rx="580" ry="420" fill="none" stroke="rgba(255,106,16,0.12)" strokeWidth="40" />
          <ellipse cx="700" cy="580" rx="580" ry="420" fill="none" stroke="rgba(255,106,16,0.2)" strokeWidth="2" />

          {/* Inner building silhouette */}
          <rect x="480" y="200" width="440" height="380" rx="4" fill="rgba(0,0,0,0.6)" />
          <rect x="560" y="240" width="120" height="160" rx="2" fill="rgba(255,106,16,0.05)" />
          <rect x="720" y="240" width="120" height="160" rx="2" fill="rgba(255,106,16,0.05)" />

          {/* Neon sign text on building */}
          <text x="700" y="460" textAnchor="middle" fontFamily="serif" fontSize="28" fill="rgba(255,106,16,0.7)" letterSpacing="8">
            THE WAREHOUSE
          </text>
          <text x="700" y="492" textAnchor="middle" fontFamily="monospace" fontSize="11" fill="rgba(255,255,255,0.2)" letterSpacing="6">
            CAFÉ & BAR
          </text>

          {/* Ground glow */}
          <ellipse cx="700" cy="590" rx="400" ry="30" fill="rgba(255,106,16,0.06)" />
        </svg>
      </div>

      {/* ── LAYER 2: The main text — sits IN the scene ── */}
      <div
        className="absolute inset-x-0 flex flex-col items-center justify-center"
        style={{
          zIndex: 4,
          top: '15%',
          transform: `translateY(${offsets[2]}px)`,
          willChange: 'transform',
        }}
      >
        {/* Small ribbon label above — nod to Paradiso's "Welcome To" banner */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-px bg-[#ff6a10]/40" />
          <p className="font-mono text-[#ff6a10]/70 text-[10px] tracking-[0.5em] uppercase">
            Welcome to
          </p>
          <div className="w-12 h-px bg-[#ff6a10]/40" />
        </div>

        {/* The main name — massive, centered, in-world */}
        <h2
          className="font-display font-black text-white text-center leading-none select-none"
          style={{
            fontSize: 'clamp(80px, 15vw, 220px)',
            lineHeight: 0.88,
            textShadow: '0 0 120px rgba(255,106,16,0.3), 0 0 40px rgba(255,106,16,0.15)',
          }}
        >
          THE<br />
          <span
            style={{
              WebkitTextStroke: '2px rgba(255,255,255,0.15)',
              color: 'transparent',
            }}
          >
            WARE
          </span>
          <span className="text-white">HOUSE</span>
        </h2>

        <p className="font-mono text-white/25 text-[11px] tracking-[0.5em] uppercase mt-6">
          Vauxhall St · Colombo 02
        </p>
      </div>

      {/* ── LAYER 3: Mid — bar counter / bottles silhouette ── */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          zIndex: 5,
          transform: `translateY(${offsets[3]}px)`,
          willChange: 'transform',
        }}
      >
        {/*
          Replace with a PNG cutout of bar counter, bottles, cocktail glasses.
          <img src="/images/scene-mid.png" className="w-full object-bottom" />
        */}

        {/* Placeholder: bar counter silhouette */}
        <svg viewBox="0 0 1400 220" className="w-full" xmlns="http://www.w3.org/2000/svg">
          {/* Counter top */}
          <rect x="0" y="140" width="1400" height="80" fill="#080503" />
          <rect x="0" y="136" width="1400" height="6" fill="rgba(255,106,16,0.15)" />

          {/* Bottles */}
          {[160, 280, 420, 560, 700, 840, 980, 1120, 1240].map((x, i) => (
            <g key={i}>
              <rect
                x={x}
                y={60 + (i % 3) * 15}
                width={i % 2 === 0 ? 22 : 16}
                height={80 - (i % 3) * 15}
                rx="3"
                fill={`rgba(${i % 2 === 0 ? '255,106,16' : '255,255,255'},${0.06 + (i % 3) * 0.03})`}
              />
              {/* Bottle neck */}
              <rect
                x={x + (i % 2 === 0 ? 7 : 5)}
                y={40 + (i % 3) * 15}
                width={i % 2 === 0 ? 8 : 6}
                height={22}
                rx="2"
                fill={`rgba(${i % 2 === 0 ? '255,106,16' : '255,255,255'},${0.08 + (i % 3) * 0.02})`}
              />
            </g>
          ))}

          {/* Glasses */}
          {[200, 480, 760, 1040, 1300].map((x, i) => (
            <g key={i}>
              <polygon
                points={`${x},140 ${x + 30},140 ${x + 22},95 ${x + 8},95`}
                fill="rgba(255,255,255,0.04)"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <line x1={x + 15} y1="95" x2={x + 15} y2="80" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <ellipse cx={x + 15} cy="80" rx="8" ry="3" fill="rgba(255,106,16,0.1)" />
            </g>
          ))}

          {/* Counter glow */}
          <rect x="0" y="136" width="1400" height="1" fill="rgba(255,106,16,0.4)" />
        </svg>
      </div>

      {/* ── LAYER 4: Foreground — crowd / closest elements ── */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          zIndex: 6,
          transform: `translateY(${offsets[4]}px)`,
          willChange: 'transform',
        }}
      >
        {/*
          Replace with a PNG cutout of foreground crowd silhouettes or plants/decor.
          <img src="/images/scene-fore.png" className="w-full object-bottom" />
        */}

        {/* Placeholder: crowd silhouette */}
        <svg viewBox="0 0 1400 180" className="w-full" xmlns="http://www.w3.org/2000/svg">
          {[
            { x: 50,   h: 120, w: 55 },
            { x: 130,  h: 150, w: 50 },
            { x: 200,  h: 110, w: 60 },
            { x: 300,  h: 140, w: 52 },
            { x: 380,  h: 125, w: 48 },
            { x: 460,  h: 155, w: 55 },
            { x: 560,  h: 115, w: 58 },
            { x: 660,  h: 145, w: 50 },
            { x: 760,  h: 130, w: 54 },
            { x: 860,  h: 150, w: 52 },
            { x: 960,  h: 118, w: 56 },
            { x: 1060, h: 140, w: 50 },
            { x: 1160, h: 128, w: 55 },
            { x: 1260, h: 145, w: 52 },
            { x: 1340, h: 115, w: 48 },
          ].map(({ x, h, w }, i) => (
            <g key={i}>
              {/* Body */}
              <rect x={x} y={180 - h} width={w} height={h} rx="4" fill="rgba(5,3,2,0.95)" />
              {/* Head */}
              <circle cx={x + w / 2} cy={180 - h - 18} r={16} fill="rgba(5,3,2,0.95)" />
              {/* Raised arm on some */}
              {i % 3 === 0 && (
                <line
                  x1={x + w - 5} y1={180 - h + 20}
                  x2={x + w + 25} y2={180 - h - 15}
                  stroke="rgba(5,3,2,0.95)" strokeWidth="12" strokeLinecap="round"
                />
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-10 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
    </section>
  )
}