'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONTENT } from '@/data/siteContent';
import { EditorialReveal, HairlineRule } from '@/components/motion/EditorialReveal';
import { WindowParallax } from '@/components/motion/WindowParallax';
import { EditorialMediaFrame } from '@/components/ui/EditorialMediaFrame';

export function PracticeAreasSection() {
  const [activeId, setActiveId] = useState<string>(SITE_CONTENT.practiceAreas[0].id);
  const activeArea =
    SITE_CONTENT.practiceAreas.find((item) => item.id === activeId) ??
    SITE_CONTENT.practiceAreas[0];

  return (
    <section id="atuacao" className="relative py-16 sm:py-28 lg:py-36 bg-graphite hairline-y">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Cabeçalho da Seção */}
        <EditorialReveal className="mb-12 sm:mb-20">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-champagne">
              {SITE_CONTENT.practiceAreasOverview.index}
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-slatex">
              {SITE_CONTENT.doctor.signature}
            </span>
          </div>
          <HairlineRule />

          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-end mt-8 sm:mt-10">
            <div className="lg:col-span-7">
              <h2 className="font-serif display-section font-light text-ivory">
                {SITE_CONTENT.practiceAreasOverview.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slatex leading-relaxed">
                {SITE_CONTENT.practiceAreasOverview.intro}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* Índice Editorial + Janela Fotográfica Sincronizada */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Lista Editorial (7 cols) */}
          <div className="lg:col-span-7 divide-y divide-ivory/[0.09] border-y border-ivory/[0.09]">
            {SITE_CONTENT.practiceAreas.map((area) => {
              const isSelected = area.id === activeArea.id;
              return (
                <EditorialReveal key={area.id}>
                  <article
                    onMouseEnter={() => setActiveId(area.id)}
                    onClick={() => setActiveId(area.id)}
                    className={`group cursor-pointer py-7 sm:py-10 px-2 sm:px-4 transition-colors ${
                      isSelected ? 'bg-ivory/[0.03]' : 'hover:bg-ivory/[0.015]'
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-8">
                      <span
                        className={`font-mono text-xs tracking-widecode pt-1.5 sm:pt-2 transition-colors ${
                          isSelected ? 'text-champagne' : 'text-slatex/60'
                        }`}
                      >
                        {area.index}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-2 mb-2">
                          <h3 className="font-serif text-2xl sm:text-4xl font-normal text-ivory group-hover:italic transition-all">
                            {area.title}
                          </h3>
                          <span className="text-[10px] uppercase tracking-editorial text-tech">
                            {area.subtitle}
                          </span>
                        </div>

                        <p className="text-sm sm:text-[15px] text-slatex leading-relaxed max-w-2xl mt-2.5 sm:mt-3">
                          {area.description}
                        </p>

                        {/* Foto inline no mobile (< lg) para visualização imediata */}
                        <div className="lg:hidden mt-5 p-2 border border-ivory/[0.09] bg-obsidian/70">
                          <div className="aspect-[4/3] w-full overflow-hidden">
                            <EditorialMediaFrame
                              src={area.imageSrc}
                              alt={area.imageAlt || area.title}
                              objectPosition={area.objectPosition}
                              aspectClass="aspect-[4/3]"
                              slotCode={`PILAR ${area.index}`}
                              slotTitle={area.title}
                              slotInstruction="Fotografia clínica da Dra. Maria Letícia Carvalho."
                            />
                          </div>
                        </div>

                        <p className="text-[10px] sm:text-[11px] uppercase tracking-editorial text-champagne/75 mt-4">
                          {area.statusNote}
                        </p>
                      </div>
                    </div>
                  </article>
                </EditorialReveal>
              );
            })}
          </div>

          {/* Janela Fotográfica Editorial Sticky (Desktop lg+) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <EditorialReveal delay={0.15}>
              <div className="p-2.5 border border-ivory/[0.09] bg-obsidian/70">
                <WindowParallax rangePercent={7} className="aspect-[4/5] w-full">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeArea.id}
                      initial={{ opacity: 0.35 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0.35 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="w-full h-full"
                    >
                      <EditorialMediaFrame
                        src={activeArea.imageSrc}
                        alt={activeArea.imageAlt || activeArea.title}
                        objectPosition={activeArea.objectPosition}
                        aspectClass="aspect-[4/5]"
                        slotCode={`PILAR ${activeArea.index}`}
                        slotTitle={activeArea.title}
                        slotInstruction="Fotografia clínica da Dra. Maria Letícia Carvalho."
                      />
                    </motion.div>
                  </AnimatePresence>
                </WindowParallax>
              </div>
              <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-widecode text-champagne/80">
                <span>PILAR {activeArea.index}</span>
                <span>{activeArea.title}</span>
              </div>
              <p className="text-[11px] text-slatex/80 mt-2 leading-relaxed">
                Cada conduta médica é definida exclusivamente após avaliação individualizada em
                consultório, respeitando critérios clínicos e éticos.
              </p>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
