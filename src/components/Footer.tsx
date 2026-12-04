import React, { useState } from 'react';
import { Code2, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { SITE_CONTENT } from '../constants/siteContent';
import {
  InstitutionEmblem,
  IslamicGeometricPattern,
} from './IslamicOrnaments';

export const Footer: React.FC = () => {
  const [creatorImgError, setCreatorImgError] = useState(false);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const creatorWhatsappUrl = `https://wa.me/${SITE_CONTENT.creator.whatsappInternational}?text=${encodeURIComponent(
    'السلام علیکم انعام اللہ بھائی! میں نے جامعہ اسلامیہ محمودیہ کی ویب سائٹ دیکھی، مجھے بھی ویب سائٹ بنوانے کے متعلق معلومات درکار ہیں۔'
  )}`;

  return (
    <footer className="relative bg-gradient-to-bl from-[#042F2E] via-[#063A2E] to-[#0F2942] text-white border-t-4 border-[#F59E0B] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <IslamicGeometricPattern
          id="footer-jewel-lattice"
          strokeColor="#FBBF24"
          opacity={0.04}
          className="w-full h-full"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/15">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <InstitutionEmblem
                logoUrl={SITE_CONTENT.branding.logoUrl}
                alt={SITE_CONTENT.branding.logoAlt}
                sizeClass="w-11 h-11"
              />
              <div>
                <h2 className="font-urdu-heading text-2xl text-gold-gradient">
                  {SITE_CONTENT.branding.institutionName}
                </h2>
                <p className="text-sm text-[#FDE68A]">
                  {SITE_CONTENT.branding.locationShort}
                </p>
              </div>
            </div>
            <p className="font-urdu-body text-sm sm:text-base text-emerald-100/85">
              {SITE_CONTENT.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-urdu-heavy text-lg text-[#FDE047] mb-3">
              {SITE_CONTENT.footer.quickLinksTitle}
            </h3>
            <ul className="space-y-1">
              {SITE_CONTENT.navigation.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="inline-block py-1 text-sm sm:text-base text-emerald-100/90 hover:text-[#FDE047] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-urdu-heavy text-lg text-[#FDE047] mb-3">
              {SITE_CONTENT.footer.contactTitle}
            </h3>
            <div className="flex items-start gap-2.5 text-sm sm:text-base text-emerald-100/85">
              <MapPin
                className="w-5 h-5 text-[#FBBF24] mt-1 shrink-0"
                aria-hidden="true"
              />
              <span>{SITE_CONTENT.contact.address}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm sm:text-base text-emerald-100/95">
              <Phone
                className="w-5 h-5 text-[#FBBF24] shrink-0"
                aria-hidden="true"
              />
              <a
                href={`tel:${SITE_CONTENT.contact.phoneTel}`}
                dir="ltr"
                className="font-ltr tabular-nums hover:text-[#FDE047] transition-colors"
              >
                {SITE_CONTENT.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Website Creator / Developer Credit Showcase */}
        <div className="my-7 rounded-2xl bg-white/[0.08] backdrop-blur-sm border border-[#FBBF24]/40 p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-5 shadow-lg">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-right">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-white border-2 border-[#FDE047] shadow-md shrink-0">
              {!creatorImgError ? (
                <img
                  src={SITE_CONTENT.creator.photoUrl}
                  alt={SITE_CONTENT.creator.photoAlt}
                  loading="lazy"
                  onError={() => setCreatorImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#063A2E]">
                  <User className="w-8 h-8 text-[#FDE047]" />
                </div>
              )}
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B]/20 border border-[#FBBF24]/45 px-3 py-0.5 text-[#FDE68A] text-xs font-urdu-heavy mb-1">
                <Code2 className="w-3.5 h-3.5 text-[#FDE047] shrink-0" aria-hidden="true" />
                <span>{SITE_CONTENT.creator.badge}</span>
              </div>
              <h3 className="font-urdu-heading text-xl sm:text-2xl text-white leading-snug">
                {SITE_CONTENT.creator.name}
              </h3>
              <p className="font-urdu-body text-xs sm:text-sm text-emerald-100/85 mt-0.5">
                {SITE_CONTENT.creator.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0 w-full md:w-auto">
            <a
              href={creatorWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-urdu-heavy text-sm shadow-sm transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>واٹس ایپ رابطہ</span>
            </a>

            <a
              href={`tel:${SITE_CONTENT.creator.phoneTel}`}
              dir="ltr"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-[#FDE047]/45 text-[#FEF08A] font-ltr tabular-nums text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#FDE047] shrink-0" aria-hidden="true" />
              <span>{SITE_CONTENT.creator.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="pt-2 text-center text-sm text-emerald-100/75 font-urdu-body">
          {SITE_CONTENT.footer.copyright}
        </div>
      </div>
    </footer>
  );
};
