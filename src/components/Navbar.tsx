import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { SITE_CONTENT } from '../constants/siteContent';
import { InstitutionEmblem } from './IslamicOrnaments';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-200 bg-white/95 backdrop-blur-md border-b border-emerald-950/10 ${
        scrolled ? 'shadow-[0_8px_28px_rgba(6,58,46,0.12)]' : ''
      }`}
    >
      {/* Vibrant Multi-Tone Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="h-[3px] w-full origin-right bg-gradient-to-l from-[#059669] via-[#F59E0B] to-[#0284C7]"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Emblem & Title */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-lg px-1 py-1"
        >
          <InstitutionEmblem
            logoUrl={SITE_CONTENT.branding.logoUrl}
            alt={SITE_CONTENT.branding.logoAlt}
            sizeClass="w-9 h-9 sm:w-10 sm:h-10"
          />
          <span className="font-urdu-heading text-lg sm:text-xl text-[#063A2E] whitespace-nowrap">
            {SITE_CONTENT.branding.institutionName}
          </span>
        </a>

        {/* Desktop Links */}
        <nav
          aria-label="بنیادی نیویگیشن"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {SITE_CONTENT.navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="group relative py-2 font-urdu-heavy text-[15px] text-[#24463D] hover:text-[#047857] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0.5 right-0 h-[2.5px] w-0 bg-gradient-to-l from-[#059669] to-[#F59E0B] transition-all duration-200 group-hover:w-full rounded-full"
              />
            </a>
          ))}
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#admission-form"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#admission-form');
            }}
            className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-xl font-urdu-heavy text-sm text-white bg-gradient-to-l from-[#059669] to-[#0D9488] hover:brightness-105 shadow-md shadow-emerald-900/15 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            {SITE_CONTENT.hero.primaryButton}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? SITE_CONTENT.navigation.mobileMenuCloseLabel
                : SITE_CONTENT.navigation.mobileMenuOpenLabel
            }
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-emerald-900/15 bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="md:hidden bg-white border-b border-emerald-900/12 shadow-xl"
          >
            <nav
              aria-label="موبائل نیویگیشن"
              className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1"
            >
              {SITE_CONTENT.navigation.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="flex items-center justify-between min-h-[44px] px-4 py-2 rounded-xl font-urdu-heavy text-base text-[#063A2E] hover:bg-[#ECFDF5] transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-[#D97706] text-sm" aria-hidden="true">
                    ←
                  </span>
                </a>
              ))}
              <a
                href="#admission-form"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#admission-form');
                }}
                className="mt-2 flex items-center justify-center min-h-[46px] px-5 py-2.5 rounded-xl font-urdu-heavy text-base text-white bg-gradient-to-l from-[#059669] to-[#0D9488] shadow-sm"
              >
                {SITE_CONTENT.hero.primaryButton}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
