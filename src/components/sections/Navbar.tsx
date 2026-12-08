'use client';

import { useState, useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONTENT, getBookingAction } from '@/data/siteContent';
import { BrandLogo } from '@/components/ui/BrandLogo';

const NAV_LINKS = [
  { index: '01', label: 'Sobre', href: '#sobre' },
  { index: '02', label: 'Atuação', href: '#atuacao' },
  { index: '03', label: 'Filosofia', href: '#filosofia' },
  { index: '04', label: 'Formação', href: '#formacao' },
  { index: '05', label: 'Localidades', href: '#localidades' },
  { index: '06', label: 'Instagram', href: '#instagram' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const booking = getBookingAction();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-graphite/92 backdrop-blur-md border-b border-ivory/[0.08] py-3 sm:py-3.5'
          : 'bg-obsidian/65 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none border-b border-ivory/[0.05] lg:border-transparent py-3.5 sm:py-5 lg:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-2 sm:gap-4">
        {/* Esquerda: Logo Editorial ("Dra. Maria Letícia" + Monograma ML) */}
        <a
          href="#inicio"
          aria-label={`${SITE_CONTENT.doctor.brandDisplayName} — Início`}
          className="group shrink-0 focus:outline-none"
        >
          <BrandLogo variant="header" />
        </a>

        {/* Centro/Direita: Links desktop com sublinhado animado */}
        <nav
          className="hidden xl:flex items-center gap-7"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-xs uppercase tracking-editorial text-slatex hover:text-ivory transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1px] w-full origin-right scale-x-0 bg-champagne transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Direita: CTA + Menu Fullscreen */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={booking.href}
            target={booking.isExternal ? '_blank' : undefined}
            rel={booking.isExternal ? 'noopener noreferrer' : undefined}
            className="hidden md:inline-flex items-center gap-2 border border-ivory/20 hover:border-champagne/70 bg-obsidian/60 backdrop-blur-sm px-4 py-2 text-[11px] uppercase tracking-editorial text-ivory transition-colors whitespace-nowrap shrink-0"
          >
            Agendar consulta
            <ArrowUpRight className="w-3.5 h-3.5 text-champagne" strokeWidth={1.25} />
          </a>

          {/* Menu Fullscreen Editorial (Mobile + Tablet/Notebook compacto) */}
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Abrir menu de navegação"
                className="xl:hidden inline-flex items-center justify-center gap-2 border border-ivory/15 hover:border-champagne/60 bg-obsidian/70 backdrop-blur-sm min-h-[40px] px-3 sm:px-3.5 py-2 text-[10px] sm:text-[11px] uppercase tracking-editorial text-ivory transition-colors"
              >
                <span className="hidden min-[400px]:inline">Menu</span>
                <Menu className="w-4 h-4 text-champagne" strokeWidth={1.25} />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-obsidian/96 backdrop-blur-lg" />
              <Dialog.Content className="fixed inset-0 z-50 flex flex-col justify-between p-5 sm:p-12 text-ivory overflow-y-auto focus:outline-none">
                <div className="flex items-center justify-between gap-3 pb-5 border-b border-ivory/10">
                  <div>
                    <Dialog.Title className="sr-only">
                      {SITE_CONTENT.doctor.brandDisplayName}
                    </Dialog.Title>
                    <BrandLogo variant="header" />
                  </div>

                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Fechar menu"
                      className="inline-flex items-center gap-2 border border-ivory/15 hover:border-champagne/60 min-h-[40px] px-3.5 py-2 text-[10px] sm:text-[11px] uppercase tracking-editorial text-ivory transition-colors shrink-0"
                    >
                      <span>Fechar</span>
                      <X className="w-4 h-4 text-champagne" strokeWidth={1.25} />
                    </button>
                  </Dialog.Close>
                </div>

                <nav className="my-auto py-8 grid sm:grid-cols-2 gap-x-12 gap-y-2 sm:gap-y-5">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline gap-4 py-3.5 border-b border-ivory/[0.08] hover:border-champagne/50 transition-colors"
                    >
                      <span className="text-xs tracking-widecode text-champagne font-mono">
                        {link.index}
                      </span>
                      <span className="font-serif text-2xl sm:text-4xl text-ivory group-hover:italic transition-all">
                        {link.label}
                      </span>
                    </a>
                  ))}
                </nav>

                <div className="pt-5 border-t border-ivory/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="font-serif italic text-lg sm:text-xl text-champagne">
                    “{SITE_CONTENT.doctor.signature}”
                  </p>
                  <a
                    href={booking.href}
                    target={booking.isExternal ? '_blank' : undefined}
                    rel={booking.isExternal ? 'noopener noreferrer' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ivory text-obsidian px-6 py-3.5 text-xs uppercase tracking-editorial font-medium"
                  >
                    Agendar consulta
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
