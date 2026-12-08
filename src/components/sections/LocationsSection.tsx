'use client';

import * as Tabs from '@radix-ui/react-tabs';
import { MapPin, Clock, ArrowUpRight, Info } from 'lucide-react';
import { SITE_CONTENT, getBookingAction } from '@/data/siteContent';
import { EditorialReveal, HairlineRule } from '@/components/motion/EditorialReveal';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function LocationsSection() {
  const { locations } = SITE_CONTENT.locationsSection;

  return (
    <section id="localidades" className="relative py-16 sm:py-28 lg:py-36 bg-obsidian">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal className="mb-12 sm:mb-20">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-champagne">
              {SITE_CONTENT.locationsSection.index}
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-slatex">
              ARACAJU • ITABAIANA • SÃO PAULO
            </span>
          </div>
          <HairlineRule />

          <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-end mt-8 sm:mt-10">
            <div className="lg:col-span-7">
              <h2 className="font-serif display-section font-light text-ivory">
                {SITE_CONTENT.locationsSection.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slatex leading-relaxed">
                {SITE_CONTENT.locationsSection.subtitle}
              </p>
            </div>
          </div>
        </EditorialReveal>

        <EditorialReveal delay={0.1}>
          <Tabs.Root defaultValue={locations[0].id} className="w-full">
            {/* Abas Editoriais das 3 Cidades */}
            <Tabs.List
              aria-label="Localidades de atendimento"
              className="grid grid-cols-1 sm:grid-cols-3 border border-ivory/[0.1] bg-graphite/50"
            >
              {locations.map((loc, idx) => (
                <Tabs.Trigger
                  key={loc.id}
                  value={loc.id}
                  className={`group text-left px-5 py-5 sm:px-8 sm:py-7 transition-colors focus:outline-none data-[state=active]:bg-navy/55 border-l-2 border-l-transparent data-[state=active]:border-l-champagne sm:border-l-0 sm:border-b-2 sm:border-b-transparent sm:data-[state=active]:border-b-champagne ${
                    idx > 0 ? 'border-t sm:border-t-0 sm:border-l border-ivory/[0.08]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-widecode text-slatex group-data-[state=active]:text-champagne mb-1.5 sm:mb-2">
                    <span>0{idx + 1}</span>
                    <span>{loc.tag}</span>
                  </div>
                  <p className="font-serif text-2xl sm:text-4xl text-ivory font-normal">
                    {loc.city}{' '}
                    <span className="text-sm sm:text-base font-sans tracking-widest text-slatex">
                      /{loc.state}
                    </span>
                  </p>
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            {/* Painel da Cidade Selecionada */}
            {locations.map((loc) => {
              const booking = getBookingAction(loc.city);
              return (
                <Tabs.Content
                  key={loc.id}
                  value={loc.id}
                  className="border-x border-b border-ivory/[0.1] bg-graphite/40 p-5 sm:p-10 lg:p-12 focus:outline-none"
                >
                  <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                      <div>
                        <span className="text-[10px] uppercase tracking-widecode text-tech">
                          {loc.tag}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-4xl text-ivory font-normal mt-2">
                          Atendimento em {loc.city}
                        </h3>
                        <p className="text-sm sm:text-base text-slatex mt-2 leading-relaxed">
                          {loc.summary}
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 pt-5 sm:pt-6 border-t border-ivory/[0.08]">
                        <div className="flex items-start gap-3">
                          <MapPin
                            className="w-4 h-4 text-champagne mt-1 shrink-0"
                            strokeWidth={1.25}
                          />
                          <div>
                            <p className="text-[10px] uppercase tracking-widecode text-ivory/80">
                              Endereço
                            </p>
                            <p className="text-sm text-slatex mt-1 leading-relaxed">
                              {loc.address
                                ? loc.address
                                : 'Informações detalhadas mediante agendamento / atualização.'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Clock
                            className="w-4 h-4 text-champagne mt-1 shrink-0"
                            strokeWidth={1.25}
                          />
                          <div>
                            <p className="text-[10px] uppercase tracking-widecode text-ivory/80">
                              Horários & Disponibilidade
                            </p>
                            <p className="text-sm text-slatex mt-1 leading-relaxed">
                              {loc.schedule ? loc.schedule : loc.availabilityNote}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bloco de Solicitação de Agendamento */}
                    <div className="lg:col-span-5 border border-ivory/[0.1] bg-obsidian/80 p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-widecode text-champagne mb-2">
                          Agendamento Individualizado
                        </p>
                        <p className="font-serif text-2xl text-ivory font-normal mb-3">
                          Solicite informações de agenda para {loc.city}
                        </p>
                        <p className="text-xs text-slatex leading-relaxed mb-6">
                          {SITE_CONTENT.booking.whatsappNumberE164
                            ? 'Clique abaixo para iniciar atendimento com a equipe e consultar datas disponíveis.'
                            : SITE_CONTENT.booking.pendingChannelNote}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <MagneticButton
                          href={booking.href}
                          external={booking.isExternal}
                          variant="primary"
                          className="w-full"
                        >
                          {booking.label}
                          <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
                        </MagneticButton>

                        <div className="flex items-center gap-2 text-[11px] text-slatex/75 pt-1">
                          <Info className="w-3.5 h-3.5 text-tech shrink-0" strokeWidth={1.25} />
                          <span>{SITE_CONTENT.doctor.fullIdentification}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tabs.Content>
              );
            })}
          </Tabs.Root>
        </EditorialReveal>
      </div>
    </section>
  );
}
