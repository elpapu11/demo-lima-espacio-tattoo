import { useState } from 'react';
import { Logo } from './Logo';

const navLinks = [
  { label: 'Artistas', href: '#artistas' },
  { label: 'Trabajos', href: '#trabajos' },
  { label: 'Estilos', href: '#estilos' },
  { label: 'Reservar', href: '#reservar' },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(17,17,17,0.08)]"
      style={{ backgroundColor: 'rgba(247, 243, 236, 0.92)', backdropFilter: 'blur(12px)' }}>
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center">
          <Logo className="h-10 w-auto" />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-body text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-250 group"
            >
              {link.label}
              <span className="absolute left-0 -bottom-1 w-full h-px bg-text-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-250" />
            </a>
          ))}
          <a
            href="#reservar"
            className="font-body text-[13px] font-medium text-white px-5 py-2.5 transition-colors duration-250 hover:bg-accent-dark"
            style={{ backgroundColor: '#A23A3A' }}
          >
            Cotizar
          </a>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`block w-5 h-px bg-text-primary transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`} />
          <span className={`block w-5 h-px bg-text-primary transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-text-primary transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[rgba(17,17,17,0.08)] px-6 py-4 space-y-4"
          style={{ backgroundColor: 'rgba(247, 243, 236, 0.98)' }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block font-body text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservar"
            className="inline-block font-body text-[13px] font-medium text-white px-5 py-2.5"
            style={{ backgroundColor: '#A23A3A' }}
            onClick={() => setMenuOpen(false)}
          >
            Cotizar
          </a>
        </div>
      )}
    </nav>
  );
}
