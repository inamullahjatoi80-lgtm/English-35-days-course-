/**
 * ============================================================================
 * جامعہ اسلامیہ محمودیہ — قابلِ ترمیم ویب سائٹ مواد (EDITABLE SITE CONTENT)
 * ============================================================================
 * آپ اس ایک فائل میں ویب سائٹ کا تمام اردو متن، تصاویر کے لنکس، تاریخیں،
 * واٹس ایپ نمبر، اور گوگل میپ کا لنک آسانی سے تبدیل کر سکتے ہیں۔
 */

import teacherPortraitImg from '../assets/images/teacher_portrait_clean_1796264576211.jpg';

export interface GrammarTopic {
  number: number;
  title: string;
  gradient: string;
}

export interface LanguageSkill {
  id: 'reading' | 'listening' | 'writing' | 'speaking';
  title: string;
  englishLabel: string;
  description: string;
}

export const SITE_CONTENT = {
  // 1. ادارے کا نام اور لوگو (Branding & Logo)
  branding: {
    institutionName: 'جامعہ اسلامیہ محمودیہ',
    locationShort: 'گڈاپ ٹاؤن کراچی',
    // لوگو تبدیل کرنے کے لیے یہاں اپنی تصویر کا URL یا '/logo.png' درج کریں؛ خالی چھوڑنے پر خوبصورت اسلامی علامتی لوگو نظر آئے گا
    logoUrl: '',
    logoAlt: 'جامعہ اسلامیہ محمودیہ لوگو',
  },

  // 2. نیویگیشن لنکس (Navigation Links)
  navigation: {
    links: [
      { label: 'ہوم', href: '#hero' },
      { label: 'کورس', href: '#course' },
      { label: 'استاد', href: '#teacher' },
      { label: 'داخلہ فارم', href: '#admission-form' },
      { label: 'رابطہ', href: '#contact' },
    ],
    mobileMenuOpenLabel: 'مینو کھولیں',
    mobileMenuCloseLabel: 'مینو بند کریں',
  },

  // 3. ہیرو سیکشن (Hero Section)
  hero: {
    badge: 'اعلانِ داخلہ',
    heading: 'دینی مدارس و طلباء کے بہتر مستقبل کے لیے ایک بااعتماد ادارہ',
    subheading: 'جامعہ اسلامیہ محمودیہ، گڈاپ ٹاؤن کراچی',
    primaryButton: 'ابھی داخلہ فارم بھریں',
    secondaryButton: 'واٹس ایپ پر رابطہ',
    scrollHint: 'تفصیلات دیکھیں',
    heroBgUrl: '/assets/aistudio/IMG-20261007-WA0015_cbf95068.jpg',
    heroBgAlt: 'جامعہ اسلامیہ محمودیہ کی عمارت',
  },

  // 4. کورس کا اعلان اور تاریخیں (Course Announcement & Countdown)
  announcement: {
    sectionTitle: '35 روزہ انگلش لینگویج کورس',
    intro:
      'اس گلوبلائزیشن کے دور میں طلباء کو انگریزی زبان سے ہم آہنگ کرانے کے لیے گذشتہ سالوں کی طرح اس سال بھی سالانہ تعطیلات میں 35 روزہ کورس کا اہتمام کیا گیا ہے۔',
    dates: [
      {
        id: 'admission-start',
        label: 'آغازِ داخلہ',
        dayNumber: '19',
        monthYear: 'دسمبر 2026',
        weekday: 'بروز ہفتہ',
        fullText: 'آغازِ داخلہ: 19 دسمبر 2026، بروز ہفتہ',
      },
      {
        id: 'classes-start',
        label: 'آغازِ اسباق',
        dayNumber: '17',
        monthYear: 'جنوری 2027',
        weekday: 'بروز اتوار',
        fullText: 'آغازِ اسباق: 17 جنوری 2027، بروز اتوار',
      },
    ],
    countdown: {
      title: 'آغازِ اسباق میں باقی وقت',
      // پاکستان اسٹینڈرڈ ٹائم (+05:00) کے مطابق ہدف تاریخ
      targetIsoDate: '2027-01-17T08:00:00+05:00',
      completedMessage: 'اسباق کا آغاز ہو چکا ہے — فوری داخلے کے لیے رابطہ کریں',
      labels: {
        days: 'دن',
        hours: 'گھنٹے',
        minutes: 'منٹ',
        seconds: 'سیکنڈ',
      },
    },
  },

  // 5. کورس کی نمایاں خصوصیات (Course Features & Skills)
  features: {
    sectionTitle: 'کورس کی نمایاں خصوصیات',
    grammarSubheading: 'کورس میں مندرجہ ذیل گرامر پڑھائی جائے گی',
    grammarTopics: [
      {
        number: 1,
        title: 'Complete Sentences',
        gradient: 'from-[#059669] to-[#047857]',
      },
      {
        number: 2,
        title: 'Modal Auxiliary Verbs',
        gradient: 'from-[#0284C7] to-[#0369A1]',
      },
      {
        number: 3,
        title: 'To Be',
        gradient: 'from-[#D97706] to-[#B45309]',
      },
      {
        number: 4,
        title: 'To Have',
        gradient: 'from-[#7C3AED] to-[#5B21B6]',
      },
      {
        number: 5,
        title: 'Complete Passive Voice',
        gradient: 'from-[#E11D48] to-[#9F1239]',
      },
      {
        number: 6,
        title: 'Causative Verbs',
        gradient: 'from-[#0D9488] to-[#0F766E]',
      },
      {
        number: 7,
        title: 'Direct Indirect',
        gradient: 'from-[#2563EB] to-[#1D4ED8]',
      },
      {
        number: 8,
        title: 'Conditional Sentences',
        gradient: 'from-[#EA580C] to-[#C2410C]',
      },
      {
        number: 9,
        title: 'Structure',
        gradient: 'from-[#4F46E5] to-[#3730A3]',
      },
      {
        number: 10,
        title: 'Transmission',
        gradient: 'from-[#16A34A] to-[#15803D]',
      },
    ] as GrammarTopic[],
    skillsHeading: 'انگریزی زبان کی چاروں مہارتوں پر خصوصی توجہ',
    skills: [
      {
        id: 'reading',
        title: 'ریڈنگ',
        englishLabel: 'Reading',
        description:
          'صلاحیت پیدا کرنے کے لیے نیو امریکن اسٹریم لائن کتاب کا پڑھنا',
      },
      {
        id: 'listening',
        title: 'لسننگ',
        englishLabel: 'Listening',
        description:
          'صلاحیت پیدا کرنے کے لیے نیو امریکن اسٹریم لائن کتاب کی آڈیو ویڈیو سننا',
      },
      {
        id: 'writing',
        title: 'رائٹنگ',
        englishLabel: 'Writing',
        description:
          'صلاحیت پیدا کرنے کے لیے تمام گرامر کی ہینڈ رائٹنگ',
      },
      {
        id: 'speaking',
        title: 'اسپیکنگ',
        englishLabel: 'Speaking',
        description:
          'صلاحیت پیدا کرنے کے لیے انگریزی بول چال پر خصوصی توجہ',
      },
    ] as LanguageSkill[],
  },

  // 6. استادِ محترم (Teacher Section)
  teacher: {
    sectionTitle: 'نگران و معلم',
    name: 'مولانا سلطان محمد',
    designation: 'ہیڈ آف انگلش لینگویج ڈپارٹمنٹ، جامعہ اسلامیہ محمودیہ',
    // استاد کی تصویر لگانے کے لیے یہاں URL یا مقامی فائل کا راستہ درج کریں
    photoUrl: teacherPortraitImg,
    photoAlt: 'مولانا سلطان محمد',
    welcomeTitle: 'طلباء کے نام خصوصی پیغام',
    welcomeText:
      'عزیز طلباء اور فاضل علماء کرام! عصرِ حاضر میں دینی علوم کے ساتھ ساتھ انگریزی زبان پر عبور دعوتِ دین، تدریس اور عالمی سطح پر علمی ابلاغ کے لیے نہایت اہم ہے۔ اس 35 روزہ مختصر مگر جامع کورس کو خاص طور پر دینی مدارس کے طلباء کے مزاج اور تعلیمی پس منظر کو مدنظر رکھ کر ترتیب دیا گیا ہے تاکہ آپ کم وقت میں اعتماد کے ساتھ انگریزی پڑھ، لکھ اور بول سکیں۔',
  },

  // 7. اہم ہدایات و نوٹ (Notes Checklist)
  notes: {
    sectionTitle: 'نوٹ',
    sectionSubtitle: 'داخلے سے قبل ضروری ہدایات',
    items: [
      'قیام و طعام جامعہ کی طرف سے مہیا کیا جائے گا',
      'موسم کے مطابق بستر ہمراہ لائیں',
      'کورس کے اختتام پر طلباء کو اسناد بھی دی جائیں گی',
      'کورس میں فاضل علماء، مدرسین اور طلباء شرکت کر سکتے ہیں',
      'داخلہ کے لیے فارم کا پُر کرنا ضروری ہے',
    ],
  },

  // 8. آن لائن داخلہ فارم (Admission Form)
  form: {
    sectionTitle: 'داخلہ فارم',
    sectionSubtitle: '35 روزہ انگلش لینگویج کورس میں رجسٹریشن کے لیے درج ذیل کوائف پُر کریں',
    fields: {
      name: {
        label: 'نام',
        placeholder: 'اپنا مکمل نام لکھیں (مثلاً: محمد احمد)',
        errorRequired: 'براہِ کرم اپنا نام لکھیں',
      },
      fatherName: {
        label: 'ولدیت',
        placeholder: 'والد کا نام لکھیں (مثلاً: عبدالرحمٰن)',
        errorRequired: 'براہِ کرم ولدیت کا نام لکھیں',
      },
      grade: {
        label: 'درجہ / جس درجے کا امتحان دیا ہو',
        placeholder: 'درجہ منتخب کریں',
        options: [
          'اولیٰ',
          'ثانیہ',
          'ثالثہ',
          'رابعہ',
          'خامسہ',
          'سادسہ',
          'سابعہ',
          'دورۂ حدیث',
          'دیگر',
        ],
        errorRequired: 'براہِ کرم اپنا درجہ منتخب کریں',
      },
      madrasa: {
        label: 'مدرسہ: کس مدرسے میں پڑھا',
        placeholder: 'اپنے سابقہ یا موجودہ مدرسے کا نام لکھیں',
        errorRequired: 'براہِ کرم مدرسے کا نام لکھیں',
      },
      age: {
        label: 'عمر',
        placeholder: 'اپنی عمر سالوں میں لکھیں (10 تا 60)',
        errorRequired: 'براہِ کرم اپنی عمر درج کریں',
        errorRange: 'عمر 10 سے 60 سال کے درمیان ہونی چاہیے',
      },
      mobile: {
        label: 'موبائل نمبر',
        placeholder: '03XXXXXXXXX',
        errorRequired: 'براہِ کرم اپنا موبائل نمبر لکھیں',
        errorFormat: 'براہِ کرم درست پاکستانی موبائل نمبر درج کریں (مثال: 03113238021)',
      },
    },
    submitButton: 'داخلہ بھیجیں',
    smsButton: 'SMS کے ذریعے بھیجیں',
    downloadCopyButton: 'فارم کی کاپی ڈاؤن لوڈ کریں',
    resetButton: 'نیا فارم پُر کریں',
    successTitle: 'آپ کا داخلہ فارم تیار ہے!',
    successSubtitle:
      'تفصیلات واٹس ایپ کے لیے مرتب کر دی گئی ہیں۔ اگر واٹس ایپ خود بخود نہ کھلے تو نیچے دیے گئے بٹن پر کلک کریں۔',
    openWhatsappNow: 'واٹس ایپ پر ابھی بھیجیں',
  },

  // 9. رابطہ اور پتہ (Contact & Google Maps)
  contact: {
    sectionTitle: 'رابطہ اور مقام',
    sectionSubtitle: 'داخلے، معلومات یا رہنمائی کے لیے درج ذیل پتے اور نمبر پر رابطہ کریں',
    addressTitle: 'جامعہ کا پتہ',
    address: 'جامعہ اسلامیہ محمودیہ، جونجھار گوٹھ متصل نئی سبزی منڈی، سپر ہائی وے کراچی',
    phoneTitle: 'رابطہ نمبر (کال / واٹس ایپ)',
    phoneDisplay: '03113238021',
    phoneTel: '03113238021',
    whatsappInternational: '923113238021',
    callButton: 'کال کریں',
    whatsappButton: 'واٹس ایپ میسج',
    mapTitle: 'جامعہ اسلامیہ محمودیہ کا نقشہ',
    // گوگل میپ تبدیل کرنے کے لیے یہاں Embed URL اور ڈائریکشن لنک تبدیل کریں
    mapEmbedUrl:
      'https://maps.google.com/maps?q=New+Sabzi+Mandi+Super+Highway+Gadap+Town+Karachi&t=&z=14&ie=UTF8&iwloc=&output=embed',
    mapDirectLink:
      'https://www.google.com/maps/search/?api=1&query=New+Sabzi+Mandi+Super+Highway+Gadap+Town+Karachi',
    mapLinkButton: 'گوگل میپس پر کھولیں',
  },

  // 10. فوٹر (Footer)
  footer: {
    tagline: 'علمِ دین اور جدید لسانی مہارتوں کا سنگم — دینی مدارس کے طلباء کی فکری و عملی تربیت کا بااعتماد مرکز',
    quickLinksTitle: 'فوری روابط',
    contactTitle: 'مرکزِ رابطہ',
    copyright: '© 2026 جامعہ اسلامیہ محمودیہ، گڈاپ ٹاؤن کراچی — جملہ حقوق محفوظ ہیں',
  },

  // 11. ویب سائٹ ڈیزائن و ڈویلپمنٹ کریڈٹ (Developer / Creator Credit)
  creator: {
    badge: 'ویب سائٹ ڈیزائن و ڈویلپمنٹ',
    name: 'انعام اللہ جتوئی',
    tagline: 'اگر آپ بھی اپنے ادارے یا کاروبار کے لیے ایسی پروفیشنل ویب سائٹ بنوانا چاہتے ہیں تو رابطہ کریں',
    phoneDisplay: '03068379324',
    phoneTel: '03068379324',
    whatsappInternational: '923068379324',
    photoUrl: '/assets/aistudio/bf8f25b0-c4aa-11f1-b057-b71290167453_fe8b6010.png',
    photoAlt: 'انعام اللہ جتوئی',
  },
} as const;
