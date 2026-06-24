const items = [
  'Fine Food', '·', 'Live Music', '·', 'Craft Drinks', '·', 'Rustic Luxury', '·',
  'Vauxhall Street', '·', 'Colombo 02', '·', 'Fine Food', '·', 'Live Music', '·',
  'Craft Drinks', '·', 'Rustic Luxury', '·', 'Vauxhall Street', '·', 'Colombo 02', '·',
]

export default function MarqueeStrip() {
  return (
    <div id="marquee" className="bg-[#ff6a10] py-4 overflow-hidden">
      <div className="marquee-container">
        <div className="animate-marquee inline-block">
          {items.map((item, i) => (
            <span key={i} className="font-mono text-[11px] tracking-[0.25em] uppercase text-white mx-4">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}