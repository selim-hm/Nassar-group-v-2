import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "CIPD المستوى الثالث التأسيسي (Level 3) | نـصــار جــروب",
  description: "شهادة CIPD Level 3 Foundation Certificate في ممارسات الموارد البشرية من المعهد البريطاني CIPD-UK. أونلاين بالكامل بالعربية، 4 أشهر، 4 أبحاث تطبيقية بدون امتحانات. تمنح عضوية Foundation CIPD. رسوم 12,000 ريال شاملة العضوية. أهلية دعم هدف.",
  alternates: { canonical: "/programs/cipd-level-3" },
  openGraph: {
    title: "CIPD المستوى الثالث التأسيسي (Level 3) | نـصــار جــروب",
    description: "شهادة CIPD Level 3 التأسيسية - أونلاين بالعربية، 4 أشهر، 4 أبحاث، عضوية Foundation CIPD، أهلية دعم هدف. رسوم 12,000 ريال شاملة العضوية.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/cipd-level-3",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/cipd-level-3.png", width: 1200, height: 630, alt: "CIPD المستوى الثالث التأسيسي (Level 3) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CIPD المستوى الثالث التأسيسي (Level 3) | نـصــار جــروب",
    description: "شهادة CIPD Level 3 التأسيسية - أونلاين بالعربية، 4 أشهر، 4 أبحاث، عضوية Foundation CIPD، أهلية دعم هدف. رسوم 12,000 ريال شاملة العضوية.",
    images: ["/og/cipd-level-3.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "cipd-level-3",
  title: "CIPD Level 3 Foundation Certificate",
  titleAr: "CIPD المستوى الثالث - الشهادة التأسيسية",
  description: "CIPD Level 3 Foundation Certificate in People Practice from CIPD-UK. Fully online in Arabic, 4 months, 4 applied assignments (no traditional exams). Grants Foundation CIPD membership. Fees 12,000 SAR including membership. HRDF eligible.",
  descriptionAr: "شهادة CIPD Level 3 Foundation Certificate في ممارسات الموارد البشرية من المعهد البريطاني CIPD-UK. أونلاين بالكامل بالعربية، 4 أشهر، 4 أبحاث تطبيقية بدون امتحانات. تمنح عضوية Foundation CIPD. رسوم 12,000 ريال شاملة العضوية. أهلية دعم هدف.",
  price: "12,000 SAR",
  badge: "CIPD Level 3",
  category: "Human Resources (CIPD UK)",
  categoryAr: "الموارد البشرية (CIPD البريطانية)",
  issuingBody: "Chartered Institute of Personnel and Development (CIPD-UK) — Grants Foundation CIPD Membership",
  issuingBodyAr: "المعهد البريطاني لتطوير الأفراد والموارد البشرية (CIPD-UK) — تمنح عضوية Foundation CIPD",
  issuingBodyDetails: "Entry-level HR qualification from the globally recognized Chartered Institute of Personnel and Development (CIPD-UK). Grants Foundation membership upon completion.",
  issuingBodyDetailsAr: "اعتماد مبتدئ في الموارد البشرية من المعهد البريطاني المعترف به عالمياً CIPD-UK. تمنح عضوية Foundation عند الإنجاز.",
  studyFormat: `Fully online | Arabic language | Duration: 4 months | Assessment via 4 applied assignments (Assignments) — no traditional final exams`,
  studyFormatAr: `أونلاين بالكامل | باللغة العربية بالكامل | المدة: 4 أشهر | التقييم عبر 4 أبحاث تطبيقية (Assignments) بدون امتحانات نهائية تقليدية`,
  officialExam: undefined,
  eligibility: `Open to beginners and HR specialists/coordinators (no prior management experience required)`,
  eligibilityAr: `مفتوح للمبتدئين وأخصائيي ومنسقي الموارد البشرية (لا يُشترط خبرة إدارية مسبقة)`,
  fees: `12,000 SAR (Cash or installments up to 4 payments) — Includes official CIPD-UK registration & membership fees, lectures & recordings, and support/review for all 4 assignments. CIPD-UK official certificate issued 6-8 weeks after final assignment approval.`,
  feesAr: `12,000 ريال سعودي (كاش أو تقسيط حتى 4 دفعات) — شاملة رسوم التسجيل والعضوية الرسمية لدى CIPD-UK، المحاضرات والتسجيلات، ودعم ومراجعة الأبحاث الأربعة. يستغرق إصدار الشهادة الرسمية من CIPD-UK من 6 إلى 8 أسابيع بعد اعتماد آخر بحث.`,
  includesHafiz: true,
  includesQualityGuarantee: false,
  includesFlexiblePayment: true,
  transparencyDisclaimer: `CIPD programs are delivered, membership registered, and assignments assessed in collaboration with officially CIPD-UK approved study centers. Nassar Advisory Group provides full academic supervision and guidance for candidates. Official certificate issuance from CIPD-UK takes 6-8 weeks after final assignment approval.`,
  transparencyDisclaimerAr: `تُنفَّذ برامج CIPD وتُسجَّل العضوية وتُقيَّم الأبحاث بالتعاون مع مراكز دراسة معتمدة رسمياً من CIPD-UK، وتتولى مجموعة نصار الإشراف والتوجيه الأكاديمي الكامل للمرشح. يستغرق إصدار الشهادة الرسمية من CIPD-UK من 6 إلى 8 أسابيع بعد اعتماد آخر بحث.`,
  pdfBrochure: "/brochures/cipd-hr-cipd-level3.pdf",
  whatsappMessage: "I want to book a seat in CIPD Level 3 Foundation Certificate program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج CIPD المستوى الثالث التأسيسي",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "CIPD Level 3 Foundation Certificate in People Practice",
    description: "CIPD Level 3 Foundation Certificate from CIPD-UK. Fully online in Arabic, 4 months, 4 assignments, grants Foundation membership. HRDF eligible.",
    provider: {
      "@type": "Organization",
      name: "Nassar Advisory Group",
      url: "https://nassar-group.com",
    },
    offers: {
      "@type": "Offer",
      price: "12000",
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
        name: "What is CIPD Level 3?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Foundation Certificate in People Practice — entry-level HR qualification from CIPD-UK granting Foundation membership.",
        },
      },
      {
        "@type": "Question",
        name: "How is it assessed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Via 4 applied assignments (no traditional exams). All in Arabic.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "4 months.",
        },
      },
      {
        "@type": "Question",
        name: "Is it eligible for HRDF (Hadaf) support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, CIPD Level 3 is listed among HRDF-supported professional certifications for Saudi nationals.",
        },
      },
      {
        "@type": "Question",
        name: "What are the fees?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "12,000 SAR (cash or up to 4 installments), includes CIPD-UK registration & membership fees.",
        },
      },
    ],
  },
};

export default function CIPDLevel3Page() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}