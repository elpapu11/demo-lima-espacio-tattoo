import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface GalleryItem {
  src: string;
  caption: string;
  filters: string[];
  colSpan: number;
}

const galleryItems: GalleryItem[] = [
  { src: '/images/paulrojassa_1749598815_3652222034692756061_1537794899.jpg', caption: 'Pieza seleccionada', filters: ['Realismo'], colSpan: 2 },
  { src: '/images/andreabarreda_1776472758_3877657009088135424_245425863.jpg', caption: 'Pieza seleccionada', filters: ['Micro realismo', 'Fine line'], colSpan: 1 },
  { src: '/images/paulrojassa_1779221669_3900715600007046687_1537794899.jpg', caption: 'Pieza seleccionada', filters: ['Realismo', 'Fine line'], colSpan: 2 },
  { src: '/images/angie.dotss_1776902030_3881255558888351602_1536621305.jpg', caption: 'Pieza seleccionada', filters: ['Micro realismo', 'Realismo'], colSpan: 1 },
  { src: '/images/kath.tattooink_1769818679_3821837311982282169_6246417623.jpg', caption: 'Pieza seleccionada', filters: ['Botánico', 'Fine line', 'Floral'], colSpan: 1 },
  { src: '/images/paulrojassa_1778605596_3895547392275494056_1537794899.jpg', caption: 'Pieza seleccionada', filters: ['Micro realismo', 'Realismo'], colSpan: 1 },
  { src: '/images/isaacsalas.ttt_1775787337_3871907176231330240_49165648205.jpg', caption: 'Pieza seleccionada', filters: ['Blackwork'], colSpan: 1 },
  { src: '/images/james.tats_1771196068_3833390331291946276_6865257326.jpg', caption: 'Pieza seleccionada', filters: ['Handpoke', 'Botánico', 'Fine line'], colSpan: 1 },
  { src: '/images/morphine.ttt_1777135695_3883215989630761289_51217118501.jpg', caption: 'Pieza seleccionada', filters: ['Anime', 'Fine line'], colSpan: 1 },
  { src: '/images/arturopereda__1775521500_3869517473750021070_1380824582.jpg', caption: 'Pieza seleccionada', filters: ['Ilustrativo', 'Fine line'], colSpan: 1 },
  { src: '/images/tueni.ttt_1777162920_3883442701660409990_216836606.jpg', caption: 'Pieza seleccionada', filters: ['Alto contraste', 'Blackwork'], colSpan: 1 },
  { src: '/images/chiara.guu_1775327439_3868048546365060411_421947442.jpg', caption: 'Pieza seleccionada', filters: ['Minimal', 'Fine line'], colSpan: 1 },
  { src: '/images/miautatts_1765585515_3786327419665896464_12547044202.jpg', caption: 'Pieza seleccionada', filters: ['Minimal', 'Fine line'], colSpan: 1 },
];

const filterOptions = [
  'Todos', 'Micro realismo', 'Fine line', 'Botánico', 'Blackwork',
  'Anime', 'Realismo', 'Ilustrativo', 'Alto contraste', 'Minimal', 'Handpoke',
];

export function Gallery() {
  useScrollReveal();
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filteredItems = activeFilter === 'Todos'
    ? galleryItems
    : galleryItems.filter((item) => item.filters.includes(activeFilter));

  return (
    <section id="trabajos" className="bg-white py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="scroll-reveal mb-10">
          <p className="font-body text-xs uppercase tracking-[0.1em] mb-3" style={{ color: '#A23A3A' }}>
            PORTAFOLIO
          </p>
          <h2 className="font-display text-[32px] md:text-5xl font-normal text-text-primary tracking-[-0.02em]">
            Trabajos seleccionados
          </h2>
        </div>

        <div className="scroll-reveal scroll-reveal-delay-1 flex flex-wrap gap-2 mb-10">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`font-body text-[13px] font-normal px-4 py-2 rounded-full border transition-all duration-200 ${
                activeFilter === filter
                  ? 'text-white border-[#A23A3A]'
                  : 'text-text-secondary border-[rgba(17,17,17,0.15)] hover:bg-[rgba(162,58,58,0.08)] hover:border-[rgba(162,58,58,0.3)]'
              }`}
              style={activeFilter === filter ? { backgroundColor: '#A23A3A' } : {}}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="scroll-reveal scroll-reveal-delay-2 columns-1 md:columns-2 lg:columns-3 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.src}
              className={`break-inside-avoid mb-4 group relative overflow-hidden ${
                item.colSpan === 2 ? 'md:col-span-2' : ''
              }`}
            >
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                className="w-full object-cover transition-transform duration-400 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-[#111111]/0 group-hover:bg-[#111111]/40 transition-all duration-300 flex items-end">
                <div className="w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-body text-[13px] font-medium text-white text-center">
                    {item.caption}
                  </p>
                  <p className="font-body text-[11px] text-white/60 text-center mt-1">
                    {item.filters.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="font-body text-[13px] text-text-muted text-center mt-8">
          Trabajos seleccionados del estudio. En producci&oacute;n, galer&iacute;a completa por artista.
        </p>
      </div>
    </section>
  );
}
