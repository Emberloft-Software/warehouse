import { useState } from 'react'
import { useScrollAnimation } from '../components/useScrollAnimation'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

export default function Contact() {
  const formRef = useScrollAnimation()
  const infoRef = useScrollAnimation()

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Wire up to your backend / EmailJS / Formspree here
    setSent(true)
  }

  return (
    <main className="pt-28 pb-24">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <p className="font-mono text-[#ff6a10] text-[11px] tracking-[0.4em] uppercase mb-4">Get in Touch</p>
        <h1 className="font-display text-6xl md:text-8xl font-black text-white leading-none">
          Contact<br />
          <span className="text-white/20">The Warehouse</span>
        </h1>
      </section>

      {/* Map */}
      <div className="w-full h-72 md:h-96 mb-20">
        <iframe
          title="The Warehouse Colombo Map"
          src="https://maps.google.com/maps?q=279+Vauxhall+St,+Colombo+00200&z=16&output=embed"
          className="w-full h-full border-0 grayscale"
          loading="lazy"
        />
      </div>

      {/* Info + Form */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        {/* Contact info */}
        <div ref={infoRef} className="animate-on-scroll">
          <p className="font-mono text-white/30 text-[11px] tracking-[0.3em] uppercase mb-8">Details</p>

          <ul className="space-y-8">
            {[
              {
                icon: MapPin,
                label: 'Location',
                lines: ['279 Vauxhall Street', 'Colombo 00200, Sri Lanka'],
              },
              {
                icon: Clock,
                label: 'Operating Hours',
                lines: ['Monday – Sunday', '11:00 AM – 11:00 PM'],
              },
              {
                icon: Phone,
                label: 'Phone',
                lines: ['0112 341 342'],
                href: 'tel:0112341342',
              },
              {
                icon: Mail,
                label: 'Email',
                lines: ['thewarehousecolombo@gmail.com', 'info@thewarehouse10.com'],
              },
            ].map(({ icon: Icon, label, lines, href }) => (
              <li key={label} className="flex items-start gap-5">
                <div className="w-10 h-10 border border-[#ff6a10]/30 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-[#ff6a10]" />
                </div>
                <div>
                  <p className="text-white/30 text-[10px] tracking-widest uppercase mb-1.5">{label}</p>
                  {lines.map((l, i) =>
                    href ? (
                      <a key={i} href={href} className="block text-white hover:text-[#ff6a10] transition-colors font-medium">
                        {l}
                      </a>
                    ) : (
                      <p key={i} className="text-white/70 text-sm">{l}</p>
                    )
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact form */}
        <div ref={formRef} className="animate-on-scroll">
          <p className="font-mono text-white/30 text-[11px] tracking-[0.3em] uppercase mb-8">Send a Message</p>

          {sent ? (
            <div className="border border-[#ff6a10]/40 p-8 text-center">
              <p className="font-display text-2xl text-white mb-2">Thank you!</p>
              <p className="text-white/50 text-sm">We'll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { name: 'name', label: 'Your Name', type: 'text' },
                { name: 'email', label: 'Email Address', type: 'email' },
                { name: 'phone', label: 'Phone Number', type: 'tel' },
              ].map(({ name, label, type }) => (
                <div key={name}>
                  <label className="block text-white/30 text-[10px] tracking-widest uppercase mb-2">{label}</label>
                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border border-white/10 px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#ff6a10] transition-colors duration-200"
                    placeholder={label}
                  />
                </div>
              ))}

              <div>
                <label className="block text-white/30 text-[10px] tracking-widest uppercase mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  className="w-full bg-transparent border border-white/10 px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#ff6a10] transition-colors duration-200 resize-none"
                  placeholder="How can we help?"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 py-4 bg-[#ff6a10] text-white text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-[#e8510a] transition-colors duration-300"
              >
                <Send size={14} />
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
