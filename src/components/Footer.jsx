import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/5">
      {/* Top ember bar */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#ff6a10] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <p className="font-display text-2xl font-bold text-white mb-1">THE WAREHOUSE</p>
          <p className="font-mono text-[10px] tracking-[0.35em] text-[#ff6a10] mb-4">COLOMBO</p>
          <p className="text-white/50 text-sm leading-relaxed max-w-xs">
            A converted old warehouse to a rustic luxury venue respecting yesterday's architecture — with a barefoot concept.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase mb-5">Navigate</p>
          <ul className="space-y-3">
            {[
              { label: 'Home', to: '/' },
              { label: 'About', to: '/about' },
              { label: 'Gallery', to: '/gallery' },
              { label: 'Testimonials', to: '/testimonials' },
              { label: 'Contact', to: '/contact' },
            ].map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="text-white/60 hover:text-[#ff6a10] text-sm transition-colors duration-200">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase mb-5">Find Us</p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-white/60 text-sm">
              <MapPin size={14} className="text-[#ff6a10] mt-0.5 shrink-0" />
              279 Vauxhall St, Colombo 00200
            </li>
            <li className="flex items-center gap-3 text-white/60 text-sm">
              <Phone size={14} className="text-[#ff6a10] shrink-0" />
              0112 341 342
            </li>
            <li className="flex items-start gap-3 text-white/60 text-sm">
              <Mail size={14} className="text-[#ff6a10] mt-0.5 shrink-0" />
              <span>
                thewarehousecolombo@gmail.com<br />
                info@thewarehouse10.com
              </span>
            </li>
            <li className="flex items-center gap-3 text-white/60 text-sm">
              <Clock size={14} className="text-[#ff6a10] shrink-0" />
              11:00 AM – 11:00 PM
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-6 px-6 flex flex-col md:flex-row items-center justify-between gap-3 max-w-7xl mx-auto">
        <p className="text-white/25 text-xs tracking-widest">
          © 2026 The Warehouse Colombo. All rights reserved.
        </p>
        <p className="text-white/20 text-xs">
          Crafted by <span className="text-[#ff6a10]">Emberloft</span>
        </p>
      </div>
    </footer>
  )
}
