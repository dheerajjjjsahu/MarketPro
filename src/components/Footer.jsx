import { Link } from 'react-router-dom'

const footerLinks = {
  Company: [
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Contact', to: '/contact' },
  ],
  Services: [
    { label: 'Social Media Marketing', to: '/services' },
    { label: 'SEO', to: '/services' },
    { label: 'Website Development', to: '/services' },
    { label: 'Branding & Design', to: '/services' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
                <span className="font-display font-black text-white text-sm">M</span>
              </div>
              <span className="font-display font-bold text-white text-xl">
                Market<span className="text-brand-500">Pro</span>
              </span>
            </Link>
            <p className="text-white/50 font-body text-sm leading-relaxed max-w-xs mb-6">
              We help brands grow digitally with data-driven strategies, creative campaigns, and measurable results.
            </p>
            <div className="text-white/40 font-body text-xs space-y-1 mb-6">
              <p>📧 Dheerajsahu6543@gmail.com</p>
              <p>📞 +91 7505729423</p>
              <p>📍 Gurugram, Haryana, India</p>
            </div>
            <div className="flex gap-3">
              {['Twitter', 'LinkedIn', 'Instagram'].map((s) => (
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

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-display font-semibold text-white mb-4 text-sm tracking-wider uppercase">{heading}</h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-white/50 hover:text-brand-400 font-body text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 font-body text-sm">© 2024 MarketPro. Built by Dheeraj Sahu</p>
          <p className="text-white/30 font-body text-sm">Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
