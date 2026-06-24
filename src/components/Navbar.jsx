import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from "../assets/logo.jpg";

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact Us', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        {/* Top micro-bar — hidden on scroll */}
        <div
          className={`border-b border-white/5 transition-all duration-500 overflow-hidden ${
            scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
          }`}
        >
          <div className="max-w-7xl mx-auto px-8 md:px-14 flex items-center justify-between py-2">
            <p className="font-mono text-white/25 text-[9px] tracking-[0.4em] uppercase">
              279 Vauxhall St · Colombo 02
            </p>
            <p className="font-mono text-white/25 text-[9px] tracking-[0.4em] uppercase">
              Open Daily · 11AM – 11PM
            </p>
          </div>
        </div>

        {/* Main nav row */}
        <div className="max-w-7xl mx-auto px-8 md:px-14 flex items-center justify-between py-5">

          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none group">
            {/* <span
              className="font-display font-black text-white tracking-tight"
              style={{ fontSize: 'clamp(18px, 2vw, 22px)' }}
            >
              THE WAREHOUSE
            </span>
            <span className="font-mono text-[#ff6a10] text-[9px] tracking-[0.45em] uppercase mt-0.5">
              Colombo
            </span> */}
            <img src={Logo} alt="The Warehouse Logo" className="w-24 h-auto" />
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map(({ label, to }) => {
              const active = location.pathname === to
              return (
                <li key={to}>
                  <Link
                    to={to}
                    className={`relative font-mono text-[10px] tracking-[0.3em] uppercase transition-colors duration-200 group ${
                      active ? 'text-[#ff6a10]' : 'text-white/40 hover:text-white'
                    }`}
                  >
                    {label}
                    {/* Active dot instead of underline */}
                    {active && (
                      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#ff6a10]" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-6">
            {/* Pulsing open indicator */}
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff6a10] animate-pulse" />
              <span className="font-mono text-white/30 text-[9px] tracking-[0.3em] uppercase">Open</span>
            </div>

            <a
              href="tel:0112341342"
              className="font-mono text-[10px] tracking-[0.25em] uppercase px-5 py-2.5 border border-white/15 text-white/60 hover:border-[#ff6a10] hover:text-[#ff6a10] transition-all duration-300"
            >
              Reserve
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white/60 hover:text-white transition-colors p-1"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Diagonal lines texture (matches hero) */}
        <div className="absolute inset-0 bg-[#0a0a0a]">
          <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="diag-mob" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                <line x1="0" y1="0" x2="0" y2="40" stroke="white" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diag-mob)" />
          </svg>
          {/* ember glow */}
          <div
            className="absolute bottom-0 left-0 w-full h-64 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at bottom left, rgba(255,106,16,0.12) 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative z-10 flex flex-col h-full px-10 py-12 justify-between">
          {/* Close button top right */}
          <div className="flex justify-end">
            <button onClick={() => setOpen(false)} className="text-white/40 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Links — large, left-aligned, stacked like a poster */}
          <nav className="flex flex-col gap-2">
            {navLinks.map(({ label, to }, i) => {
              const active = location.pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  className={`font-display font-black leading-none transition-colors duration-200 ${
                    active ? 'text-[#ff6a10]' : 'text-white/20 hover:text-white'
                  }`}
                  style={{ fontSize: 'clamp(44px, 12vw, 72px)' }}
                >
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Bottom info */}
          <div className="flex flex-col gap-4">
            <div className="w-12 h-px bg-[#ff6a10]" />
            <a
              href="tel:0112341342"
              className="font-mono text-[#ff6a10] text-[11px] tracking-[0.3em] uppercase"
            >
              0112 341 342
            </a>
            <p className="font-mono text-white/20 text-[10px] tracking-[0.3em] uppercase">
              279 Vauxhall St · Colombo 02
            </p>
          </div>
        </div>
      </div>
    </>
  )
}