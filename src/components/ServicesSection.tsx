import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Grid2x2, Layers, ShieldCheck } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/tilingData';
import { TileImage } from './TileImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const SECONDARY_ICONS: Record<string, typeof Grid2x2> = {
  'kitchen-splashbacks': Grid2x2,
  'victorian-geometric': Layers,
  'substrate-repairs-outdoor': ShieldCheck,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const featuredServices = SERVICES.filter((s) => s.featured);
  const secondaryServices = SERVICES.filter((s) => !s.featured);

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  const handleEnquire = (service: ServiceItem) => {
    onSelectService(service.title);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#FFFFFF] py-20 lg:py-28 border-b border-[#E5E1D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...revealProps}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#E5E1D8]"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#83661F]">Our Services</p>
            <h2
              id="services-heading"
              className="mt-3 font-display font-bold text-[#171717] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-balance"
            >
              All Aspects of Wall &amp; Floor Tiling Undertaken
            </h2>
          </div>

          <p className="text-base text-[#686868] max-w-md leading-relaxed">
            From single-room kitchen splashbacks to complete home floor installations, every project
            is measured, prepared, and finished to exacting standards.
          </p>
        </motion.div>

        {/* Row 1: Two Featured Photo Service Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredServices.map((service) => (
            <motion.article
              key={service.id}
              {...revealProps}
              className="bg-[#F5F3ED] border border-[#E5E1D8] flex flex-col justify-between"
            >
              <div>
                {service.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E5E1D8]">
                    <TileImage
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-7 sm:p-8">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#686868]">
                    <span className="font-semibold text-[#83661F] tabular-nums">
                      {service.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.category}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl sm:text-[1.75rem] font-bold text-[#171717] leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#686868] leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 pt-5 border-t border-[#DFDBD0]">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-[#171717]"
                      >
                        <Check
                          className="w-4 h-4 text-[#83661F] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-7 sm:px-8 pb-7 pt-2">
                <button
                  type="button"
                  onClick={() => handleEnquire(service)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#83661F] transition-colors duration-150 py-2 whitespace-nowrap shrink-0"
                >
                  <span>Request Quote for {service.category}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C5A34A]" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Row 2: Three Specialist Service Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {secondaryServices.map((service) => {
            const IconComponent = SECONDARY_ICONS[service.id] || Grid2x2;
            return (
              <motion.article
                key={service.id}
                {...revealProps}
                className="bg-[#FFFFFF] border border-[#E5E1D8] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center justify-center w-11 h-11 bg-[#171717] text-[#C5A34A]">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-[#686868] tabular-nums">
                      {service.number} {service.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-[#171717] leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#686868] leading-relaxed">{service.summary}</p>

                  <ul className="mt-5 space-y-2 pt-4 border-t border-[#F0EDE6]">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2 text-sm text-[#171717]"
                      >
                        <Check
                          className="w-4 h-4 text-[#83661F] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] hover:text-[#83661F] transition-colors duration-150 py-1.5 whitespace-nowrap shrink-0"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C5A34A]" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
