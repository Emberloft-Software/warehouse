export default function SectionLabel({ label, title, subtitle, light = false }) {
  return (
    <div className="mb-12">
      <p className={`font-mono text-[11px] tracking-[0.35em] uppercase mb-3 ${light ? 'text-[#ff6a10]' : 'text-[#ff6a10]'}`}>
        {label}
      </p>
      <h2 className={`font-display text-4xl md:text-5xl font-bold leading-tight ${light ? 'text-white' : 'text-white'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-white/50 text-base max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
