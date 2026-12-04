import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONTENT } from '../constants/siteContent';

export const FloatingWhatsApp: React.FC = () => {
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const formEl = document.getElementById('admission-form');
    if (!formEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        setFormVisible(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.12 }
    );

    observer.observe(formEl);
    return () => observer.disconnect();
  }, []);

  const whatsappUrl = `https://wa.me/${SITE_CONTENT.contact.whatsappInternational}?text=${encodeURIComponent(
    'السلام علیکم! مجھے جامعہ اسلامیہ محمودیہ کے 35 روزہ انگلش لینگویج کورس کے متعلق رہنمائی چاہیے۔'
  )}`;

  return (
    <AnimatePresence>
      {!formVisible && (
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={SITE_CONTENT.hero.secondaryButton}
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.2 }}
          className="md:hidden fixed bottom-4 start-4 z-40 inline-flex items-center gap-2 min-h-[46px] px-4 py-2 rounded-full bg-gradient-to-l from-[#16A34A] to-[#059669] text-white border border-[#FDE047]/70 shadow-lg active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <MessageCircle className="w-5 h-5 text-[#FEF08A] shrink-0" aria-hidden="true" />
          <span className="font-urdu-heavy text-sm whitespace-nowrap">
            واٹس ایپ رابطہ
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
};
