import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import QRCode from 'qrcode';
import { Check, Copy, Download, QrCode, Smartphone } from 'lucide-react';
import { SITE_CONTENT } from '../constants/siteContent';

export const AdmissionQrCard: React.FC = () => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const formTargetUrl = useMemo(() => {
    if (typeof window === 'undefined') return '#admission-form';
    return `${window.location.origin}${window.location.pathname}#admission-form`;
  }, []);

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(formTargetUrl, {
      width: 440,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#053D29',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        // Fallback handled silently
      });

    return () => {
      cancelled = true;
    };
  }, [formTargetUrl]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(formTargetUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback not needed if blocked in iframe
    }
  };

  const handleDownloadPosterQr = async () => {
    try {
      const qrHighRes = await QRCode.toDataURL(formTargetUrl, {
        width: 560,
        margin: 2,
        errorCorrectionLevel: 'H',
        color: { dark: '#000000', light: '#FFFFFF' },
      });

      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 980;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = '#053D29';
      ctx.lineWidth = 14;
      ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

      ctx.fillStyle = '#053D29';
      ctx.fillRect(20, 20, canvas.width - 40, 175);

      ctx.textAlign = 'center';
      ctx.direction = 'rtl';

      ctx.fillStyle = '#FDE047';
      ctx.font = 'bold 40px "Bombay Black", "Noto Naskh Arabic", serif';
      ctx.fillText(SITE_CONTENT.branding.institutionName, canvas.width / 2, 95);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px "Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", serif';
      ctx.fillText(SITE_CONTENT.announcement.sectionTitle, canvas.width / 2, 155);

      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 145, 240, 510, 510);

        ctx.fillStyle = '#053D29';
        ctx.font = 'bold 30px "Bombay Black", "Noto Naskh Arabic", serif';
        ctx.fillText(
          'آن لائن داخلہ فارم کھولنے کے لیے QR کوڈ اسکین کریں',
          canvas.width / 2,
          825
        );

        ctx.fillStyle = '#B45309';
        ctx.font = 'bold 26px "Inter", sans-serif';
        ctx.fillText(
          `رابطہ نمبر: ${SITE_CONTENT.contact.phoneDisplay}`,
          canvas.width / 2,
          885
        );

        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = 'jamia-admission-qr-code.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };
      img.src = qrHighRes;
    } catch {
      // Ignore if generation fails
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45 }}
      className="mt-8 rounded-3xl p-[2px] bg-gradient-to-l from-[#059669] via-[#F59E0B] to-[#0284C7] shadow-[0_18px_45px_rgba(5,61,41,0.10)]"
    >
      <div className="rounded-[22px] bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Right Side (RTL): Instructions & Quick Share Buttons */}
        <div className="text-center sm:text-right flex-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#10B981]/35 px-3.5 py-1 text-[#047857] text-xs font-urdu-heavy mb-2.5">
            <QrCode className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>فوری موبائل اسکین</span>
          </div>

          <h3 className="font-urdu-heading text-2xl sm:text-[1.75rem] text-[#053D29] mb-2">
            QR کوڈ اسکین کریں — فارم فوراً کھل جائے گا
          </h3>

          <p className="font-urdu-body text-sm sm:text-base text-[#3B574D] mb-5">
            کسی بھی موبائل کیمرے یا QR اسکینر سے یہ کوڈ اسکین کرنے پر براہِ راست آن لائن داخلہ فارم کھل جاتا ہے۔ آپ اسے پوسٹر یا واٹس ایپ پر شیئر کرنے کے لیے ڈاؤن لوڈ بھی کر سکتے ہیں۔
          </p>

          <div className="flex flex-col xs:flex-row sm:flex-row flex-wrap items-center justify-center sm:justify-start gap-3">
            <button
              type="button"
              onClick={handleDownloadPosterQr}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl font-urdu-heavy text-sm sm:text-base text-white bg-gradient-to-l from-[#059669] to-[#0D9488] hover:brightness-105 shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
            >
              <Download className="w-4 h-4 text-[#FEF08A] shrink-0" aria-hidden="true" />
              <span>QR کوڈ ڈاؤن لوڈ کریں</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl font-urdu-heavy text-sm sm:text-base text-[#053D29] bg-[#F4F8F6] hover:bg-[#E7F0EB] border border-[#053D29]/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8922A]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                  <span className="text-[#059669]">لنک کاپی ہو گیا!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                  <span>فارم کا لنک کاپی کریں</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Left Side (RTL): Crisp Framed QR Code */}
        <div className="shrink-0 flex flex-col items-center">
          <div className="relative rounded-2xl bg-white p-3 border-2 border-[#053D29]/15 shadow-md">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="آن لائن داخلہ فارم کا QR کوڈ"
                className="w-40 h-40 sm:w-44 sm:h-44 block rounded-lg"
              />
            ) : (
              <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-lg bg-[#F4F8F6] flex items-center justify-center">
                <QrCode className="w-14 h-14 text-[#053D29]/40" />
              </div>
            )}
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-urdu-heavy text-[#047857]">
            <Smartphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>کیمرے سے اسکین کریں</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
