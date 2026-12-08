import { ArrowUpRight } from 'lucide-react';
import { SITE_CONTENT, getBookingAction } from '@/data/siteContent';
import { LegalModal } from '@/components/ui/LegalModal';
import { BrandLogo } from '@/components/ui/BrandLogo';

export function FooterSection() {
  const { doctor, social, locationsSection, legal } = SITE_CONTENT;
  const booking = getBookingAction();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-obsidian text-ivory border-t border-ivory/[0.09]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-24">
        <div className="grid md:grid-cols-12 gap-10 sm:gap-12 pb-12 sm:pb-14 border-b border-ivory/[0.08]">
          {/* Coluna 1: Assinatura Institucional + Monograma */}
          <div className="md:col-span-5">
            <BrandLogo variant="footer" />
            <p className="font-serif italic text-xl sm:text-2xl text-ivory/90 mt-6 sm:mt-7">
              “{doctor.signature}”
            </p>
            <p className="text-xs text-slatex mt-3 leading-relaxed">
              {doctor.societyMembership.title} ({doctor.societyMembership.handle})
            </p>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-widecode text-slatex mb-4 sm:mb-5">
              Navegação
            </p>
            <ul className="space-y-2.5 sm:space-y-3 text-xs uppercase tracking-editorial text-ivory/80">
              <li>
                <a href="#sobre" className="hover:text-champagne transition-colors py-0.5 inline-block">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#atuacao" className="hover:text-champagne transition-colors py-0.5 inline-block">
                  Áreas de Atuação
                </a>
              </li>
              <li>
                <a href="#filosofia" className="hover:text-champagne transition-colors py-0.5 inline-block">
                  Filosofia
                </a>
              </li>
              <li>
                <a href="#formacao" className="hover:text-champagne transition-colors py-0.5 inline-block">
                  Formação & Credibilidade
                </a>
              </li>
              <li>
                <a href="#localidades" className="hover:text-champagne transition-colors py-0.5 inline-block">
                  Localidades
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Localidades & Canais Oficiais */}
          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-widecode text-slatex mb-4 sm:mb-5">
              Localidades & Canais
            </p>
            <p className="text-sm text-ivory/90 mb-5">
              {locationsSection.locations.map((l) => l.city).join(' • ')}
            </p>

            <div className="flex flex-col items-start gap-3">
              <a
                href={booking.href}
                target={booking.isExternal ? '_blank' : undefined}
                rel={booking.isExternal ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial text-champagne hover:text-ivory transition-colors py-1"
              >
                {booking.label}
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
              </a>

              <a
                href={social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial text-slatex hover:text-ivory transition-colors py-1"
              >
                {social.instagramHandle}
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
              </a>
            </div>
          </div>
        </div>

        {/* Nota Ética CFM + LGPD */}
        <div className="pt-7 sm:pt-8 space-y-4">
          <p className="text-xs text-slatex/75 leading-relaxed max-w-4xl">{legal.cfmNotice}</p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs text-slatex/65">
            <p>
              © {year} {doctor.name} ({doctor.crm}). Todos os direitos reservados.
            </p>
            <LegalModal triggerLabel="Política de Privacidade (LGPD) & Aviso Legal" />
          </div>
        </div>
      </div>
    </footer>
  );
}
