import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "شهادة SHRM-CP® (المحترف المعتمد في الموارد البشرية) | نـصــار جــروب",
  description: "برنامج تأهيل شهادة SHRM-CP® من جمعية إدارة الموارد البشرية الأمريكية (SHRM). أونلاين لايف تفاعلي عبر Zoom، 36-40 ساعة، 6-8 أسابيع، اختبار رسمي 134 سؤال في 220 دقيقة. السعر الرسمي 8,900 ريال | سعر المجموعات 7,900 ريال. أهلية دعم هدف.",
  alternates: { canonical: "/programs/shrm-cp" },
  openGraph: {
    title: "شهادة SHRM-CP® (المحترف المعتمد في الموارد البشرية) | نـصــار جــروب",
    description: "تأهيل SHRM-CP® من SHRM الأمريكية - أونلاين لايف 36-40 ساعة، اختبار 134 سؤال (Knowledge + SJTs)، أهلية دعم هدف، ضمان جودة. السعر الرسمي 8,900 ريال | العرض 7,900 ريال.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/shrm-cp",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/shrm-cp.png", width: 1200, height: 630, alt: "شهادة SHRM-CP® (المحترف المعتمد في الموارد البشرية) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "شهادة SHRM-CP® (المحترف المعتمد في الموارد البشرية) | نـصــار جــروب",
    description: "تأهيل SHRM-CP® من SHRM الأمريكية - أونلاين لايف 36-40 ساعة، اختبار 134 سؤال (Knowledge + SJTs)، أهلية دعم هدف، ضمان جودة. السعر الرسمي 8,900 ريال | العرض 7,900 ريال.",
    images: ["/og/shrm-cp.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "shrm-cp",
  title: "SHRM-CP® Certification",
  titleAr: "شهادة SHRM-CP® (المحترف المعتمد في الموارد البشرية)",
  description: "SHRM-CP® certification preparation from SHRM (Society for Human Resource Management). Live interactive online via Zoom, 36-40 hours, 6-8 weeks, official exam 134 questions in 220 minutes. Official price 8,900 SAR | Group/Offer 7,900 SAR. HRDF eligible.",
  descriptionAr: "برنامج تأهيل شهادة SHRM-CP® من جمعية إدارة الموارد البشرية الأمريكية (SHRM). أونلاين لايف تفاعلي عبر Zoom، 36-40 ساعة، 6-8 أسابيع، اختبار رسمي 134 سؤال في 220 دقيقة. السعر الرسمي 8,900 ريال | سعر المجموعات والعروض 7,900 ريال. أهلية دعم هدف.",
  price: "8,900 SAR",
  badge: "SHRM-CP®",
  category: "Human Resources (SHRM USA)",
  categoryAr: "الموارد البشرية (SHRM الأمريكية)",
  issuingBody: "Society for Human Resource Management (SHRM)",
  issuingBodyAr: "جمعية إدارة الموارد البشرية الأمريكية (SHRM)",
  issuingBodyDetails: "Globally recognized HR certification for operational/execution HR practitioners aligned with SHRM BASK (Body of Applied Skills and Knowledge). Issued by SHRM, the world's largest HR professional society.",
  issuingBodyDetailsAr: "اعتماد عالمي معترف به لممارسي الموارد البشرية التنفيذيين/التشغيليين متوافق مع إطار SHRM BASK (مجموعة المعارف والمهارات التطبيقية). تمنحه SHRM، أكبر جمعية مهنية للموارد البشرية عالمياً.",
  studyFormat: `Live interactive online via Zoom + lifetime recordings | 36-40 training hours | Duration: 6-8 weeks | Evening sessions (7:30 PM – 10:30 PM KSA) | Arabic instruction + English SHRM BASK curriculum/terms | Exam in English (Arabic available in-person at approved KSA centers) | Exam: 134 questions (Knowledge + Situational Judgment), 220 mins (~4 hrs total); Behavioral: Leadership, Relationship, Business (50%) + Technical: People, Organization, Workplace (50%)`,
  studyFormatAr: `أونلاين لايف تفاعلي عبر Zoom + تسجيلات مدى الحياة | 36-40 ساعة تدريبية | المدة: 6-8 أسابيع | جلسات مسائية (7:30 م – 10:30 م بتوقيت السعودية) | شرح عربي + منهج ومصطلحات SHRM BASK بالإنجليزية | الاختبار بالإنجليزية (العربية متاحة حضورياً في مراكز معتمدة بالسعودية) | الاختبار: 134 سؤال (معرفة + حكم مواقفي)، 220 دقيقة (~4 ساعات إجمالاً)؛ سلوكي: القيادة، العلاقات، الأعمال (50%) + تقني: الأفراد، المنظمة، بيئة العمل (50%)`,
  officialExam: `134 questions (Knowledge items + Situational Judgment) in 220 minutes (~4 hours total) | Behavioral competencies: Leadership, Relationship, Business Acumen (50%) | Technical knowledge: People, Organization, Workplace (50%) | Available in English (Arabic available in-person at approved KSA centers)`,
  officialExamAr: `134 سؤال (بنود معرفة + حكم مواقفي) في 220 دقيقة (~4 ساعات إجمالاً) | الكفاءات السلوكية: القيادة، العلاقات، الفهم الاستراتيجي للأعمال (50%) | المعرفة التقنية: الأفراد، المنظمة، بيئة العمل (50%) | متاح بالإنجليزية (العربية متاحة حضورياً في مراكز معتمدة بالسعودية)`,
  eligibility: `No mandatory years of experience required by SHRM; basic practical HR knowledge recommended. Eligibility reviewed free of charge before registration.`,
  eligibilityAr: `لا تشترط SHRM سنوات خبرة إلزامية؛ يُوصى بمعرفة عملية أساسية في الموارد البشرية. تتم مراجعة الأهلية مجاناً قبل التسجيل.`,
  fees: `Official Price: 8,900 SAR | Group/Offer Price: 7,900 SAR (Cash or installments up to 4 payments) — Includes: 36-40h live training, lifetime recordings, updated SHRM BASK digital kit & case studies, 2,000+ question bank & mock exams, application support, instructor follow-up until exam day, Quality Guarantee, HRDF (Hadaf) clause. Excludes: SHRM membership and official exam booking fees.`,
  feesAr: `السعر الرسمي: 8,900 ريال | سعر المجموعات والعروض: 7,900 ريال (كاش أو تقسيط حتى 4 دفعات) — شاملة: 36-40 ساعة تدريب لايف، تسجيلات مدى الحياة، حقيبة SHRM BASK رقمية محدثة ودراسات حالة، بنك +2,000 سؤال واختبارات محاكاة، دعم التقديم، متابعة المحاضر حتى يوم الاختبار، ضمان الجودة، بند أهلية هدف. غير مشمولة: عضوية SHRM ورسوم حجز الاختبار الرسمي.`,
  includesHafiz: true,
  includesQualityGuarantee: true,
  includesFlexiblePayment: true,
  transparencyDisclaimer: undefined,
  pdfBrochure: "/brochures/shrm-hr-shrm-cp.pdf",
  whatsappMessage: "I want to book a seat in SHRM-CP® certification program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج شهادة SHRM-CP®",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "SHRM-CP® Certification Preparation",
    description: "SHRM-CP® certification preparation from SHRM. Live interactive online via Zoom, 36-40 hours, 6-8 weeks, official exam 134 questions. HRDF eligible. Official price 8,900 SAR | Group/Offer 7,900 SAR.",
    provider: {
      "@type": "Organization",
      name: "Nassar Advisory Group",
      url: "https://nassar-group.com",
    },
    offers: {
      "@type": "Offer",
      price: "7900",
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
        name: "What is SHRM-CP®?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SHRM Certified Professional — operational/execution level HR certification from SHRM (Society for Human Resource Management) aligned with SHRM BASK.",
        },
      },
      {
        "@type": "Question",
        name: "How many hours and weeks is the program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "36-40 training hours over 6-8 weeks, evening sessions (7:30 PM – 10:30 PM KSA).",
        },
      },
      {
        "@type": "Question",
        name: "What is the official exam format?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "134 questions (Knowledge + Situational Judgment) in 220 minutes (~4 hours). Behavioral: Leadership, Relationship, Business (50%) + Technical: People, Organization, Workplace (50%). Exam in English (Arabic available in-person at approved KSA centers).",
        },
      },
      {
        "@type": "Question",
        name: "Is it eligible for HRDF (Hadaf) support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, SHRM-CP® is listed among HRDF-supported professional certifications for Saudi nationals. Reimbursement after passing the official exam per fund controls.",
        },
      },
      {
        "@type": "Question",
        name: "What are the fees?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Official Price: 8,900 SAR | Group/Offer Price: 7,900 SAR (cash or up to 4 installments). SHRM membership and official exam fees not included.",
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

export default function SHRMCPPage() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}