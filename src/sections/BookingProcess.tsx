import { useScrollReveal } from '../hooks/useScrollReveal';
import { whatsappHref } from '../lib/contact';

const steps = [
  { num: '01', title: 'Cuéntanos tu idea', desc: 'Describe el concepto o la referencia que tienes en mente.' },
  { num: '02', title: 'Elige artista o estilo', desc: 'Revisa el roster y encuentra la mirada que conecta con tu idea.' },
  { num: '03', title: 'Envía referencias', desc: 'Fotos, dibujos o imágenes de inspiración nos ayudan a entender tu visión.' },
  { num: '04', title: 'Coordinamos', desc: 'Definimos tamaño, zona del cuerpo y fecha que funcione para ambos.' },
  { num: '05', title: 'Confirma tu cita', desc: 'Con el diseño aprobado, tu sesión queda agendada.' },
];

export function BookingProcess() {
  useScrollReveal();

  return (
    <section id="reservar" className="bg-bg-primary py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <div className="scroll-reveal">
            <p className="font-body text-xs uppercase tracking-[0.1em] mb-3" style={{ color: '#A23A3A' }}>
              RESERVA TU CITA
            </p>
            <h2 className="font-display text-[32px] md:text-5xl font-normal text-text-primary tracking-[-0.02em] leading-tight max-w-[440px]">
              Cada pieza empieza con una conversaci&oacute;n.
            </h2>
            <p className="font-body text-base text-text-secondary leading-relaxed max-w-[400px] mt-4">
              Cu&eacute;ntanos tu idea, elige artista o estilo, env&iacute;a referencias y coordinamos tama&ntilde;o, zona y fecha.
            </p>
          </div>

          <div>
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`scroll-reveal scroll-reveal-delay-${i + 1} flex gap-5 py-6 border-b border-[rgba(17,17,17,0.08)]`}
              >
                <span className="font-display text-3xl md:text-4xl font-normal shrink-0 w-12" style={{ color: '#A23A3A', opacity: 0.4 }}>
                  {step.num}
                </span>
                <div>
                  <h3 className="font-body text-base font-medium text-text-primary">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm text-text-muted mt-1">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}

            <div className="scroll-reveal scroll-reveal-delay-6 mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-center font-body text-sm font-medium text-white px-7 py-3.5 transition-colors duration-250 hover:bg-accent-dark"
                style={{ backgroundColor: '#A23A3A' }}
              >
                Cotizar por WhatsApp
              </a>
              <a
                href="https://instagram.com/lima.espacio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-center font-body text-sm font-medium text-text-primary px-7 py-3.5 border border-text-primary transition-all duration-250 hover:bg-text-primary hover:text-white"
              >
                Escribir por Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
