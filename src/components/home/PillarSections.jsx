import { Sun, Utensils, Wine, Music } from 'lucide-react'
import { useScrollAnimation } from '../useScrollAnimation'

const pillars = [
  { icon: Sun,      label: 'Lunch',      desc: 'Midday feasts in a sun-lit courtyard' },
  { icon: Utensils, label: 'Dinner',     desc: 'Evening dining with a rustic soul' },
  { icon: Wine,     label: 'Drinks',     desc: 'Craft cocktails and premium spirits' },
  { icon: Music,    label: 'Live Music', desc: 'Soulful bands every weekend' },
]

export default function PillarsSection() {
  const ref = useScrollAnimation()

  return (
    <section className="py-16 bg-[#111111]">
      <div ref={ref} className="animate-on-scroll max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
          {pillars.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="bg-[#111111] p-10 flex flex-col items-start gap-4 hover:bg-[#1a1a1a] transition-colors duration-300 group">
              <div className="w-10 h-10 border border-[#ff6a10]/40 flex items-center justify-center group-hover:border-[#ff6a10] transition-colors duration-300">
                <Icon size={18} className="text-[#ff6a10]" />
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-white mb-1">{label}</p>
                <p className="text-white/40 text-xs leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}