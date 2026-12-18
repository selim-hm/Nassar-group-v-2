import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "CIPD المستوى السابع القيادي المتقدم (Level 7) | نـصــار جــروب",
  description: "دبلوم CIPD Level 7 Advanced Diploma في إدارة الأفراد الاستراتيجية / تطوير التعلم الاستراتيجي من المعهد البريطاني CIPD-UK. يعادل مستوى الماجستير (RQF Level 7). أونلاين بالإنجليزية، 12-18 شهر، 8 أبحاث استراتيجية. تؤهل لعضوية Chartered MCIPD. رسوم 28,000 ريال شاملة العضوية. أهلية دعم هدف.",
  alternates: { canonical: "/programs/cipd-level-7" },
  openGraph: {
    title: "CIPD المستوى السابع القيادي المتقدم (Level 7) | نـصــار جــروب",
    description: "دبلوم CIPD Level 7 المتقدم - يعادل ماجستير (RQF 7)، أونلاين بالإنجليزية، 12-18 شهر، 8 أبحاث، عضوية Chartered MCIPD، أهلية دعم هدف. رسوم 28,000 ريال.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/cipd-level-7",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/cipd-level-7.png", width: 1200, height: 630, alt: "CIPD المستوى السابع القيادي المتقدم (Level 7) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CIPD المستوى السابع القيادي المتقدم (Level 7) | نـصــار جــروب",
    description: "دبلوم CIPD Level 7 المتقدم - يعادل ماجستير (RQF 7)، أونلاين بالإنجليزية، 12-18 شهر، 8 أبحاث، عضوية Chartered MCIPD، أهلية دعم هدف. رسوم 28,000 ريال.",
    images: ["/og/cipd-level-7.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "cipd-level-7",
  title: "CIPD Level 7 Advanced Diploma",
  titleAr: "CIPD المستوى السابع - الدبلوم المتقدم",
  description: "CIPD Level 7 Advanced Diploma in Strategic People Management / Strategic L&D from CIPD-UK. Equivalent to Master's level (RQF Level 7). Fully online in English, 12-18 months, 8 strategic assignments (4 core + 3 specialist + 1 optional). Qualifies for Chartered MCIPD membership. Fees 28,000 SAR including membership. HRDF eligible.",
  descriptionAr: "دبلوم CIPD Level 7 Advanced Diploma في إدارة الأفراد الاستراتيجية / تطوير التعلم الاستراتيجي من المعهد البريطاني CIPD-UK. يعادل مستوى الماجستير في الإطار البريطاني RQF Level 7. أونلاين بالكامل بالإنجليزية، 12-18 شهراً، 8 أبحاث استراتيجية متقدمة (4 أساسية + 3 تخصصية + 1 اختيارية). تؤهل لعضوية Chartered MCIPD. رسوم 28,000 ريال شاملة العضوية. أهلية دعم هدف.",
  price: "28,000 SAR",
  badge: "CIPD Level 7",
  category: "Human Resources (CIPD UK)",
  categoryAr: "الموارد البشرية (CIPD البريطانية)",
  issuingBody: "Chartered Institute of Personnel and Development (CIPD-UK) — Equivalent to Master's level (RQF Level 7), Qualifies for Chartered MCIPD",
  issuingBodyAr: "المعهد البريطاني لتطوير الأفراد والموارد البشرية (CIPD-UK) — يعادل مستوى الماجستير في الإطار البريطاني RQF Level 7، ويؤهل للتقدم لعضوية Chartered MCIPD",
  issuingBodyDetails: "Senior HR leadership qualification from the globally recognized Chartered Institute of Personnel and Development (CIPD-UK). Equivalent to Master's level (RQF Level 7). Qualifies for Chartered membership (MCIPD) upon completion.",
  issuingBodyDetailsAr: "اعتماد قيادي في الموارد البشرية من المعهد البريطاني المعترف به عالمياً CIPD-UK. يعادل مستوى الماجستير (RQF Level 7). تؤهل لعضوية Chartered MCIPD عند الإنجاز.",
  studyFormat: `Fully online | English language | Duration: 12-18 months | Assessment via 8 advanced strategic assignments (4 core + 3 specialist + 1 optional) — no traditional exams`,
  studyFormatAr: `أونلاين بالكامل | باللغة الإنجليزية | المدة: 12 إلى 18 شهراً | التقييم عبر 8 أبحاث استراتيجية متقدمة (4 وحدات أساسية + 3 تخصصية + 1 اختيارية) بدون اختبارات تقليدية`,
  officialExam: undefined,
  eligibility: `Advanced strategic HR leadership experience (or hold CIPD Level 5 / relevant university degree) + Advanced academic English proficiency + Pass admission assessment`,
  eligibilityAr: `خبرة قيادية واستراتيجية متقدمة في الموارد البشرية (أو حمل CIPD Level 5 / درجة جامعية ذات صلة) + إجادة متقدمة للإنجليزية الأكاديمية + تقييم قبول`,
  fees: `28,000 SAR (Cash or installments up to 4 payments) — Includes official CIPD-UK membership & registration fees, admission assessment, executive lectures & supervision for all 8 assignments, and Chartered MCIPD pathway support. CIPD-UK official certificate issued 6-8 weeks after final assignment approval.`,
  feesAr: `28,000 ريال سعودي (كاش أو تقسيط حتى 4 دفعات) — شاملة رسوم العضوية والتسجيل الرسمي لدى CIPD-UK، تقييم القبول، المحاضرات التنفيذية والإشراف على الأبحاث الثمانية، ودعم مسار Chartered MCIPD. يستغرق إصدار الشهادة الرسمية من CIPD-UK من 6 إلى 8 أسابيع بعد اعتماد آخر بحث.`,
  includesHafiz: true,
  includesQualityGuarantee: false,
  includesFlexiblePayment: true,
  transparencyDisclaimer: `CIPD programs are delivered, membership registered, and assignments assessed in collaboration with officially CIPD-UK approved study centers. Nassar Advisory Group provides full academic supervision and guidance for candidates. Official certificate issuance from CIPD-UK takes 6-8 weeks after final assignment approval.`,
  transparencyDisclaimerAr: `تُنفَّذ برامج CIPD وتُسجَّل العضوية وتُقيَّم الأبحاث بالتعاون مع مراكز دراسة معتمدة رسمياً من CIPD-UK، وتتولى مجموعة نصار الإشراف والتوجيه الأكاديمي الكامل للمرشح. يستغرق إصدار الشهادة الرسمية من CIPD-UK من 6 إلى 8 أسابيع بعد اعتماد آخر بحث.`,
  pdfBrochure: "/brochures/cipd-hr-cipd-level7.pdf",
  whatsappMessage: "I want to book a seat in CIPD Level 7 Advanced Diploma program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج CIPD المستوى السابع الدبلوم المتقدم",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "CIPD Level 7 Advanced Diploma in Strategic People Management / Strategic L&D",
    description: "CIPD Level 7 Advanced Diploma from CIPD-UK (RQF Level 7). Fully online in English, 12-18 months, 8 strategic assignments, qualifies for Chartered MCIPD. HRDF eligible.",
    provider: {
      "@type": "Organization",
      name: "Nassar Advisory Group",
      url: "https://nassar-group.com",
    },
    offers: {
      "@type": "Offer",
      price: "28000",
      priceCurrency: "SAR",
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
    },
  },
  jsonLdFaq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is CIPD Level 7?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Advanced Diploma in Strategic People Management / Strategic L&D — senior HR leadership qualification from CIPD-UK, equivalent to Master's level (RQF Level 7), qualifies for Chartered MCIPD membership.",
        },
      },
      {
        "@type": "Question",
        name: "How is it assessed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Via 8 advanced strategic assignments (4 core + 3 specialist + 1 optional). No traditional exams. All in English.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "12-18 months.",
        },
      },
      {
        "@type": "Question",
        name: "Is it eligible for HRDF (Hadaf) support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, CIPD Level 7 is listed among HRDF-supported professional certifications for Saudi nationals.",
        },
      },
      {
        "@type": "Question",
        name: "What are the fees?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "28,000 SAR (cash or up to 4 installments), includes CIPD-UK membership & registration fees, admission assessment, executive lectures & Chartered pathway support.",
        },
      },
    ],
  },
};

export default function CIPDLevel7Page() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}