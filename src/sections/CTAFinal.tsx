import { useScrollReveal } from '../hooks/useScrollReveal';
import { whatsappHref } from '../lib/contact';

export function CTAFinal() {
  useScrollReveal();

  return (
    <section className="bg-[#111111] py-20 md:py-32">
      <div className="max-w-[720px] mx-auto px-6 text-center">
        <h2 className="scroll-reveal font-display text-[32px] md:text-5xl font-normal text-white tracking-[-0.02em] leading-tight">
          Tu pr&oacute;xima pieza empieza con una idea.
        </h2>
        <p className="scroll-reveal scroll-reveal-delay-1 font-body text-lg font-light text-white/60 mt-4">
          Encuentra el artista adecuado y agenda tu consulta.
        </p>

        <div className="scroll-reveal scroll-reveal-delay-2 flex flex-col sm:flex-row justify-center gap-3 mt-10">
          <a
            href="#reservar"
            className="inline-block font-body text-sm font-medium text-[#111111] bg-white px-7 py-3.5 transition-colors duration-250 hover:bg-cream"
          >
            Cotizar mi idea
          </a>
          <a
            href="#artistas"
            className="inline-block font-body text-sm font-medium text-white px-7 py-3.5 border border-white/30 transition-all duration-250 hover:border-white hover:bg-white/5"
          >
            Ver artistas
          </a>
        </div>
        <div className="scroll-reveal scroll-reveal-delay-3 mt-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm text-white/60 underline hover:text-white transition-colors duration-200"
          >
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
