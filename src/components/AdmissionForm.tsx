import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Building2,
  Calendar,
  Check,
  Download,
  GraduationCap,
  MessageCircle,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
  User,
  Users,
} from 'lucide-react';
import { SITE_CONTENT } from '../constants/siteContent';
import { SectionHeader } from './IslamicOrnaments';
import { AdmissionQrCard } from './AdmissionQrCard';

interface FormValues {
  name: string;
  fatherName: string;
  grade: string;
  madrasa: string;
  age: string;
  mobile: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  fatherName: '',
  grade: '',
  madrasa: '',
  age: '',
  mobile: '',
};

function formatPakistaniMobile(raw: string): string {
  const normalized = raw
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  let digits = normalized.replace(/\D/g, '');
  if (digits.startsWith('92') && digits.length >= 12) {
    digits = '0' + digits.slice(2);
  }
  return digits.slice(0, 11);
}

function triggerAnchorAction(href: string, targetBlank = true, downloadName?: string) {
  const link = document.createElement('a');
  link.href = href;
  if (downloadName) {
    link.download = downloadName;
  } else if (targetBlank) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function createAdmissionSlipDataUrl(values: FormValues): string | null {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 1160;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#053D29';
  ctx.lineWidth = 14;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  ctx.strokeStyle = '#C8922A';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);

  ctx.fillStyle = '#053D29';
  ctx.fillRect(42, 42, canvas.width - 84, 195);

  ctx.textAlign = 'center';
  ctx.direction = 'rtl';

  ctx.fillStyle = '#F5D78E';
  ctx.font = 'bold 42px "Bombay Black", "Noto Naskh Arabic", serif';
  ctx.fillText(SITE_CONTENT.branding.institutionName, canvas.width / 2, 120);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 28px "Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", serif';
  ctx.fillText(
    `${SITE_CONTENT.announcement.sectionTitle} — داخلہ فارم کی نقل`,
    canvas.width / 2,
    185
  );

  const rows: Array<[string, string]> = [
    ['نام طالبِ علم:', values.name],
    ['ولدیت:', values.fatherName],
    ['درجہ / امتحان:', values.grade],
    ['مدرسہ:', values.madrasa],
    ['عمر:', `${values.age} سال`],
    ['موبائل نمبر:', values.mobile],
  ];

  let y = 320;
  rows.forEach(([label, val], idx) => {
    ctx.fillStyle = idx % 2 === 0 ? '#F4F8F6' : '#FFFFFF';
    ctx.fillRect(85, y - 52, canvas.width - 170, 96);

    ctx.strokeStyle = 'rgba(200, 146, 42, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(85, y - 52, canvas.width - 170, 96);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#053D29';
    ctx.font = 'bold 26px "Bombay Black", "Noto Naskh Arabic", serif';
    ctx.fillText(label, canvas.width - 115, y + 4);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#0D241C';
    ctx.font = '600 26px "Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", "Inter", sans-serif';
    ctx.fillText(val, 115, y + 4);

    y += 116;
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = '#9E701B';
  ctx.font = 'bold 24px "Bombay Black", "Noto Naskh Arabic", serif';
  ctx.fillText(
    'آغازِ اسباق: 17 جنوری 2027، بروز اتوار | رابطہ: 03113238021',
    canvas.width / 2,
    1040
  );

  ctx.fillStyle = '#3B574D';
  ctx.font = '20px "Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", serif';
  ctx.fillText(SITE_CONTENT.contact.address, canvas.width / 2, 1085);

  return canvas.toDataURL('image/png');
}

function downloadAdmissionSlipImage(values: FormValues) {
  const dataUrl = createAdmissionSlipDataUrl(values);
  if (!dataUrl) return;
  triggerAnchorAction(dataUrl, false, `admission-form-${values.name || 'copy'}.png`);
}

export const AdmissionForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [savedToDatabase, setSavedToDatabase] = useState(false);
  const [dbNotice, setDbNotice] = useState<string | null>(null);

  const validate = (current: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const f = SITE_CONTENT.form.fields;

    if (!current.name.trim()) nextErrors.name = f.name.errorRequired;
    if (!current.fatherName.trim()) nextErrors.fatherName = f.fatherName.errorRequired;
    if (!current.grade.trim()) nextErrors.grade = f.grade.errorRequired;
    if (!current.madrasa.trim()) nextErrors.madrasa = f.madrasa.errorRequired;

    const ageNum = Number(current.age);
    if (!current.age.trim()) {
      nextErrors.age = f.age.errorRequired;
    } else if (Number.isNaN(ageNum) || ageNum < 10 || ageNum > 60) {
      nextErrors.age = f.age.errorRange;
    }

    if (!current.mobile.trim()) {
      nextErrors.mobile = f.mobile.errorRequired;
    } else if (!/^03\d{9}$/.test(current.mobile.trim())) {
      nextErrors.mobile = f.mobile.errorFormat;
    }

    return nextErrors;
  };

  const buildFormattedUrduMessage = (v: FormValues) => {
    return [
      `*داخلہ فارم — ${SITE_CONTENT.announcement.sectionTitle}*`,
      `*${SITE_CONTENT.branding.institutionName}، ${SITE_CONTENT.branding.locationShort}*`,
      '──────────────────',
      `1. نام: ${v.name.trim()}`,
      `2. ولدیت: ${v.fatherName.trim()}`,
      `3. درجہ / امتحان: ${v.grade.trim()}`,
      `4. مدرسہ: ${v.madrasa.trim()}`,
      `5. عمر: ${v.age.trim()} سال`,
      `6. موبائل نمبر: ${v.mobile.trim()}`,
      '──────────────────',
      'براہِ کرم میرا داخلہ درج فرمائیں۔ جزاک اللہ خیراً!',
    ].join('\n');
  };

  const getWhatsAppUrl = (v: FormValues) =>
    `https://wa.me/${SITE_CONTENT.contact.whatsappInternational}?text=${encodeURIComponent(
      buildFormattedUrduMessage(v)
    )}`;

  const getSmsUrl = (v: FormValues) =>
    `sms:${SITE_CONTENT.contact.phoneTel}?body=${encodeURIComponent(
      buildFormattedUrduMessage(v)
    )}`;

  const handleFieldChange = (field: keyof FormValues, rawValue: string) => {
    const value = field === 'mobile' ? formatPakistaniMobile(rawValue) : rawValue;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setServerError(null);
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleanValues: FormValues = {
      name: values.name.trim(),
      fatherName: values.fatherName.trim(),
      grade: values.grade.trim(),
      madrasa: values.madrasa.trim(),
      age: values.age.trim(),
      mobile: values.mobile.trim(),
    };

    setIsSubmitting(true);
    let wasSaved = false;
    let noticeMessage: string | null = null;
    const slipDataUrl = createAdmissionSlipDataUrl(cleanValues);

    try {
      const response = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanValues.name,
          fatherName: cleanValues.fatherName,
          grade: cleanValues.grade,
          madrasa: cleanValues.madrasa,
          age: Number(cleanValues.age),
          mobile: cleanValues.mobile,
          slipDataUrl,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        saved?: boolean;
        error?: string;
      } | null;

      if (response.status === 400 || response.status === 429) {
        setServerError(payload?.error || 'براہِ کرم فارم کے کوائف درست درج کریں۔');
        setIsSubmitting(false);
        return;
      }

      if (response.ok && payload?.saved) {
        wasSaved = true;
      } else if (payload?.error) {
        noticeMessage = payload.error;
      }
    } catch {
      noticeMessage = 'سرور سے رابطہ نہ ہو سکا، براہِ کرم واٹس ایپ کے ذریعے فارم بھیجیں۔';
    } finally {
      setIsSubmitting(false);
    }

    setSavedToDatabase(wasSaved);
    setDbNotice(noticeMessage);
    setSubmittedData(cleanValues);
    triggerAnchorAction(getWhatsAppUrl(cleanValues), true);
  };

  const handleSmsClick = () => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    triggerAnchorAction(getSmsUrl(values), false);
  };

  const handleDownloadClick = () => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    downloadAdmissionSlipImage(values);
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full min-h-[52px] rounded-xl bg-[#F8FAFC] border ${
      hasError
        ? 'border-[#E11D48] focus:border-[#E11D48] focus:ring-[#E11D48]/20'
        : 'border-slate-300/90 focus:border-[#059669] focus:ring-[#059669]/20'
    } pe-4 ps-11 py-3 text-base text-[#0F172A] placeholder:text-slate-400 font-urdu-body focus:outline-none focus:bg-white focus:ring-4 transition-all`;

  return (
    <section
      id="admission-form"
      className="relative py-14 sm:py-18 px-4 sm:px-6 bg-gradient-to-b from-[#F0FDF9] to-[#EFF6FF] text-[#0D241C] border-b border-emerald-950/10"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45 }}
        >
          <SectionHeader
            title={SITE_CONTENT.form.sectionTitle}
            subtitle={SITE_CONTENT.form.sectionSubtitle}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-white border border-emerald-900/12 shadow-[0_24px_60px_rgba(6,58,46,0.10)] overflow-hidden"
        >
          <div className="h-2 w-full bg-gradient-to-l from-[#059669] via-[#F59E0B] to-[#2563EB]" />

          <div className="p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {submittedData ? (
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="text-center py-6"
                >
                  <div className="w-16 h-16 rounded-full bg-[#053D29] border-2 border-[#E5B85B] text-[#F5D78E] flex items-center justify-center mx-auto mb-4 shadow-md">
                    <Check className="w-8 h-8" strokeWidth={2.5} />
                  </div>

                  <h3 className="font-urdu-heading text-2xl sm:text-3xl text-[#053D29] mb-2">
                    {SITE_CONTENT.form.successTitle}
                  </h3>
                  <p className="font-urdu-body text-base text-[#3B574D] max-w-lg mx-auto mb-4">
                    {savedToDatabase
                      ? 'آپ کی درخواست ریکارڈ میں محفوظ کر لی گئی ہے اور واٹس ایپ کے لیے بھی مرتب کر دی گئی ہے۔'
                      : SITE_CONTENT.form.successSubtitle}
                  </p>
                  {!savedToDatabase && dbNotice && (
                    <p
                      role="status"
                      className="max-w-lg mx-auto mb-5 rounded-xl bg-amber-50 border border-amber-300 px-4 py-2.5 text-sm text-amber-900"
                    >
                      {dbNotice}
                    </p>
                  )}

                  <div className="rounded-2xl bg-[#F4F8F6] border border-[#053D29]/10 p-5 text-right max-w-md mx-auto mb-6 space-y-2 text-sm sm:text-base">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#3B574D] font-semibold">نام:</span>
                      <span className="text-[#053D29]">{submittedData.name}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#3B574D] font-semibold">ولدیت:</span>
                      <span className="text-[#053D29]">{submittedData.fatherName}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#3B574D] font-semibold">درجہ:</span>
                      <span className="text-[#053D29]">{submittedData.grade}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#3B574D] font-semibold">مدرسہ:</span>
                      <span className="text-[#053D29]">{submittedData.madrasa}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#3B574D] font-semibold">عمر:</span>
                      <span className="text-[#053D29] font-ltr">{submittedData.age}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#3B574D] font-semibold">موبائل نمبر:</span>
                      <span className="text-[#053D29] font-ltr tabular-nums">
                        {submittedData.mobile}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
                    <a
                      href={getWhatsAppUrl(submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-7 py-3 rounded-xl font-urdu-heavy text-base text-white bg-[#053D29] hover:bg-[#0A5438] shadow-sm transition-all"
                    >
                      <MessageCircle className="w-5 h-5 text-[#F5D78E]" aria-hidden="true" />
                      <span>{SITE_CONTENT.form.openWhatsappNow}</span>
                    </a>

                    <a
                      href={getSmsUrl(submittedData)}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-3 rounded-xl font-urdu-heavy text-base text-[#053D29] border border-[#053D29]/25 hover:bg-[#F4F8F6] transition-all"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span>{SITE_CONTENT.form.smsButton}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => downloadAdmissionSlipImage(submittedData)}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-3 rounded-xl font-urdu-heavy text-base text-[#9E701B] border border-[#C8922A]/45 hover:bg-[#F4F8F6] transition-all cursor-pointer"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>{SITE_CONTENT.form.downloadCopyButton}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setSavedToDatabase(false);
                      setDbNotice(null);
                      setServerError(null);
                      setValues(INITIAL_VALUES);
                      setErrors({});
                    }}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#053D29] hover:text-[#9E701B] underline underline-offset-4 cursor-pointer min-h-[44px] px-3"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>{SITE_CONTENT.form.resetButton}</span>
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* 1. نام */}
                  <div>
                    <label
                      htmlFor="field-name"
                      className="block font-urdu-heavy text-base text-[#053D29] mb-1.5"
                    >
                      {SITE_CONTENT.form.fields.name.label}{' '}
                      <span className="text-[#9f1239]" aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <User
                        className="w-5 h-5 text-[#059669] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="field-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder={SITE_CONTENT.form.fields.name.placeholder}
                        aria-invalid={Boolean(errors.name)}
                        className={inputBaseClass(Boolean(errors.name))}
                      />
                    </div>
                    {errors.name && (
                      <p role="alert" className="mt-1 text-sm text-[#9f1239] font-medium">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* 2. ولدیت */}
                  <div>
                    <label
                      htmlFor="field-father"
                      className="block font-urdu-heavy text-base text-[#053D29] mb-1.5"
                    >
                      {SITE_CONTENT.form.fields.fatherName.label}{' '}
                      <span className="text-[#9f1239]" aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <Users
                        className="w-5 h-5 text-[#0284C7] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="field-father"
                        name="fatherName"
                        type="text"
                        required
                        value={values.fatherName}
                        onChange={(e) => handleFieldChange('fatherName', e.target.value)}
                        placeholder={SITE_CONTENT.form.fields.fatherName.placeholder}
                        aria-invalid={Boolean(errors.fatherName)}
                        className={inputBaseClass(Boolean(errors.fatherName))}
                      />
                    </div>
                    {errors.fatherName && (
                      <p role="alert" className="mt-1 text-sm text-[#9f1239] font-medium">
                        {errors.fatherName}
                      </p>
                    )}
                  </div>

                  {/* 3. درجہ */}
                  <div>
                    <label
                      htmlFor="field-grade"
                      className="block font-urdu-heavy text-base text-[#053D29] mb-1.5"
                    >
                      {SITE_CONTENT.form.fields.grade.label}{' '}
                      <span className="text-[#9f1239]" aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <GraduationCap
                        className="w-5 h-5 text-[#D97706] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <select
                        id="field-grade"
                        name="grade"
                        required
                        value={values.grade}
                        onChange={(e) => handleFieldChange('grade', e.target.value)}
                        aria-invalid={Boolean(errors.grade)}
                        className={inputBaseClass(Boolean(errors.grade))}
                      >
                        <option value="">
                          {SITE_CONTENT.form.fields.grade.placeholder}
                        </option>
                        {SITE_CONTENT.form.fields.grade.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.grade && (
                      <p role="alert" className="mt-1 text-sm text-[#9f1239] font-medium">
                        {errors.grade}
                      </p>
                    )}
                  </div>

                  {/* 4. مدرسہ */}
                  <div>
                    <label
                      htmlFor="field-madrasa"
                      className="block font-urdu-heavy text-base text-[#053D29] mb-1.5"
                    >
                      {SITE_CONTENT.form.fields.madrasa.label}{' '}
                      <span className="text-[#9f1239]" aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <Building2
                        className="w-5 h-5 text-[#7C3AED] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="field-madrasa"
                        name="madrasa"
                        type="text"
                        required
                        value={values.madrasa}
                        onChange={(e) => handleFieldChange('madrasa', e.target.value)}
                        placeholder={SITE_CONTENT.form.fields.madrasa.placeholder}
                        aria-invalid={Boolean(errors.madrasa)}
                        className={inputBaseClass(Boolean(errors.madrasa))}
                      />
                    </div>
                    {errors.madrasa && (
                      <p role="alert" className="mt-1 text-sm text-[#9f1239] font-medium">
                        {errors.madrasa}
                      </p>
                    )}
                  </div>

                  {/* 5 & 6: عمر + موبائل نمبر */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="field-age"
                        className="block font-urdu-heavy text-base text-[#053D29] mb-1.5"
                      >
                        {SITE_CONTENT.form.fields.age.label}{' '}
                        <span className="text-[#9f1239]" aria-hidden="true">*</span>
                      </label>
                      <div className="relative">
                        <Calendar
                          className="w-5 h-5 text-[#E11D48] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="field-age"
                          name="age"
                          type="number"
                          min={10}
                          max={60}
                          required
                          inputMode="numeric"
                          value={values.age}
                          onChange={(e) => handleFieldChange('age', e.target.value)}
                          placeholder={SITE_CONTENT.form.fields.age.placeholder}
                          aria-invalid={Boolean(errors.age)}
                          className={inputBaseClass(Boolean(errors.age))}
                        />
                      </div>
                      {errors.age && (
                        <p role="alert" className="mt-1 text-sm text-[#9f1239] font-medium">
                          {errors.age}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-mobile"
                        className="block font-urdu-heavy text-base text-[#053D29] mb-1.5"
                      >
                        {SITE_CONTENT.form.fields.mobile.label}{' '}
                        <span className="text-[#9f1239]" aria-hidden="true">*</span>
                      </label>
                      <div className="relative">
                        <Phone
                          className="w-5 h-5 text-[#2563EB] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="field-mobile"
                          name="mobile"
                          type="tel"
                          dir="ltr"
                          required
                          inputMode="tel"
                          autoComplete="tel"
                          maxLength={11}
                          value={values.mobile}
                          onChange={(e) => handleFieldChange('mobile', e.target.value)}
                          placeholder={SITE_CONTENT.form.fields.mobile.placeholder}
                          aria-invalid={Boolean(errors.mobile)}
                          className={`${inputBaseClass(Boolean(errors.mobile))} font-ltr text-right tabular-nums`}
                        />
                      </div>
                      {errors.mobile && (
                        <p role="alert" className="mt-1 text-sm text-[#9f1239] font-medium">
                          {errors.mobile}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Submit & Secondary Buttons */}
                  <div className="pt-3 space-y-3">
                    {serverError && (
                      <p
                        role="alert"
                        className="rounded-xl bg-[#9f1239]/10 border border-[#9f1239]/30 px-4 py-3 text-sm text-[#9f1239] font-medium text-center"
                      >
                        {serverError}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full min-h-[54px] px-8 py-3.5 rounded-xl font-urdu-heavy text-lg text-white bg-gradient-to-l from-[#059669] via-[#047857] to-[#0D9488] hover:brightness-105 active:scale-[0.99] disabled:opacity-70 disabled:cursor-wait shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-3 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F59E0B]/40"
                    >
                      <Send className="w-5 h-5 text-[#FDE047]" aria-hidden="true" />
                      <span>
                        {isSubmitting
                          ? 'براہِ کرم انتظار کریں...'
                          : SITE_CONTENT.form.submitButton}
                      </span>
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={handleSmsClick}
                        className="w-full min-h-[46px] px-5 py-2.5 rounded-xl font-urdu-heavy text-base text-[#1D4ED8] border border-[#BFDBFE] bg-[#EFF6FF] hover:bg-[#DBEAFE] flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        <MessageSquare className="w-4 h-4" aria-hidden="true" />
                        <span>{SITE_CONTENT.form.smsButton}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleDownloadClick}
                        className="w-full min-h-[46px] px-5 py-2.5 rounded-xl font-urdu-heavy text-base text-[#B45309] border border-[#FDE68A] bg-[#FFFBEB] hover:bg-[#FEF3C7] flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>{SITE_CONTENT.form.downloadCopyButton}</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Scannable QR Code Card for Instant Direct Form Access */}
        <AdmissionQrCard />
      </div>
    </section>
  );
};
