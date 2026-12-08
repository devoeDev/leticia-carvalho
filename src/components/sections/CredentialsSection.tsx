import { SITE_CONTENT } from '@/data/siteContent';
import { EditorialReveal, HairlineRule } from '@/components/motion/EditorialReveal';

export function CredentialsSection() {
  return (
    <section id="formacao" className="relative py-16 sm:py-28 lg:py-36 bg-graphite hairline-y">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal className="mb-12 sm:mb-16">
          <div className="flex items-center justify-between gap-4 mb-5">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-champagne">
              {SITE_CONTENT.credentials.index}
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-slatex">
              CONFORMIDADE CFM
            </span>
          </div>
          <HairlineRule />

          <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-end mt-8 sm:mt-10">
            <div className="lg:col-span-7">
              <h2 className="font-serif display-section font-light text-ivory">
                {SITE_CONTENT.credentials.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slatex leading-relaxed">
                {SITE_CONTENT.credentials.subtitle}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* Tabela Arquitetônica Minimalista */}
        <div className="divide-y divide-ivory/[0.09] border-y border-ivory/[0.09]">
          {SITE_CONTENT.credentials.items.map((item, idx) => {
            const isConfirmed = item.status === 'confirmed';
            return (
              <EditorialReveal key={item.id} delay={idx * 0.05}>
                <div className="py-6 sm:py-9 grid lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-8 items-baseline">
                  {/* Coluna 1: Categoria e status */}
                  <div className="lg:col-span-3 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isConfirmed ? 'bg-tech' : 'bg-ivory/25'
                      }`}
                    />
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-slatex">
                      {item.label}
                    </span>
                  </div>

                  {/* Coluna 2: Título principal */}
                  <div className="lg:col-span-5">
                    <h3
                      className={`font-serif text-2xl sm:text-3xl font-normal ${
                        isConfirmed ? 'text-ivory' : 'text-ivory/65'
                      }`}
                    >
                      {item.title}
                    </h3>
                    {item.note && (
                      <p className="text-xs sm:text-sm text-slatex/85 mt-2 leading-relaxed">
                        {item.note}
                      </p>
                    )}
                  </div>

                  {/* Coluna 3: Instituição / Referência */}
                  <div className="lg:col-span-4 lg:text-right pt-1 lg:pt-0">
                    <span
                      className={`inline-block text-[10px] sm:text-xs uppercase tracking-editorial px-3 py-1.5 border leading-snug ${
                        isConfirmed
                          ? 'border-champagne/40 text-champagne bg-obsidian/50'
                          : 'border-ivory/10 text-slatex/70'
                      }`}
                    >
                      {item.institutionOrReference}
                    </span>
                  </div>
                </div>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
