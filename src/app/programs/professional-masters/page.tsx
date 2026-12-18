import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "الماجستير المهني (Professional MBA) | نـصــار جــروب",
  description: "برنامج ماجستير تنفيذي مهني من كلية إدنبرة البريطانية (Edinburgh College) - معتمد من UKRLP رقم 10098150. دراسة أونلاين لايف عبر Zoom، 300 ساعة، 20 تخصصاً، تصديق خارجية وأبوستيل. رسوم 6,000 ريال.",
  alternates: { canonical: "/programs/professional-masters" },
  openGraph: {
    title: "الماجستير المهني (Professional MBA) | نـصــار جــروب",
    description: "برنامج ماجستير تنفيذي مهني من كلية إدنبرة البريطانية - دراسة أونلاين لايف، 20 تخصصاً، تصديق خارجية وأبوستيل، شحن مجاني.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/professional-masters",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/professional-masters.png", width: 1200, height: 630, alt: "الماجستير المهني (Professional MBA) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "الماجستير المهني (Professional MBA) | نـصــار جــروب",
    description: "برنامج ماجستير تنفيذي مهني من كلية إدنبرة البريطانية - دراسة أونلاين لايف، 20 تخصصاً، تصديق خارجية وأبوستيل، شحن مجاني.",
    images: ["/og/professional-masters.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "professional-masters",
  title: "Professional Master's (MBA)",
  titleAr: "الماجستير المهني (MBA)",
  description: "Executive professional Master's program from Edinburgh College UK (UKRLP: 10098150). Live online via Zoom, 300 hours, 20 specializations, Apostille certification, free shipping.",
  descriptionAr: "برنامج ماجستير تنفيذي مهني من كلية إدنبرة البريطانية (UKRLP: 10098150). دراسة أونلاين لايف عبر Zoom، 300 ساعة، 20 تخصصاً، تصديق خارجية وأبوستيل، شحن مجاني.",
  price: "6,000 SAR",
  badge: "Professional Master's",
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
  studyFormat: `Live online via Zoom + lifetime recordings + PDF materials | Total 300 training hours | Full duration 1 year, intensive completion in 6 months (for working professionals) | 2-3 days/week (7:00 PM – 10:00 PM KSA) | Dedicated coordinator + platform access + WhatsApp group + direct trainer communication`,
  studyFormatAr: `أونلاين لايف عبر تطبيق Zoom + تسجيلات مدى الحياة + المادة العلمية PDF | إجمالي 300 ساعة تدريبية | المدة الكاملة سنة، مكثفة للإنجاز خلال 6 أشهر فقط (مراعاة للموظفين ورجال الأعمال) | من 2 إلى 3 أيام أسبوعياً (7:00 م – 10:00 م بتوقيت السعودية) | مسؤول متابعة مخصص + دخول للمنصة وجروب واتساب + تواصل مباشر مع المدرب`,
  specializations: [
    "MBA – Business Administration",
    "MBA – Human Resources Management",
    "MBA – Project Management",
    "MBA – Program Management",
    "MBA – Operations Management",
    "MBA – Marketing",
    "MBA – Financial Management",
    "MBA – Quality Management",
    "MBA – Strategic Management",
    "MBA – Entrepreneurship",
    "MBA – Talent Development",
    "MBA – Learning & Development (L&D)",
    "MBA – Organizational Development (OD)",
    "MBA – Hospital Management",
    "MBA – Healthcare Services Management",
    "MBA – Public Health",
    "MBA – Professional Law",
    "MBA – Public Administration",
    "MBA – Governance & Public Policy",
    "MBA – Organizational & Administrative Psychology",
  ],
  specializationsAr: [
    "MBA – إدارة الأعمال",
    "MBA – إدارة الموارد البشرية",
    "MBA – إدارة المشاريع",
    "MBA – إدارة البرامج",
    "MBA – إدارة العمليات",
    "MBA – التسويق",
    "MBA – الإدارة المالية",
    "MBA – إدارة الجودة",
    "MBA – الإدارة الاستراتيجية",
    "MBA – ريادة الأعمال",
    "MBA – تنمية المواهب (Talent Development)",
    "MBA – التعلم والتطوير (L&D)",
    "MBA – التطوير التنظيمي (OD)",
    "MBA – إدارة المستشفيات",
    "MBA – إدارة الخدمات الصحية",
    "MBA – الصحة العامة",
    "MBA – القانون المهني",
    "MBA – الإدارة العامة",
    "MBA – الحوكمة والسياسات العامة",
    "MBA – علم النفس التنظيمي والإداري",
  ],
  fees: "6,000 SAR (Cash or installments up to 4 payments with no additional fees) — Includes college membership registration, acceptance notification in student name, study materials & books, lectures & assessments, certificate issuance with Foreign Ministry attestation & Apostille, and free shipping to student address.",
  feesAr: "6,000 ريال سعودي (كاش أو تقسيط حتى 4 دفعات بدون رسوم إضافية) — شاملة تسجيل عضوية الكلية، إخطار القبول باسم المتدرب، المواد العلمية والكتب، المحاضرات والتقييمات، استخراج الشهادة وتصديق الخارجية والأبوستيل، والشحن المجاني لعنوان المتدرب.",
  includesHafiz: false,
  includesQualityGuarantee: false,
  includesFlexiblePayment: true,
  transparencyDisclaimer: "Professional executive program aimed at leadership and practical applied development; does not grant an academic university degree subject to equivalency by higher education ministries. (Not eligible for HRDF support).",
  transparencyDisclaimerAr: "برنامج مهني وتنفيذي يهدف إلى التطوير القيادي والعملي التطبيقي، ولا يمنح درجة أكاديمية جامعية خاضعة للمعادلة الأكاديمية لدى وزارات التعليم العالي. (غير مشمول بدعم هدف).",
  pdfBrochure: "/brochures/postgraduate-masters.pdf",
  whatsappMessage: "I want to book a seat in Professional Master's (MBA) program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج الماجستير المهني (MBA)",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Professional Master's (MBA)",
    description: "Executive professional Master's program from Edinburgh College UK. Live online via Zoom, 300 hours, 20 specializations, Apostille certification.",
    provider: {
      "@type": "Organization",
      name: "Nassar Advisory Group",
      url: "https://nassar-group.com",
    },
    offers: {
      "@type": "Offer",
      price: "6000",
      priceCurrency: "SAR",
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT300H",
    },
  },
  jsonLdFaq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the issuing body for this Master's program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Edinburgh College (UK), registered in UKRLP (10098150) and ICO (ZB888068).",
        },
      },
      {
        "@type": "Question",
        name: "How many specializations are available?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "20 specializations including Business Administration, HR, Project Management, Marketing, Finance, Healthcare, Law, and more.",
        },
      },
      {
        "@type": "Question",
        name: "What is the study format?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Live online via Zoom, 2-3 days/week (7-10 PM KSA), lifetime recordings, PDF materials. Total 300 hours.",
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
          text: "6,000 SAR (cash or up to 4 installments with no extra fees), all-inclusive.",
        },
      },
    ],
  },
};

export default function ProfessionalMastersPage() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}