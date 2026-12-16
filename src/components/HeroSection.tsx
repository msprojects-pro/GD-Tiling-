import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data/tilingData';
import { TileImage } from './TileImage';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative bg-[#171717] text-[#FFFFFF] overflow-hidden"
    >
      {/* Full-bleed architectural photograph with solid contrast scrim (zero gradients) */}
      <div className="relative min-h-[600px] lg:min-h-[700px] flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <TileImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            loading="eager"
            fallbackTitle="G.D Tiling — South Wales"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#171717]/68" aria-hidden="true" />
        </div>

        {/* Hero Main Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-16 pb-14 lg:pt-24 lg:pb-20 flex-1 flex items-center">
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="text-sm font-medium tracking-wide text-[#C5A34A] mb-4">
              Pontypridd · Rhondda Cynon Taf · South Wales
            </p>

            <h1
              id="hero-heading"
              className="font-display font-bold text-[#FFFFFF] leading-[1.08] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2.35rem, 4.5vw, 4.1rem)' }}
            >
              Expert Wall &amp; Floor Tiling Across South Wales
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#F5F3ED] leading-relaxed max-w-2xl">
              Led by Gerwyn Davies with 20 years of hands-on trade experience, G.D Tiling delivers
              precision preparation, clean grout lines, and dependable finishes across every wall
              and floor installation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold bg-[#C5A34A] text-[#171717] hover:bg-[#B4933E] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold bg-[#171717]/80 text-[#FFFFFF] border border-[#FFFFFF]/40 hover:border-[#C5A34A] hover:text-[#C5A34A] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#C5A34A]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Full-width Architectural Proof Strip */}
        <div className="relative z-10 bg-[#171717] border-t border-[#2E2E2E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#2E2E2E]">
              <div className="py-5 sm:pr-6">
                <dt className="text-xs text-[#A3A3A3]">Trade Experience</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-[#FFFFFF] tabular-nums">
                  20 Years
                </dd>
              </div>
              <div className="py-5 sm:px-6">
                <dt className="text-xs text-[#A3A3A3]">Specialist Scope</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-[#FFFFFF]">
                  All Wall &amp; Floor Tiling
                </dd>
              </div>
              <div className="py-5 sm:px-6">
                <dt className="text-xs text-[#A3A3A3]">Service Area</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-[#FFFFFF]">
                  Pontypridd &amp; RCT
                </dd>
              </div>
              <div className="py-5 sm:pl-6">
                <dt className="text-xs text-[#A3A3A3]">Estimates</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-[#C5A34A]">
                  Free Written Quotes
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
