import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Quote, User } from 'lucide-react';
import { SITE_CONTENT } from '../constants/siteContent';
import { SectionHeader } from './IslamicOrnaments';

export const TeacherSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(SITE_CONTENT.teacher.photoUrl) && !imgError;

  return (
    <section
      id="teacher"
      className="relative py-14 sm:py-18 px-4 sm:px-6 bg-[#FFFDF8] text-[#0D241C] border-b border-emerald-950/10"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45 }}
        >
          <SectionHeader title={SITE_CONTENT.teacher.welcomeTitle} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl p-[2px] bg-gradient-to-br from-[#059669] via-[#F59E0B] to-[#0284C7] shadow-[0_18px_45px_rgba(6,58,46,0.10)]"
        >
          <div className="rounded-[22px] bg-white p-6 sm:p-10">
            {/* Circular Upper-Body Portrait Avatar + Credentials Header */}
            <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 mb-6 border-b border-slate-200/80 text-center sm:text-right">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[3px] bg-gradient-to-br from-[#F59E0B] to-[#059669] shadow-md shrink-0">
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-white bg-[#042E20]">
                  {showPhoto ? (
                    <img
                      src={SITE_CONTENT.teacher.photoUrl}
                      alt={SITE_CONTENT.teacher.photoAlt}
                      loading="lazy"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-[50%_10%] scale-[1.45] origin-[50%_14%]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-10 h-10 text-[#FBBF24]" strokeWidth={1.5} />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-3 py-0.5 text-[#B45309] text-xs font-urdu-heavy mb-1.5">
                  <Award className="w-3.5 h-3.5 text-[#D97706] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONTENT.teacher.sectionTitle}</span>
                </div>
                <h3 className="font-urdu-heading text-2xl sm:text-3xl text-[#063A2E]">
                  {SITE_CONTENT.teacher.name}
                </h3>
                <p className="font-urdu-body text-sm sm:text-base text-[#0D9488] font-medium mt-0.5">
                  {SITE_CONTENT.teacher.designation}
                </p>
              </div>
            </div>

            {/* Warm Ivory Welcome Quote Card */}
            <div className="rounded-2xl bg-gradient-to-l from-[#ECFDF5]/60 via-white to-[#FFFBEB]/70 border border-[#10B981]/20 p-5 sm:p-7">
              <Quote
                className="w-7 h-7 text-[#F59E0B] mb-2"
                aria-hidden="true"
              />
              <p className="font-urdu-body text-base sm:text-lg text-[#17362B] leading-[2.05]">
                {SITE_CONTENT.teacher.welcomeText}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
