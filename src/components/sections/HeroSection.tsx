'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { SITE_CONTENT, getBookingAction } from '@/data/siteContent';
import { MagneticButton } from '@/components/ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const heroPhoto = SITE_CONTENT.media.heroSurgeryImage;
  const hasRealHeroPhoto = Boolean(heroPhoto.src && heroPhoto.src.trim().length > 0);
  const booking = getBookingAction();

  useEffect(() => {
    const section = sectionRef.current;
    const bgLayer = bgLayerRef.current;
    const content = contentRef.current;
    if (!section || !bgLayer || !content) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const isDesktop = window.innerWidth >= 1024;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.querySelectorAll('[data-hero-reveal]'),
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.08,
        }
      );

      if (isDesktop) {
        gsap.fromTo(
          bgLayer,
          { scale: 1.08, yPercent: 0 },
          {
            scale: 1.0,
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        gsap.to(content, {
          yPercent: -8,
          opacity: 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-obsidian"
    >
      {/* Atmosfera ambiente sutil à esquerda (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-1/4 left-[8%] w-[420px] h-[420px] rounded-full bg-navy/25 blur-[140px] z-0"
      />

      {/* DESKTOP: Camada Fotográfica Cirúrgica em Parallax na metade direita */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[56%] overflow-hidden z-0">
        <div ref={bgLayerRef} className="relative w-full h-full will-change-transform">
          {hasRealHeroPhoto && (
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              priority
              sizes="58vw"
              style={{ objectPosition: heroPhoto.objectPositionDesktop }}
              className="object-cover"
            />
          )}
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-obsidian/75 to-transparent"
        />
      </div>

      {/* MOBILE / TABLET: Palco Fotográfico Superior dedicado (preserva rosto, mãos e focos sem texto em cima) */}
      <div className="lg:hidden relative w-full h-[46svh] min-h-[300px] max-h-[440px] mt-16 overflow-hidden">
        {hasRealHeroPhoto && (
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: '46% 36%' }}
            className="object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-obsidian/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian via-obsidian/75 to-transparent"
        />
      </div>

      {/* Espaçador superior para navbar fixa (Desktop) */}
      <div className="hidden lg:block h-24" />

      {/* Tipografia Editorial Assimétrica */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pt-2 pb-10 sm:py-12 lg:py-16 will-change-transform"
      >
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div
              data-hero-reveal
              className="inline-flex items-center gap-2.5 sm:gap-3 text-[9.5px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-widecode text-champagne mb-5 sm:mb-7"
            >
              <span className="w-5 sm:w-7 h-[1px] bg-champagne/70 shrink-0" />
              <span>{SITE_CONTENT.hero.eyebrow}</span>
            </div>

            <h1
              data-hero-reveal
              className="font-serif display-hero font-light text-ivory mb-5 sm:mb-6"
            >
              <span className="block">{SITE_CONTENT.hero.headlineLine1}</span>
              <span className="block italic font-normal text-ivory/95">
                {SITE_CONTENT.hero.headlineLine2}
              </span>
            </h1>

            <p
              data-hero-reveal
              className="text-sm sm:text-lg text-slatex max-w-lg leading-relaxed mb-3.5 sm:mb-4"
            >
              {SITE_CONTENT.hero.complement}
            </p>

            <p
              data-hero-reveal
              className="font-serif italic text-lg sm:text-2xl text-champagne/95 mb-7 sm:mb-9"
            >
              “{SITE_CONTENT.doctor.signature}”
            </p>

            <div
              data-hero-reveal
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <MagneticButton
                href={booking.href}
                external={booking.isExternal}
                variant="primary"
                className="w-full sm:w-auto"
              >
                {SITE_CONTENT.hero.primaryCta}
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
              </MagneticButton>

              <MagneticButton
                href="#sobre"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                {SITE_CONTENT.hero.secondaryCta}
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Base da Hero: Credencial institucional & Indicador minimalista de scroll */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pb-6 pt-4 sm:pb-7 sm:pt-5 border-t border-ivory/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-obsidian/70 backdrop-blur-[2px]">
        <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-editorial text-slatex">
          <span className="text-ivory/90">{SITE_CONTENT.doctor.societyMembership.title}</span>
          <span className="text-champagne/60">•</span>
          <a
            href={SITE_CONTENT.doctor.societyMembership.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-champagne hover:text-ivory transition-colors"
          >
            {SITE_CONTENT.doctor.societyMembership.handle}
          </a>
        </div>

        <a
          href="#sobre"
          className="inline-flex items-center gap-2.5 text-[10px] uppercase tracking-widecode text-slatex hover:text-ivory transition-colors"
        >
          <span>Explorar</span>
          <ArrowDown className="w-3.5 h-3.5 text-champagne animate-bounce" strokeWidth={1.25} />
        </a>
      </div>
    </section>
  );
}
