import { useEffect, useRef, useState } from 'react'

export default function CTABanner() {
  const sectionRef = useRef(null)
  const cursorRef = useRef(null)
  const trailRef = useRef([])
  const mousePos = useRef({ x: -999, y: -999 })
  const currentPos = useRef({ x: -999, y: -999 })
  const animFrame = useRef(null)
  const [isInside, setIsInside] = useState(false)
  const [ripples, setRipples] = useState([])
  const [pos, setPos] = useState({ x: -999, y: -999 })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const onMove = (e) => {
      const rect = section.getBoundingClientRect()
      mousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    const animate = () => {
      const cur = currentPos.current
      const target = mousePos.current
      cur.x += (target.x - cur.x) * 0.1
      cur.y += (target.y - cur.y) * 0.1

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${cur.x}px, ${cur.y}px) translate(-50%, -50%)`
      }

      trailRef.current.forEach((dot, i) => {
        if (!dot) return
        const lag = (i + 1) * 0.07
        const tx = parseFloat(dot.dataset.x || cur.x)
        const ty = parseFloat(dot.dataset.y || cur.y)
        const nx = tx + (cur.x - tx) * Math.max(0.01, 0.1 - lag)
        const ny = ty + (cur.y - ty) * Math.max(0.01, 0.1 - lag)
        dot.dataset.x = nx
        dot.dataset.y = ny
        dot.style.transform = `translate(${nx}px, ${ny}px) translate(-50%, -50%)`
      })

      setPos({ x: Math.round(cur.x), y: Math.round(cur.y) })
      animFrame.current = requestAnimationFrame(animate)
    }

    section.addEventListener('mousemove', onMove)
    animFrame.current = requestAnimationFrame(animate)
    return () => {
      section.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(animFrame.current)
    }
  }, [])

  const handleClick = (e) => {
    const rect = sectionRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()
    setRipples(r => [...r, { x, y, id }])
    setTimeout(() => setRipples(r => r.filter(rip => rip.id !== id)), 1200)
  }

  const RADIUS = 140

  const maskStyle = isInside
    ? `radial-gradient(circle ${RADIUS}px at ${pos.x}px ${pos.y}px, black 0%, black 55%, transparent 100%)`
    : 'radial-gradient(circle 0px at -999px -999px, black 0%, transparent 100%)'

  return (
    <section
      ref={sectionRef}
      onClick={handleClick}
      onMouseEnter={() => setIsInside(true)}
      onMouseLeave={() => setIsInside(false)}
      className="relative overflow-hidden select-none"
      style={{
        minHeight: '88vh',
        cursor: 'none',
        background: '#04030a',
      }}
    >
      {/* ── Diagonal texture ── */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]">
        <defs>
          <pattern id="diag-uv" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="40" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#diag-uv)" />
      </svg>

      {/* ── Ambient purple tint ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(80,0,160,0.08) 0%, transparent 70%)' }}
      />

      {/* ══════════════════════════════════════
          BASE LAYER — almost invisible
          ══════════════════════════════════════ */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center gap-6 pointer-events-none">

        <p
          className="font-mono text-[10px] tracking-[0.5em] uppercase"
          style={{ color: 'rgba(255,255,255,0.04)' }}
        >
          Join Us Tonight
        </p>

        <h2
          className="font-display font-black leading-none"
          style={{
            fontSize: 'clamp(60px, 12vw, 180px)',
            lineHeight: 0.88,
            color: 'rgba(255,255,255,0.04)',
          }}
        >
          SEE YOU<br />TONIGHT
        </h2>

        <p
          className="font-mono text-[11px] tracking-[0.3em] uppercase"
          style={{ color: 'rgba(255,255,255,0.04)' }}
        >
          Open Daily · 11:00 AM — 11:00 PM
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <div
            className="px-10 py-4 font-mono text-[11px] tracking-[0.3em] uppercase"
            style={{ border: '1px solid rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.04)' }}
          >
            0112 341 342
          </div>
          <div
            className="px-10 py-4 font-mono text-[11px] tracking-[0.3em] uppercase"
            style={{ border: '1px solid rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.04)' }}
          >
            Get Directions
          </div>
        </div>

        {/* 👇 Only thing fully visible — pulses to bait the user */}
        <p
          className="font-mono text-[11px] tracking-[0.5em] uppercase mt-4"
          style={{
            color: '#c77dff',
            textShadow: '0 0 10px #c77dff, 0 0 30px #9d4edd, 0 0 60px rgba(157,78,221,0.5)',
            animation: 'uvPulse 2.5s ease-in-out infinite',
          }}
        >
          ✦ shine the light ✦
        </p>
      </div>

      {/* ══════════════════════════════════════
          UV REVEALED LAYER — masked by torch
          ══════════════════════════════════════ */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center gap-6 pointer-events-none"
        style={{
          WebkitMaskImage: maskStyle,
          maskImage: maskStyle,
        }}
      >
        {/* UV background wash */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(100,0,200,0.25) 0%, rgba(60,0,120,0.15) 60%, transparent 100%)',
          }}
        />

        <p
          className="font-mono text-[10px] tracking-[0.5em] uppercase relative z-10"
          style={{
            color: '#c77dff',
            textShadow: '0 0 20px #c77dff, 0 0 40px #9d4edd',
          }}
        >
          Join Us Tonight
        </p>

        <h2
          className="font-display font-black leading-none relative z-10"
          style={{
            fontSize: 'clamp(60px, 12vw, 180px)',
            lineHeight: 0.88,
          }}
        >
          <span
            style={{
              display: 'block',
              color: '#ffffff',
              textShadow: '0 0 30px rgba(255,255,255,0.9), 0 0 60px rgba(180,100,255,0.6), 0 0 100px rgba(140,60,255,0.4)',
            }}
          >
            SEE YOU
          </span>
          <span
            style={{
              display: 'block',
              color: '#ff6a10',
              textShadow: '0 0 30px #ff6a10, 0 0 60px rgba(255,106,16,0.8), 0 0 100px rgba(255,60,0,0.5)',
            }}
          >
            TONIGHT
          </span>
        </h2>

        <p
          className="font-mono text-[11px] tracking-[0.3em] uppercase relative z-10"
          style={{
            color: '#c77dff',
            textShadow: '0 0 15px #c77dff, 0 0 30px #9d4edd',
          }}
        >
          Open Daily · 11:00 AM — 11:00 PM
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-2 relative z-10">
          <a
            href="tel:0112341342"
            className="px-10 py-4 font-mono text-[11px] tracking-[0.3em] uppercase pointer-events-auto"
            style={{
              border: '1px solid #ff6a10',
              color: '#ff6a10',
              textShadow: '0 0 15px #ff6a10, 0 0 30px rgba(255,106,16,0.6)',
              boxShadow: '0 0 20px rgba(255,106,16,0.2), inset 0 0 20px rgba(255,106,16,0.05)',
            }}
          >
            0112 341 342
          </a>
          <a
            href="https://maps.google.com/?q=279+Vauxhall+St+Colombo"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 font-mono text-[11px] tracking-[0.3em] uppercase pointer-events-auto"
            style={{
              border: '1px solid rgba(199,125,255,0.5)',
              color: '#c77dff',
              textShadow: '0 0 15px #c77dff',
              boxShadow: '0 0 20px rgba(157,78,221,0.15)',
            }}
          >
            Get Directions
          </a>
        </div>

        <p
          className="font-mono text-[11px] tracking-[0.5em] uppercase mt-4 relative z-10"
          style={{
            color: '#c77dff',
            textShadow: '0 0 10px #c77dff, 0 0 30px #9d4edd, 0 0 60px rgba(157,78,221,0.5)',
            animation: 'uvPulse 2.5s ease-in-out infinite',
          }}
        >
          ✦ shine the light ✦
        </p>
      </div>

      {/* ── Click ripples ── */}
      {ripples.map(({ x, y, id }) => (
        <div
          key={id}
          className="absolute pointer-events-none rounded-full"
          style={{
            left: x,
            top: y,
            width: 0,
            height: 0,
            border: '2px solid #c77dff',
            boxShadow: '0 0 12px #c77dff, inset 0 0 12px rgba(199,125,255,0.2)',
            transform: 'translate(-50%, -50%)',
            animation: 'uvRipple 1.2s ease-out forwards',
          }}
        />
      ))}

      {/* ── UV torch cursor ── */}
      <div
        ref={cursorRef}
        className="absolute top-0 left-0 pointer-events-none z-50"
        style={{ opacity: isInside ? 1 : 0, transition: 'opacity 0.3s' }}
      >
        <div
          className="rounded-full absolute"
          style={{
            width: RADIUS * 2,
            height: RADIUS * 2,
            top: -RADIUS,
            left: -RADIUS,
            background: 'radial-gradient(circle, rgba(140,60,255,0.06) 0%, transparent 70%)',
            boxShadow: '0 0 40px 20px rgba(140,60,255,0.04)',
          }}
        />
        <div
          className="rounded-full absolute"
          style={{
            width: 28,
            height: 28,
            top: -14,
            left: -14,
            background: 'radial-gradient(circle, rgba(180,120,255,0.9) 0%, rgba(140,60,255,0.4) 50%, transparent 100%)',
            boxShadow: '0 0 20px 8px rgba(160,80,255,0.5), 0 0 40px 16px rgba(120,40,255,0.25)',
          }}
        />
        <div
          className="rounded-full absolute"
          style={{
            width: 6,
            height: 6,
            top: -3,
            left: -3,
            background: 'white',
            boxShadow: '0 0 8px 4px rgba(220,180,255,0.9)',
          }}
        />
      </div>

      {/* ── Trailing UV dots ── */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          ref={el => trailRef.current[i] = el}
          className="absolute top-0 left-0 pointer-events-none z-40 rounded-full"
          style={{
            width: Math.max(3, 10 - i),
            height: Math.max(3, 10 - i),
            marginTop: -(Math.max(3, 10 - i) / 2),
            marginLeft: -(Math.max(3, 10 - i) / 2),
            background: `rgba(160, 80, 255, ${0.5 - i * 0.05})`,
            boxShadow: `0 0 ${10 - i}px rgba(140,60,255,0.6)`,
            opacity: isInside ? 1 - i * 0.1 : 0,
            transition: 'opacity 0.3s',
          }}
        />
      ))}

      <style>{`
        @keyframes uvRipple {
          0%   { width: 0;     height: 0;     opacity: 0.9; }
          100% { width: 500px; height: 500px; opacity: 0;   }
        }
        @keyframes uvPulse {
          0%, 100% { opacity: 1;   text-shadow: 0 0 10px #c77dff, 0 0 30px #9d4edd, 0 0 60px rgba(157,78,221,0.5); }
          50%       { opacity: 0.4; text-shadow: 0 0 6px #c77dff, 0 0 15px #9d4edd; }
        }
      `}</style>
    </section>
  )
}