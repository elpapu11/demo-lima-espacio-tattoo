import { useScrollReveal } from '../hooks/useScrollReveal';

interface StyleRow {
  style: string;
  artists: { name: string; isFounder: boolean }[];
}

const styleRows: StyleRow[] = [
  { style: 'Micro realismo', artists: [{ name: 'Andrea', isFounder: true }, { name: 'Paul', isFounder: true }, { name: 'Angie', isFounder: false }] },
  { style: 'Fine line', artists: [{ name: 'Andrea', isFounder: true }, { name: 'Kath', isFounder: false }, { name: 'Angie', isFounder: false }, { name: 'James', isFounder: false }, { name: 'Morphine', isFounder: false }, { name: 'Chiara', isFounder: false }, { name: 'Miau', isFounder: false }] },
  { style: 'Botánico', artists: [{ name: 'Kath', isFounder: false }, { name: 'James', isFounder: false }, { name: 'Chiara', isFounder: false }] },
  { style: 'Floral', artists: [{ name: 'Kath', isFounder: false }, { name: 'Chiara', isFounder: false }] },
  { style: 'Blackwork', artists: [{ name: 'Isaac', isFounder: false }] },
  { style: 'Handpoke', artists: [{ name: 'James', isFounder: false }] },
  { style: 'Anime', artists: [{ name: 'Morphine', isFounder: false }] },
  { style: 'Ilustrativo', artists: [{ name: 'Arturo', isFounder: false }] },
  { style: 'Diseño de autor', artists: [{ name: 'Arturo', isFounder: false }] },
  { style: 'Alto contraste', artists: [{ name: 'Tueni', isFounder: false }] },
  { style: 'Minimal', artists: [{ name: 'Chiara', isFounder: false }, { name: 'Miau', isFounder: false }] },
  { style: 'Conceptual', artists: [{ name: 'Andrea', isFounder: true }, { name: 'Angie', isFounder: false }] },
  { style: 'Realismo', artists: [{ name: 'Paul', isFounder: true }] },
];

export function StyleExplorer() {
  useScrollReveal();

  return (
    <section id="estilos" className="bg-cream py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="scroll-reveal mb-12 md:mb-14">
          <p className="font-body text-xs uppercase tracking-[0.1em] mb-3" style={{ color: '#A23A3A' }}>
            ENCUENTRA TU ESTILO
          </p>
          <h2 className="font-display text-[32px] md:text-5xl font-normal text-text-primary tracking-[-0.02em] leading-tight max-w-[600px]">
            Si no sabes con qui&eacute;n reservar, empieza por el estilo.
          </h2>
          <p className="font-body text-base text-text-muted mt-3">
            Encuentra el lenguaje visual que conecta con tu idea.
          </p>
        </div>

        <div className="border-t border-[rgba(17,17,17,0.1)]">
          {styleRows.map((row, i) => (
            <div
              key={row.style}
              className={`scroll-reveal scroll-reveal-delay-${Math.min(i + 1, 12)} flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-8 py-5 border-b border-[rgba(17,17,17,0.1)] transition-colors duration-200 hover:bg-[rgba(162,58,58,0.03)] px-2 -mx-2`}
            >
              <h3 className="font-display text-[22px] md:text-[28px] font-normal text-text-primary shrink-0">
                {row.style}
              </h3>
              <p className="font-body text-sm md:text-[15px] text-text-secondary flex flex-wrap gap-x-1">
                {row.artists.map((artist, j) => (
                  <span key={artist.name + j}>
                    {artist.isFounder && (
                      <span style={{ color: '#A23A3A' }}>&#9679; </span>
                    )}
                    {artist.name}
                    {j < row.artists.length - 1 && ' · '}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
