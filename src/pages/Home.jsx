import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'

const services = [
  { icon: '📣', title: 'Social Media Marketing', description: 'Engage and grow your audience across all major platforms with compelling content strategies.' },
  { icon: '🔍', title: 'SEO Optimization', description: 'Rank higher on search engines and drive organic traffic that converts into real customers.' },
  { icon: '💻', title: 'Website Development', description: 'Beautiful, fast, and conversion-optimized websites built with the latest technologies.' },
  { icon: '🎨', title: 'Branding & Design', description: 'Craft a memorable brand identity that resonates with your target audience.' },
  { icon: '✍️', title: 'Content Marketing', description: 'Storytelling-driven content that builds trust, authority, and drives qualified leads.' },
  { icon: '📊', title: 'Analytics & Insights', description: 'Data-driven decisions with detailed reporting so you always know your ROI.' },
]

const reasons = [
  { icon: '🚀', title: '10x ROI Guaranteed', description: 'Our proven strategies deliver measurable results that scale your revenue.' },
  { icon: '🏆', title: 'Award-Winning Team', description: '50+ industry awards and a team of specialists with deep domain expertise.' },
  { icon: '⚡', title: 'Fast Execution', description: 'From strategy to launch in days, not months. We move at the speed of business.' },
  { icon: '🤝', title: 'Dedicated Support', description: '24/7 account management and a dedicated team that treats your brand like their own.' },
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechNova',
    quote: 'MarketPro transformed our online presence. We saw a 340% increase in organic traffic within 6 months.',
    avatar: 'SJ',
  },
  {
    name: 'Marcus Williams',
    role: 'Founder, GreenLeaf',
    quote: 'The team at MarketPro is exceptional. Our social media following grew from 2K to 80K in just one year.',
    avatar: 'MW',
  },
  {
    name: 'Priya Sharma',
    role: 'CMO, StyleCo',
    quote: 'Their branding work completely elevated our brand. Our conversion rate doubled after the redesign.',
    avatar: 'PS',
  },
]

const stats = [
  { value: '500+', label: 'Clients Served' },
  { value: '98%', label: 'Retention Rate' },
  { value: '$2B+', label: 'Revenue Generated' },
  { value: '10+', label: 'Years of Excellence' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-500/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-brand-600/5 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/20 rounded-full px-4 py-2 mb-8 animate-fade-in animate-fill-both">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            <span className="text-brand-400 font-body text-sm font-medium">Trusted by 500+ brands worldwide</span>
          </div>

          <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight animate-fade-up animate-fill-both animate-delay-100">
            Grow Your Brand<br />
            <span className="text-gradient">Digitally</span>
          </h1>

          <p className="text-white/60 font-body text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up animate-fill-both animate-delay-200">
            MarketPro is a full-service digital marketing agency helping ambitious brands scale faster with data-driven strategies and creative excellence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up animate-fill-both animate-delay-300">
            <Link to="/contact" className="btn-primary text-base">
              Get Started →
            </Link>
            <Link to="/portfolio" className="btn-outline text-base">
              View Our Work
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto animate-fade-up animate-fill-both animate-delay-500">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-black text-3xl text-white mb-1">{stat.value}</div>
                <div className="text-white/40 font-body text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="section-label mb-3">What We Do</p>
          <h2 className="section-title text-4xl md:text-5xl">Services That Drive Results</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <ServiceCard key={svc.title} {...svc} index={i} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/services" className="btn-outline text-sm">
            Explore All Services
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-dark-800 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Why MarketPro</p>
            <h2 className="section-title text-4xl md:text-5xl">Built Different, Built Better</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((r, i) => (
              <div
                key={r.title}
                className="text-center p-6 rounded-2xl bg-dark-700 border border-white/5 hover:border-brand-500/30 transition-all duration-300 card-hover"
              >
                <div className="text-4xl mb-4">{r.icon}</div>
                <h3 className="font-display font-bold text-white text-lg mb-2">{r.title}</h3>
                <p className="text-white/50 font-body text-sm leading-relaxed">{r.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="section-label mb-3">Client Stories</p>
          <h2 className="section-title text-4xl md:text-5xl">Trusted by Industry Leaders</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="bg-dark-800 border border-white/5 rounded-2xl p-7 hover:border-brand-500/20 transition-colors card-hover"
            >
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-brand-500 text-sm">★</span>
                ))}
              </div>
              <p className="text-white/70 font-body text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-500/20 border border-brand-500/30 flex items-center justify-center">
                  <span className="font-display font-bold text-brand-400 text-xs">{t.avatar}</span>
                </div>
                <div>
                  <div className="font-display font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-white/40 font-body text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-brand-500/20 to-brand-600/10 border border-brand-500/20 rounded-3xl p-12 md:p-16">
          <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-4">
            Ready to Scale Your Brand?
          </h2>
          <p className="text-white/60 font-body text-lg mb-8 max-w-xl mx-auto">
            Book a free strategy call and discover what MarketPro can do for your business.
          </p>
          <Link to="/contact" className="btn-primary text-base">
            Book Free Consultation →
          </Link>
        </div>
      </section>
    </>
  )
}
