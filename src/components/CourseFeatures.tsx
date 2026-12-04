import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Headphones, Mic, PenTool } from 'lucide-react';
import { SITE_CONTENT, type LanguageSkill } from '../constants/siteContent';
import { SectionHeader } from './IslamicOrnaments';

const SKILL_THEMES: Record<
  LanguageSkill['id'],
  {
    icon: React.ReactNode;
    topBar: string;
    iconBg: string;
    labelColor: string;
    cardBorder: string;
  }
> = {
  reading: {
    icon: <BookOpen className="w-6 h-6 text-[#1D4ED8]" strokeWidth={1.9} />,
    topBar: 'from-[#2563EB] to-[#0284C7]',
    iconBg: 'bg-[#EFF6FF] border-[#BFDBFE]',
    labelColor: 'text-[#2563EB]',
    cardBorder: 'hover:border-[#3B82F6]',
  },
  listening: {
    icon: <Headphones className="w-6 h-6 text-[#059669]" strokeWidth={1.9} />,
    topBar: 'from-[#059669] to-[#0D9488]',
    iconBg: 'bg-[#ECFDF5] border-[#A7F3D0]',
    labelColor: 'text-[#059669]',
    cardBorder: 'hover:border-[#10B981]',
  },
  writing: {
    icon: <PenTool className="w-6 h-6 text-[#D97706]" strokeWidth={1.9} />,
    topBar: 'from-[#D97706] to-[#EA580C]',
    iconBg: 'bg-[#FFFBEB] border-[#FDE68A]',
    labelColor: 'text-[#D97706]',
    cardBorder: 'hover:border-[#F59E0B]',
  },
  speaking: {
    icon: <Mic className="w-6 h-6 text-[#E11D48]" strokeWidth={1.9} />,
    topBar: 'from-[#E11D48] to-[#9333EA]',
    iconBg: 'bg-[#FFF1F2] border-[#FECDD3]',
    labelColor: 'text-[#E11D48]',
    cardBorder: 'hover:border-[#F43F5E]',
  },
};

export const CourseFeatures: React.FC = () => {
  return (
    <section
      id="features"
      className="relative py-14 sm:py-18 px-4 sm:px-6 bg-[#F8FAFC] text-[#0D241C] border-b border-emerald-950/10"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45 }}
        >
          <SectionHeader
            title={SITE_CONTENT.features.sectionTitle}
            subtitle={SITE_CONTENT.features.grammarSubheading}
          />
        </motion.div>

        {/* 10 Vibrant Multi-Color Grammar Topic Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-14">
          {SITE_CONTENT.features.grammarTopics.map((topic, index) => (
            <motion.div
              key={topic.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="group relative rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center"
            >
              {/* Colorful Top Accent Bar */}
              <div
                aria-hidden="true"
                className={`h-1.5 w-full bg-gradient-to-l ${topic.gradient}`}
              />

              <div className="p-4 sm:p-5 flex flex-col items-center">
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${topic.gradient} text-white flex items-center justify-center mb-3 shadow-sm group-hover:scale-105 transition-transform`}
                >
                  <span className="font-ltr tabular-nums text-sm font-bold">
                    {String(topic.number).padStart(2, '0')}
                  </span>
                </div>

                <h3
                  dir="ltr"
                  className="font-ltr text-xs sm:text-sm font-semibold text-[#0F172A] leading-snug"
                >
                  {topic.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Four Distinctly Colored Language Skill Cards */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45 }}
          className="text-center mb-8"
        >
          <h3 className="font-urdu-heading text-2xl sm:text-3xl text-[#063A2E] text-balance">
            {SITE_CONTENT.features.skillsHeading}
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SITE_CONTENT.features.skills.map((skill, idx) => {
            const theme = SKILL_THEMES[skill.id];
            return (
              <motion.article
                key={skill.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className={`rounded-2xl bg-white border border-slate-200/90 ${theme.cardBorder} overflow-hidden text-center shadow-sm hover:shadow-lg transition-all flex flex-col`}
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full bg-gradient-to-l ${theme.topBar}`}
                />
                <div className="p-6 flex flex-col items-center flex-1">
                  <div
                    className={`w-14 h-14 rounded-2xl border ${theme.iconBg} flex items-center justify-center mb-4`}
                    aria-hidden="true"
                  >
                    {theme.icon}
                  </div>

                  <h4 className="font-urdu-heading text-2xl text-[#063A2E] mb-0.5">
                    {skill.title}
                  </h4>
                  <span
                    dir="ltr"
                    className={`font-ltr text-[11px] uppercase tracking-widest font-bold ${theme.labelColor} mb-3`}
                  >
                    {skill.englishLabel}
                  </span>
                  <p className="font-urdu-body text-sm sm:text-base text-[#334E46]">
                    {skill.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
