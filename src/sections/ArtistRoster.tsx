import { useScrollReveal } from '../hooks/useScrollReveal';
import { Logo } from '../components/Logo';

interface Artist {
  name: string;
  role: string;
  styles: string[];
  isFounder?: boolean;
}

const founders: Artist[] = [
  { name: 'Andrea Barreda', role: 'Fundadora', styles: ['Micro realismo', 'Conceptual', 'Fine line'], isFounder: true },
  { name: 'Paul Rojas', role: 'Fundador', styles: ['Realismo', 'Micro realismo'], isFounder: true },
];

const residents: Artist[] = [
  { name: 'Kath', role: 'Residente', styles: ['Floral', 'Botánico', 'Fine line'] },
  { name: 'Angie', role: 'Residente', styles: ['Micro realismo', 'Conceptual', 'Fine line'] },
  { name: 'Isaac', role: 'Residente', styles: ['Blackwork'] },
  { name: 'James', role: 'Residente', styles: ['Handpoke', 'Botánico', 'Fine line'] },
  { name: 'Morphine', role: 'Residente', styles: ['Anime', 'Fine line'] },
  { name: 'Arturo', role: 'Residente', styles: ['Ilustrativo', 'Diseño de autor'] },
  { name: 'Tueni', role: 'Residente', styles: ['Alto contraste'] },
  { name: 'Chiara', role: 'Residente', styles: ['Floral', 'Botánico', 'Minimal', 'Fine line'] },
  { name: 'Miau', role: 'Residente', styles: ['Minimal', 'Fine line'] },
  { name: 'Darye', role: 'Residente', styles: ['Piezas del estudio'] },
];

function StyleBadge({ label }: { label: string }) {
  return (
    <span className="inline-block font-body text-xs text-text-secondary tracking-[0.03em] px-2.5 py-1"
      style={{ backgroundColor: '#E5D8C3' }}>
      {label}
    </span>
  );
}

function FounderCard({ artist, delayClass }: { artist: Artist; delayClass: string }) {
  return (
    <div className={`scroll-reveal ${delayClass} relative bg-cream border border-[rgba(17,17,17,0.08)] p-8 md:p-10 min-h-[280px] md:min-h-[320px] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.06)]`}>
      <div className="absolute bottom-4 right-4 opacity-[0.08] rotate-[-15deg] pointer-events-none">
        <Logo className="h-[180px] md:h-[200px] w-auto" />
      </div>
      <p className="font-body text-[11px] font-medium uppercase tracking-[0.1em] mb-3" style={{ color: '#A23A3A' }}>
        {artist.role}
      </p>
      <h3 className="font-display text-2xl md:text-4xl font-medium text-text-primary mb-4">
        {artist.name}
      </h3>
      <div className="flex flex-wrap gap-2 mb-8">
        {artist.styles.map((s) => (
          <StyleBadge key={s} label={s} />
        ))}
      </div>
      <a
        href="#trabajos"
        className="inline-block font-body text-[13px] font-medium text-text-primary px-5 py-2.5 border border-text-primary transition-all duration-250 hover:bg-text-primary hover:text-white"
      >
        Ver trabajos
      </a>
    </div>
  );
}

function ResidentCard({ artist, delayClass }: { artist: Artist; delayClass: string }) {
  return (
    <div className={`scroll-reveal ${delayClass} relative bg-white border border-[rgba(17,17,17,0.08)] p-7 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_24px_rgba(0,0,0,0.05)] hover:border-[rgba(17,17,17,0.15)]`}>
      <div className="absolute bottom-3 right-3 opacity-[0.06] pointer-events-none">
        <Logo className="h-[100px] w-auto" />
      </div>
      <p className="font-body text-[11px] font-medium uppercase tracking-[0.1em] text-text-muted mb-3">
        {artist.role}
      </p>
      <h3 className="font-display text-xl md:text-2xl font-medium text-text-primary mb-3">
        {artist.name}
      </h3>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {artist.styles.map((s) => (
          <StyleBadge key={s} label={s} />
        ))}
      </div>
      <a
        href="#reservar"
        className="font-body text-[13px] font-medium hover:underline"
        style={{ color: '#A23A3A' }}
      >
        Reservar &rarr;
      </a>
    </div>
  );
}

export function ArtistRoster() {
  useScrollReveal();

  return (
    <section id="artistas" className="bg-bg-primary py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="scroll-reveal mb-12 md:mb-16">
          <p className="font-body text-xs uppercase tracking-[0.1em] mb-3" style={{ color: '#A23A3A' }}>
            EL EQUIPO
          </p>
          <h2 className="font-display text-[32px] md:text-5xl font-normal text-text-primary tracking-[-0.02em] leading-tight max-w-[640px]">
            Cada idea necesita una mirada distinta.
          </h2>
          <p className="font-body text-base text-text-muted mt-3">
            Explora el equipo por estilo, t&eacute;cnica y lenguaje visual.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {founders.map((artist, i) => (
            <FounderCard key={artist.name} artist={artist} delayClass={`scroll-reveal-delay-${i + 1}`} />
          ))}
        </div>

        <div className="scroll-reveal flex items-center gap-4 my-10 md:my-12">
          <span className="flex-1 h-px bg-[rgba(17,17,17,0.08)]" />
          <span className="font-body text-[13px] uppercase tracking-[0.08em] text-text-muted">
            Residentes
          </span>
          <span className="flex-1 h-px bg-[rgba(17,17,17,0.08)]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {residents.map((artist, i) => (
            <ResidentCard
              key={artist.name}
              artist={artist}
              delayClass={`scroll-reveal-delay-${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
