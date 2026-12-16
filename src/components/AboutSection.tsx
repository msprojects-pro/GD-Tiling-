import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_IMAGE, BUSINESS_INFO } from '../data/tilingData';
import { TileImage } from './TileImage';

const CRAFT_PILLARS = [
  {
    title: '20 Years of Hands-On Craft',
    description:
      'Two decades working with ceramic, large-format porcelain, natural stone, and traditional geometric tiles across South Wales.',
  },
  {
    title: 'Thorough Substrate Preparation',
    description:
      'Every floor and wall is properly levelled, primed, and waterproofed before the first tile is laid so finishes remain solid for years.',
  },
  {
    title: 'Clean, Respectful Workmanship',
    description:
      'Dust sheets, tidy daily clean-downs, and punctual arrivals ensure minimal disruption to your household from day one to completion.',
  },
  {
    title: 'Direct Service from Gerwyn',
    description:
      'From initial site visit and free quotation through to final grouting and silicone sealing, you deal directly with the craftsman doing the work.',
  },
];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F5F3ED] py-20 lg:py-28 border-b border-[#E5E1D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Story & Craft Standards */}
          <motion.div {...revealProps} className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#9A7A2C]">
                About G.D Tiling
              </p>

              <h2
                id="about-heading"
                className="mt-3 font-display font-bold text-[#171717] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-balance"
              >
                Built on Twenty Years of Pride, Precision &amp; Local Trust
              </h2>

              <div className="mt-6 space-y-4 text-base text-[#686868] leading-relaxed">
                <p>
                  Founded and run by{' '}
                  <strong className="font-semibold text-[#171717]">{BUSINESS_INFO.owner}</strong>,
                  G.D Tiling has spent 20 years earning a reputation across Pontypridd, Rhondda
                  Cynon Taf, and wider South Wales for work that looks sharp on day one and stands
                  up to everyday family life.
                </p>
                <p>
                  Whether transforming a compact family bathroom, levelling an open-plan kitchen
                  floor for large-format porcelain, or restoring a Victorian entrance hallway, every
                  project receives the same careful layout planning, laser-checked alignment, and
                  unhurried finishing.
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#DFDBD0]">
              {CRAFT_PILLARS.map((pillar) => (
                <div key={pillar.title} className="space-y-1.5">
                  <h3 className="font-display text-xl font-semibold text-[#171717]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#686868] leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Full-height Craftsmanship Photograph */}
          <motion.div {...revealProps} className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col bg-[#FFFFFF] border border-[#E5E1D8] p-3">
              <div className="relative flex-1 min-h-[340px] lg:min-h-[480px] overflow-hidden">
                <TileImage
                  src={ABOUT_IMAGE.src}
                  alt={ABOUT_IMAGE.alt}
                  fallbackTitle="Precision Laser-Aligned Tiling"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="pt-3 px-1 flex items-center justify-between gap-4 text-xs text-[#686868]">
                <span>Laser-aligned rectified porcelain &amp; levelling clip installation</span>
                <span className="font-semibold text-[#171717] whitespace-nowrap shrink-0 tabular-nums">
                  Est. 20+ Years
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
