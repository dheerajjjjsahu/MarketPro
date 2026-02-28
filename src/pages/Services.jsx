import ServiceCard from '../components/ServiceCard'

const services = [
  {
    icon: '📣',
    title: 'Social Media Marketing',
    description: 'We build and execute social media strategies that grow your audience, boost engagement, and convert followers into loyal customers. From content creation to community management, we handle it all.',
    features: ['Content Strategy & Calendar', 'Paid Social Campaigns', 'Community Management', 'Influencer Partnerships'],
  },
  {
    icon: '🔍',
    title: 'Search Engine Optimization',
    description: 'Dominate search results with our proven SEO strategies. We combine technical excellence, content optimization, and authoritative link building to drive sustainable organic traffic.',
    features: ['Technical SEO Audit', 'On-Page Optimization', 'Link Building', 'Local SEO'],
  },
  {
    icon: '💻',
    title: 'Website Development',
    description: 'We design and develop high-performance websites that look stunning and convert visitors into customers. Built with modern tech, optimized for speed, SEO, and user experience.',
    features: ['Custom Web Design', 'E-Commerce Development', 'Landing Page Optimization', 'CRO Audits'],
  },
  {
    icon: '🎨',
    title: 'Branding & Design',
    description: 'Create a brand identity that truly stands out. Our design team crafts logos, visual systems, and brand guidelines that tell your story and resonate with your target audience.',
    features: ['Logo & Visual Identity', 'Brand Guidelines', 'Packaging Design', 'Brand Strategy'],
  },
  {
    icon: '✍️',
    title: 'Content Marketing',
    description: 'Compelling content that educates, entertains, and converts. From blog posts and whitepapers to videos and podcasts, we create content that builds authority and drives leads.',
    features: ['Blog & Article Writing', 'Video Production', 'Email Marketing', 'Lead Magnets'],
  },
  {
    icon: '📊',
    title: 'Analytics & Reporting',
    description: 'Make confident decisions with clear, actionable data. We set up tracking, build custom dashboards, and deliver monthly reports that tie marketing activity directly to revenue.',
    features: ['GA4 Setup & Tracking', 'Custom Dashboards', 'Monthly Reports', 'ROI Attribution'],
  },
]

const process = [
  { step: '01', title: 'Discovery', description: 'We deep-dive into your business, goals, competitors, and audience.' },
  { step: '02', title: 'Strategy', description: 'We build a custom growth roadmap tailored to your specific objectives.' },
  { step: '03', title: 'Execute', description: 'Our specialists implement the strategy with precision and creativity.' },
  { step: '04', title: 'Optimize', description: 'We analyze results continuously and optimize for maximum performance.' },
]

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="section-label mb-3">What We Offer</p>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            Services Built for <span className="text-gradient">Growth</span>
          </h1>
          <p className="text-white/60 font-body text-lg leading-relaxed">
            From brand awareness to conversion optimization, our full suite of digital marketing services gives your brand everything it needs to win online.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <div
              key={svc.title}
              className="bg-dark-800 border border-white/5 rounded-2xl p-7 hover:border-brand-500/20 transition-all card-hover group"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-5 group-hover:bg-brand-500/20 transition-colors">
                <span className="text-2xl">{svc.icon}</span>
              </div>
              <h3 className="font-display font-bold text-white text-xl mb-3 group-hover:text-brand-400 transition-colors">{svc.title}</h3>
              <p className="text-white/50 font-body text-sm leading-relaxed mb-5">{svc.description}</p>
              <ul className="space-y-2">
                {svc.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-white/60 font-body text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-6 bg-dark-800 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label mb-3">How We Work</p>
            <h2 className="section-title text-4xl md:text-5xl">Our Proven Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <div key={p.step} className="relative">
                <div className="bg-dark-700 border border-white/5 rounded-2xl p-6 hover:border-brand-500/20 transition-colors card-hover">
                  <div className="font-display font-black text-5xl text-brand-500/20 mb-3">{p.step}</div>
                  <h3 className="font-display font-bold text-white text-lg mb-2">{p.title}</h3>
                  <p className="text-white/50 font-body text-sm leading-relaxed">{p.description}</p>
                </div>
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 text-brand-500/30 text-xl font-bold z-10">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
