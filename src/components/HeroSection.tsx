import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CalendarDays,
  FileText,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { SITE_CONTENT } from '../constants/siteContent';

export const HeroSection: React.FC = () => {
  const [bgError, setBgError] = useState(false);

  const whatsappLink = `https://wa.me/${SITE_CONTENT.contact.whatsappInternational}?text=${encodeURIComponent(
    'السلام علیکم! مجھے جامعہ اسلامیہ محمودیہ کے 35 روزہ انگلش لینگویج کورس کے متعلق معلومات درکار ہیں۔'
  )}`;

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative bg-[#053D29] text-white py-10 sm:py-14 lg:py-20 lg:min-h-[500px] px-4 sm:px-6 overflow-hidden border-b-4 border-[#F59E0B] flex items-center"
    >
      {/* Full Unobstructed Jamia Building Photo */}
      {!bgError && SITE_CONTENT.hero.heroBgUrl && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img
            src={SITE_CONTENT.hero.heroBgUrl}
            alt={SITE_CONTENT.hero.heroBgAlt}
            onError={() => setBgError(true)}
            className="w-full h-full object-cover object-center"
          />
        </div>
      )}

      {/* Feather-Soft Atmospheric Color Blend (keeps full building vivid while lifting text contrast) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-l from-[#04241C]/72 via-[#04241C]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#031D16]/70 via-[#031D16]/15 to-transparent"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl text-center lg:text-right mx-auto lg:mx-0"
        >
          {/* Translucent Location Pill */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#04241C]/65 backdrop-blur-sm border border-[#FDE047]/55 px-4 py-1 text-[#FEF08A] mb-3.5 shadow-md">
            <MapPin className="w-4 h-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span className="font-urdu-heavy text-xs sm:text-sm">
              {SITE_CONTENT.hero.subheading}
            </span>
          </div>

          {/* Luminous High-Contrast Title Floating Over Photo */}
          <h1 className="font-urdu-heading text-3xl sm:text-5xl lg:text-[3.4rem] text-white leading-[1.35] mb-3 text-balance [text-shadow:0_3px_16px_rgba(0,0,0,0.85),0_1px_4px_rgba(0,0,0,0.95)]">
            <span className="text-[#FDE047]">35 روزہ</span> انگلش لینگویج کورس
          </h1>

          {/* Clear Subheading */}
          <p className="font-urdu-body text-base sm:text-xl text-white mb-6 [text-shadow:0_2px_12px_rgba(0,0,0,0.9),0_1px_3px_rgba(0,0,0,0.95)]">
            {SITE_CONTENT.hero.heading}
          </p>

          {/* Compact Translucent Date Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#042E22]/70 backdrop-blur-sm border border-[#34D399]/50 px-4 py-2.5 text-right shadow-md">
              <div className="flex items-center gap-1.5 text-[#6EE7B7] shrink-0">
                <CalendarDays className="w-4 h-4" aria-hidden="true" />
                <span className="font-urdu-heavy text-xs sm:text-sm">
                  {SITE_CONTENT.announcement.dates[0].label}
                </span>
              </div>
              <span className="font-urdu-heavy text-sm sm:text-base text-white">
                <span className="font-ltr tabular-nums">
                  {SITE_CONTENT.announcement.dates[0].dayNumber}
                </span>{' '}
                {SITE_CONTENT.announcement.dates[0].monthYear}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#78350F]/72 backdrop-blur-sm border border-[#FBBF24]/55 px-4 py-2.5 text-right shadow-md">
              <div className="flex items-center gap-1.5 text-[#FDE68A] shrink-0">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span className="font-urdu-heavy text-xs sm:text-sm">
                  {SITE_CONTENT.announcement.dates[1].label}
                </span>
              </div>
              <span className="font-urdu-heavy text-sm sm:text-base text-white">
                <span className="font-ltr tabular-nums">
                  {SITE_CONTENT.announcement.dates[1].dayNumber}
                </span>{' '}
                {SITE_CONTENT.announcement.dates[1].monthYear}
              </span>
            </div>
          </div>

          {/* Crisp Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('#admission-form')}
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-xl font-urdu-heavy text-base sm:text-lg text-[#052E16] bg-gradient-to-l from-[#FEF08A] via-[#FBBF24] to-[#F59E0B] hover:brightness-105 shadow-[0_10px_28px_rgba(0,0,0,0.45)] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <FileText className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{SITE_CONTENT.hero.primaryButton}</span>
            </button>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-xl font-urdu-heavy text-base sm:text-lg text-white bg-[#16A34A]/92 hover:bg-[#15803D] backdrop-blur-sm border border-white/35 shadow-[0_10px_24px_rgba(0,0,0,0.35)] active:scale-[0.99] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{SITE_CONTENT.hero.secondaryButton}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
