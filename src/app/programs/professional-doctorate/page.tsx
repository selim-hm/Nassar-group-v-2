import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "الدكتوراه المهنية (Professional DBA) | نـصــار جــروب",
  description: "برنامج دكتوراه مهنية تنفيذية من كلية إدنبرة البريطانية (Edinburgh College) - معتمد من UKRLP رقم 10098150. دراسة أونلاين لايف عبر Zoom، مسار مرن 6-12 شهر، 8 تخصصات، تصديق خارجية وأبوستيل. رسوم 10,000 ريال.",
  alternates: { canonical: "/programs/professional-doctorate" },
  openGraph: {
    title: "الدكتوراه المهنية (Professional DBA) | نـصــار جــروب",
    description: "برنامج دكتوراه مهنية تنفيذية من كلية إدنبرة البريطانية - دراسة أونلاين لايف، 8 تخصصات، تصديق خارجية وأبوستيل، شحن مجاني.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/professional-doctorate",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/professional-doctorate.png", width: 1200, height: 630, alt: "الدكتوراه المهنية (Professional DBA) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "الدكتوراه المهنية (Professional DBA) | نـصــار جــروب",
    description: "برنامج دكتوراه مهنية تنفيذية من كلية إدنبرة البريطانية - دراسة أونلاين لايف، 8 تخصصات، تصديق خارجية وأبوستيل، شحن مجاني.",
    images: ["/og/professional-doctorate.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "professional-doctorate",
  title: "Professional Doctorate (DBA)",
  titleAr: "الدكتوراه المهنية (DBA)",
  description: "Executive professional Doctorate program from Edinburgh College UK (UKRLP: 10098150). Live online via Zoom, flexible 6-12 months, 8 specializations, Apostille certification, free shipping.",
  descriptionAr: "برنامج دكتوراه مهنية تنفيذية من كلية إدنبرة البريطانية (UKRLP: 10098150). دراسة أونلاين لايف عبر Zoom، مسار مرن 6-12 شهر، 8 تخصصات، تصديق خارجية وأبوستيل، شحن مجاني.",
  price: "10,000 SAR",
  badge: "Professional Doctorate",
  category: "Executive Programs",
  categoryAr: "البرامج المهنية والتنفيذية",
  issuingBody: "Edinburgh College (UK)",
  issuingBodyAr: "كلية إدنبرة البريطانية",
  issuingBodyDetails: `• Professional executive certificate issued by Edinburgh College (UK)
• Officially registered in the UK Register of Learning Providers (UKRLP) — Reference: 10098150
• Compliant with UK data protection standards and registered with ICO — Registration: ZB888068
• Documented acceptance letter and official membership number on college website
• Foreign Ministry attestation and international Apostille + free shipping of original certificates`,
  issuingBodyDetailsAr: `• شهادة مهنية تنفيذية صادرة من كلية إدنبرة البريطانية (Edinburgh College)
• الجهة مسجّلة رسمياً في سجل مقدمي التعليم بالمملكة المتحدة (UKRLP) — الرقم المرجعي: 10098150
• ملتزمة بمعايير حماية البيانات البريطانية ومسجّلة لدى (ICO) — رقم التسجيل: ZB888068
• خطاب قبول وتسجيل موثق ومعتمد + رقم عضوية رسمي على موقع الكلية
• تصديق وزارة الخارجية والأبوستيل الدولي (Apostille) + شحن الشهادات الأصلية مجاناً`,
  studyFormat: `Live online via Zoom + lifetime recordings + PDF materials | Flexible executive track (6-12 months depending on specialization and applied project) | 2-3 days/week (7:00 PM – 10:00 PM KSA) | Dedicated coordinator + direct trainer supervision`,
  studyFormatAr: `أونلاين لايف عبر تطبيق Zoom + تسجيلات مدى الحياة + المادة العلمية PDF | مسار تنفيذي مكثف ومرن (6 إلى 12 شهراً حسب التخصص والمشروع التطبيقي) | 2 إلى 3 أيام أسبوعياً (7:00 م – 10:00 م بتوقيت السعودية) | مسؤول متابعة مخصص وإشراف مباشر مع المدرب`,
  specializations: [
    "DBA – Business Administration",
    "DBA – Strategic Human Resources Management",
    "DBA – Leadership & Strategic Management",
    "DBA – Project & Program Management",
    "DBA – Quality & Operations Management",
    "DBA – Financial Management & Governance",
    "DBA – Talent Development & Organizational Development",
    "DBA – Hospital & Healthcare Services Management",
  ],
  specializationsAr: [
    "DBA – إدارة الأعمال",
    "DBA – إدارة الموارد البشرية الاستراتيجية",
    "DBA – القيادة والإدارة الاستراتيجية",
    "DBA – إدارة المشاريع والبرامج",
    "DBA – إدارة الجودة والعمليات",
    "DBA – الإدارة المالية والحوكمة",
    "DBA – تنمية المواهب والتطوير التنظيمي",
    "DBA – إدارة المستشفيات والخدمات الصحية",
  ],
  fees: "10,000 SAR (Cash or installments up to 4 payments with no additional fees) — Includes college membership, acceptance letter, materials & references, lectures & assessments, certificate issuance with Foreign Ministry attestation & Apostille, and free shipping.",
  feesAr: "10,000 ريال سعودي (كاش أو تقسيط حتى 4 دفعات بدون رسوم إضافية) — شاملة عضوية الكلية، خطاب القبول، المواد والمراجع، المحاضرات والتقييمات، استخراج الشهادة وتصديق الخارجية والأبوستيل، والشحن المجاني.",
  includesHafiz: false,
  includesQualityGuarantee: false,
  includesFlexiblePayment: true,
  transparencyDisclaimer: "Professional executive program aimed at leadership and practical applied development; does not grant an academic university degree subject to equivalency by higher education ministries. (Not eligible for HRDF support).",
  transparencyDisclaimerAr: "برنامج مهني وتنفيذي يهدف إلى التطوير القيادي والعملي التطبيقي، ولا يمنح درجة أكاديمية جامعية خاضعة للمعادلة الأكاديمية لدى وزارات التعليم العالي. (غير مشمول بدعم هدف).",
  pdfBrochure: "/brochures/postgraduate-postgraduate-core.pdf",
  whatsappMessage: "I want to book a seat in Professional Doctorate (DBA) program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج الدكتوراه المهنية (DBA)",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Professional Doctorate (DBA)",
    description: "Executive professional Doctorate program from Edinburgh College UK. Live online via Zoom, flexible 6-12 months, 8 specializations, Apostille certification.",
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
    },
  },
  jsonLdFaq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the issuing body for this Doctorate program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Edinburgh College (UK), registered in UKRLP (10098150) and ICO (ZB888068).",
        },
      },
      {
        "@type": "Question",
        name: "How long does the program take?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Flexible 6-12 months depending on specialization and applied project.",
        },
      },
      {
        "@type": "Question",
        name: "What is the study format?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Live online via Zoom, 2-3 days/week (7-10 PM KSA), lifetime recordings, PDF materials.",
        },
      },
      {
        "@type": "Question",
        name: "Is the certificate attested?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, includes Foreign Ministry attestation and international Apostille with free shipping.",
        },
      },
      {
        "@type": "Question",
        name: "What are the fees?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "10,000 SAR (cash or up to 4 installments with no extra fees), all-inclusive.",
        },
      },
    ],
  },
};

export default function ProfessionalDoctoratePage() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}