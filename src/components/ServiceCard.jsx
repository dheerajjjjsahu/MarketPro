export default function ServiceCard({ icon, title, description, index = 0 }) {
  return (
    <div
      className="card-hover bg-dark-800 border border-white/5 rounded-2xl p-7 group cursor-default
        animate-fade-up animate-fill-both"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-5 group-hover:bg-brand-500/20 transition-colors">
        <span className="text-2xl">{icon}</span>
      </div>
      <h3 className="font-display font-bold text-white text-lg mb-3 group-hover:text-brand-400 transition-colors">
        {title}
      </h3>
      <p className="text-white/50 font-body text-sm leading-relaxed">{description}</p>
    </div>
  )
}
