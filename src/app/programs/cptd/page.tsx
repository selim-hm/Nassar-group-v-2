import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "شهادة CPTD® (محترف معتمد في تنمية المواهب) | نـصــار جــروب",
  description: "برنامج تأهيل شهادة CPTD® من الجمعية الأمريكية لتطوير المواهب (ATD) - المستوى القيادي المتقدم. أونلاين لايف تفاعلي عبر Zoom، 22 محاضرة (75 ساعة)، 9-11 أسبوع، اختبار رسمي 90 سؤال + 10 حالات عملية في 180 دقيقة. رسوم 10,000 ريال شاملة عضوية ATD واختبار محاكاة. أهلية دعم هدف.",
  alternates: { canonical: "/programs/cptd" },
  openGraph: {
    title: "شهادة CPTD® (محترف معتمد في تنمية المواهب) | نـصــار جــروب",
    description: "تأهيل CPTD® من ATD الأمريكية - المستوى المتقدم، أونلاين لايف 75 ساعة، اختبار 90 سؤال + 10 حالات، شاملة عضوية ATD، أهلية دعم هدف. رسوم 10,000 ريال.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/cptd",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/cptd.png", width: 1200, height: 630, alt: "شهادة CPTD® (محترف معتمد في تنمية المواهب) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "شهادة CPTD® (محترف معتمد في تنمية المواهب) | نـصــار جــروب",
    description: "تأهيل CPTD® من ATD الأمريكية - المستوى المتقدم، أونلاين لايف 75 ساعة، اختبار 90 سؤال + 10 حالات، شاملة عضوية ATD، أهلية دعم هدف. رسوم 10,000 ريال.",
    images: ["/og/cptd.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "cptd",
  title: "CPTD® Certification",
  titleAr: "شهادة CPTD® (محترف معتمد في تنمية المواهب)",
  description: "CPTD® certification preparation from ATD (Association for Talent Development) — advanced leadership level. Live interactive online via Zoom, 22 lectures (75 hours), 9-11 weeks, official exam 90 questions + 10 case management in 180 minutes. Fees 10,000 SAR including ATD membership & mock exam. HRDF eligible.",
  descriptionAr: "برنامج تأهيل شهادة CPTD® من الجمعية الأمريكية لتطوير المواهب (ATD) — المستوى القيادي المتقدم. أونلاين لايف تفاعلي عبر Zoom، 22 محاضرة (75 ساعة)، 9-11 أسبوع، اختبار رسمي 90 سؤال + 10 حالات عملية في 180 دقيقة. رسوم 10,000 ريال شاملة عضوية ATD واختبار محاكاة. أهلية دعم هدف.",
  price: "10,000 SAR",
  badge: "CPTD®",
  category: "Talent Development & Training (ATD)",
  categoryAr: "تطوير المواهب والتدريب (ATD)",
  issuingBody: "Association for Talent Development (ATD) — Advanced Leadership Level",
  issuingBodyAr: "الجمعية الأمريكية لتطوير المواهب (ATD) — المستوى القيادي المتقدم",
  issuingBodyDetails: "Advanced globally recognized certification for senior talent development professionals. Issued by ATD, the world's largest association for talent development.",
  issuingBodyDetailsAr: "اعتماد متقدم عالمي معترف به لكبار محترفي تطوير المواهب. تمنحه جمعية ATD، أكبر جمعية عالمية لتطوير المواهب.",
  studyFormat: `Live interactive online via Zoom + lifetime recordings | 22 lectures totaling 75 training hours | Duration: 9-11 weeks maximum | 2-3 sessions/week Sun-Wed (7:00 PM – 10:00 PM KSA) | Study in Arabic & English, official exam in English only | Periodic qualifying assessments & training plan arranged with instructor & supervisor`,
  studyFormatAr: `أونلاين لايف تفاعلي عبر Zoom + تسجيلات مدى الحياة | 22 محاضرة بإجمالي 75 ساعة تدريبية | المدة: 9 إلى 11 أسبوعاً بحد أقصى | محاضرتان إلى 3 أسبوعياً بين الأحد والأربعاء (7:00 م – 10:00 م بتوقيت السعودية) | الدراسة بالعربية والإنجليزية، والاختبار الرسمي باللغة الإنجليزية فقط | اختبارات دورية تأهيلية وترتيب خطة تدريبية مع المحاضر والمشرف`,
  officialExam: `90 multiple-choice questions + 10 Case Management scenarios in 180 minutes (3 hours) | Domains: Personal Capability (20%), Professional Capability (45%), Organizational Capability (35%) | Official exam in English only`,
  officialExamAr: `90 سؤالاً (اختيار من متعدد) + 10 حالات عملية إدارية (Case Management) خلال 3 ساعات (180 دقيقة) | المحاور: القدرات الشخصية (20%)، القدرات المهنية (45%)، القدرات التنظيمية (35%) | الاختبار الرسمي باللغة الإنجليزية فقط`,
  eligibility: `5 years work experience in talent development & training + 60 hours professional development (or hold APTD and meet upgrade requirements)`,
  eligibilityAr: `5 سنوات خبرة عملية في تنمية المواهب والتدريب + 60 ساعة تطوير مهني (أو حمل APTD واستيفاء شروط الترقية)`,
  fees: `10,000 SAR (Cash or installments up to 4 payments) — Includes live lectures, practical training, lifetime recordings, 2,000+ question bank, simulated mock exams, INCLUDES ATD membership & official mock exam, study materials/books/case studies, and unified Quality Guarantee. Note: Official ATD exam booking fees NOT included.`,
  feesAr: `10,000 ريال سعودي (كاش أو تقسيط حتى 4 دفعات) — شاملة المحاضرات اللايف، التدريب العملي، التسجيلات مدى الحياة، بنك +2,000 سؤال، اختبارات تجريبية محاكية، **شاملة العضوية لدى جمعية ATD واختبار المحاكاة الرسمي**، المادة العلمية والكتب ودراسات الحالة، وضمان الجودة الموحّد. ملاحظة: رسوم حجز اختبار ATD الرسمي غير مشمولة.`,
  includesHafiz: true,
  includesQualityGuarantee: true,
  includesFlexiblePayment: true,
  transparencyDisclaimer: undefined,
  pdfBrochure: "/brochures/atd-td-cptd.pdf",
  whatsappMessage: "I want to book a seat in CPTD® certification program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج شهادة CPTD®",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "CPTD® Certification Preparation",
    description: "CPTD® certification preparation from ATD (advanced leadership level). Live interactive online via Zoom, 75 hours, 9-11 weeks, official exam 90 questions + 10 cases. Includes ATD membership. HRDF eligible.",
    provider: {
      "@type": "Organization",
      name: "Nassar Advisory Group",
      url: "https://nassar-group.com",
    },
    offers: {
      "@type": "Offer",
      price: "10000",
      priceCurrency: "SAR",
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT75H",
    },
  },
  jsonLdFaq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is CPTD®?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Certified Professional in Talent Development — advanced leadership-level L&D certification from ATD.",
        },
      },
      {
        "@type": "Question",
        name: "How many hours and weeks is the program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "75 training hours over 22 lectures, completed in 9-11 weeks.",
        },
      },
      {
        "@type": "Question",
        name: "What is the official exam format?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "90 multiple-choice questions + 10 Case Management scenarios in 180 minutes (3 hours). Exam in English only.",
        },
      },
      {
        "@type": "Question",
        name: "Is it eligible for HRDF (Hadaf) support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, CPTD® is listed among HRDF-supported professional certifications for Saudi nationals.",
        },
      },
      {
        "@type": "Question",
        name: "What are the fees?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "10,000 SAR (cash or up to 4 installments). Includes ATD membership and official mock exam. Official exam booking fees not included.",
        },
      },
    ],
  },
};

export default function CPTDPage() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}