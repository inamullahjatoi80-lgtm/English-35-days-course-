import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { SITE_CONTENT } from '../constants/siteContent';
import {
  IslamicGeometricPattern,
  SectionHeader,
} from './IslamicOrnaments';

export const NotesSection: React.FC = () => {
  return (
    <section
      id="notes"
      className="relative py-14 sm:py-18 px-4 sm:px-6 bg-gradient-to-br from-[#064E3B] via-[#0B3B49] to-[#1E3A8A] text-white overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <IslamicGeometricPattern
          id="notes-jewel-lattice"
          strokeColor="#FBBF24"
          opacity={0.05}
          className="w-full h-full"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45 }}
        >
          <SectionHeader
            title={SITE_CONTENT.notes.sectionTitle}
            subtitle={SITE_CONTENT.notes.sectionSubtitle}
            dark
          />
        </motion.div>

        <div className="rounded-3xl bg-white/[0.08] backdrop-blur-sm border border-[#FBBF24]/40 p-5 sm:p-8 space-y-3.5 shadow-xl">
          {SITE_CONTENT.notes.items.map((note, idx) => (
            <motion.div
              key={note}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="flex items-start gap-3.5 rounded-xl bg-white/[0.07] border border-white/15 px-4 py-3.5 hover:bg-white/[0.11] transition-colors"
            >
              <CheckCircle2
                className="w-5 h-5 text-[#FDE047] mt-1 shrink-0"
                aria-hidden="true"
              />
              <span className="font-urdu-body text-base sm:text-lg text-white">
                {note}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
