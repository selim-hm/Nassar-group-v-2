import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "شهادة ASIS PSP® (محترف الأمن المادي) | نـصــار جــروب",
  description: "برنامج تأهيل شهادة ASIS PSP® من الجمعية الأمريكية للأمن الصناعي (ASIS International). أونلاين لايف تفاعلي عبر Zoom، 36-40 ساعة، 6 أسابيع، اختبار رسمي 140 سؤال في 150 دقيقة - بالإنجليزية 100%. السعر الرسمي 5,500 ريال | سعر المجموعات 4,900 ريال. أهلية دعم هدف.",
  alternates: { canonical: "/programs/asis-psp" },
  openGraph: {
    title: "شهادة ASIS PSP® (محترف الأمن المادي) | نـصــار جــروب",
    description: "تأهيل ASIS PSP® من ASIS الأمريكية - الأمن المادي والصناعي. أونلاين لايف 36-40 ساعة، اختبار 140 سؤال (MCQ)، 100% بالإنجليزية، أهلية دعم هدف، ضمان جودة. السعر الرسمي 5,500 ريال | العرض 4,900 ريال.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/asis-psp",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/asis-psp.png", width: 1200, height: 630, alt: "شهادة ASIS PSP® (محترف الأمن المادي) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "شهادة ASIS PSP® (محترف الأمن المادي) | نـصــار جــروب",
    description: "تأهيل ASIS PSP® من ASIS الأمريكية - الأمن المادي والصناعي. أونلاين لايف 36-40 ساعة، اختبار 140 سؤال (MCQ)، 100% بالإنجليزية، أهلية دعم هدف، ضمان جودة. السعر الرسمي 5,500 ريال | العرض 4,900 ريال.",
    images: ["/og/asis-psp.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "asis-psp",
  title: "ASIS PSP® Certification",
  titleAr: "شهادة ASIS PSP® (محترف الأمن المادي)",
  description: "ASIS PSP® certification preparation from ASIS International. Live interactive online via Zoom, 36-40 hours, 6 weeks, official exam 140 questions in 150 minutes - 100% English. Official price 5,500 SAR | Group/Offer 4,900 SAR. HRDF eligible.",
  descriptionAr: "برنامج تأهيل شهادة ASIS PSP® من الجمعية الأمريكية للأمن الصناعي (ASIS International). أونلاين لايف تفاعلي عبر Zoom، 36-40 ساعة، 6 أسابيع، اختبار رسمي 140 سؤال في 150 دقيقة - بالإنجليزية 100%. السعر الرسمي 5,500 ريال | سعر المجموعات والعروض 4,900 ريال. أهلية دعم هدف.",
  price: "5,500 SAR",
  badge: "ASIS PSP®",
  category: "Physical & Industrial Security (ASIS USA)",
  categoryAr: "الأمن المادي والصناعي (ASIS الأمريكية)",
  issuingBody: "ASIS International",
  issuingBodyAr: "الجمعية الأمريكية للأمن الصناعي (ASIS International)",
  issuingBodyDetails: "Globally recognized specialized certification in physical security assessment, design, integration, and implementation for critical facilities — standalone track and foundational step before CPP®. Issued by ASIS International, the world's largest security management organization.",
  issuingBodyDetailsAr: "اعتماد عالمي متخصص في تقييم، تصميم، تكامل، وتنفيذ الأمن المادي للمرافق الحيوية — مسار مستقل وخطوة تأسيسية قبل CPP®. تمنحه ASIS International، أكبر منظمة عالمية لإدارة الأمن.",
  studyFormat: `Live interactive online via Zoom + lifetime recordings | 36-40 training hours | Duration: 6 weeks | Flexible evening KSA hours | **100% English only (instruction, materials, and examination)** | Exam: 140 MCQs, 150 minutes (2.5 hours); Physical Security Assessment (34%), Application, Design & Integration of Security Systems (35%), Implementation of Physical Security Measures (31%)`,
  studyFormatAr: `أونلاين لايف تفاعلي عبر Zoom + تسجيلات مدى الحياة | 36-40 ساعة تدريبية | المدة: 6 أسابيع | ساعات مسائية مرنة بتوقيت السعودية | **اللغة الإنجليزية بالكامل (100% English) شرحاً ومادةً واختباراً** | الاختبار: 140 سؤال اختيار من متعدد، 150 دقيقة (2.5 ساعة)؛ تقييم الأمن المادي (34%)، تطبيق وتصميم وتكامل أنظمة الأمن (35%)، تنفيذ تدابير الأمن المادي (31%)`,
  officialExam: `140 Multiple Choice Questions in 150 minutes (2.5 hours) | Domains: Physical Security Assessment (34%), Application, Design & Integration of Security Systems (35%), Implementation of Physical Security Measures (31%) | English only`,
  officialExamAr: `140 سؤال اختيار من متعدد في 150 دقيقة (2.5 ساعة) | المحاور: تقييم الأمن المادي (34%)، تطبيق وتصميم وتكامل أنظمة الأمن (35%)، تنفيذ تدابير الأمن المادي (31%) | بالإنجليزية فقط`,
  eligibility: `High school/diploma + 5 years physical security experience, OR Bachelor's + 3 years experience (reviewed with advisor before registration).`,
  eligibilityAr: `ثانوية/دبلوم + 5 سنوات خبرة في الأمن المادي، أو بكالوريوس + 3 سنوات خبرة (تتم مراجعتها مع المستشار قبل التسجيل).`,
  fees: `Official Price: 5,500 SAR | Group/Offer Price: 4,900 SAR (Cash or installments up to 4 payments) — Includes: 36-40h live training 100% in English by industrial security experts, lifetime recordings, updated digital kit, question bank & mock exams, eligibility check & ongoing follow-up until exam, Quality Guarantee, HRDF (Hadaf) clause. Excludes: ASIS membership and Prometric exam booking fees.`,
  feesAr: `السعر الرسمي: 5,500 ريال | سعر المجموعات والعروض: 4,900 ريال (كاش أو تقسيط حتى 4 دفعات) — شاملة: 36-40 ساعة تدريب لايف 100% بالإنجليزية من خبراء الأمن الصناعي، تسجيلات مدى الحياة، حقيبة رقمية محدثة، بنك أسئلة واختبارات محاكاة، فحص الأهلية ومتابعة مستمرة حتى الاختبار، ضمان الجودة، بند أهلية هدف. غير مشمولة: عضوية ASIS ورسوم حجز اختبار Prometric.`,
  includesHafiz: true,
  includesQualityGuarantee: true,
  includesFlexiblePayment: true,
  transparencyDisclaimer: undefined,
  pdfBrochure: "/brochures/asis-security-psp.pdf",
  whatsappMessage: "I want to book a seat in ASIS PSP® certification program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج شهادة ASIS PSP®",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "ASIS PSP® Certification Preparation",
    description: "ASIS PSP® certification preparation from ASIS International. Live interactive online via Zoom, 36-40 hours, 6 weeks, official exam 140 questions (100% English). HRDF eligible. Official price 5,500 SAR | Group/Offer 4,900 SAR.",
    provider: {
      "@type": "Organization",
      name: "Nassar Advisory Group",
      url: "https://nassar-group.com",
    },
    offers: {
      "@type": "Offer",
      price: "4900",
      priceCurrency: "SAR",
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT40H",
    },
  },
  jsonLdFaq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is ASIS PSP®?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Physical Security Professional — specialized certification in physical security assessment, design, integration, and implementation for critical facilities from ASIS International. Foundational step before CPP®.",
        },
      },
      {
        "@type": "Question",
        name: "How many hours and weeks is the program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "36-40 training hours over 6 weeks, flexible evening KSA hours.",
        },
      },
      {
        "@type": "Question",
        name: "What is the official exam format?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "140 Multiple Choice Questions in 150 minutes (2.5 hours). Domains: Physical Security Assessment (34%), Application/Design/Integration of Security Systems (35%), Implementation of Physical Security Measures (31%). English only (100% English for instruction, materials, and exam).",
        },
      },
      {
        "@type": "Question",
        name: "What are the eligibility requirements?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "High school/diploma + 5 years physical security experience, OR Bachelor's + 3 years experience.",
        },
      },
      {
        "@type": "Question",
        name: "Is it eligible for HRDF (Hadaf) support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, ASIS PSP® is listed among HRDF-supported professional certifications for Saudi nationals. Reimbursement after passing the official exam per fund controls.",
        },
      },
      {
        "@type": "Question",
        name: "What are the fees?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Official Price: 5,500 SAR | Group/Offer Price: 4,900 SAR (cash or up to 4 installments). ASIS membership and Prometric exam fees not included.",
        },
      },
      {
        "@type": "Question",
        name: "What is the minimum cohort size?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Minimum batch launch requirement is 8 seats (الحد الأدنى لانطلاق أي دفعة تدريبية هو 8 مقاعد).",
        },
      },
    ],
  },
};

export default function ASISPSPPage() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}