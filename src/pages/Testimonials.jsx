import { useState } from 'react'
import { useScrollAnimation } from '../components/useScrollAnimation'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

const reviews = [
  {
    name: 'Chalinda Hettiarachchi Gamage',
    rating: 5,
    text: 'It is a great place to spend time with friends and friendly staff, even help out to select the best food item from the menu. Great environment, a live band is also there.',
  },
  {
    name: 'Amara Silva',
    rating: 5,
    text: 'The atmosphere is absolutely stunning. The exposed brick, the lighting, the music — everything comes together perfectly. The cuttlefish kottu is a must-try.',
  },
  {
    name: 'Rohan Fernando',
    rating: 4,
    text: 'A gem in Colombo 02. The converted warehouse aesthetic is done so well — rustic but luxurious at the same time. Great cocktails and excellent service.',
  },
  {
    name: 'Priya Jayawardena',
    rating: 5,
    text: 'Came for a birthday dinner and it exceeded all expectations. The live band was phenomenal and the food was incredible. Will definitely be back.',
  },
  {
    name: 'Kasun Perera',
    rating: 5,
    text: 'Best vibes in Colombo. The warehouse architecture, the neon signs, the music — it all feels very authentic. Staff were super warm and helpful.',
  },
  {
    name: 'Dilki Rathnayake',
    rating: 4,
    text: 'Loved the outdoor seating area — fairy lights, fresh air, great food. The grilled platters are amazing. Perfect for a relaxed evening with friends.',
  },
]

function Stars({ n }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={12} className={i < n ? 'text-[#ff6a10] fill-[#ff6a10]' : 'text-white/20'} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const gridRef = useScrollAnimation()
  const heroRef = useScrollAnimation()

  const prev = () => setCurrent(c => (c - 1 + reviews.length) % reviews.length)
  const next = () => setCurrent(c => (c + 1) % reviews.length)
  const r = reviews[current]

  return (
    <main className="pt-28 pb-24">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <p className="font-mono text-[#ff6a10] text-[11px] tracking-[0.4em] uppercase mb-4">Guest Reviews</p>
        <h1 className="font-display text-6xl md:text-8xl font-black text-white leading-none">
          From Our<br />
          <span className="text-white/20">Guests to You</span>
        </h1>
      </section>

      {/* Featured review carousel */}
      <section className="bg-[#111111] py-20 mb-20">
        <div ref={heroRef} className="animate-on-scroll max-w-3xl mx-auto px-6 text-center">
          <Stars n={r.rating} />
          <blockquote className="font-display text-2xl md:text-3xl text-white mt-8 mb-6 leading-relaxed italic">
            "{r.text}"
          </blockquote>
          <p className="font-mono text-[#ff6a10] text-[11px] tracking-[0.3em] uppercase">{r.name}</p>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button onClick={prev} className="w-10 h-10 border border-white/15 flex items-center justify-center hover:border-[#ff6a10] hover:text-[#ff6a10] text-white/50 transition-colors">
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === current ? 'bg-[#ff6a10] w-6' : 'bg-white/25'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 border border-white/15 flex items-center justify-center hover:border-[#ff6a10] hover:text-[#ff6a10] text-white/50 transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* All reviews grid */}
      <section className="max-w-7xl mx-auto px-6">
        <p className="font-mono text-white/30 text-[11px] tracking-[0.3em] uppercase mb-10">All Reviews</p>
        <div ref={gridRef} className="animate-on-scroll grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((rev, i) => (
            <div
              key={i}
              className="border border-white/8 p-7 hover:border-[#ff6a10]/30 transition-colors duration-300 group"
            >
              <Stars n={rev.rating} />
              <p className="text-white/60 text-sm leading-relaxed mt-4 mb-6 group-hover:text-white/70 transition-colors">
                "{rev.text}"
              </p>
              <p className="font-mono text-[#ff6a10] text-[10px] tracking-widest uppercase">{rev.name}</p>
            </div>
          ))}
        </div>

        {/* Google review link */}
        <div className="mt-16 text-center">
          <p className="text-white/30 text-sm mb-4">511+ reviews on Google · 4.3 stars</p>
          <a
            href="https://maps.google.com/?q=The+Warehouse+Colombo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 border border-white/20 text-white/60 text-[12px] tracking-[0.2em] uppercase hover:border-[#ff6a10] hover:text-[#ff6a10] transition-all duration-300"
          >
            View on Google Maps
          </a>
        </div>
      </section>
    </main>
  )
}
