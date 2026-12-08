'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONTENT } from '@/data/siteContent';
import { EditorialReveal, HairlineRule } from '@/components/motion/EditorialReveal';
import { WindowParallax } from '@/components/motion/WindowParallax';
import { EditorialMediaFrame } from '@/components/ui/EditorialMediaFrame';

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const listRef = useRef<HTMLDivElement>(null);
  const detailImage = SITE_CONTENT.media.philosophyDetailImage;

  useEffect(() => {
    const container = listRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const items = container.querySelectorAll('[data-pillar-card]');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.35, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 84%',
              end: 'top 40%',
              scrub: 0.4,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section id="filosofia" className="relative py-16 sm:py-28 lg:py-36 bg-obsidian">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Topo de seção */}
        <EditorialReveal className="mb-12 sm:mb-24">
          <div className="flex items-center justify-between gap-4 mb-5">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-champagne">
              {SITE_CONTENT.philosophy.index}
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widecode text-slatex">
              06 PILARES
            </span>
          </div>
          <HairlineRule />
        </EditorialReveal>

        {/* Sticky Storytelling Grid (12 Colunas) */}
        <div className="grid lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Coluna Esquerda Fixa (5 cols): Manifesto + Janela Fotográfica */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <EditorialReveal>
              <h2 className="font-serif display-manifesto font-light text-ivory mb-5 sm:mb-6">
                Cada detalhe importa.{' '}
                <span className="block italic text-champagne font-normal mt-1">
                  Cada pessoa é única.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slatex leading-relaxed mb-7 sm:mb-8">
                {SITE_CONTENT.philosophy.subtitle}
              </p>

              <div className="p-2 border border-ivory/[0.08] bg-graphite/40">
                <WindowParallax rangePercent={6} className="aspect-[4/4] w-full">
                  <EditorialMediaFrame
                    src={detailImage.src}
                    alt={detailImage.alt}
                    objectPosition={detailImage.objectPosition}
                    aspectClass="aspect-[4/4]"
                    slotCode="03 • PRECISÃO"
                    slotTitle="Fio e Face em Harmonia"
                    slotInstruction="Fotografia clínica da Dra. Maria Letícia Carvalho."
                  />
                </WindowParallax>
              </div>
            </EditorialReveal>
          </div>

          {/* Coluna Direita (7 cols): Desfile progressivo dos 6 pilares */}
          <div ref={listRef} className="lg:col-span-7 space-y-4 sm:space-y-6">
            {SITE_CONTENT.philosophy.pillars.map((pillar) => (
              <article
                key={pillar.index}
                data-pillar-card
                className="border border-ivory/[0.09] bg-graphite/55 p-6 sm:p-10 transition-colors hover:border-champagne/35"
              >
                <div className="flex items-center justify-between gap-4 pb-4 sm:pb-5 mb-5 sm:mb-6 border-b border-ivory/[0.08]">
                  <span className="font-mono text-xs tracking-widecode text-champagne">
                    PILAR {pillar.index}
                  </span>
                  <span className="w-6 h-[1px] bg-tech/70" />
                </div>

                <h3 className="font-serif text-2xl sm:text-4xl font-normal text-ivory mb-2">
                  {pillar.title}
                </h3>
                <p className="font-serif italic text-lg sm:text-xl text-champagne/90 mb-3.5 sm:mb-4">
                  {pillar.statement}
                </p>
                <p className="text-sm sm:text-[15px] text-slatex leading-relaxed">
                  {pillar.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
