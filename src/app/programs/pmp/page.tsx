import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "شهادة PMP® (محترف إدارة المشاريع) | نـصــار جــروب",
  description: "برنامج تأهيل شهادة PMP® من معهد إدارة المشاريع الأمريكي (PMI). أونلاين لايف تفاعلي عبر Zoom، 36 ساعة تدريبية + شهادة 35 PDU، 6 أسابيع، اختبار رسمي 180 سؤال في 230 دقيقة. السعر الرسمي 3,400 ريال | سعر المجموعات 2,900 ريال. أهلية دعم هدف.",
  alternates: { canonical: "/programs/pmp" },
  openGraph: {
    title: "شهادة PMP® (محترف إدارة المشاريع) | نـصــار جــروب",
    description: "تأهيل PMP® من PMI الأمريكية - أونلاين لايف 36 ساعة + 35 PDU، اختبار 180 سؤال (MCQ + Situational)، أهلية دعم هدف، ضمان جودة. السعر الرسمي 3,400 ريال | العرض 2,900 ريال.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/pmp",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/pmp.png", width: 1200, height: 630, alt: "شهادة PMP® (محترف إدارة المشاريع) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "شهادة PMP® (محترف إدارة المشاريع) | نـصــار جــروب",
    description: "تأهيل PMP® من PMI الأمريكية - أونلاين لايف 36 ساعة + 35 PDU، اختبار 180 سؤال (MCQ + Situational)، أهلية دعم هدف، ضمان جودة. السعر الرسمي 3,400 ريال | العرض 2,900 ريال.",
    images: ["/og/pmp.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "pmp",
  title: "PMP® Certification",
  titleAr: "شهادة PMP® (محترف إدارة المشاريع)",
  description: "PMP® certification preparation from PMI (Project Management Institute). Live interactive online via Zoom, 36 training hours + 35 PDU certificate, 6 weeks, official exam 180 questions in 230 minutes. Official price 3,400 SAR | Group/Offer 2,900 SAR. HRDF eligible.",
  descriptionAr: "برنامج تأهيل شهادة PMP® من معهد إدارة المشاريع الأمريكي (PMI). أونلاين لايف تفاعلي عبر Zoom، 36 ساعة تدريبية + شهادة 35 PDU، 6 أسابيع، اختبار رسمي 180 سؤال في 230 دقيقة. السعر الرسمي 3,400 ريال | سعر المجموعات والعروض 2,900 ريال. أهلية دعم هدف.",
  price: "3,400 SAR",
  badge: "PMP®",
  category: "Project Management (PMI USA)",
  categoryAr: "إدارة المشاريع (PMI الأمريكية)",
  issuingBody: "Project Management Institute (PMI)",
  issuingBodyAr: "معهد إدارة المشاريع الأمريكي (PMI)",
  issuingBodyDetails: "Globally recognized gold-standard certification for project managers, engineers, and professionals leading/delivering Predictive, Agile, and Hybrid projects. Includes 35 PDU training certificate for PMI application.",
  issuingBodyDetailsAr: "الاعتماد الذهبي المعترف به عالمياً لمديري المشاريع، المهندسين، والمهنيين الذين يقودون/يسلمون المشاريع التنبؤية، الأجايل، والهجينة. يشمل شهادة 35 ساعة PDU للتقديم لدى PMI.",
  studyFormat: `Live interactive online via Zoom + lifetime recordings | 36 training hours + 35 PDU certificate | Duration: 6 weeks | Evening sessions (7:30 PM – 10:30 PM KSA) | Arabic instruction + English materials/terms | Exam in Arabic & English | Exam: 180 questions (MCQ & Situational), 230 minutes (+2 breaks); People (42%), Process (50%), Business Environment (8%)`,
  studyFormatAr: `أونلاين لايف تفاعلي عبر Zoom + تسجيلات مدى الحياة | 36 ساعة تدريبية + شهادة 35 PDU | المدة: 6 أسابيع | جلسات مسائية (7:30 م – 10:30 م بتوقيت السعودية) | شرح عربي + مادة ومصطلحات إنجليزية | الاختبار بالعربية والإنجليزية | الاختبار: 180 سؤال (اختيار من متعدد ومواقفي)، 230 دقيقة (+ استراحتين)؛ الأفراد (42%)، العمليات (50%)، بيئة الأعمال (8%)`,
  officialExam: `180 questions (Multiple Choice & Situational) in 230 minutes (+2 breaks) | Domains: People (42%), Process (50%), Business Environment (8%) | Available in Arabic and English`,
  officialExamAr: `180 سؤال (اختيار من متعدد ومواقفي) في 230 دقيقة (+ استراحتين) | المحاور: الأفراد (42%)، العمليات (50%)، بيئة الأعمال (8%) | متاح بالعربية والإنجليزية`,
  eligibility: `Bachelor's degree + 36 non-overlapping months leading projects + 35 PDU hours, OR High school/diploma + 60 months experience + 35 PDU hours. Eligibility reviewed free of charge before registration.`,
  eligibilityAr: `بكالوريوس + 36 شهراً غير متداخلة في قيادة المشاريع + 35 ساعة PDU، أو ثانوية/دبلوم + 60 شهر خبرة + 35 ساعة PDU. تتم مراجعة الأهلية مجاناً قبل التسجيل.`,
  fees: `Official Price: 3,400 SAR | Group/Offer Price: 2,900 SAR (Cash or installments up to 4 payments) — Includes: 36h live training, 35 PDU certificate, lifetime recordings, updated digital kit, 2,000+ question bank & mock exams, PMI application/experience review support, instructor follow-up until exam day, Quality Guarantee, HRDF (Hadaf) clause. Excludes: PMI membership and official exam booking fees.`,
  feesAr: `السعر الرسمي: 3,400 ريال | سعر المجموعات والعروض: 2,900 ريال (كاش أو تقسيط حتى 4 دفعات) — شاملة: 36 ساعة تدريب لايف، شهادة 35 PDU، تسجيلات مدى الحياة، حقيبة رقمية محدثة، بنك +2,000 سؤال واختبارات محاكاة، دعم التقديم ومراجعة الخبرة لدى PMI، متابعة المحاضر حتى يوم الاختبار، ضمان الجودة، بند أهلية هدف. غير مشمولة: عضوية PMI ورسوم حجز الاختبار الرسمي.`,
  includesHafiz: true,
  includesQualityGuarantee: true,
  includesFlexiblePayment: true,
  transparencyDisclaimer: undefined,
  pdfBrochure: "/brochures/pmi-pm-pmp.pdf",
  whatsappMessage: "I want to book a seat in PMP® certification program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج شهادة PMP®",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "PMP® Certification Preparation",
    description: "PMP® certification preparation from PMI. Live interactive online via Zoom, 36 hours + 35 PDU, 6 weeks, official exam 180 questions. HRDF eligible. Official price 3,400 SAR | Group/Offer 2,900 SAR.",
    provider: {
      "@type": "Organization",
      name: "Nassar Advisory Group",
      url: "https://nassar-group.com",
    },
    offers: {
      "@type": "Offer",
      price: "2900",
      priceCurrency: "SAR",
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT36H",
    },
  },
  jsonLdFaq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is PMP®?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Project Management Professional — globally recognized gold-standard certification for experienced project managers from PMI (Project Management Institute).",
        },
      },
      {
        "@type": "Question",
        name: "How many hours and weeks is the program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "36 training hours + 35 PDU certificate over 6 weeks, evening sessions (7:30 PM – 10:30 PM KSA).",
        },
      },
      {
        "@type": "Question",
        name: "What is the official exam format?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "180 questions (Multiple Choice & Situational) in 230 minutes (+2 breaks). Domains: People (42%), Process (50%), Business Environment (8%). Available in Arabic and English.",
        },
      },
      {
        "@type": "Question",
        name: "What are the eligibility requirements?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Bachelor's + 36 months leading projects + 35 PDU, OR High school/diploma + 60 months experience + 35 PDU.",
        },
      },
      {
        "@type": "Question",
        name: "Is it eligible for HRDF (Hadaf) support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, PMP® is listed among HRDF-supported professional certifications for Saudi nationals. Reimbursement after passing the official exam per fund controls.",
        },
      },
      {
        "@type": "Question",
        name: "What are the fees?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Official Price: 3,400 SAR | Group/Offer Price: 2,900 SAR (cash or up to 4 installments). PMI membership and official exam fees not included.",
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

export default function PMPPage() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}