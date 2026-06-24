import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../useScrollAnimation'

// 👇 Drop your food images here — add or remove as needed
import food1 from '../../assets/food-1.png'
import food2 from '../../assets/food-2.png'
import food3 from '../../assets/food-3.png'
import food4 from '../../assets/food-4.png'

const photos = [food1, food2, food3, food4]

export default function FoodSection() {
  const ref = useScrollAnimation()

  return (
    <section className="py-28 px-8 md:px-14 max-w-[1600px] mx-auto">
      <div ref={ref} className="animate-on-scroll grid md:grid-cols-2 gap-16 items-center">

        {/* Text */}
        <div className="order-2 md:order-1">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-[#ff6a10] text-[10px] tracking-[0.4em] uppercase">Fine Food & Drink</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>

          <h2
            className="font-display font-black text-white leading-none mb-8"
            style={{ fontSize: 'clamp(48px, 6vw, 88px)', lineHeight: 0.9 }}
          >
            SURPRISE<br />
            YOUR<br />
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}
            >
              PLATE.
            </span>
          </h2>

          <p className="font-mono text-white/40 text-[11px] tracking-[0.2em] leading-relaxed mb-4 max-w-sm">
            From hearty meat-packed delights to light vegetarian options — every dish promises an explosion of flavours.
          </p>
          <p className="font-mono text-white/40 text-[11px] tracking-[0.2em] leading-relaxed mb-10 max-w-sm">
            Signature grilled platters, freshly battered fish & chips, cuttlefish kottu — each dish prepared for a memorable experience.
          </p>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-4"
          >
            <span className="w-10 h-10 border border-[#ff6a10] flex items-center justify-center group-hover:bg-[#ff6a10] transition-colors duration-300">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 6h10M7 2l4 4-4 4" stroke="#ff6a10" strokeWidth="1.2" className="group-hover:stroke-white transition-colors" />
              </svg>
            </span>
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/50 group-hover:text-white transition-colors duration-300">
              Make a Reservation
            </span>
          </Link>
        </div>

        {/* Photo grid */}
        <div className="order-1 md:order-2 grid grid-cols-2 gap-2">
          {photos.map((src, i) => (
            <div
              key={i}
              className={`overflow-hidden ${i === 1 ? 'mt-8' : ''} ${i === 3 ? '-mt-8' : ''}`}
            >
              <img
                src={src}
                alt={`Food photo ${i + 1}`}
                className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}