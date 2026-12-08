import { SITE_CONTENT } from '@/data/siteContent';
import { EditorialReveal, HairlineRule } from '@/components/motion/EditorialReveal';
import { WindowParallax } from '@/components/motion/WindowParallax';
import { EditorialMediaFrame } from '@/components/ui/EditorialMediaFrame';

export function AboutSection() {
  const portrait = SITE_CONTENT.media.aboutPortraitImage;

  return (
    <section id="sobre" className="relative py-16 sm:py-28 lg:py-36 bg-obsidian">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Cabeçalho de seção */}
        <EditorialReveal className="mb-12 sm:mb-20">
          <div className="flex items-center justify-between gap-4 mb-5">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-champagne">
              {SITE_CONTENT.about.index}
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-slatex">
              {SITE_CONTENT.doctor.crm}
            </span>
          </div>
          <HairlineRule />
        </EditorialReveal>

        {/* Grid Assimétrico de 12 Colunas */}
        <div className="grid lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Coluna Esquerda (5 cols): Retrato Editorial com Parallax de Janela */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="p-2 sm:p-2.5 border border-ivory/[0.09] bg-graphite/50">
                <WindowParallax rangePercent={8} className="aspect-[4/5] w-full">
                  <EditorialMediaFrame
                    src={portrait.src}
                    alt={portrait.alt}
                    objectPosition={portrait.objectPosition}
                    aspectClass="aspect-[4/5]"
                    slotCode="01 • RETRATO EDITORIAL"
                    slotTitle="Fotografia de Perfil Real"
                    slotInstruction="Adicione o retrato oficial da Dra. Maria Letícia em media.aboutPortraitImage.src."
                  />
                </WindowParallax>
              </div>

              <div className="mt-4 sm:mt-5 pt-4 border-t border-ivory/[0.08] flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-serif text-lg sm:text-xl text-ivory">{SITE_CONTENT.doctor.name}</p>
                  <p className="text-[10px] uppercase tracking-widecode text-slatex mt-1">
                    {SITE_CONTENT.doctor.role} • {SITE_CONTENT.doctor.crm}
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-editorial text-champagne">
                  {SITE_CONTENT.doctor.societyMembership.handle}
                </span>
              </div>
            </EditorialReveal>
          </div>

          {/* Coluna Direita (7 cols): Manifesto Biográfico + Slots Curriculares */}
          <div className="lg:col-span-7 lg:pl-4">
            <EditorialReveal delay={0.1}>
              <h2 className="font-serif display-section font-light text-ivory mb-6 sm:mb-8">
                {SITE_CONTENT.about.title}
              </h2>

              <blockquote className="my-7 sm:my-9 pl-5 sm:pl-6 border-l border-champagne/60">
                <p className="font-serif italic text-2xl sm:text-4xl text-champagne font-normal leading-snug">
                  “{SITE_CONTENT.doctor.signature}”
                </p>
              </blockquote>

              <div className="space-y-4 sm:space-y-5 text-[15px] sm:text-[17px] text-slatex leading-relaxed">
                {SITE_CONTENT.about.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </EditorialReveal>

            {/* Estrutura arquitetônica preparada para expansão curricular futura */}
            <EditorialReveal delay={0.2} className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t border-ivory/[0.09]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">
                <span className="text-[10px] uppercase tracking-widecode text-ivory/85">
                  Trajetória & Qualificações
                </span>
                <span className="text-[10px] uppercase tracking-editorial text-slatex">
                  Estrutura Curricular
                </span>
              </div>

              <div className="divide-y divide-ivory/[0.08] border-y border-ivory/[0.08]">
                {SITE_CONTENT.about.academicExpansionSlots.map((slot) => (
                  <div
                    key={slot.label}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-editorial text-ivory font-medium">
                        {slot.label}
                      </p>
                      <p className="text-xs text-slatex/80 mt-1 leading-relaxed">{slot.detail}</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-widecode text-champagne/80 sm:whitespace-nowrap">
                      {slot.status}
                    </span>
                  </div>
                ))}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
