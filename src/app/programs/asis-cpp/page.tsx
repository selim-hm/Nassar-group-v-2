import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "شهادة ASIS CPP® (محترف الحماية المعتمد) | نـصــار جــروب",
  description: "برنامج تأهيل شهادة ASIS CPP® من الجمعية الأمريكية للأمن الصناعي (ASIS International) - المعيار الذهبي القيادي الأعلى عالمياً. أونلاين لايف تفاعلي عبر Zoom، 36-40 ساعة، 6 أسابيع، اختبار رسمي 225 سؤال في 240 دقيقة - بالإنجليزية 100%. السعر الرسمي 6,900 ريال | سعر المجموعات 6,200 ريال. أهلية دعم هدف.",
  alternates: { canonical: "/programs/asis-cpp" },
  openGraph: {
    title: "شهادة ASIS CPP® (محترف الحماية المعتمد) | نـصــار جــروب",
    description: "تأهيل ASIS CPP® من ASIS الأمريكية - المعيار الذهبي القيادي الأعلى عالمياً للأمن. أونلاين لايف 36-40 ساعة، اختبار 225 سؤال (MCQ)، 100% بالإنجليزية، أهلية دعم هدف، ضمان جودة. السعر الرسمي 6,900 ريال | العرض 6,200 ريال.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/asis-cpp",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/asis-cpp.png", width: 1200, height: 630, alt: "شهادة ASIS CPP® (محترف الحماية المعتمد) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "شهادة ASIS CPP® (محترف الحماية المعتمد) | نـصــار جــروب",
    description: "تأهيل ASIS CPP® من ASIS الأمريكية - المعيار الذهبي القيادي الأعلى عالمياً للأمن. أونلاين لايف 36-40 ساعة، اختبار 225 سؤال (MCQ)، 100% بالإنجليزية، أهلية دعم هدف، ضمان جودة. السعر الرسمي 6,900 ريال | العرض 6,200 ريال.",
    images: ["/og/asis-cpp.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "asis-cpp",
  title: "ASIS CPP® Certification",
  titleAr: "شهادة ASIS CPP® (محترف الحماية المعتمد)",
  description: "ASIS CPP® certification preparation from ASIS International - Global gold standard for security leadership. Live interactive online via Zoom, 36-40 hours, 6 weeks, official exam 225 questions in 240 minutes - 100% English. Official price 6,900 SAR | Group/Offer 6,200 SAR. HRDF eligible.",
  descriptionAr: "برنامج تأهيل شهادة ASIS CPP® من الجمعية الأمريكية للأمن الصناعي (ASIS International) - المعيار الذهبي القيادي الأعلى عالمياً. أونلاين لايف تفاعلي عبر Zoom، 36-40 ساعة، 6 أسابيع، اختبار رسمي 225 سؤال في 240 دقيقة - بالإنجليزية 100%. السعر الرسمي 6,900 ريال | سعر المجموعات والعروض 6,200 ريال. أهلية دعم هدف.",
  price: "6,900 SAR",
  badge: "ASIS CPP®",
  category: "Physical & Industrial Security (ASIS USA) - Global Gold Standard Executive Level",
  categoryAr: "الأمن المادي والصناعي (ASIS الأمريكية) - المعيار الذهبي القيادي الأعلى عالمياً",
  issuingBody: "ASIS International",
  issuingBodyAr: "الجمعية الأمريكية للأمن الصناعي (ASIS International)",
  issuingBodyDetails: "Globally recognized gold-standard executive certification for senior/executive security leaders in energy, oil & gas, aviation, banking, and critical infrastructure — standalone executive track separate from PSP®. Issued by ASIS International, the world's largest security management organization.",
  issuingBodyDetailsAr: "الاعتماد التنفيذي الذهبي المعترف به عالمياً لكبار/تنفيذيي الأمن في الطاقة، النفط والغاز، الطيران، البنوك، والبنية التحتية الحيوية — مسار تنفيذي مستقل منفصل عن PSP®. تمنحه ASIS International، أكبر منظمة عالمية لإدارة الأمن.",
  studyFormat: `Live interactive online via Zoom + lifetime recordings | 36-40 training hours | Duration: 6 weeks | Flexible evening KSA hours | **100% English only (instruction, materials, and examination)** | Exam: 225 MCQs, 240 minutes (4 hours); Security Principles & Practices (22%), Business Principles & Practices (15%), Investigations, Personnel Security, Physical Security, Information Security & Crisis Management (63% combined)`,
  studyFormatAr: `أونلاين لايف تفاعلي عبر Zoom + تسجيلات مدى الحياة | 36-40 ساعة تدريبية | المدة: 6 أسابيع | ساعات مسائية مرنة بتوقيت السعودية | **اللغة الإنجليزية بالكامل (100% English) شرحاً ومادةً واختباراً** | الاختبار: 225 سؤال اختيار من متعدد، 240 دقيقة (4 ساعات)؛ مبادئ وممارسات الأمن (22%)، مبادئ وممارسات الأعمال (15%)، التحقيقات، أمن الأفراد، الأمن المادي، أمن المعلومات وإدارة الأزمات (63% مجتمعة)`,
  officialExam: `225 Multiple Choice Questions in 240 minutes (4 hours) | Domains: Security Principles & Practices (22%), Business Principles & Practices (15%), Investigations + Personnel Security + Physical Security + Information Security + Crisis Management (63% combined) | English only`,
  officialExamAr: `225 سؤال اختيار من متعدد في 240 دقيقة (4 ساعات) | المحاور: مبادئ وممارسات الأمن (22%)، مبادئ وممارسات الأعمال (15%)، التحقيقات + أمن الأفراد + الأمن المادي + أمن المعلومات + إدارة الأزمات (63% مجتمعة) | بالإنجليزية فقط`,
  eligibility: `7 years security experience (including 3 years in managerial/leadership role) with Bachelor's, OR 9 years security experience (including 3 years leadership) without Bachelor's. Reviewed with advisor before registration.`,
  eligibilityAr: `7 سنوات خبرة أمنية (منها 3 سنوات في دور إداري/قيادي) مع بكالوريوس، أو 9 سنوات خبرة أمنية (منها 3 سنوات قيادية) بدون بكالوريوس. تتم مراجعتها مع المستشار قبل التسجيل.`,
  fees: `Official Price: 6,900 SAR | Group/Offer Price: 6,200 SAR (Cash or installments up to 4 payments) — Includes: 36-40h live training 100% in English by international consultants, lifetime recordings, comprehensive 7-domain digital kit, question bank & mock exams, eligibility check & ongoing follow-up until exam, Quality Guarantee, HRDF (Hadaf) clause. Excludes: ASIS membership and Prometric exam booking fees.`,
  feesAr: `السعر الرسمي: 6,900 ريال | سعر المجموعات والعروض: 6,200 ريال (كاش أو تقسيط حتى 4 دفعات) — شاملة: 36-40 ساعة تدريب لايف 100% بالإنجليزية من مستشارين دوليين، تسجيلات مدى الحياة، حقيبة 7 مجالات شاملة، بنك أسئلة واختبارات محاكاة، فحص الأهلية ومتابعة مستمرة حتى الاختبار، ضمان الجودة، بند أهلية هدف. غير مشمولة: عضوية ASIS ورسوم حجز اختبار Prometric.`,
  includesHafiz: true,
  includesQualityGuarantee: true,
  includesFlexiblePayment: true,
  transparencyDisclaimer: undefined,
  pdfBrochure: "/brochures/asis-security-cpp.pdf",
  whatsappMessage: "I want to book a seat in ASIS CPP® certification program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج شهادة ASIS CPP®",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "ASIS CPP® Certification Preparation",
    description: "ASIS CPP® certification preparation from ASIS International - Global gold standard executive level. Live interactive online via Zoom, 36-40 hours, 6 weeks, official exam 225 questions (100% English). HRDF eligible. Official price 6,900 SAR | Group/Offer 6,200 SAR.",
    provider: {
      "@type": "Organization",
      name: "Nassar Advisory Group",
      url: "https://nassar-group.com",
    },
    offers: {
      "@type": "Offer",
      price: "6200",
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
        name: "What is ASIS CPP®?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Certified Protection Professional — globally recognized gold-standard executive certification for senior/executive security leaders in energy, oil & gas, aviation, banking, and critical infrastructure from ASIS International. Standalone executive track separate from PSP®.",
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
          text: "225 Multiple Choice Questions in 240 minutes (4 hours). Domains: Security Principles & Practices (22%), Business Principles & Practices (15%), Investigations + Personnel Security + Physical Security + Information Security + Crisis Management (63% combined). English only (100% English for instruction, materials, and exam).",
        },
      },
      {
        "@type": "Question",
        name: "What are the eligibility requirements?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "7 years security experience (including 3 years managerial/leadership) with Bachelor's, OR 9 years security experience (including 3 years leadership) without Bachelor's.",
        },
      },
      {
        "@type": "Question",
        name: "Is it eligible for HRDF (Hadaf) support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, ASIS CPP® is listed among HRDF-supported professional certifications for Saudi nationals. Reimbursement after passing the official exam per fund controls.",
        },
      },
      {
        "@type": "Question",
        name: "What are the fees?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Official Price: 6,900 SAR | Group/Offer Price: 6,200 SAR (cash or up to 4 installments). ASIS membership and Prometric exam fees not included.",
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

export default function ASISCPPPage() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}