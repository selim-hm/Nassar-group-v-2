import type { Metadata } from "next";
import { ProgramDetailClient } from "@/components/ProgramDetail/ProgramDetailClient";

export const metadata: Metadata = {
  title: "شهادة SHRM-SCP® (المحترف المعتمد الأول في الموارد البشرية) | نـصــار جــروب",
  description: "برنامج تأهيل شهادة SHRM-SCP® من جمعية إدارة الموارد البشرية الأمريكية (SHRM) - المستوى القيادي الاستراتيجي. أونلاين لايف تفاعلي عبر Zoom، 36-40 ساعة، 6-8 أسابيع، اختبار رسمي 134 سؤال استراتيجي في 220 دقيقة. السعر الرسمي 8,900 ريال | سعر المجموعات 7,900 ريال. أهلية دعم هدف.",
  alternates: { canonical: "/programs/shrm-scp" },
  openGraph: {
    title: "شهادة SHRM-SCP® (المحترف المعتمد الأول في الموارد البشرية) | نـصــار جــروب",
    description: "تأهيل SHRM-SCP® من SHRM الأمريكية - المستوى القيادي الاستراتيجي. أونلاين لايف 36-40 ساعة، اختبار 134 سؤال استراتيجي (Knowledge + Leadership SJTs)، أهلية دعم هدف، ضمان جودة. السعر الرسمي 8,900 ريال | العرض 7,900 ريال.",
    type: "website",
    locale: "ar_SA",
    url: "/programs/shrm-scp",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [{ url: "/og/shrm-scp.png", width: 1200, height: 630, alt: "شهادة SHRM-SCP® (المحترف المعتمد الأول في الموارد البشرية) | نـصــار جــروب" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "شهادة SHRM-SCP® (المحترف المعتمد الأول في الموارد البشرية) | نـصــار جــروب",
    description: "تأهيل SHRM-SCP® من SHRM الأمريكية - المستوى القيادي الاستراتيجي. أونلاين لايف 36-40 ساعة، اختبار 134 سؤال استراتيجي (Knowledge + Leadership SJTs)، أهلية دعم هدف، ضمان جودة. السعر الرسمي 8,900 ريال | العرض 7,900 ريال.",
    images: ["/og/shrm-scp.png"],
  },
  other: {
    "og:site_name": "Nassar Advisory Group",
  },
};

const programData = {
  slug: "shrm-scp",
  title: "SHRM-SCP® Certification",
  titleAr: "شهادة SHRM-SCP® (المحترف المعتمد الأول في الموارد البشرية)",
  description: "SHRM-SCP® certification preparation from SHRM (Society for Human Resource Management) - Senior strategic leadership level. Live interactive online via Zoom, 36-40 hours, 6-8 weeks, official exam 134 strategic questions in 220 minutes. Official price 8,900 SAR | Group/Offer 7,900 SAR. HRDF eligible.",
  descriptionAr: "برنامج تأهيل شهادة SHRM-SCP® من جمعية إدارة الموارد البشرية الأمريكية (SHRM) - المستوى القيادي الاستراتيجي. أونلاين لايف تفاعلي عبر Zoom، 36-40 ساعة، 6-8 أسابيع، اختبار رسمي 134 سؤال استراتيجي في 220 دقيقة. السعر الرسمي 8,900 ريال | سعر المجموعات والعروض 7,900 ريال. أهلية دعم هدف.",
  price: "8,900 SAR",
  badge: "SHRM-SCP®",
  category: "Human Resources (SHRM USA) - Senior Strategic Level",
  categoryAr: "الموارد البشرية (SHRM الأمريكية) - المستوى القيادي الاستراتيجي",
  issuingBody: "Society for Human Resource Management (SHRM)",
  issuingBodyAr: "جمعية إدارة الموارد البشرية الأمريكية (SHRM)",
  issuingBodyDetails: "Globally recognized senior HR certification for HR managers, HRBPs, strategic leaders, and decision-makers in human capital aligned with SHRM BASK. Issued by SHRM, the world's largest HR professional society.",
  issuingBodyDetailsAr: "اعتماد عالمي معترف به لكبار مدراء الموارد البشرية، شركاء الأعمال الاستراتيجيين، القادة الاستراتيجيين، وصناع القرار في رأس المال البشري متوافق مع إطار SHRM BASK. تمنحه SHRM، أكبر جمعية مهنية للموارد البشرية عالمياً.",
  studyFormat: `Live interactive online via Zoom + lifetime recordings | 36-40 training hours | Duration: 6-8 weeks | Evening sessions (7:30 PM – 10:30 PM KSA) | Arabic instruction + English SHRM BASK curriculum/terms | Exam in English (Arabic available in-person at approved KSA centers) | Exam: 134 strategic questions (Knowledge + Leadership Situational Judgment), 220 mins (~4 hrs total); Behavioral: Leadership, Relationship, Business Acumen (50%) + Technical: People, Organization, Workplace (50%)`,
  studyFormatAr: `أونلاين لايف تفاعلي عبر Zoom + تسجيلات مدى الحياة | 36-40 ساعة تدريبية | المدة: 6-8 أسابيع | جلسات مسائية (7:30 م – 10:30 م بتوقيت السعودية) | شرح عربي + منهج ومصطلحات SHRM BASK بالإنجليزية | الاختبار بالإنجليزية (العربية متاحة حضورياً في مراكز معتمدة بالسعودية) | الاختبار: 134 سؤال استراتيجي (معرفة + حكم مواقفي قيادي)، 220 دقيقة (~4 ساعات إجمالاً)؛ سلوكي: القيادة، العلاقات، الفهم الاستراتيجي للأعمال (50%) + تقني: الأفراد، المنظمة، بيئة العمل (50%)`,
  officialExam: `134 strategic questions (Knowledge + Leadership Situational Judgment) in 220 minutes (~4 hours total) | Behavioral competencies: Leadership, Relationship, Business Acumen (50%) | Technical knowledge: People, Organization, Workplace (50%) | Available in English (Arabic available in-person at approved KSA centers)`,
  officialExamAr: `134 سؤال استراتيجي (معرفة + حكم مواقفي قيادي) في 220 دقيقة (~4 ساعات إجمالاً) | الكفاءات السلوكية: القيادة، العلاقات، الفهم الاستراتيجي للأعمال (50%) | المعرفة التقنية: الأفراد، المنظمة، بيئة العمل (50%) | متاح بالإنجليزية (العربية متاحة حضورياً في مراكز معتمدة بالسعودية)`,
  eligibility: `At least 3 years in strategic HR roles, OR holding SHRM-CP® for at least 3 years. Eligibility reviewed free of charge before registration.`,
  eligibilityAr: `على الأقل 3 سنوات في أدوار موارد بشرية استراتيجية، أو حمل شهادة SHRM-CP® لمدة 3 سنوات على الأقل. تتم مراجعة الأهلية مجاناً قبل التسجيل.`,
  fees: `Official Price: 8,900 SAR | Group/Offer Price: 7,900 SAR (Cash or installments up to 4 payments) — Includes: 36-40h live training, lifetime recordings, updated SHRM BASK digital kit & case studies (strategic leadership scenarios), 2,000+ question bank & mock exams, application support, instructor follow-up until exam day, Quality Guarantee, HRDF (Hadaf) clause. Excludes: SHRM membership and official exam booking fees.`,
  feesAr: `السعر الرسمي: 8,900 ريال | سعر المجموعات والعروض: 7,900 ريال (كاش أو تقسيط حتى 4 دفعات) — شاملة: 36-40 ساعة تدريب لايف، تسجيلات مدى الحياة، حقيبة SHRM BASK رقمية محدثة ودراسات حالة (سيناريوهات قيادة استراتيجية)، بنك +2,000 سؤال واختبارات محاكاة، دعم التقديم، متابعة المحاضر حتى يوم الاختبار، ضمان الجودة، بند أهلية هدف. غير مشمولة: عضوية SHRM ورسوم حجز الاختبار الرسمي.`,
  includesHafiz: true,
  includesQualityGuarantee: true,
  includesFlexiblePayment: true,
  transparencyDisclaimer: undefined,
  pdfBrochure: "/brochures/shrm-hr-shrm-scp.pdf",
  whatsappMessage: "I want to book a seat in SHRM-SCP® certification program",
  whatsappMessageAr: "أريد حجز مقعد في برنامج شهادة SHRM-SCP®",
  jsonLdCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "SHRM-SCP® Certification Preparation",
    description: "SHRM-SCP® certification preparation from SHRM - Senior strategic level. Live interactive online via Zoom, 36-40 hours, 6-8 weeks, official exam 134 strategic questions. HRDF eligible. Official price 8,900 SAR | Group/Offer 7,900 SAR.",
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
        name: "What is SHRM-SCP®?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SHRM Senior Certified Professional — senior strategic leadership HR certification from SHRM (Society for Human Resource Management) aligned with SHRM BASK for HR managers, HRBPs, and strategic leaders.",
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
          text: "134 strategic questions (Knowledge + Leadership Situational Judgment) in 220 minutes (~4 hours). Behavioral: Leadership, Relationship, Business Acumen (50%) + Technical: People, Organization, Workplace (50%). Exam in English (Arabic available in-person at approved KSA centers).",
        },
      },
      {
        "@type": "Question",
        name: "What are the eligibility requirements?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "At least 3 years in strategic HR roles, OR holding SHRM-CP® for at least 3 years.",
        },
      },
      {
        "@type": "Question",
        name: "Is it eligible for HRDF (Hadaf) support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, SHRM-SCP® is listed among HRDF-supported professional certifications for Saudi nationals. Reimbursement after passing the official exam per fund controls.",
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

export default function SHRMSCPPage() {
  return <ProgramDetailClient program={programData} locale="ar" />;
}