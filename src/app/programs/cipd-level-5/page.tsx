import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "CIPD المستوى الخامس المتوسط (Level 5) | نـصــار جــروب",
  description: "دبلوم CIPD Level 5 Associate Diploma في إدارة الأفراد / تطوير المنظمة والتعلم من المعهد البريطاني CIPD-UK. أونلاين بالكامل بالإنجليزية، 7-9 أشهر، 7 أبحاث تطبيقية (3 أساسية + 3 تخصصية + 1 اختيارية). تمنح عضوية Associate (Assoc CIPD). رسوم 16,000 ريال شاملة العضوية. أهلية دعم هدف.",
  alternates: { canonical: "/programs/cipd-level-5" },
  openGraph: {
    title: "CIPD المستوى الخامس المتوسط (Level 5) | نـصــار جــروب",
    description: "دبلوم CIPD Level 5 المتوسط - أونلاين بالإنجليزية، 7-9 أشهر، 7 أبحاث، عضوية Associate CIPD، أهلية دعم هدف. رسوم 16,000 ريال شاملة العضوية.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/cipd-level-5",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/cipd-level-5.png", width: 1200, height: 630, alt: "CIPD المستوى الخامس المتوسط (Level 5) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CIPD المستوى الخامس المتوسط (Level 5) | نـصــار جــروب",
    description: "دبلوم CIPD Level 5 المتوسط - أونلاين بالإنجليزية، 7-9 أشهر، 7 أبحاث، عضوية Associate CIPD، أهلية دعم هدف. رسوم 16,000 ريال شاملة العضوية.",
    images: ["/og/cipd-level-5.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "cipd-level-5",
  title: "CIPD Level 5 Associate Diploma",
  titleAr: "CIPD المستوى الخامس - الدبلوم المساعد",
  description: "CIPD Level 5 Associate Diploma in People Management / Organisational L&D from CIPD-UK. Fully online in English, 7-9 months, 7 applied assignments (3 core + 3 specialist + 1 optional). Grants Associate membership (Assoc CIPD). Fees 16,000 SAR including membership. HRDF eligible.",
  descriptionAr: "دبلوم CIPD Level 5 Associate Diploma في إدارة الأفراد / تطوير المنظمة والتعلم من المعهد البريطاني CIPD-UK. أونلاين بالكامل بالإنجليزية، 7-9 أشهر، 7 أبحاث تطبيقية (3 أساسية + 3 تخصصية + 1 اختيارية). تمنح عضوية Associate (Assoc CIPD). رسوم 16,000 ريال شاملة العضوية. أهلية دعم هدف.",
  price: "16,000 SAR",
  badge: "CIPD Level 5",
  category: "Human Resources (CIPD UK)",
  categoryAr: "الموارد البشرية (CIPD البريطانية)",
  issuingBody: "Chartered Institute of Personnel and Development (CIPD-UK) — Grants Associate Membership (Assoc CIPD)",
  issuingBodyAr: "المعهد البريطاني لتطوير الأفراد والموارد البشرية (CIPD-UK) — تمنح عضوية Associate Member (Assoc CIPD)",
  issuingBodyDetails: "Mid-level HR qualification from the globally recognized Chartered Institute of Personnel and Development (CIPD-UK). Grants Associate membership upon completion.",
  issuingBodyDetailsAr: "اعتماد متوسط في الموارد البشرية من المعهد البريطاني المعترف به عالمياً CIPD-UK. تمنح عضوية Associate عند الإنجاز.",
  studyFormat: `Fully online | English language | Duration: 7-9 months (intensive track based on assignment submission pace) | Assessment via 7 applied assignments (3 core + 3 specialist + 1 optional) — no traditional exams`,
  studyFormatAr: `أونلاين بالكامل | باللغة الإنجليزية | المدة: 7 إلى 9 أشهر (مسار مكثف حسب وتيرة تسليم الأبحاث) | التقييم عبر 7 أبحاث تطبيقية (3 وحدات أساسية + 3 تخصصية + 1 اختيارية) بدون اختبارات تقليدية`,
  officialExam: undefined,
  eligibility: `4 years work experience in HR management + High English proficiency (academic reading/writing) + Pass level assessment test`,
  eligibilityAr: `خبرة عملية 4 سنوات في إدارة الموارد البشرية + مهارات لغة إنجليزية عالية (قراءة وكتابة أكاديمية) + اجتياز اختبار تحديد المستوى`,
  fees: `16,000 SAR (Cash or installments up to 4 payments) — Includes official CIPD-UK membership & registration fees, level assessment test, lectures & recordings, and follow-up for all 7 assignments. CIPD-UK official certificate issued 6-8 weeks after final assignment approval.`,
  feesAr: `16,000 ريال سعودي (كاش أو تقسيط حتى 4 دفعات) — شاملة رسوم العضوية والتسجيل الرسمي في CIPD-UK، اختبار تحديد المستوى، المحاضرات والتسجيلات، ومتابعة الأبحاث السبعة. يستغرق إصدار الشهادة الرسمية من CIPD-UK من 6 إلى 8 أسابيع بعد اعتماد آخر بحث.`,
  includesHafiz: true,
  includesQualityGuarantee: false,
  includesFlexiblePayment: true,
  transparencyDisclaimer: `CIPD programs are delivered, membership registered, and assignments assessed in collaboration with officially CIPD-UK approved study centers. Nassar Advisory Group provides full academic supervision and guidance for candidates. Official certificate issuance from CIPD-UK takes 6-8 weeks after final assignment approval.`,
  transparencyDisclaimerAr: `تُنفَّذ برامج CIPD وتُسجَّل العضوية وتُقيَّم الأبحاث بالتعاون مع مراكز دراسة معتمدة رسمياً من CIPD-UK، وتتولى مجموعة نصار الإشراف والتوجيه الأكاديمي الكامل للمرشح. يستغرق إصدار الشهادة الرسمية من CIPD-UK من 6 إلى 8 أسابيع بعد اعتماد آخر بحث.`,
  pdfBrochure: "/brochures/cipd-hr-cipd-level5.pdf",
  whatsappMessage: "I want to book a seat in CIPD Level 5 Associate Diploma program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج CIPD المستوى الخامس الدبلوم المساعد",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "CIPD Level 5 Associate Diploma in People Management / Organisational L&D",
    description: "CIPD Level 5 Associate Diploma from CIPD-UK. Fully online in English, 7-9 months, 7 assignments, grants Associate membership. HRDF eligible.",
    provider: {
      "@type": "Organization",
      name: "Nassar Advisory Group",
      url: "https://nassar-group.com",
    },
    offers: {
      "@type": "Offer",
      price: "16000",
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
        name: "What is CIPD Level 5?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Associate Diploma in People Management / Organisational L&D — mid-level HR qualification from CIPD-UK granting Associate membership (Assoc CIPD).",
        },
      },
      {
        "@type": "Question",
        name: "How is it assessed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Via 7 applied assignments (3 core + 3 specialist + 1 optional). No traditional exams. All in English.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "7-9 months (intensive track based on assignment submission pace).",
        },
      },
      {
        "@type": "Question",
        name: "Is it eligible for HRDF (Hadaf) support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, CIPD Level 5 is listed among HRDF-supported professional certifications for Saudi nationals.",
        },
      },
      {
        "@type": "Question",
        name: "What are the fees?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "16,000 SAR (cash or up to 4 installments), includes CIPD-UK membership & registration fees, level assessment test.",
        },
      },
    ],
  },
};

export default function CIPDLevel5Page() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}