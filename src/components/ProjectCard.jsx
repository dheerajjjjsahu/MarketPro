export default function ProjectCard({ title, description, category, image, index = 0 }) {
  return (
    <div
      className="card-hover group rounded-2xl overflow-hidden border border-white/5 bg-dark-800
        animate-fade-up animate-fill-both"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Real Image */}
      <div className="h-52 relative overflow-hidden bg-dark-700">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/70 to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="bg-black/50 backdrop-blur-sm text-white/90 font-display font-semibold text-xs px-3 py-1 rounded-full border border-white/10">
            {category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-display font-bold text-white text-lg mb-2 group-hover:text-brand-400 transition-colors">
          {title}
        </h3>
        <p className="text-white/50 font-body text-sm leading-relaxed">{description}</p>
        <button className="mt-4 text-brand-500 font-display font-semibold text-sm hover:text-brand-400 transition-colors flex items-center gap-1">
          View Case Study <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
        </button>
      </div>
    </div>
  )
}
