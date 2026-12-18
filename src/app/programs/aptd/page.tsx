import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "شهادة APTD® (مساعد محترف تنمية المواهب) | نـصــار جــروب",
  description: "برنامج تأهيل شهادة APTD® من الجمعية الأمريكية لتطوير المواهب (ATD). أونلاين لايف تفاعلي عبر Zoom، 16 محاضرة (48 ساعة)، 6-8 أسابيع، اختبار رسمي 115 سؤال في 120 دقيقة. رسوم 6,999 ريال. أهلية دعم هدف.",
  alternates: { canonical: "/programs/aptd" },
  openGraph: {
    title: "شهادة APTD® (مساعد محترف تنمية المواهب) | نـصــار جــروب",
    description: "تأهيل APTD® من ATD الأمريكية - أونلاين لايف 48 ساعة، اختبار 115 سؤال، أهلية دعم هدف، ضمان جودة. رسوم 6,999 ريال.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/aptd",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/aptd.png", width: 1200, height: 630, alt: "شهادة APTD® (مساعد محترف تنمية المواهب) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "شهادة APTD® (مساعد محترف تنمية المواهب) | نـصــار جــروب",
    description: "تأهيل APTD® من ATD الأمريكية - أونلاين لايف 48 ساعة، اختبار 115 سؤال، أهلية دعم هدف، ضمان جودة. رسوم 6,999 ريال.",
    images: ["/og/aptd.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "aptd",
  title: "APTD® Certification",
  titleAr: "شهادة APTD® (مساعد محترف تنمية المواهب)",
  description: "APTD® certification preparation from ATD (Association for Talent Development). Live interactive online via Zoom, 16 lectures (48 hours), 6-8 weeks, official exam 115 questions in 120 minutes. Fees 6,999 SAR. HRDF eligible.",
  descriptionAr: "برنامج تأهيل شهادة APTD® من الجمعية الأمريكية لتطوير المواهب (ATD). أونلاين لايف تفاعلي عبر Zoom، 16 محاضرة (48 ساعة)، 6-8 أسابيع، اختبار رسمي 115 سؤال في 120 دقيقة. رسوم 6,999 ريال. أهلية دعم هدف.",
  price: "6,999 SAR",
  badge: "APTD®",
  category: "Talent Development & Training (ATD)",
  categoryAr: "تطوير المواهب والتدريب (ATD)",
  issuingBody: "Association for Talent Development (ATD)",
  issuingBodyAr: "الجمعية الأمريكية لتطوير المواهب (ATD)",
  issuingBodyDetails: "Globally recognized certification for talent development professionals. Issued by ATD, the world's largest association for talent development.",
  issuingBodyDetailsAr: "اعتماد عالمي معترف به لمحترفي تطوير المواهب. تمنحه جمعية ATD، أكبر جمعية عالمية لتطوير المواهب.",
  studyFormat: `Live interactive online via Zoom + lifetime recordings | 16 lectures totaling 48 training hours | Duration: 6-8 weeks maximum | 2-3 sessions/week Sun-Wed (7:00 PM – 10:00 PM KSA) | Study & exam in both Arabic & English | Training plan arranged with instructor & supervisor in orientation session`,
  studyFormatAr: `أونلاين لايف تفاعلي عبر Zoom + تسجيلات مدى الحياة | 16 محاضرة بإجمالي 48 ساعة تدريبية | المدة: 6 إلى 8 أسابيع بحد أقصى | محاضرتان إلى 3 أسبوعياً بين الأحد والأربعاء (7:00 م – 10:00 م بتوقيت السعودية) | الدراسة والاختبار باللغتين العربية والإنجليزية | ترتيب خطة تدريبية مع المحاضر ومشرف التدريب في المحاضرة التعريفية`,
  officialExam: `115 multiple-choice questions in 120 minutes (2 hours) | Domains: Personal Capability (20%), Professional Capability (50%), Organizational Capability (30%)`,
  officialExamAr: `115 سؤالاً (اختيار من متعدد) خلال ساعتين (120 دقيقة) | المحاور: القدرات الشخصية (20%)، القدرات المهنية (50%)، القدرات التنظيمية (30%)`,
  eligibility: `Typically 3 years work experience in talent development & training + 28 hours professional development (eligibility reviewed free of charge before registration)`,
  eligibilityAr: `عادةً 3 سنوات خبرة عملية في تنمية المواهب والتدريب + 28 ساعة تطوير مهني (تتم مراجعة الأهلية مجاناً قبل التسجيل)`,
  fees: `6,999 SAR (Cash or installments up to 4 payments) — Includes live lectures, practical training, lifetime recordings, 2,000+ updated question bank, simulated mock exams, study materials/books/case studies, and unified Quality Guarantee. Note: ATD membership and official exam booking fees NOT included in tuition.`,
  feesAr: `6,999 ريال سعودي (كاش أو تقسيط حتى 4 دفعات) — شاملة المحاضرات اللايف، التدريب العملي، التسجيلات مدى الحياة، بنك أسئلة يتخطى +2,000 سؤال محدث، اختبارات تجريبية محاكية، المادة العلمية والكتب المساعدة ودراسات الحالة، وضمان الجودة الموحّد. ملاحظة: عضوية ATD ورسوم حجز الاختبار الرسمي غير مشمولة في سعر البرنامج.`,
  includesHafiz: true,
  includesQualityGuarantee: true,
  includesFlexiblePayment: true,
  transparencyDisclaimer: undefined,
  pdfBrochure: "/brochures/atd-td-aptd.pdf",
  whatsappMessage: "I want to book a seat in APTD® certification program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج شهادة APTD®",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "APTD® Certification Preparation",
    description: "APTD® certification preparation from ATD. Live interactive online via Zoom, 48 hours, 6-8 weeks, official exam 115 questions. HRDF eligible.",
    provider: {
      "@type": "Organization",
      name: "Nassar Advisory Group",
      url: "https://nassar-group.com",
    },
    offers: {
      "@type": "Offer",
      price: "6999",
      priceCurrency: "SAR",
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT48H",
    },
  },
  jsonLdFaq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is APTD®?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Associate Professional in Talent Development — foundational L&D certification from ATD (Association for Talent Development).",
        },
      },
      {
        "@type": "Question",
        name: "How many hours and weeks is the program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "48 training hours over 16 lectures, completed in 6-8 weeks.",
        },
      },
      {
        "@type": "Question",
        name: "What is the official exam format?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "115 multiple-choice questions in 120 minutes (2 hours). Available in Arabic and English.",
        },
      },
      {
        "@type": "Question",
        name: "Is it eligible for HRDF (Hadaf) support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, APTD® is listed among HRDF-supported professional certifications for Saudi nationals.",
        },
      },
      {
        "@type": "Question",
        name: "What are the fees?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "6,999 SAR (cash or up to 4 installments). ATD membership and official exam fees not included.",
        },
      },
    ],
  },
};

export default function APTDPage() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}