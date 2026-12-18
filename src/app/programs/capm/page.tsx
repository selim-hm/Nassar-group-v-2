import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "شهادة CAPM® (مساعد معتمد في إدارة المشاريع) | نـصــار جــروب",
  description: "برنامج تأهيل شهادة CAPM® من معهد إدارة المشاريع الأمريكي (PMI) - المستوى التأسيسي. أونلاين لايف تفاعلي عبر Zoom، 24 ساعة تدريبية + شهادة 23 ساعة مطلوبة، 4 أسابيع، اختبار رسمي 150 سؤال في 180 دقيقة. السعر الرسمي 2,500 ريال | سعر المجموعات 2,200 ريال. أهلية دعم هدف.",
  alternates: { canonical: "/programs/capm" },
  openGraph: {
    title: "شهادة CAPM® (مساعد معتمد في إدارة المشاريع) | نـصــار جــروب",
    description: "تأهيل CAPM® من PMI الأمريكية - المستوى التأسيسي. أونلاين لايف 24 ساعة + شهادة 23 ساعة مطلوبة، اختبار 150 سؤال (MCQ)، أهلية دعم هدف، ضمان جودة. السعر الرسمي 2,500 ريال | العرض 2,200 ريال.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/capm",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/capm.png", width: 1200, height: 630, alt: "شهادة CAPM® (مساعد معتمد في إدارة المشاريع) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "شهادة CAPM® (مساعد معتمد في إدارة المشاريع) | نـصــار جــروب",
    description: "تأهيل CAPM® من PMI الأمريكية - المستوى التأسيسي. أونلاين لايف 24 ساعة + شهادة 23 ساعة مطلوبة، اختبار 150 سؤال (MCQ)، أهلية دعم هدف، ضمان جودة. السعر الرسمي 2,500 ريال | العرض 2,200 ريال.",
    images: ["/og/capm.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "capm",
  title: "CAPM® Certification",
  titleAr: "شهادة CAPM® (مساعد معتمد في إدارة المشاريع)",
  description: "CAPM® certification preparation from PMI (Project Management Institute) - Foundational level. Live interactive online via Zoom, 24 training hours + required 23 training hours certificate, 4 weeks, official exam 150 questions in 180 minutes. Official price 2,500 SAR | Group/Offer 2,200 SAR. HRDF eligible.",
  descriptionAr: "برنامج تأهيل شهادة CAPM® من معهد إدارة المشاريع الأمريكي (PMI) - المستوى التأسيسي. أونلاين لايف تفاعلي عبر Zoom، 24 ساعة تدريبية + شهادة 23 ساعة مطلوبة، 4 أسابيع، اختبار رسمي 150 سؤال في 180 دقيقة. السعر الرسمي 2,500 ريال | سعر المجموعات والعروض 2,200 ريال. أهلية دعم هدف.",
  price: "2,500 SAR",
  badge: "CAPM®",
  category: "Project Management (PMI USA) - Foundational Level",
  categoryAr: "إدارة المشاريع (PMI الأمريكية) - المستوى التأسيسي",
  issuingBody: "Project Management Institute (PMI)",
  issuingBodyAr: "معهد إدارة المشاريع الأمريكي (PMI)",
  issuingBodyDetails: "Globally recognized foundational certification for beginners, project coordinators, fresh graduates, and career starters entering project management without prior leadership experience required. Includes 23 training hours certificate required for CAPM application.",
  issuingBodyDetailsAr: "الاعتماد التأسيسي المعترف به عالمياً للمبتدئين، منسقي المشاريع، الخريجين الجدد، ومبتدئي المسار المهني في إدارة المشاريع دون اشتراط خبرة قيادية سابقة. يشمل شهادة 23 ساعة تدريبية مطلوبة للتقديم على CAPM.",
  studyFormat: `Live interactive online via Zoom + lifetime recordings | 24 training hours + required 23 training hours certificate | Duration: 4 weeks | Evening sessions (7:30 PM – 10:30 PM KSA) | Arabic instruction + English materials/terms | Exam in Arabic & English | Exam: 150 MCQs, 180 minutes (3 hours); Project Management Fundamentals & Core Concepts (36%), Predictive Plan-Based Methodologies (17%), Agile Frameworks (20%), Business Analysis Frameworks (27%)`,
  studyFormatAr: `أونلاين لايف تفاعلي عبر Zoom + تسجيلات مدى الحياة | 24 ساعة تدريبية + شهادة 23 ساعة مطلوبة | المدة: 4 أسابيع | جلسات مسائية (7:30 م – 10:30 م بتوقيت السعودية) | شرح عربي + مادة ومصطلحات إنجليزية | الاختبار بالعربية والإنجليزية | الاختبار: 150 سؤال اختيار من متعدد، 180 دقيقة (3 ساعات)؛ أساسيات ومفاهيم إدارة المشاريع الأساسية (36%)، المنهجيات التنبؤية القائمة على التخطيط (17%)، أطر العمل الأجايل (20%)، أطر عمل تحليل الأعمال (27%)`,
  officialExam: `150 Multiple Choice Questions in 180 minutes (3 hours) | Domains: Project Management Fundamentals & Core Concepts (36%), Predictive Plan-Based Methodologies (17%), Agile Frameworks (20%), Business Analysis Frameworks (27%) | Available in Arabic and English`,
  officialExamAr: `150 سؤال اختيار من متعدد في 180 دقيقة (3 ساعات) | المحاور: أساسيات ومفاهيم إدارة المشاريع الأساسية (36%)، المنهجيات التنبؤية القائمة على التخطيط (17%)، أطر العمل الأجايل (20%)، أطر عمل تحليل الأعمال (27%) | متاح بالعربية والإنجليزية`,
  eligibility: `High school diploma or equivalent + 23 project management training hours (provided in program; no prior leadership experience required). Eligibility reviewed free of charge before registration.`,
  eligibilityAr: `ثانوية عامة أو ما يعادلها + 23 ساعة تدريب في إدارة المشاريع (تُقدم في البرنامج؛ لا تشترط خبرة قيادية سابقة). تتم مراجعة الأهلية مجاناً قبل التسجيل.`,
  fees: `Official Price: 2,500 SAR | Group/Offer Price: 2,200 SAR (Cash or installments up to 4 payments) — Includes: 24h live training, required training hours certificate (23 hrs), lifetime recordings, updated digital kit, question bank & mock exams, PMI registration/application support, Quality Guarantee, HRDF (Hadaf) clause. Excludes: PMI membership and official exam booking fees.`,
  feesAr: `السعر الرسمي: 2,500 ريال | سعر المجموعات والعروض: 2,200 ريال (كاش أو تقسيط حتى 4 دفعات) — شاملة: 24 ساعة تدريب لايف، شهادة الساعات التدريبية المطلوبة (23 ساعة)، تسجيلات مدى الحياة، حقيبة رقمية محدثة، بنك أسئلة واختبارات محاكاة، دعم التسجيل والتقديم لدى PMI، ضمان الجودة، بند أهلية هدف. غير مشمولة: عضوية PMI ورسوم حجز الاختبار الرسمي.`,
  includesHafiz: true,
  includesQualityGuarantee: true,
  includesFlexiblePayment: true,
  transparencyDisclaimer: undefined,
  pdfBrochure: "/brochures/pmi-pm-capm.pdf",
  whatsappMessage: "I want to book a seat in CAPM® certification program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج شهادة CAPM®",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "CAPM® Certification Preparation",
    description: "CAPM® certification preparation from PMI - Foundational level. Live interactive online via Zoom, 24 hours + 23 training hours certificate, 4 weeks, official exam 150 questions. HRDF eligible. Official price 2,500 SAR | Group/Offer 2,200 SAR.",
    provider: {
      "@type": "Organization",
      name: "Nassar Advisory Group",
      url: "https://nassar-group.com",
    },
    offers: {
      "@type": "Offer",
      price: "2200",
      priceCurrency: "SAR",
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT24H",
    },
  },
  jsonLdFaq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is CAPM®?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Certified Associate in Project Management — foundational project management certification from PMI (Project Management Institute) for beginners and career starters without prior leadership experience required.",
        },
      },
      {
        "@type": "Question",
        name: "How many hours and weeks is the program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "24 training hours + required 23 training hours certificate over 4 weeks, evening sessions (7:30 PM – 10:30 PM KSA).",
        },
      },
      {
        "@type": "Question",
        name: "What is the official exam format?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "150 Multiple Choice Questions in 180 minutes (3 hours). Domains: Project Management Fundamentals (36%), Predictive Plan-Based Methodologies (17%), Agile Frameworks (20%), Business Analysis Frameworks (27%). Available in Arabic and English.",
        },
      },
      {
        "@type": "Question",
        name: "What are the eligibility requirements?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "High school diploma or equivalent + 23 project management training hours (provided in program; no prior leadership experience required).",
        },
      },
      {
        "@type": "Question",
        name: "Is it eligible for HRDF (Hadaf) support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, CAPM® is listed among HRDF-supported professional certifications for Saudi nationals. Reimbursement after passing the official exam per fund controls.",
        },
      },
      {
        "@type": "Question",
        name: "What are the fees?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Official Price: 2,500 SAR | Group/Offer Price: 2,200 SAR (cash or up to 4 installments). PMI membership and official exam fees not included.",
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

export default function CAPMPage() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}