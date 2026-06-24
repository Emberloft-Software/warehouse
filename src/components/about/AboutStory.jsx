import { useScrollAnimation } from '../useScrollAnimation'

// 👇 Replace with your actual image
// import storyImg from '../../assets/about-story.jpg'

export default function AboutStory() {
  const ref = useScrollAnimation()

  return (
    <section className="py-24 bg-[#0d0d0d]">
      <div ref={ref} className="animate-on-scroll max-w-[1600px] mx-auto px-8 md:px-14 grid md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden group">
          {/* 👇 Swap div for: <img src={storyImg} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /> */}
          <div
            className="w-full h-full"
            style={{ background: 'radial-gradient(ellipse at 40% 50%, rgba(180,60,0,0.4) 0%, #111 70%)' }}
          />

          {/* Floating label — like a polaroid caption */}
          <div className="absolute bottom-6 left-6 bg-[#0a0a0a]/90 backdrop-blur-sm px-5 py-3 border-l-2 border-[#ff6a10]">
            <p className="font-mono text-white text-[10px] tracking-[0.3em] uppercase">279 Vauxhall St</p>
            <p className="font-mono text-white/40 text-[9px] tracking-[0.25em] uppercase">Colombo 02</p>
          </div>

          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#ff6a10]/30" />
        </div>

        {/* Text */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[#ff6a10] text-[10px] tracking-[0.4em] uppercase">The Origin</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>

          <h2
            className="font-display font-black text-white leading-none mb-8"
            style={{ fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 0.9 }}
          >
            A PLACE WITH<br />
            <span className="text-[#ff6a10]">CHARACTER.</span>
          </h2>

          <div className="space-y-5">
            {[
              'The Warehouse began as exactly that — a working warehouse on Vauxhall Street in the heart of Colombo 02. Its transformation into one of the city\'s most beloved café and bars was guided by one principle: let the space speak for itself.',
              'We preserved the weathered brick walls, the soaring ceilings, and the raw industrial feel that made the original building special. What we added was warmth — through lighting, music, food, and people.',
              'Today, The Warehouse is a gathering place for Colombo\'s creative community, food lovers, music fans, and anyone who appreciates a space that has genuine soul.',
            ].map((text, i) => (
              <p key={i} className="font-mono text-white/40 text-[11px] tracking-[0.15em] leading-relaxed">
                {text}
              </p>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}