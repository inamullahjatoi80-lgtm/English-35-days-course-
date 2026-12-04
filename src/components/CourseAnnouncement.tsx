import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { CalendarDays, Clock } from 'lucide-react';
import { SITE_CONTENT } from '../constants/siteContent';
import { SectionHeader } from './IslamicOrnaments';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    completed: false,
  };
}

const AnimatedDateNumber: React.FC<{ value: string }> = ({ value }) => {
  const target = parseInt(value, 10);
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView || Number.isNaN(target)) return;
    let frame = 0;
    const totalFrames = 20;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (frame >= totalFrames) {
        window.clearInterval(timer);
      }
    }, 20);
    return () => window.clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-ltr tabular-nums">
      {isInView ? display : target}
    </span>
  );
};

const CountdownDigitBox: React.FC<{ value: number; label: string }> = ({
  value,
  label,
}) => {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-18 h-20 sm:w-22 sm:h-24 rounded-2xl bg-white/10 backdrop-blur-sm border border-[#FDE047]/45 shadow-inner flex items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-[1px] bg-black/20 z-10"
        />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="font-ltr tabular-nums text-3xl sm:text-4xl font-bold text-[#FEF08A]"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 font-urdu-heavy text-sm sm:text-base text-[#FDE68A]">
        {label}
      </span>
    </div>
  );
};

export const CourseAnnouncement: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(SITE_CONTENT.announcement.countdown.targetIsoDate)
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(
        calculateTimeLeft(SITE_CONTENT.announcement.countdown.targetIsoDate)
      );
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const cardThemes = [
    {
      headerGradient: 'from-[#059669] to-[#0D9488]',
      cardBg: 'bg-[#ECFDF5]/60 border-[#10B981]/30',
      numberColor: 'text-[#059669]',
    },
    {
      headerGradient: 'from-[#D97706] to-[#EA580C]',
      cardBg: 'bg-[#FFFBEB]/80 border-[#F59E0B]/35',
      numberColor: 'text-[#D97706]',
    },
  ];

  return (
    <section
      id="course"
      className="relative py-14 sm:py-18 px-4 sm:px-6 bg-white text-[#0D241C] border-b border-emerald-950/10"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45 }}
        >
          <SectionHeader
            title="اہم تاریخیں اور کورس شیڈول"
            subtitle={SITE_CONTENT.announcement.intro}
          />
        </motion.div>

        {/* Two Vibrant Distinct Date Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {SITE_CONTENT.announcement.dates.map((item, idx) => {
            const theme = cardThemes[idx % cardThemes.length];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`rounded-2xl ${theme.cardBg} border shadow-sm hover:shadow-lg transition-all overflow-hidden`}
              >
                <div
                  className={`bg-gradient-to-l ${theme.headerGradient} px-6 py-3.5 flex items-center justify-center gap-2.5 text-white`}
                >
                  <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-urdu-heavy text-base sm:text-lg">
                    {item.label}
                  </span>
                </div>

                <div className="px-6 py-7 flex flex-col items-center text-center bg-white/80">
                  <div
                    className={`text-5xl sm:text-6xl font-bold ${theme.numberColor} leading-none mb-2`}
                  >
                    <AnimatedDateNumber value={item.dayNumber} />
                  </div>
                  <p className="font-urdu-heavy text-xl text-[#063A2E]">
                    {item.monthYear}
                  </p>
                  <p className="mt-0.5 font-urdu-body text-base text-[#3B574D]">
                    {item.weekday}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Rich Emerald-Teal-Sapphire Countdown Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-gradient-to-l from-[#064E3B] via-[#0F4C5C] to-[#1E3A8A] border border-[#FBBF24]/45 p-6 sm:p-8 shadow-xl text-center"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-5 text-white">
            <Clock className="w-5 h-5 text-[#FDE047]" aria-hidden="true" />
            <h3 className="font-urdu-heavy text-lg sm:text-xl">
              {SITE_CONTENT.announcement.countdown.title}
            </h3>
          </div>

          {timeLeft.completed ? (
            <p className="font-urdu-heavy text-lg text-[#FDE047] py-2">
              {SITE_CONTENT.announcement.countdown.completedMessage}
            </p>
          ) : (
            <div
              dir="ltr"
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto justify-items-center"
            >
              <CountdownDigitBox
                value={timeLeft.days}
                label={SITE_CONTENT.announcement.countdown.labels.days}
              />
              <CountdownDigitBox
                value={timeLeft.hours}
                label={SITE_CONTENT.announcement.countdown.labels.hours}
              />
              <CountdownDigitBox
                value={timeLeft.minutes}
                label={SITE_CONTENT.announcement.countdown.labels.minutes}
              />
              <CountdownDigitBox
                value={timeLeft.seconds}
                label={SITE_CONTENT.announcement.countdown.labels.seconds}
              />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
