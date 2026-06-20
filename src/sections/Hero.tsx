export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-end md:items-center overflow-hidden pt-16">
      {/* Full-bleed background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/paulrojassa_1779221669_3900715600007046687_1537794899.jpg"
          alt="Tatuaje realista de ballena con elementos geométricos"
          className="w-full h-full object-cover object-[30%_center] md:object-center animate-hero-zoom"
        />
        {/* Gradient overlay - stronger at bottom for mobile, left+bottom for desktop */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background: 'linear-gradient(to top, rgba(17,17,17,0.92) 0%, rgba(17,17,17,0.5) 35%, rgba(17,17,17,0.15) 60%, rgba(17,17,17,0.05) 100%)',
          }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background: 'linear-gradient(to right, rgba(17,17,17,0.88) 0%, rgba(17,17,17,0.5) 40%, rgba(17,17,17,0.15) 65%, rgba(17,17,17,0.05) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 pb-12 md:pb-0 md:py-0">
        <div className="max-w-[600px]">
          {/* Label */}
          <p className="font-body text-[11px] tracking-[0.12em] uppercase text-white/40 mb-5">
            Demo visual no oficial &mdash; Tattoo studio in Miraflores
          </p>

          {/* Title - much larger, white on dark */}
          <h1 className="font-display text-[52px] md:text-[88px] lg:text-[104px] font-normal text-white tracking-[-0.03em] leading-[0.9] mb-5">
            Lima<br className="hidden md:block" /> Espacio
          </h1>

          {/* Subtitle */}
          <p className="font-body text-lg md:text-xl font-light text-white/70 leading-relaxed max-w-[440px] mb-8">
            Un espacio para transformar ideas en piezas permanentes.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <a
              href="#reservar"
              className="inline-block text-center font-body text-sm font-medium text-[#111111] bg-white px-7 py-3.5 transition-colors duration-250 hover:bg-cream"
            >
              Cotizar mi idea
            </a>
            <a
              href="#artistas"
              className="inline-block text-center font-body text-sm font-medium text-white px-7 py-3.5 border border-white/30 transition-all duration-250 hover:border-white hover:bg-white/5"
            >
              Ver artistas
            </a>
          </div>

          {/* Microcopy */}
          <p className="font-body text-xs text-white/30">
            Dise&ntilde;o, t&eacute;cnica y sensibilidad en un solo espacio.
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2">
        <span className="font-body text-[10px] uppercase tracking-[0.15em] text-white/30">Scroll</span>
        <div className="w-px h-6 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-white/60 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
