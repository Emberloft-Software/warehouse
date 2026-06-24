import { useState } from 'react'
import { useScrollAnimation } from '../components/useScrollAnimation'
import { X } from 'lucide-react'

// 20 gallery items — replace bg classes / src with real photos
const items = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  category: ['Atmosphere', 'Food & Drinks', 'Events', 'Venue'][i % 4],
  bg: [
    'from-[#3a1500] to-[#1a0800]',
    'from-[#1a0800] to-[#2a1200]',
    'from-[#2a1200] to-[#0a0a0a]',
    'from-[#1a0a00] to-[#2a1500]',
    'from-[#2a1500] to-[#1a0800]',
  ][i % 5],
  tall: [0, 3, 6, 9, 14, 17].includes(i),
}))

const categories = ['All', 'Atmosphere', 'Food & Drinks', 'Events', 'Venue']

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const gridRef = useScrollAnimation()

  const filtered = active === 'All' ? items : items.filter(i => i.category === active)

  return (
    <main className="pt-28 pb-24">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <p className="font-mono text-[#ff6a10] text-[11px] tracking-[0.4em] uppercase mb-4">Visual Diary</p>
        <h1 className="font-display text-6xl md:text-8xl font-black text-white leading-none mb-8">
          Moments at<br />
          <span className="text-white/20">The Warehouse</span>
        </h1>
        <p className="text-white/50 max-w-lg leading-relaxed">
          Step into our visual diary. Browse through our curated gallery showcasing vibrant evenings, eclectic decor, and the smiling faces that make up the heart and soul of our venue.
        </p>
      </section>

      {/* Filter tabs */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex flex-wrap gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 text-[11px] tracking-[0.2em] uppercase font-mono transition-all duration-200 ${
                active === cat
                  ? 'bg-[#ff6a10] text-white'
                  : 'border border-white/15 text-white/50 hover:border-white/40 hover:text-white/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div ref={gridRef} className="animate-on-scroll max-w-7xl mx-auto px-6">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightbox(item)}
              className={`break-inside-avoid bg-gradient-to-br ${item.bg} ${
                item.tall ? 'aspect-[3/4]' : 'aspect-square'
              } cursor-pointer relative overflow-hidden group img-zoom mb-3`}
            >
              {/* Replace this div with <img src="..." className="w-full h-full object-cover" /> */}
              <div className="w-full h-full flex items-end p-4">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-[#ff6a10] text-[10px] tracking-widest uppercase font-mono">{item.category}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-[#ff6a10]/0 group-hover:bg-[#ff6a10]/10 transition-colors duration-300" />
              {/* TWH watermark */}
              <div className="absolute top-3 right-3 text-white/20 text-[9px] tracking-widest font-mono">TWH</div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white/60 hover:text-white"
          >
            <X size={24} />
          </button>
          <div
            className={`bg-gradient-to-br ${lightbox.bg} w-full max-w-2xl aspect-[4/3]`}
            onClick={e => e.stopPropagation()}
          >
            {/* Replace with actual image */}
            <div className="w-full h-full flex items-center justify-center">
              <p className="text-white/20 text-sm tracking-widest uppercase font-mono">Image {lightbox.id}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
