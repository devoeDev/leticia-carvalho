import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONTENT } from '@/data/siteContent';
import { EditorialReveal, HairlineRule } from '@/components/motion/EditorialReveal';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function InstagramSection() {
  const { instagramSection, social, doctor } = SITE_CONTENT;

  return (
    <section id="instagram" className="relative py-16 sm:py-28 lg:py-36 bg-graphite hairline-t">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal className="mb-12 sm:mb-20">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-champagne">
              {instagramSection.index}
            </span>
            <a
              href={social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-slatex hover:text-ivory transition-colors"
            >
              {social.instagramHandle}
            </a>
          </div>
          <HairlineRule />

          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-end mt-8 sm:mt-10">
            <div className="lg:col-span-7">
              <h2 className="font-serif display-section font-light text-ivory">
                {instagramSection.title}
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col lg:items-end justify-between gap-5">
              <p className="text-sm sm:text-base text-slatex leading-relaxed">
                {instagramSection.subtitle}
              </p>
              <MagneticButton
                href={social.instagramUrl}
                external
                variant="outline"
                className="w-full sm:w-auto"
              >
                {instagramSection.ctaLabel}
                <ArrowUpRight className="w-4 h-4 text-champagne" strokeWidth={1.25} />
              </MagneticButton>
            </div>
          </div>
        </EditorialReveal>

        {/* Layout Curatorial Editorial (3 pranchas reais do perfil) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {instagramSection.curatedSlots.map((slot, idx) => {
            const hasRealPostImage = Boolean(slot.imageSrc && slot.imageSrc.trim().length > 0);
            return (
              <EditorialReveal key={slot.id} delay={idx * 0.08}>
                <a
                  href={slot.postUrl || social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-ivory/[0.09] hover:border-champagne/45 bg-obsidian/70 transition-colors h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/4] sm:aspect-[4/5] w-full overflow-hidden border-b border-ivory/[0.08] bg-obsidian">
                      {hasRealPostImage ? (
                        <>
                          <Image
                            src={slot.imageSrc!}
                            alt={slot.caption}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            style={{ objectPosition: slot.objectPosition || '50% 30%' }}
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent"
                          />
                        </>
                      ) : (
                        <div className="w-full h-full p-7 flex flex-col justify-between bg-gradient-to-b from-graphite/60 to-obsidian">
                          <span className="text-[10px] uppercase tracking-widecode text-champagne">
                            {slot.category}
                          </span>
                          <p className="font-serif italic text-2xl text-ivory/95">“{slot.caption}”</p>
                          <span className="text-[10px] uppercase tracking-editorial text-slatex">
                            {doctor.crm}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-widecode text-champagne mb-2.5">
                        <span>PRANCHA {slot.index}</span>
                        <span>{slot.category}</span>
                      </div>
                      <p className="font-serif italic text-xl text-ivory/90 leading-snug">
                        “{slot.caption}”
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 py-4 border-t border-ivory/[0.07] flex items-center justify-between gap-3">
                    <span className="text-[11px] uppercase tracking-editorial text-slatex group-hover:text-ivory transition-colors">
                      Ver no Instagram oficial
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-champagne transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.25}
                    />
                  </div>
                </a>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
