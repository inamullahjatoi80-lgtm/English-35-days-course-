/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * تمام قابلِ ترمیم اردو متن، تصاویر کے لنکس، تاریخیں اور رابطہ تفصیلات
 * `src/constants/siteContent.ts` میں موجود `SITE_CONTENT` آبجیکٹ میں محفوظ ہیں۔
 */

import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { SITE_CONTENT } from './constants/siteContent';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CourseAnnouncement } from './components/CourseAnnouncement';
import { CourseFeatures } from './components/CourseFeatures';
import { TeacherSection } from './components/TeacherSection';
import { NotesSection } from './components/NotesSection';
import { AdmissionForm } from './components/AdmissionForm';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export { SITE_CONTENT };

export default function App() {
  useEffect(() => {
    if (window.location.hash === '#admission-form') {
      const timer = window.setTimeout(() => {
        const el = document.getElementById('admission-form');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        lang="ur"
        className="min-h-screen flex flex-col bg-white text-[#0D241C] font-urdu-body"
      >
        {/* 1. Sticky Navigation */}
        <Navbar />

        <main className="flex-1">
          {/* 2. Hero Section */}
          <HeroSection />

          {/* 3. Course Announcement & Live Countdown */}
          <CourseAnnouncement />

          {/* 4. Course Features: 10 Grammar Topics + 4 Language Skills */}
          <CourseFeatures />

          {/* 5. Teacher Section */}
          <TeacherSection />

          {/* 6. Notes Checklist */}
          <NotesSection />

          {/* 7. Online Admission Form */}
          <AdmissionForm />

          {/* 8. Contact & Embedded Google Map */}
          <ContactSection />
        </main>

        {/* 9. Footer */}
        <Footer />

        {/* Mobile Floating WhatsApp CTA (auto-hides over Admission Form) */}
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
