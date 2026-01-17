import { UIConstants, Language } from './types';

export const TEXTS: UIConstants = {
  appName: {
    en: "AgroGuard AI",
    ar: "الحارس الزراعي الذكي"
  },
  tagline: {
    en: "Your pocket crop doctor",
    ar: "طبيب محاصيلك في جيبك"
  },
  scanButton: {
    en: "Take Photo",
    ar: "التقاط صورة"
  },
  galleryButton: {
    en: "From Gallery",
    ar: "من الاستوديو"
  },
  uploadButton: {
    en: "Upload Photo",
    ar: "رفع صورة"
  },
  analyzing: {
    en: "Analyzing crop health...",
    ar: "جاري تحليل صحة المحصول..."
  },
  analyzingSub: {
    en: "Identifying potential diseases and treatments",
    ar: "تحديد الأمراض المحتملة والعلاجات"
  },
  results: {
    en: "Diagnosis Results",
    ar: "نتائج التشخيص"
  },
  confidence: {
    en: "Confidence",
    ar: "نسبة الثقة"
  },
  severity: {
    en: "Severity",
    ar: "الخطورة"
  },
  healthy: {
    en: "Healthy",
    ar: "سليم"
  },
  infected: {
    en: "Infected",
    ar: "مصاب"
  },
  organic: {
    en: "Organic",
    ar: "عضوي"
  },
  chemical: {
    en: "Chemical",
    ar: "كيميائي"
  },
  prevention: {
    en: "Prevention",
    ar: "الوقاية"
  },
  homeRemedies: {
    en: "Home Remedies",
    ar: "وصفات منزلية"
  },
  symptoms: {
    en: "Symptoms",
    ar: "الأعراض"
  },
  unknownPlant: {
    en: "No plant detected. Please try again.",
    ar: "لم يتم التعرف على نبات. حاول مرة أخرى."
  },
  warning: {
    en: "Safety Warning",
    ar: "تحذير أمان"
  },
  reset: {
    en: "New Scan",
    ar: "فحص جديد"
  },
  error: {
    en: "An error occurred. Please try again.",
    ar: "حدث خطأ. يرجى المحاولة مرة أخرى."
  }
};

export const MOCK_LOADING_TIPS = {
  en: [
    "Checking leaf patterns...",
    "Comparing with disease database...",
    "Looking for home remedies...",
    "Analyzing visible symptoms..."
  ],
  ar: [
    "جاري فحص أنماط الأوراق...",
    "مقارنة مع قاعدة بيانات الأمراض...",
    "البحث عن حلول منزلية...",
    "تحليل الأعراض الظاهرة..."
  ]
};

export const INITIAL_DIAGNOSIS_STATE = null;