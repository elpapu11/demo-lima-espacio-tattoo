import { useScrollReveal } from '../hooks/useScrollReveal';

export function Tourists() {
  useScrollReveal();

  return (
    <section className="bg-[#111111] py-12 md:py-20">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="scroll-reveal mb-8">
          <span className="inline-block font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white/50 border border-white/[0.15] px-3.5 py-1.5">
            FOR VISITORS / VISITANTES
          </span>
        </div>

        <div className="scroll-reveal grid grid-cols-1 md:grid-cols-[55%_1px_45%] gap-8 md:gap-0">
          <div className="md:pr-10">
            <h3 className="font-display text-[28px] md:text-4xl font-normal text-white">
              Visiting Lima?
            </h3>
            <p className="font-body text-base font-light text-white/70 leading-relaxed mt-3 max-w-[480px]">
              Send your idea before your appointment and coordinate your session in advance. We&apos;re located in Miraflores, one of Lima&apos;s most vibrant districts.
            </p>
            <p className="font-body text-[13px] text-white/40 mt-4">
              Bilingual version proposed for visitors.
            </p>
          </div>

          <div className="hidden md:block w-px bg-white/10" />

          <div className="md:hidden h-px bg-white/10" />

          <div className="md:pl-10">
            <h3 className="font-display text-2xl md:text-[28px] font-normal text-white/90">
              &iquest;Est&aacute;s de visita en Lima?
            </h3>
            <p className="font-body text-[15px] font-light text-white/60 leading-relaxed mt-3">
              Puedes consultar tu idea antes de llegar y coordinar tu cita con anticipaci&oacute;n. El estudio est&aacute; en Miraflores.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
