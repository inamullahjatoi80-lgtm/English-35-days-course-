import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONTENT } from '../constants/siteContent';
import { SectionHeader } from './IslamicOrnaments';

export const ContactSection: React.FC = () => {
  const whatsappUrl = `https://wa.me/${SITE_CONTENT.contact.whatsappInternational}?text=${encodeURIComponent(
    'السلام علیکم! مجھے جامعہ اسلامیہ محمودیہ کے 35 روزہ انگلش لینگویج کورس کے متعلق معلومات درکار ہیں۔'
  )}`;

  return (
    <section
      id="contact"
      className="relative py-14 sm:py-18 px-4 sm:px-6 bg-white text-[#0D241C]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45 }}
        >
          <SectionHeader
            title={SITE_CONTENT.contact.sectionTitle}
            subtitle={SITE_CONTENT.contact.sectionSubtitle}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Address & Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#ECFDF5]/60 via-white to-[#EFF6FF]/60 border border-emerald-900/12 p-6 sm:p-8 flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#059669] to-[#0D9488] flex items-center justify-center text-white shadow-sm shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-urdu-heavy text-lg text-[#063A2E]">
                    {SITE_CONTENT.contact.addressTitle}
                  </h3>
                </div>
                <p className="font-urdu-body text-base sm:text-lg text-[#17362B]">
                  {SITE_CONTENT.contact.address}
                </p>
              </div>

              <div className="h-[1px] bg-emerald-900/10" />

              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0284C7] flex items-center justify-center text-white shadow-sm shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-urdu-heavy text-lg text-[#063A2E]">
                    {SITE_CONTENT.contact.phoneTitle}
                  </h3>
                </div>
                <p
                  dir="ltr"
                  className="font-ltr tabular-nums text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-wider text-right"
                >
                  {SITE_CONTENT.contact.phoneDisplay}
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`tel:${SITE_CONTENT.contact.phoneTel}`}
                className="min-h-[48px] px-5 py-3 rounded-xl font-urdu-heavy text-base text-white bg-gradient-to-l from-[#2563EB] to-[#0284C7] hover:brightness-105 flex items-center justify-center gap-2 shadow-sm transition-all whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONTENT.contact.callButton}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-5 py-3 rounded-xl font-urdu-heavy text-base text-white bg-gradient-to-l from-[#16A34A] to-[#059669] hover:brightness-105 flex items-center justify-center gap-2 shadow-sm transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONTENT.contact.whatsappButton}</span>
              </a>
            </div>
          </motion.div>

          {/* Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-3xl border border-emerald-900/15 overflow-hidden shadow-sm flex flex-col bg-[#F1F5F9]"
          >
            <div className="relative flex-1 min-h-[320px] sm:min-h-[360px]">
              <iframe
                title={SITE_CONTENT.contact.mapTitle}
                src={SITE_CONTENT.contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[320px] sm:min-h-[360px] border-0"
              />
              <a
                href={SITE_CONTENT.contact.mapDirectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 start-3 inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-gradient-to-l from-[#064E3B] to-[#0F4C5C] text-xs sm:text-sm font-urdu-heavy text-[#FEF08A] hover:brightness-110 border border-[#FBBF24]/50 shadow-md transition-all"
              >
                <ExternalLink className="w-4 h-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                <span>{SITE_CONTENT.contact.mapLinkButton}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
