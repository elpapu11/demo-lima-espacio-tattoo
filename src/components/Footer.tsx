import { Logo } from './Logo';
import { whatsappHref, whatsappNumber } from '../lib/contact';

const footerLinks = [
  { label: 'Artistas', href: '#artistas' },
  { label: 'Trabajos', href: '#trabajos' },
  { label: 'Estilos', href: '#estilos' },
  { label: 'Reservar', href: '#reservar' },
];

export function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="max-w-[1280px] mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          <div>
            <Logo className="h-10 w-auto brightness-0 invert opacity-80 mb-4" />
            <p className="font-body text-xs leading-relaxed text-white/40 max-w-xs">
              Demo no oficial. Im&aacute;genes usadas solo como referencia visual para propuesta privada. En producci&oacute;n se usar&aacute;n &uacute;nicamente fotos, textos y datos autorizados por Lima Espacio.
            </p>
          </div>

          <div>
            <p className="font-body text-xs uppercase tracking-wider text-white/30 mb-4">Navegaci&oacute;n</p>
            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-body text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-body text-xs uppercase tracking-wider text-white/30 mb-4">Contacto</p>
            <p className="font-body text-sm text-white/40">Miraflores, Lima</p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-body text-sm text-white/50 mt-2 hover:text-white transition-colors duration-200"
            >
              WhatsApp {whatsappNumber}
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="font-body text-xs text-white/30">
            &copy; 2025 Lima Espacio &mdash; Demo privada
          </p>
          <p className="font-body text-xs text-white/30">
            noindex &middot; nofollow
          </p>
        </div>
      </div>
    </footer>
  );
}
