import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate submission
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  const contactInfo = [
    { icon: '📧', label: 'Email', value: 'Dheerajsahu6543@gmail.com', href: 'mailto:Dheerajsahu6543@gmail.com' },
    { icon: '📞', label: 'Phone', value: '+91 7505729423', href: 'tel:+917505729423' },
    { icon: '📍', label: 'Address', value: 'Gurugram, Haryana, India', href: '#' },
    { icon: '🕐', label: 'Office Hours', value: 'Mon–Fri, 9:00 AM – 6:00 PM IST', href: '#' },
  ]

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="section-label mb-3">Get In Touch</p>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            Let's Build Something <span className="text-gradient">Great</span>
          </h1>
          <p className="text-white/60 font-body text-lg">
            Tell us about your project and let's figure out how to help you grow.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div>
              <h2 className="font-display font-bold text-2xl text-white mb-2">Contact Information</h2>
              <p className="text-white/50 font-body text-sm">Reach out any time — we typically respond within 2 hours.</p>
            </div>

            {contactInfo.map((info) => (
              <a
                key={info.label}
                href={info.href}
                className="flex items-start gap-4 p-5 bg-dark-800 border border-white/5 rounded-2xl hover:border-brand-500/20 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-xl flex-shrink-0 group-hover:bg-brand-500/20 transition-colors">
                  {info.icon}
                </div>
                <div>
                  <div className="font-display font-semibold text-white/60 text-xs uppercase tracking-wider mb-1">{info.label}</div>
                  <div className="text-white font-body text-sm">{info.value}</div>
                </div>
              </a>
            ))}

            {/* Social Links */}
            <div className="p-5 bg-dark-800 border border-white/5 rounded-2xl">
              <p className="font-display font-semibold text-white/60 text-xs uppercase tracking-wider mb-3">Follow Us</p>
              <div className="flex gap-3">
                {['Twitter', 'LinkedIn', 'Instagram', 'Facebook'].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:border-brand-500 hover:text-brand-500 transition-all text-xs font-display font-semibold"
                  >
                    {s[0]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="h-full min-h-[400px] flex items-center justify-center bg-dark-800 border border-white/5 rounded-2xl p-10 text-center">
                <div>
                  <div className="text-6xl mb-6">🎉</div>
                  <h3 className="font-display font-bold text-2xl text-white mb-3">Message Sent!</h3>
                  <p className="text-white/60 font-body">Thanks for reaching out! We'll be in touch within 24 hours.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                    className="btn-outline mt-6 text-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-dark-800 border border-white/5 rounded-2xl p-8">
                <h2 className="font-display font-bold text-xl text-white mb-6">Send Us a Message</h2>
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-white/60 font-body text-sm mb-2">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="w-full bg-dark-700 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-brand-500/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 font-body text-sm mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        required
                        className="w-full bg-dark-700 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-brand-500/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/60 font-body text-sm mb-2">Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      required
                      className="w-full bg-dark-700 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-brand-500/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-white/60 font-body text-sm mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="Tell us about your project, goals, and timeline..."
                      required
                      className="w-full bg-dark-700 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-brand-500/60 transition-colors resize-none"
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={loading || !form.name || !form.email || !form.message}
                    className="w-full btn-primary text-base justify-center flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send Message →'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
