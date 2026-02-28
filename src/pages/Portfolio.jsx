import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'

const projects = [
  {
    title: 'NovaTech Rebrand',
    description: 'Complete brand overhaul for a B2B SaaS company — new identity, website, and go-to-market strategy that resulted in 220% increase in qualified leads.',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80',
  },
  {
    title: 'GreenLeaf Social Growth',
    description: "Organic social media strategy that grew GreenLeaf's Instagram from 4K to 120K followers in 8 months with 8.5% engagement rate.",
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80',
  },
  {
    title: 'StyleCo SEO Campaign',
    description: 'Full technical SEO overhaul and content strategy that tripled organic traffic and pushed 40+ keywords to page 1 of Google within 6 months.',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=600&q=80',
  },
  {
    title: 'FreshMart E-Commerce',
    description: 'New e-commerce website with UX optimization that reduced bounce rate by 45% and increased average order value by 60%.',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
  },
  {
    title: 'PulseApp Launch Campaign',
    description: 'Multi-channel product launch campaign across paid social, email, and content that generated 15,000 sign-ups in the first 30 days.',
    category: 'Growth Marketing',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
  },
  {
    title: 'CraftBrew Content Hub',
    description: 'Content marketing strategy and execution — blog, video, email — that positioned CraftBrew as the #1 industry resource with 500K monthly visitors.',
    category: 'Content Marketing',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80',
  },
]

const categories = ['All', 'Branding', 'SEO', 'Social Media', 'Web Development', 'Content Marketing', 'Growth Marketing']

export default function Portfolio() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="section-label mb-3">Our Work</p>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            Case Studies & <span className="text-gradient">Results</span>
          </h1>
          <p className="text-white/60 font-body text-lg leading-relaxed">
            Real brands, real strategies, real results. Explore some of our most impactful campaigns and projects.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full font-display font-semibold text-sm transition-all duration-200 ${
                active === cat
                  ? 'bg-brand-500 text-white'
                  : 'border border-white/10 text-white/60 hover:border-brand-500/40 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.title} {...project} index={i} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-white/40 font-body py-20">No projects found.</p>
        )}
      </section>

      {/* CTA */}
      <section className="pb-24 px-6">
        <div className="max-w-3xl mx-auto text-center bg-dark-800 border border-white/5 rounded-3xl p-12">
          <h2 className="font-display font-black text-3xl text-white mb-4">Want Results Like These?</h2>
          <p className="text-white/60 font-body mb-8">Let's talk about your brand and how we can help you grow.</p>
          <a href="/contact" className="btn-primary text-base">Start a Project →</a>
        </div>
      </section>
    </>
  )
}
