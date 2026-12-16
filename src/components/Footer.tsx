import { Mail, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/tilingData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#171717] text-[#FFFFFF] border-t border-[#2B2B2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2B2B2B]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" aria-label="G.D Tiling Home">
              <BrandLogo variant="dark" />
            </a>
            <p className="text-sm text-[#B8B8B8] leading-relaxed max-w-sm">
              Specialist wall and floor tiling across South Wales, Pontypridd and Rhondda Cynon
              Taf. Led by {BUSINESS_INFO.owner} with {BUSINESS_INFO.experienceYears} years of
              experience.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-semibold text-[#FFFFFF] mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#B8B8B8]">
              <li>
                <a href="#home" className="hover:text-[#C5A34A] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#C5A34A] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C5A34A] transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C5A34A] transition-colors">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#C5A34A] transition-colors">
                  Free Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-semibold text-[#FFFFFF] mb-4">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#B8B8B8]">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#C5A34A] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C5A34A]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#C5A34A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A34A]" aria-hidden="true" />
                  <span>WhatsApp Gerwyn Davies</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#C5A34A] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C5A34A]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9A9A9A]">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Wall &amp; Floor Tiling Specialist · Pontypridd, RCT &amp; South Wales</p>
        </div>
      </div>
    </footer>
  );
}
