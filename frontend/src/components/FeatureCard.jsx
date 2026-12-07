function FeatureCard({
  icon: Icon,
  title,
  description,
  colorClass = "text-primary-600",
  bgClass = "bg-primary-50",
}) {
  return (
    <div className="group relative bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 border border-slate-200/70 transition-all duration-300 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-2 overflow-hidden">
      {/* Gradient accent reveal */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/[0.04] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500 opacity-0 group-hover:opacity-100 scale-x-0 group-hover:scale-x-100 transition-all duration-300 transform origin-left" />

      <div
        className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-xl ${bgClass} ${colorClass} mb-5 group-hover:scale-110 transition-transform duration-300 ease-out shadow-xs`}
      >
        {typeof Icon === "string" ? (
          <span className="text-2xl leading-none" aria-hidden="true">
            {Icon}
          </span>
        ) : Icon ? (
          <Icon className="w-6 h-6" strokeWidth={2} />
        ) : null}
      </div>

      <h3 className="relative z-10 text-lg md:text-xl font-bold text-slate-900 mb-2.5 tracking-tight group-hover:text-primary-700 transition-colors duration-300">
        {title}
      </h3>
      <p className="relative z-10 text-slate-600 leading-relaxed text-sm md:text-base">
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;
