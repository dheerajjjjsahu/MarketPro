const team = [
  { name: 'Dheeraj Sahu', role: 'Founder & Frontend Developer', emoji: '👨‍💻', bio: 'Frontend developer and founder of MarketPro. Passionate about building beautiful, fast, and user-friendly digital experiences that help brands grow online.', highlight: true },
  { name: 'Maya Chen', role: 'Head of Creative', emoji: '🎨', bio: 'Award-winning designer who has crafted brand identities for Fortune 500 companies across the globe.' },
  { name: 'Jordan Lee', role: 'SEO Director', emoji: '📈', bio: 'Data obsessed analyst with a track record of tripling organic traffic for 100+ brands.' },
  { name: 'Priya Nair', role: 'Social Media Lead', emoji: '📱', bio: 'Viral content specialist who has grown communities from zero to millions of engaged followers.' },
  { name: 'Sam Torres', role: 'Tech Lead', emoji: '💻', bio: 'Full-stack developer who builds fast, beautiful, and conversion-optimized digital experiences.' },
  { name: 'Zoe Blake', role: 'Content Strategist', emoji: '✍️', bio: 'Storyteller and strategist who transforms brand messages into compelling narratives that convert.' },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label mb-3">Our Story</p>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            We Build Brands That <span className="text-gradient">Dominate</span>
          </h1>
          <p className="text-white/60 font-body text-lg leading-relaxed max-w-2xl mx-auto">
            Founded in 2014, MarketPro has grown from a 3-person startup to a 60+ strong team of digital marketing specialists, serving brands in 30+ countries.
          </p>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-16 px-6 bg-dark-800 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label mb-3">Who We Are</p>
            <h2 className="section-title text-3xl md:text-4xl mb-6">
              A Team of Digital Growth Experts
            </h2>
            <div className="space-y-4 text-white/60 font-body leading-relaxed">
              <p>
                MarketPro is a full-service digital marketing agency headquartered in New York City, with offices in London, Singapore, and Dubai. We specialize in helping ambitious brands achieve extraordinary growth through data-driven marketing strategies.
              </p>
              <p>
                Our approach combines creative excellence with analytical rigor. We don't just build campaigns — we build growth engines that deliver measurable, sustainable results. Every strategy is tailored to your unique business goals and target audience.
              </p>
              <p>
                Over the past decade, we've partnered with 500+ brands across every industry — from early-stage startups to global enterprises — generating over $2 billion in revenue for our clients.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '500+', label: 'Happy Clients' },
              { value: '10+', label: 'Years Experience' },
              { value: '60+', label: 'Team Members' },
              { value: '30+', label: 'Countries Served' },
            ].map((stat) => (
              <div key={stat.label} className="bg-dark-700 border border-white/5 rounded-2xl p-6 text-center card-hover">
                <div className="font-display font-black text-4xl text-brand-500 mb-2">{stat.value}</div>
                <div className="text-white/50 font-body text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-dark-800 border border-white/5 rounded-2xl p-10 hover:border-brand-500/20 transition-colors">
              <div className="text-4xl mb-6">🎯</div>
              <h3 className="font-display font-bold text-2xl text-white mb-4">Our Mission</h3>
              <p className="text-white/60 font-body leading-relaxed">
                To empower brands of all sizes with world-class digital marketing strategies that drive real, measurable growth. We're committed to transparency, innovation, and delivering results that exceed expectations — every single time.
              </p>
            </div>
            <div className="bg-dark-800 border border-white/5 rounded-2xl p-10 hover:border-brand-500/20 transition-colors">
              <div className="text-4xl mb-6">🔭</div>
              <h3 className="font-display font-bold text-2xl text-white mb-4">Our Vision</h3>
              <p className="text-white/60 font-body leading-relaxed">
                To become the world's most trusted digital marketing partner — a place where brilliant minds collaborate to redefine what's possible in digital growth, and where every brand we touch becomes a market leader in its category.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6 bg-dark-800 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label mb-3">The People</p>
            <h2 className="section-title text-4xl md:text-5xl">Meet Our Team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <div
                key={member.name}
                className={`border rounded-2xl p-6 transition-all card-hover ${
                  member.highlight
                    ? 'bg-brand-500/10 border-brand-500/30 hover:border-brand-500/60'
                    : 'bg-dark-700 border-white/5 hover:border-brand-500/20'
                }`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 ${
                  member.highlight
                    ? 'bg-brand-500/20 border border-brand-500/40'
                    : 'bg-brand-500/10 border border-brand-500/20'
                }`}>
                  {member.emoji}
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-display font-bold text-white text-lg">{member.name}</h3>
                  {member.highlight && (
                    <span className="text-xs bg-brand-500 text-white font-display font-semibold px-2 py-0.5 rounded-full">Owner</span>
                  )}
                </div>
                <p className="text-brand-400 font-body text-sm mb-3">{member.role}</p>
                <p className="text-white/50 font-body text-sm leading-relaxed">{member.bio}</p>
                {member.highlight && (
                  <div className="mt-4 pt-4 border-t border-brand-500/20 space-y-1">
                    <p className="text-white/40 font-body text-xs">📧 Dheerajsahu6543@gmail.com</p>
                    <p className="text-white/40 font-body text-xs">📞 +91 7505729423</p>
                    <p className="text-white/40 font-body text-xs">📍 Gurugram, India</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
